# Blooming Vale Public School

Private sales demonstration. The files in this folder are the editable website. There is no build, database or installation step.

## Preview and host

From this folder in PowerShell, run `python -m http.server 8723 --bind 127.0.0.1` and visit [the local preview](http://127.0.0.1:8723/). Press Ctrl+C in that terminal to stop it. Use HTTP so browsers can load the shared SVG icons.

For an Apache preview, extract `blooming-vale-site.zip` into a separate, access-controlled directory. Alternatively, copy the 22 HTML files and the complete `assets/` folder. Preserve the exact case of `FitIndia.html`. No rewrite rules or PHP are needed for the demo. The pages request no indexing. Keep the preview private and leave the live site in place.

## Make updates

Save files as UTF-8. Update the loose files first. The ZIP is a snapshot, so recreate it after changes.

- **Notices and fees** — Edit the circular, session and fee table in `admi.html`. The published 2026–27 fee list gives no billing period. Confirm dates, availability and frequency with the school before changing the wording. Update the admissions year in the shared headers and the home, contact and about banners at the same time.
- **Books and results** — Each class in `admi.html` has a `details` block. Copy a table row inside the appropriate block to add a book. Keep the board results in `admi.html` and `index.html` in sync.
- **People** — Edit the table in `teac.html` to change searchable names, roles or qualifications. Update the initial staff count too. Use `mana.html` for committees and `stud.html` for section and class totals. Check enrolment against the homepage. Exclude student records, financial details, dates of birth and home addresses.
- **Photography** — Replace approved JPEGs in `assets/photos/`. Update matching alt text wherever the filename appears. In `gallery.html` keep the links, image paths and IDs together. Keep photos 1–9 in order for the `img1.html` through `img9.html` bookmarks. New photos can follow the existing entries using the next ID. The homepage uses photos 2, 9 and 3 in that order. Check both portrait and wide crops.
- **Navigation and contact details** — The header and footer are ordinary HTML repeated across the 13 content pages. Search across HTML files for the old value. Keep active-page indicators and the correct phone and email destinations. The transfer certificate link points to the [official lookup](https://bloomingvalepublicschool.edu.in/tc_search.html) and collects no information here.
- **Hero rotation** — The photos crossfade every six seconds. Change `photoInterval` in `assets/site.js` to adjust the interval in milliseconds. Rotation pauses while a hero link has keyboard focus, the hero is offscreen or the tab is hidden. Visitors who prefer reduced motion see a still photograph.
- **Design** — Set section spacing with `--section-space` and `--panel-gap` in `assets/site.css`. The floral background is `assets/bloom.svg`. Bootstrap 5.3.8, Lucide icons, Inter and Playfair Display are local. Their licences are in `assets/vendor/` and `assets/fonts/`.

## Source checks

The crest, gallery photographs and Jal Pakhwada poster come from the [school website](https://bloomingvalepublicschool.edu.in/). The original full-size files for gallery items 4–8 were unavailable. Use school-approved higher-resolution replacements when available. Confirm permission for public use of student photographs before a public launch.

All 13 original Google links are in `disclosures.html`. The mandatory disclosure form, annual report, land certificate, building safety certificate and drinking water and sanitation certificate returned HTTP 404 or 410 during testing. Their entries include a request-by-email option. Verify replacement links in a signed-out browser before removing the availability notes. The linked academic calendar and curriculum are for 2025–26.

Before sharing an update, test the menus with Tab, Enter and Escape, check gallery arrows and older bookmarks, search the faculty list, expand the book lists and check the telephone, email and document links on both a phone and a desktop.

