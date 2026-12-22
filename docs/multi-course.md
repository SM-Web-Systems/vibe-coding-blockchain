# Multi-course LMS

The LMS hosts several courses side by side. The original **Blockchain Academy** is unchanged
(its modules still come from the `MODULES` array in `js/course.js`, content in `module-*/content/`,
and learners' saved progress keeps its original `bc_*` localStorage keys). Every other course is
data: a folder `courses/<slug>/` plus an entry in `courses.json`.

## Adding a course (MIT OCW course repos)

```bash
# in ocw-course-builder
ocwforge export-lms --repo ../mit-15s12-blockchain-and-money --lms ../vibe-coding-blockchain --slug mit-15s12
# in this repo
python3 scripts/register-course.py mit-15s12 --icon 🪙   # adds/updates the entry in courses.json
```

`export-lms` writes `courses/<slug>/course.json` and `courses/<slug>/module-XX/content/*`.
`register-course.py` adds the picker entry (`--unlisted` keeps it reachable only by URL).
With more than one listed course, `index.html` shows a course picker; `index.html?course=<slug>`
opens one course and `module.html?course=<slug>&id=N` one module. Without `?course=` the
links behave exactly as before (original course).

## Files per module (`courses/<slug>/module-XX/content/`)

| File | Used for |
|---|---|
| `lesson.md` | Lesson tab. `<!-- lms:youtube ID -->` + thumbnail link → click-to-load player (youtube-nocookie); `[mm:ss](…watch?v=ID&t=NNs)` links seek that player. Supports tables, Mermaid code fences, LaTeX (`$…$`, `$$…$$`, pandoc rules so `$41 … $66` stays text) and `> [!NOTE]` / `[!TIP]` / `[!WARNING]` callouts |
| `study-guide.md` | Study guide tab (same markdown features) |
| `quiz.md` | Quiz tab. Accepts the legacy format (`- [x]` options) **and** the finalized format (all options `- [ ]`, answers in a `## Answer key` `<details>` block). Short-answer questions (`## Question N (Short answer)`) are self-graded against the model answer and rubric; MCQ explanations show after answering |
| `flashcards.md`, `mind-map.json` | unchanged formats (`label` is accepted when `name` is missing) |
| `lecture-notes.md` | shown under the **MIT Lectures** tab, below the players listed in `course.json` (`lectures[]`) |
| `slides-outline.md` | in-browser slide preview on the Slides tab (speaker notes included) |
| `slides.pptx`, `explainer-video.mp4`, `audio-overview.mp3`, `infographic.png` | media; missing files show "not available yet" |

If `course.json.media_base_url` is set, media is loaded from `<media_base_url>/<module-XX>/<file>`
(e.g. a Cloudflare R2 bucket) instead of the repo.

## Progress keys

`bc_<key>` for the original course (unchanged), `bc_<slug>:<key>` for the others
(`quiz_1`, `sm2_1`, `notes_1`, `last_visited` …). The study streak (`bc_streak_*`) is shared.
The optional backend is **not** changed: its tables have no course dimension yet
(`Progress.moduleId` is an Int), so server-side progress for the new courses needs a `courseId`
column before the backend is switched on.

## Licence notice

Courses whose `course.json` has a `license` show an attribution + licence notice in the footer
of the course and module pages (MIT OCW content is CC BY-NC-SA 4.0: non-commercial only).

## Caching

`sw.js` cache name is bumped to `v2` so existing learners drop the old cache-first copies of
the JS. `courses.json` and `course.json` are fetched network-first, and large media
(`mp4/mp3/pptx`) is never cached. The Caddyfile marks both JSON files `no-cache`
(other `*.json`/`*.js` stay `immutable`, as before).
