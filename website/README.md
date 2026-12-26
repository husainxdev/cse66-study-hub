# FAILTUSH — CSE-66 • Semester 5 Study Hub

Curated self-study web app for Leading University (Sylhet), CSE-66, Semester 5 — covering **8 courses**, **224 reading topics**, **114 Easy-Bangla classroom blog stories**, **644 practice MCQs**, and **109 flashcards**, with optional Firebase cloud sync and offline PWA support.

## Structure

```
website/
├── index.html                  # page shell (markup only)
├── card-showcase.html          # standalone course-card variations showcase (3 designs)
├── 404.html                    # on-brand "page not found" page
├── sw.js                       # service worker: offline app shell (own files only)
├── assets/
│   ├── study-hub.css                    # design system, 3D glassy S5 badge, animated neon footer, dark/light themes
│   ├── study-hub-data.js                # 8 courses, 224 reading topics, base questions & resources
│   ├── study-hub-extras.js              # 644 total practice MCQs & 109 flashcards across all 8 courses
│   ├── study-hub-blog-data.js           # core blog stories + explicit TOPIC_STORY_MAP + getStudyPackStory
│   ├── study-hub-blog-stories-extra.js  # dedicated Easy-Bangla classroom stories (114 unique stories total)
│   ├── reading-notes-data.js            # source-backed reading notes for all 224 topics
│   ├── banners/ & diagrams/             # per-course card banners & topic SVG diagrams
│   └── study-hub.js                     # SPA router, blog/notes reader, progress bar, practice & cloud sync
└── build.py                             # legacy generator (do not run — edit website/ files directly)
```

## Rebuild

```bash
python website/build.py
```

The generator reads the course folders in the parent directory (`01 - OOP ...`, `02 - CAD ...`,
guide HTML files, `assets/oop-studio-*.js`, `assets/flashcards-data.js`) and regenerates
`index.html`, `assets/study-hub.css`, `assets/study-hub-data.js` and `assets/study-hub.js`.

> Edit `build.py`, not the generated files — a rebuild overwrites them.

## Run locally

```bash
python -m http.server 8765
# http://localhost:8765/website/index.html
```

Opening `index.html` directly with `file://` also works.

## Offline behaviour

`sw.js` caches the app shell (`index.html`, CSS, JS, data). Because all 224 reading topics
and 114 blog stories are embedded in `assets/`, reading and practice work without a network on
`http(s)` (localhost or any static host). Original PDFs/slides in the course folders are
**not** pre-cached — they open normally when online. The worker only caches this site's
own files and ignores cross-origin requests (fonts fall back to system fonts offline).
If you rebuild, the cache version changes automatically and old caches are deleted.

## Data & privacy

- Storage keys: `sem5hub_v1_topicStatus`, `_logs`, `_mistakes`, `_planner`, `_routine`,
  `_targets`, `_lastTopic`, `_results`, `_assessChecks`, `_theme`, `_homework`, `_classRoutine`.
- Backup / restore: **Export** writes a JSON file; **Import** merges by id and never
  overwrites existing logs. An invalid file is rejected without changing stored data.
- Reading text comes from the local Guide HTML files. PDFs and slides stay original in
  the Resources tab and are never claimed as reviewed.
- Exam patterns are past-paper derived (Master Report §4.1) and labelled as such; your
  section's current instructions outrank them.
