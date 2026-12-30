"""Generate the static portfolio: python scripts/build.py (standard library only)."""
from pathlib import Path
from html import escape
from urllib.parse import quote, urlsplit
import json

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / 'content/portfolio.json').read_text(encoding='utf-8'))


def e(value):
    return escape(str(value), quote=True)


def asset(path, prefix=''):
    if urlsplit(path).scheme in ('http', 'https'):
        return e(path)
    return e(prefix + quote(path, safe='/'))


def shell(title, description, body, active, prefix=''):
    navigation = [('index.html', 'Demo Reel', 'reel'), ('work.html', 'Work', 'work'),
                  ('2d-art.html', '2D Art', 'art'), ('about.html', 'About', 'about')]
    nav = ''.join(f'<a href="{prefix}{url}"' + (' aria-current="page"' if key == active else '')
                  + f'>{label}</a>' for url, label, key in navigation)
    return f'''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="{e(description)}">
  <meta name="theme-color" content="#0b1020">
  <meta property="og:title" content="{e(title)}">
  <meta property="og:description" content="{e(description)}">
  <meta property="og:type" content="website">
  <title>{e(title)}</title>
  <link rel="icon" type="image/png" href="{prefix}images/logo.png">
  <link rel="stylesheet" href="{prefix}style.css">
  <script src="{prefix}script.js" defer></script>
</head>
<body id="top">
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header wrap">
    <a class="brand" href="{prefix}index.html" aria-label="Dhruv Ram — home">
      <img src="{prefix}images/logo.png" alt="" width="42" height="60">
      <span>Dhruv Ram<small>VFX Generalist</small></span>
    </a>
    <nav aria-label="Main navigation">{nav}</nav>
  </header>
  {body}
  <footer class="site-footer wrap">
    <div><span class="eyebrow">Get in touch</span><a class="contact-link" data-portfolio-email href="mailto:{e(DATA['email'])}"><span data-portfolio-email-text>{e(DATA['email'])}</span> <span aria-hidden="true">↗</span></a></div>
    <div class="footer-links"><a data-portfolio-resume href="{asset(DATA['resume'], prefix)}" target="_blank" rel="noopener">Résumé <span aria-hidden="true">↗</span><span class="sr-only"> (PDF, opens in a new tab)</span></a><a href="#top">Back to top ↑</a></div>
  </footer>
</body>
</html>
'''


def project_card(project, prefix=''):
    return f'''<article class="project-card" data-category="{e('|'.join(project['categories']))}">
      <a href="{prefix}projects/{project['slug']}.html" class="project-link">
        <div class="project-image"><img src="{asset(project['poster'], prefix)}" alt="{e(project['title'])}" width="1280" height="720" loading="lazy" decoding="async"><span class="view-project">View project <span aria-hidden="true">↗</span></span></div>
        <div class="card-heading"><h2>{e(project['title'])}</h2><span aria-hidden="true">↗</span></div>
        <p class="card-category">{e(' / '.join(project['categories']))}</p>
      </a>
    </article>'''


def video_embed(video_id, caption, poster, prefix='', provider='youtube'):
    watch_url = f'https://vimeo.com/{video_id}' if provider == 'vimeo' else f'https://www.youtube.com/watch?v={video_id}'
    return f'''<div class="embed-container"><a class="video-embed" data-{provider}="{e(video_id)}" data-title="{e(caption)}" href="{e(watch_url)}" target="_blank" rel="noopener" aria-label="Play {e(caption)}">
      <img src="{asset(poster, prefix)}" alt="" width="1280" height="720" loading="lazy">
      <span class="play-button" aria-hidden="true">▶</span><span class="embed-label">Play {e(caption)} <span aria-hidden="true">↗</span></span>
    </a></div>'''


def media_item(media, project, prefix='../'):
    caption = e(media['caption'])
    is_mov = media['type'] == 'video' and Path(urlsplit(media['src']).path).suffix.lower() == '.mov'
    if media['type'] == 'video':
        mime_type = 'video/quicktime' if is_mov else 'video/mp4'
        content = f'''<video controls playsinline preload="none" poster="{asset(media['poster'], prefix)}" aria-label="{e(project['title'])} — {caption}">
          <source src="{asset(media['src'], prefix)}" type="{mime_type}">
          <a href="{asset(media['src'], prefix)}">Download the video</a>
        </video>'''
    elif media['type'] in ('youtube', 'vimeo'):
        content = video_embed(media['id'], f"{project['title']} — {media['caption']}", media.get('poster', project['poster']), prefix, provider=media['type'])
    else:
        dimensions = f' width="{media["width"]}" height="{media["height"]}"' if media.get('width') else ''
        content = f'<a href="{asset(media["src"], prefix)}" data-lightbox data-caption="{caption}"><img class="detail-image" src="{asset(media.get("preview", media["src"]), prefix)}" alt="{e(project["title"])} — {caption}"{dimensions} loading="lazy" decoding="async"></a>'
    original = f'https://vimeo.com/{media["id"]}' if media['type'] == 'vimeo' else media.get('original')
    watch_label = 'Watch on Vimeo' if media['type'] == 'vimeo' else 'Watch on YouTube'
    external = f' <a href="{e(original)}" target="_blank" rel="noopener">{watch_label} ↗</a>' if original else ''
    download = media.get('download')
    if download:
        external += f' <a href="{asset(download["url"], prefix)}" download>{e(download["label"])}</a>'
    elif is_mov:
        external += f' <a href="{asset(media["src"], prefix)}" download>Download original MOV</a>'
    return f'<figure class="media-item">{content}<figcaption>{caption}{external}</figcaption></figure>'


def lightbox():
    return '''<dialog class="lightbox" aria-label="Artwork viewer">
      <button class="lightbox-close" type="button" aria-label="Close image viewer">Close ×</button>
      <button class="lightbox-prev" type="button" aria-label="Previous image">←</button>
      <figure><img class="lightbox-image" alt=""><figcaption id="lightbox-caption"></figcaption></figure>
      <button class="lightbox-next" type="button" aria-label="Next image">→</button>
      <a class="lightbox-original" target="_blank" rel="noopener">Open full-size image ↗</a>
    </dialog>'''


def build_home():
    reel = DATA['reel']
    projects_by_slug = {project['slug']: project for project in DATA['projects']}
    featured = ''.join(project_card(projects_by_slug[slug]) for slug in
                       ['soloists-symphony', 'kosmos', 'storm-battle'])
    body = f'''<main id="main" class="wrap home-main">
      <section class="hero" aria-labelledby="home-title">
        <div class="hero-heading"><div><p class="eyebrow">Modeling · Compositing · Creative tools</p><h1 id="home-title">Dhruv Ram</h1></div><p class="hero-role">VFX<br>Generalist<span class="role-mark" aria-hidden="true">↗</span></p></div>
        <figure class="reel"><video controls playsinline preload="none" poster="{asset(reel['poster'])}" aria-label="Dhruv Ram demo reel"><source src="{asset(reel['src'])}" type="video/mp4"><a href="{e(reel['original'])}">Watch the demo reel on Vimeo</a></video><figcaption><span>Demo Reel</span><a href="{e(reel['original'])}" target="_blank" rel="noopener">Watch on Vimeo ↗</a></figcaption></figure>
      </section>
      <section class="featured-work" aria-labelledby="featured-title"><div class="section-heading"><h2 id="featured-title">A closer look</h2><a class="text-link" href="work.html">All work <span aria-hidden="true">↗</span></a></div><div class="project-grid featured-grid">{featured}</div></section>
    </main>'''
    (ROOT / 'index.html').write_text(shell('Dhruv Ram — VFX Generalist', 'The work of Dhruv Ram: 3D modeling, compositing, procedural animation, and creative tools. Watch the demo reel and explore the portfolio.', body, 'reel'), encoding='utf-8')


def filters(categories, label):
    return f'<div class="filters" role="group" aria-label="{label}" hidden>' + ''.join(
        f'<button type="button" data-filter="{e(cat)}" aria-pressed="{str(i == 0).lower()}">{e(cat)}</button>' for i, cat in enumerate(['All'] + categories)) + '</div>'


def build_work():
    body = f'''<main id="main" class="wrap page-main" data-gallery="work">
      <div class="page-intro"><p class="eyebrow">Portfolio / 01</p><h1>Selected work</h1><p>From the final frame to the thinking behind it.</p></div>
      <div class="gallery-toolbar">{filters(['Modeling','Programming','Compositing','Virtual Production'], 'Filter projects by discipline')}<p class="result-count" role="status" aria-live="polite">{len(DATA['projects'])} projects</p></div>
      <div class="project-grid">{''.join(project_card(p) for p in DATA['projects'])}</div>
    </main>'''
    (ROOT / 'work.html').write_text(shell('Work — Dhruv Ram', 'Explore Dhruv Ram’s modeling, programming, compositing, and virtual production projects, with films, references, and concise project details.', body, 'work'), encoding='utf-8')


def build_project(project, index):
    first = media_item(project['media'][0], project)
    secondary = project['media'][1:]
    support = f'<section class="supporting-media" aria-label="References and additional media">{"".join(media_item(m, project) for m in secondary)}</section>' if secondary else ''
    sections = ''.join(f'<section><h2>{e(s["title"])}</h2><p>{e(s["text"])}</p></section>' for s in project.get('sections', []))
    if sections:
        sections = f'<div class="case-study">{sections}</div>'
    process = project.get('processImages', [])
    if process:
        support += '<div class="process-grid">' + ''.join(media_item(dict(type='image', **p), project) for p in process) + '</div>'
    tools = f'<div><dt>Tools</dt><dd>{e(" · ".join(project["tools"]))}</dd></div>' if project.get('tools') else ''
    role = f'<div><dt>My contribution</dt><dd>{e(project["role"])}</dd></div>' if project.get('role') else ''
    meta = f'<dl class="project-meta">{tools}{role}</dl>' if tools or role else ''
    links = ''.join(f'<a class="text-link" href="{e(link["url"])}" target="_blank" rel="noopener">{e(link["label"])} ↗</a>' for link in project.get('links', []))
    credit = f'<p class="credit">{e(project["credit"])}</p>' if project.get('credit') else ''
    next_project = DATA['projects'][(index + 1) % len(DATA['projects'])]
    body = f'''<main id="main" class="wrap detail-main">
      <a class="back-link" href="../work.html">← All work</a>
      <header class="project-intro"><p class="eyebrow">{e(' / '.join(project['categories']))}{' · ' + e(project['year']) if project.get('year') else ''}</p><h1>{e(project['title'])}</h1><p class="project-summary">{e(project['summary'])}</p>{meta}{f'<div class="project-links">{links}</div>' if links else ''}</header>
      {first}{sections}{support}{credit}
      <nav class="project-pagination" aria-label="Project navigation"><a href="../work.html">← Back to work</a><a href="{next_project['slug']}.html"><span>Next project</span>{e(next_project['title'])} →</a></nav>
    </main>{lightbox()}'''
    dest = ROOT / 'projects' / (project['slug'] + '.html')
    dest.parent.mkdir(exist_ok=True)
    dest.write_text(shell(f"{project['title']} — Dhruv Ram", project['summary'], body, 'work', '../'), encoding='utf-8')


def build_art():
    cards = []
    for art in DATA['artworks']:
        caption = ' · '.join(p for p in [art['title'], art['medium'], art['dimensions']] if p)
        cards.append(f'''<figure class="art-card" data-category="{e(art['category'])}"><a href="{asset(art['src'])}" data-lightbox data-caption="{e(caption)}" aria-label="View {e(art['title'])} full size"><div class="art-image"><img src="{asset(art['thumbnail'])}" width="{art['width']}" height="{art['height']}" alt="{e(art['title'])}" loading="lazy" decoding="async"><span class="art-expand" aria-hidden="true">↗</span></div></a><figcaption><h2>{e(art['title'])}</h2><p>{e(art['medium'])}</p><p class="art-dimensions">{e(art['dimensions'])}</p></figcaption></figure>''')
    animation = DATA['animation']
    cards.append(f'''<figure class="art-card animation-card" data-category="Digital">{video_embed(animation['id'], animation['title'], animation['poster'])}<figcaption><h2>The Hero</h2><p>2D animation</p></figcaption></figure>''')
    body = f'''<main id="main" class="wrap page-main" data-gallery="art"><div class="page-intro"><p class="eyebrow">Portfolio / 02</p><h1>Beyond the screen</h1><p>Traditional media, digital painting, and 2D animation.</p></div><div class="gallery-toolbar">{filters(['Traditional','Digital'], 'Filter artwork by medium')}<p class="result-count" role="status" aria-live="polite">18 works</p></div><div class="art-grid">{''.join(cards)}</div></main>{lightbox()}'''
    (ROOT / '2d-art.html').write_text(shell('2D Art — Dhruv Ram', 'Traditional and digital art by Dhruv Ram: painting, charcoal, ink, mixed media, digital illustration, and animation.', body, 'art'), encoding='utf-8')


def build_about():
    body = f'''<main id="main" class="wrap page-main about-main"><div class="page-intro"><p class="eyebrow">The artist behind the work</p><h1>About me</h1></div><div class="about-grid"><img class="portrait" src="images/migrated/portrait.jpg" alt="Dhruv Ram" width="800" height="800"><div class="about-copy"><h2>Hey, my name’s<br>Dhruv Ram.</h2><p>I’m a VFX Generalist with expertise in 3D modeling with SideFX Houdini and Autodesk Maya, and compositing with Foundry Nuke.</p><p>Having been classically trained in traditional media, I have a great eye for detail and a deep understanding of composition.</p><div class="about-tools"><span class="eyebrow">My toolkit</span><p>SideFX Houdini<br>Autodesk Maya<br>Foundry Nuke</p></div><div class="about-actions"><a class="button" data-portfolio-email href="mailto:{e(DATA['email'])}">Get in touch ↗</a><a class="text-link" data-portfolio-resume href="{asset(DATA['resume'])}" target="_blank" rel="noopener">View résumé (PDF) ↗</a></div></div></div></main>'''
    (ROOT / 'about.html').write_text(shell('About — Dhruv Ram', 'Dhruv Ram is a VFX Generalist specializing in Houdini and Maya modeling and Nuke compositing, with a background in traditional art.', body, 'about'), encoding='utf-8')


if __name__ == '__main__':
    build_home()
    build_work()
    build_art()
    build_about()
    for index, project in enumerate(DATA['projects']):
        build_project(project, index)
    print(f'Built 4 main pages and {len(DATA["projects"])} project pages.')
