This is a static HTML/CSS/JavaScript portfolio. The generated HTML is committed and can be served directly; visitors do not need Python, a framework, or a build service.

To preview locally from this directory:

```powershell
python -m http.server 8000
```

Open http://localhost:8000. A static host can serve this directory as-is, including `projects/`, `images/`, `videos/`, `fonts/`, the résumé PDF, `style.css`, and `script.js`.

Content lives in `content/portfolio.json`. After editing project text, media, categories, or artwork metadata, regenerate the pages:

```powershell
python scripts/build.py
python scripts/check.py
node --check script.js
```

To replace the résumé, add the new PDF and change the top-level `resume` value in `content/portfolio.json` to its path relative to the site root (or an HTTPS URL). Change the top-level `email` value to update the contact address. Every page reads these values when it loads, including the footer and About-page links, so these edits do not require rebuilding or editing individual HTML files. Publish the updated JSON and PDF together. Local previews must use the HTTP server above so the browser can fetch the JSON.

Generated HTML includes working contact links for visitors without JavaScript and if the JSON request fails. Run the build after changing `resume` or `email` to refresh those fallback links as well.

Shared HTML structure is in `scripts/build.py`; styling and interaction code are in `style.css` and `script.js`. The generator uses only Python's standard library. Update the generator when changing common page markup so later builds preserve those edits.

Work cards link to individual static pages under `projects/`. Categories filter the gallery and can be linked directly, for example `work.html?category=Compositing`. All portfolio content and navigation remain available without JavaScript. JavaScript enhances category filters, the keyboard-accessible image viewer, and video embeds.

Existing MP4s play locally with native controls. Projects with no local video use YouTube or Vimeo embeds; their players load after a click and need an internet connection. Vimeo embeds loop and use automatic quality to adapt playback to the connection and device. Available resolutions, including 4K, remain selectable in the player. A Vimeo link preserves the original demo reel destination. Full-size artwork stays local; smaller previews keep galleries light. The résumé already in the repo is retained.

The site deploys through GitHub Pages from the root of `main` after changes are committed and pushed. Replacing a file on your computer does not update the published site automatically.

Adishesha plays through Vimeo video `1251497728`, which provides a 3840 × 2160 stream. Its supplied 2560 × 1440 ProRes MOV remains available as a separate download without re-encoding. The MOV is hosted as an asset of the `adishesha-1440p` GitHub Release because it exceeds GitHub's regular file size limit. Its local copy in `videos/Adishesha.mov` is ignored by Git. Update the Vimeo ID or MOV download URL in `content/portfolio.json` when replacing either, then rebuild and push the site. The MOV is a download, not the browser playback source.

Migration scope and original content references are recorded in `docs/migration.md`; downloaded asset origins are recorded in `docs/asset-sources.json`.
