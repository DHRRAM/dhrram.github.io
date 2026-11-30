"""Check static routes, assets, metadata, and migration completeness without dependencies."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import unquote, urlsplit
import json
import re

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / 'content/portfolio.json').read_text(encoding='utf-8'))


class Document(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.tags = []
        self.text = []
        self.feed(source)

    def handle_starttag(self, tag, attributes):
        self.tags.append((tag, dict(attributes)))

    def handle_data(self, text):
        self.text.append(text)


errors = []
pages = sorted(ROOT.glob('*.html')) + sorted((ROOT / 'projects').glob('*.html'))
documents = {p.resolve(): Document(p.read_text(encoding='utf-8')) for p in pages}
for path, document in documents.items():
    source = path.read_text(encoding='utf-8')
    name = path.relative_to(ROOT)
    ids = [a['id'] for _, a in document.tags if 'id' in a]
    if len(ids) != len(set(ids)):
        errors.append(f'{name}: duplicate IDs')
    if sum(tag == 'h1' for tag, _ in document.tags) != 1:
        errors.append(f'{name}: expected exactly one h1')
    if not any(tag == 'meta' and a.get('name') == 'description' for tag, a in document.tags):
        errors.append(f'{name}: missing description')
    for tag, attrs in document.tags:
        if tag == 'img' and 'alt' not in attrs:
            errors.append(f'{name}: image is missing alt text')
        if tag == 'video' and (attrs.get('preload') != 'none' or 'controls' not in attrs):
            errors.append(f'{name}: video should have controls and avoid preloading')
        if attrs.get('target') == '_blank' and 'noopener' not in attrs.get('rel', ''):
            errors.append(f'{name}: new-tab link missing noopener')
        for key in ['src', 'href', 'poster']:
            value = attrs.get(key)
            if not value:
                continue
            url = urlsplit(value)
            if url.scheme or url.netloc:
                continue
            target = (path.parent / unquote(url.path)).resolve() if url.path else path
            if not target.is_file():
                errors.append(f'{name}: broken {key}: {value}')
            elif url.fragment and target.suffix == '.html':
                target_ids = {a['id'] for _, a in documents[target].tags if 'id' in a}
                if unquote(url.fragment) not in target_ids:
                    errors.append(f'{name}: broken fragment: {value}')
    if 'Blogs</a>' in source or 'href="#"' in source:
        errors.append(f'{name}: leftover placeholder or Blogs navigation')
    if '\ufffd' in source or re.search(r'\w\?\w|\d \? \d', ' '.join(document.text)):
        errors.append(f'{name}: corrupted punctuation or text encoding')

for url in re.findall(r'url\([\'"]?([^\)\'\"]+)', (ROOT / 'style.css').read_text()):
    if not (ROOT / unquote(url)).is_file():
        errors.append(f'CSS: missing asset: {url}')

work = documents[(ROOT / 'work.html').resolve()]
work_cards = [a for _, a in work.tags if 'project-card' in a.get('class', '').split()]
art = documents[(ROOT / '2d-art.html').resolve()]
art_cards = [a for _, a in art.tags if 'art-card' in a.get('class', '').split()]
assert len(work_cards) == len(DATA['projects'])
assert len(art_cards) == len(DATA['artworks']) + 1 == 18
assert {path.stem for path in (ROOT / 'projects').glob('*.html')} == {p['slug'] for p in DATA['projects']}
assert len({p['slug'] for p in DATA['projects']}) == len(DATA['projects'])
symphony = next(p for p in DATA['projects'] if p['slug'] == 'soloists-symphony')
assert len(symphony['sections']) == 3
assert sum(len(s['text'].split()) for s in symphony['sections']) < 300
assert not list(ROOT.glob('*blog*.html'))
if errors:
    raise SystemExit('\n'.join(errors))
print(f'PASS: {len(pages)} pages; all local links, fragments, fonts, images, videos, and résumé resolve.')
print(f'PASS: {len(DATA["projects"])} project routes, 18 art works, no blog section or placeholder links, concise case study.')
