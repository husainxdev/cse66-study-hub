# CSE-66 • Semester 5 Study Hub

Private self-study website for Leading University, CSE-66, Semester 5.
No backend, no login, no analytics. All progress stays in your browser's `localStorage`.

## Structure

```
website/
├── index.html                  # page shell (markup only)
├── card-showcase.html          # standalone course-card variations showcase (3 designs)
├── 404.html                    # on-brand "page not found" page
├── sw.js                       # service worker: offline app shell (own files only)
├── assets/
│   ├── study-hub.css           # design system: cyan liquid-glass surfaces, motion (reveal/tilt/hover), responsive/print
│   ├── study-hub-data.js       # 7 courses, 158 reading topics, 558 questions, resources
│   ├── banners/                # per-course card banner illustrations (SVG)
│   └── study-hub.js            # app logic: router, reading, practice, tracker, storage
└── build.py                    # generator — rebuilds the files above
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

`sw.js` caches the app shell (`index.html`, CSS, JS, data). Because all 158 reading topics
are embedded in `study-hub-data.js`, reading and practice work without a network on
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
