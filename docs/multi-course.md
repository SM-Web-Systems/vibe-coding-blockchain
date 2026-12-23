# Multi-course LMS

The LMS hosts several courses side by side. The original **Blockchain Academy** is unchanged
(its modules still come from the `MODULES` array in `js/course.js`, content in `module-*/content/`,
and learners' saved progress keeps its original `bc_*` localStorage keys). Every other course is
data: a folder `courses/<slug>/` plus an entry in `courses.json`.

## Adding a course (MIT OCW course repos)

```bash
# in ocw-course-builder (0.8.1 or later)
ocwforge export-lms ../mit-15s12-blockchain-and-money --lms ../vibe-coding-blockchain --slug mit-15s12
```

This writes `courses/<slug>/course.json` and `courses/<slug>/module-XX/content/*`, and adds or updates
the course in `courses.json`. Modules without a lesson are left out until they are written.
To hide a course from the picker or change its icon, run this in the LMS repo:

```bash
python3 scripts/register-course.py mit-15s12 --unlisted --icon 🪙
```

With more than one listed course, `index.html` shows a course picker; `index.html?course=<slug>`
opens one course and `module.html?course=<slug>&id=N` one module. Without `?course=` the
links behave exactly as before (original course).

## Files per module (`courses/<slug>/module-XX/content/`)

| File | Used for |
|---|---|
| `lesson.md` | Lesson tab. `<!-- lms:youtube ID -->` + thumbnail link → click-to-load player (youtube-nocookie); `[mm:ss](…watch?v=ID&t=NNs)` links seek that player. Supports tables, Mermaid code fences, LaTeX (`$…$`, `$$…$$`, pandoc rules so `$41 … $66` stays text) and `> [!NOTE]` / `[!TIP]` / `[!WARNING]` callouts |
| `study-guide.md` | Study guide tab (same markdown features) |
| `quiz.md` | Quiz tab. Accepts the legacy format (`- [x]` options) **and** the finalized format (all options `- [ ]`, answers in a `## Answer key` `<details>` block). Short-answer questions (`## Question N (Short answer)`) are self-graded against the model answer and rubric; MCQ explanations show after answering |
| `project.md` | optional: a **Project** tab appears in modules that have it |
| `flashcards.md`, `mind-map.json` | unchanged formats (`label` is accepted when `name` is missing) |
| `lecture-notes.md` | shown under the **MIT Lectures** tab, below the players listed in `course.json` (`lectures[]`) |
| `slides-outline.md` | in-browser slide preview on the Slides tab (speaker notes included) |
| `slides.pptx`, `explainer-video.mp4`, `audio-overview.mp3`, `infographic.png` | media; tabs whose files are missing are hidden |

If `course.json.media_base_url` is set, media is loaded from `<media_base_url>/<module-XX>/<file>`
(e.g. a Cloudflare R2 bucket) instead of the repo.

## Progress keys

`bc_<key>` for the original course (unchanged), `bc_<slug>:<key>` for the others
(`quiz_1`, `sm2_1`, `notes_1`, `last_visited` …). The study streak (`bc_streak_*`) is shared.
The optional backend is **not** changed: its tables have no course dimension yet
(`Progress.moduleId` is an Int), so server-side progress for the new courses needs a `courseId`
column before the backend is switched on.

## Licence notice

The footer follows `content_license.mode` in `course.json`:

| Mode | Footer |
|---|---|
| `owned` | the course's own copyright line (`content_license.notice`, else "© 2026 <owner>. All rights reserved."); MIT is mentioned nowhere on the course's pages |
| `cc-adapt` (default) | based on MIT OpenCourseWare, CC BY-NC-SA 4.0, non-commercial |
| `link-only` | original text that links to MIT material |
| `mit-adapt` | based on MIT-licensed material |

A `?course=` that doesn't exist shows "Course not found". A course that was exported but not yet
registered opens by URL and is missing from the picker only.

Quiz and flashcard text may hold code blocks, inline code, pictures and LaTeX. Links such as
`[quiz](quiz.md)` in a lesson open the matching tab.

## Caching

`sw.js` cache name is bumped to `v2` so existing learners drop the old cache-first copies of
the JS. `courses.json` and `course.json` are fetched network-first, and large media
(`mp4/mp3/pptx`) is never cached. The Caddyfile marks both JSON files `no-cache`
(other `*.json`/`*.js` stay `immutable`, as before).
