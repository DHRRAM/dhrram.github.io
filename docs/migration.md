# Wix migration record

Source: [Dhruv Ram’s Wix portfolio](https://dhruvram.wixsite.com/dhruvram). Content was read directly from the public pages and their public Wix-rendered component data on October 22, 2026. No Wix account or private API access was needed.

## What was ported

- Demo reel and the original Vimeo destination; the existing local MP4 remains the main player.
- All 15 projects on the main Work page, plus four additional projects from the category pages: The Shawshank Redemption, Premier Ball, Tarantula on the Prowl, and Jailer / Truck Flip.
- All 17 still artworks, including medium and dimensions, plus The Hero animation.
- The About biography and portrait, email contact, and the local résumé already present in the repository.
- Reference images, AI-reference labels, concept art, Kosmos demonstrations, Jailer’s storyboard/animatic/rough render, and the Factory Flow and path tracer repository links.

The four Wix discipline pages are consolidated into filters on Work. Each of the 19 projects has a static detail page. There is no separate Blogs page.

## Blog consolidation

Soloist’s Symphony is the senior project represented in Work. Its relevant posts were condensed into three short sections (under 300 words in total): music-to-motion, scene construction, and rendering/optimization. The page includes a final film, two process images, a tool list, and credit to Professor Joe Pasquale.

The SCAD Inter-Campus Studio Collab / SANM 560 series was omitted as requested because that project has no corresponding Work entry. The senior-project category also contains six unrelated early posts about a SIGGRAPH bobblehead/flower commercial and cinematographer research; those are not presented as part of Soloist’s Symphony.

## Media and maintenance

Existing video and artwork originals were preserved. Missing artwork, portrait, references, and thumbnails were downloaded locally. Optimized previews are separate from full-size originals. Videos that were not already in the repo retain the original YouTube source, with click-to-load players and direct watch links. These need internet access. Download origins are in `asset-sources.json`.


## Verification

All 23 HTML pages and their local links, fragments, fonts, images, video paths, and résumé resolve. HTTP smoke checks passed for the pages and representative assets. DOM interaction checks passed for category deep links and counts, unknown-category fallback, URL changes, image navigation and focus restoration, and click-to-load video. The ten externally embedded YouTube videos returned valid public metadata. Local videos use H.264 video with browser-compatible pixel formats.

Browser rendering and desktop/mobile visual QA remain unverified because this session has no connected browser. Artwork, process images, and extracted film frames were inspected directly.

## Source pages

- https://dhruvram.wixsite.com/dhruvram/demo-reel
- https://dhruvram.wixsite.com/dhruvram/work
- https://dhruvram.wixsite.com/dhruvram/modeling
- https://dhruvram.wixsite.com/dhruvram/compositing
- https://dhruvram.wixsite.com/dhruvram/programming
- https://dhruvram.wixsite.com/dhruvram/virtual-production
- https://dhruvram.wixsite.com/dhruvram/2d-art
- https://dhruvram.wixsite.com/dhruvram/about

## Soloist’s Symphony source posts (45)

These are provenance references, not a separate website section.

- https://dhruvram.wixsite.com/dhruvram/post/1-14-2025
- https://dhruvram.wixsite.com/dhruvram/post/1-16-2025
- https://dhruvram.wixsite.com/dhruvram/post/1-22-2025
- https://dhruvram.wixsite.com/dhruvram/post/1-27-2025
- https://dhruvram.wixsite.com/dhruvram/post/1-29-2025
- https://dhruvram.wixsite.com/dhruvram/post/2-10-2025
- https://dhruvram.wixsite.com/dhruvram/post/2-12-2025
- https://dhruvram.wixsite.com/dhruvram/post/2-17-2025
- https://dhruvram.wixsite.com/dhruvram/post/2-19-2025
- https://dhruvram.wixsite.com/dhruvram/post/2-24-2025
- https://dhruvram.wixsite.com/dhruvram/post/2-26-2025
- https://dhruvram.wixsite.com/dhruvram/post/2-3-2025
- https://dhruvram.wixsite.com/dhruvram/post/3-10-2025
- https://dhruvram.wixsite.com/dhruvram/post/3-24-2025
- https://dhruvram.wixsite.com/dhruvram/post/3-26-2025
- https://dhruvram.wixsite.com/dhruvram/post/3-3-2025
- https://dhruvram.wixsite.com/dhruvram/post/3-31-2025
- https://dhruvram.wixsite.com/dhruvram/post/3-5-2025
- https://dhruvram.wixsite.com/dhruvram/post/4-14-2025
- https://dhruvram.wixsite.com/dhruvram/post/4-16-2025
- https://dhruvram.wixsite.com/dhruvram/post/4-2-2025
- https://dhruvram.wixsite.com/dhruvram/post/4-21-2025
- https://dhruvram.wixsite.com/dhruvram/post/4-23-2025
- https://dhruvram.wixsite.com/dhruvram/post/4-28-2025
- https://dhruvram.wixsite.com/dhruvram/post/4-30-2025
- https://dhruvram.wixsite.com/dhruvram/post/4-9-2025
- https://dhruvram.wixsite.com/dhruvram/post/5-14-2025
- https://dhruvram.wixsite.com/dhruvram/post/5-19-2025
- https://dhruvram.wixsite.com/dhruvram/post/5-21-2025
- https://dhruvram.wixsite.com/dhruvram/post/5-5-2025
- https://dhruvram.wixsite.com/dhruvram/post/5-7-2025
- https://dhruvram.wixsite.com/dhruvram/post/class-11-wip
- https://dhruvram.wixsite.com/dhruvram/post/class-12-wip
- https://dhruvram.wixsite.com/dhruvram/post/class-13-wip
- https://dhruvram.wixsite.com/dhruvram/post/class-14-wip-10-24-24
- https://dhruvram.wixsite.com/dhruvram/post/class-16-wip-10-31-2024
- https://dhruvram.wixsite.com/dhruvram/post/class-17-wip-11-5-2024
- https://dhruvram.wixsite.com/dhruvram/post/class-18-wip-11-7-2024
- https://dhruvram.wixsite.com/dhruvram/post/class-19-wip-11-12-2024
- https://dhruvram.wixsite.com/dhruvram/post/class-6-wip
- https://dhruvram.wixsite.com/dhruvram/post/class-7-wip
- https://dhruvram.wixsite.com/dhruvram/post/class-8-wip
- https://dhruvram.wixsite.com/dhruvram/post/class-9-wip
- https://dhruvram.wixsite.com/dhruvram/post/vsfx-409-class-2-wip-1-8-2025
- https://dhruvram.wixsite.com/dhruvram/post/winter-break-progress-1-5-2025
