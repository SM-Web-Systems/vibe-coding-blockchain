# Professional LMS Upgrade Plan
## Vibecode Blockchain Course

> **Current state:** Pure static HTML/CSS/JS SPA, localStorage-only progress, ~455MB on disk, no backend.
> **Goal:** Production-grade LMS with auth, progress persistence, analytics, scalable media delivery, and content management.
> **Hosting model:** Fully self-hosted on your own VPS (e.g. Linode). No third-party SaaS platforms required. You own the data, the infrastructure, and the costs.

---

## Table of Contents

1. [Architecture Decision](#1-architecture-decision)
2. [Backend & API](#2-backend--api)
3. [Authentication & User Management](#3-authentication--user-management)
4. [Database Schema](#4-database-schema)
5. [Media Infrastructure](#5-media-infrastructure)
6. [Frontend Upgrade](#6-frontend-upgrade)
7. [Content Management System](#7-content-management-system)
8. [Analytics & Reporting](#8-analytics--reporting)
9. [Accessibility](#9-accessibility)
10. [Search](#10-search)
11. [Monetisation](#11-monetisation)
12. [DevOps & Deployment](#12-devops--deployment)
13. [Phased Roadmap](#13-phased-roadmap)
14. [Technology Choices](#14-technology-choices)
15. [Effort Estimates](#15-effort-estimates)
16. [Learning Effectiveness Features](#16-learning-effectiveness-features)

---

## 1. Architecture Decision

### Current Architecture
```
Browser
  └── Static files (HTML/CSS/JS/MD/MP3/MP4/PNG)
        └── localStorage (progress only)
```

### Target Architecture (Self-Hosted)
```
Browser (React/Vite SPA)
  └── Nginx (reverse proxy, TLS termination, static file serving)
        └── API Layer (Node.js/Express or Python FastAPI)
              ├── Auth Service (JWT + refresh tokens — custom or Authentik)
              ├── Progress API (CRUD for user progress)
              ├── Analytics API (events → aggregate reports)
              ├── Content API (module metadata, search)
              └── Admin API (CMS operations)
        └── PostgreSQL (self-hosted, same VPS or dedicated)
        └── MinIO (self-hosted S3-compatible — MP3, MP4, PNG, PPTX)
        └── Meilisearch (self-hosted search engine)
        └── PostHog (self-hosted analytics — Docker)
        └── Postal or Stalwart (self-hosted SMTP)

All services run as Docker containers, orchestrated with Docker Compose.
```

### Key Principle
Keep the content layer (markdown, mind-map JSON) unchanged — only add services around it. The existing `module.html` + `course.js` architecture can evolve incrementally rather than being rewritten all at once.

---

## 2. Backend & API

### Recommended Stack
**Node.js + Express + TypeScript** or **Python + FastAPI**

Both are good choices. FastAPI is recommended if you plan to add AI features (notebooklm generation pipeline, quiz generation from source docs). Node.js is better if you want to keep the tech stack uniform with the React frontend.

### API Endpoints Required

#### Auth
```
POST   /api/auth/register          — email + password signup
POST   /api/auth/login             — returns JWT + refresh token
POST   /api/auth/refresh           — exchange refresh token for new JWT
POST   /api/auth/logout            — invalidate refresh token
POST   /api/auth/reset-password    — email reset flow
GET    /api/auth/me                — current user profile
```

#### Progress
```
GET    /api/progress               — all progress for current user
GET    /api/progress/:moduleId     — progress for one module
PUT    /api/progress/:moduleId     — upsert progress record
POST   /api/progress/:moduleId/quiz-score   — record quiz attempt
POST   /api/progress/:moduleId/complete     — mark module complete
```

#### Content
```
GET    /api/modules                — list all modules (with user completion status)
GET    /api/modules/:id            — single module metadata
GET    /api/search?q=              — full-text search across all lessons
```

#### Analytics (admin only)
```
GET    /api/admin/analytics/overview     — total users, completion rates
GET    /api/admin/analytics/modules      — per-module engagement stats
GET    /api/admin/analytics/quiz-scores  — score distributions
GET    /api/admin/users                  — user list with progress
```

#### Content Management (admin only)
```
GET    /api/admin/modules                — list all modules
POST   /api/admin/modules               — create new module
PUT    /api/admin/modules/:id           — update module metadata
POST   /api/admin/modules/:id/content   — upload content file (MD, MP3, MP4, PNG)
DELETE /api/admin/modules/:id/content/:type — remove a content file
POST   /api/admin/modules/:id/regenerate — trigger NotebookLM pipeline
```

#### Certificates
```
GET    /api/certificates/:userId        — list user's earned certificates
POST   /api/certificates/generate       — generate PDF certificate on course completion
```

---

## 3. Authentication & User Management

### What to Build

#### Option A: Roll Your Own (JWT) — Recommended for Self-Hosting
- Store hashed passwords (bcrypt) in PostgreSQL
- Issue short-lived JWTs (15min) + long-lived refresh tokens (30 days) stored in HttpOnly cookies
- Email verification on signup via your self-hosted SMTP
- Password reset via time-limited tokens
- Full control, no external dependency, no per-user costs

```javascript
// Auth middleware — validate JWT on every protected route
import jwt from 'jsonwebtoken';

export function requireAuth(req, res, next) {
  const token = req.cookies.access_token;
  if (!token) return res.status(401).json({ error: 'Unauthorised' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Token expired' });
  }
}
```

#### Option B: Self-Hosted Identity Provider
**Authentik** (open source, Docker-native) — handles:
- Email/password + Google/GitHub OAuth
- MFA (TOTP)
- Session management, user management dashboard
- LDAP/SAML for enterprise SSO later
- Runs as a Docker container alongside the rest of the stack

```yaml
# docker-compose snippet
authentik:
  image: ghcr.io/goauthentik/server:latest
  ports:
    - "9000:9000"
  environment:
    AUTHENTIK_SECRET_KEY: ${AUTHENTIK_SECRET_KEY}
    AUTHENTIK_POSTGRESQL__HOST: postgres
    AUTHENTIK_EMAIL__HOST: ${SMTP_HOST}
```

**Recommendation:** Option A (custom JWT) for simplest setup. Upgrade to Authentik if you later need OAuth login or enterprise SSO.

### User Roles

```
student    — default; can view purchased/free modules, track own progress
instructor — can view analytics for their modules, upload content
admin      — full access: all modules, all users, analytics, billing
```

### Social Login
Add Google OAuth at minimum — reduces signup friction significantly for a tech course.

### Profile Fields
```
id, email, name, avatar_url, role,
created_at, last_active_at,
subscription_tier (free | pro | enterprise),
github_username (optional — for portfolio badge)
```

---

## 4. Database Schema

### PostgreSQL Schema

```sql
-- Users (or managed by Auth provider)
CREATE TABLE users (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email        TEXT UNIQUE NOT NULL,
  name         TEXT,
  avatar_url   TEXT,
  role         TEXT DEFAULT 'student',  -- student | instructor | admin
  created_at   TIMESTAMPTZ DEFAULT NOW(),
  last_active  TIMESTAMPTZ
);

-- Modules (mirrors course.js MODULES array, source of truth)
CREATE TABLE modules (
  id           SERIAL PRIMARY KEY,       -- matches course.js id
  dir          TEXT UNIQUE NOT NULL,     -- e.g. 'module-stellar-1'
  title        TEXT NOT NULL,
  subtitle     TEXT,
  icon         TEXT,
  color        TEXT,
  duration_min INTEGER,
  sort_order   INTEGER,
  is_free      BOOLEAN DEFAULT FALSE,    -- free preview or paid
  is_published BOOLEAN DEFAULT TRUE,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- User progress per module
CREATE TABLE progress (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID REFERENCES users(id) ON DELETE CASCADE,
  module_id        INTEGER REFERENCES modules(id),
  completed_at     TIMESTAMPTZ,           -- null = not complete
  lesson_read      BOOLEAN DEFAULT FALSE,
  video_watched    BOOLEAN DEFAULT FALSE,
  audio_listened   BOOLEAN DEFAULT FALSE,
  quiz_completed   BOOLEAN DEFAULT FALSE,
  quiz_best_score  INTEGER,               -- 0-100
  flashcards_done  INTEGER DEFAULT 0,     -- count mastered
  study_guide_read BOOLEAN DEFAULT FALSE,
  last_tab         TEXT,                  -- last active tab (for resume)
  time_spent_sec   INTEGER DEFAULT 0,
  updated_at       TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, module_id)
);

-- Quiz attempts (history, not just best score)
CREATE TABLE quiz_attempts (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID REFERENCES users(id) ON DELETE CASCADE,
  module_id    INTEGER REFERENCES modules(id),
  score        INTEGER NOT NULL,          -- 0-100
  answers      JSONB,                     -- [{question_idx, selected, correct}]
  duration_sec INTEGER,
  attempted_at TIMESTAMPTZ DEFAULT NOW()
);

-- Analytics events (append-only log)
CREATE TABLE events (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID REFERENCES users(id) ON DELETE SET NULL,
  event_type   TEXT NOT NULL,             -- 'tab_view', 'video_play', 'quiz_start', etc.
  module_id    INTEGER,
  payload      JSONB,                     -- flexible extra data
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- Certificates
CREATE TABLE certificates (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        UUID REFERENCES users(id) ON DELETE CASCADE,
  certificate_type TEXT,                  -- 'stellar' | 'full_course'
  issued_at      TIMESTAMPTZ DEFAULT NOW(),
  pdf_url        TEXT,
  verification_code TEXT UNIQUE
);

-- Enrollments (for paid tiers)
CREATE TABLE enrollments (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID REFERENCES users(id) ON DELETE CASCADE,
  module_ids   INTEGER[],                 -- null = all modules (full course)
  stripe_session_id TEXT,
  started_at   TIMESTAMPTZ DEFAULT NOW(),
  expires_at   TIMESTAMPTZ               -- null = lifetime
);
```

---

## 5. Media Infrastructure

### The Problem
Current setup serves 40MB MP4 files and 40MB MP3 files directly as static files. On a self-hosted VPS this works fine at low traffic, but video seeking requires proper HTTP range request support and large concurrent loads will saturate the server's bandwidth.

### Solution: Nginx + MinIO (Self-Hosted Object Storage)

**Step 1: Run MinIO alongside your app**

MinIO is an S3-compatible object storage server that runs in a single Docker container. Upload all media to it once; it handles range requests, presigned URLs, and bucket policies natively.

```yaml
# docker-compose.yml
minio:
  image: minio/minio:latest
  ports:
    - "9001:9001"   # admin console
  volumes:
    - ./minio-data:/data
  environment:
    MINIO_ROOT_USER: ${MINIO_ROOT_USER}
    MINIO_ROOT_PASSWORD: ${MINIO_ROOT_PASSWORD}
  command: server /data --console-address ":9001"
```

Upload existing media:
```bash
# Install MinIO client
brew install minio/stable/mc

# Configure
mc alias set local http://localhost:9000 $MINIO_ROOT_USER $MINIO_ROOT_PASSWORD

# Create bucket and upload
mc mb local/course-media
mc cp --recursive blockchain-course/module-stellar-1/content/audio-overview.mp3 \
      local/course-media/module-stellar-1/
```

**Step 2: Nginx serves media with range requests**

Configure Nginx to proxy MinIO for media and serve static files directly:

```nginx
server {
    listen 443 ssl;
    server_name yourdomain.com;

    # Static course files
    root /var/www/blockchain-course;
    index index.html;

    # Media — proxy to MinIO with range request support
    location /media/ {
        proxy_pass http://minio:9000/course-media/;
        proxy_set_header Host $host;
        proxy_set_header Range $http_range;
        add_header Accept-Ranges bytes;
        # Cache media files aggressively at the browser
        add_header Cache-Control "public, max-age=604800, immutable";
    }

    # API — proxy to Node.js backend
    location /api/ {
        proxy_pass http://backend:3000;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

**Step 3: Transcode video with FFmpeg**

Run once on your VPS to ensure broad compatibility:
```bash
ffmpeg -i input.mp4 \
  -c:v libx264 -preset slow -crf 22 \
  -c:a aac -b:a 128k \
  -movflags +faststart \        # enables streaming before full download
  output.mp4
```

`-movflags +faststart` is critical — it moves the MP4 metadata to the front of the file so browsers can start playback immediately without downloading the whole file.

**Step 4: Protect premium content with presigned URLs**

For paid modules, generate short-lived URLs from your backend:
```javascript
import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const s3 = new S3Client({
  endpoint: 'http://minio:9000',
  region: 'us-east-1',           // MinIO ignores region but SDK requires it
  credentials: {
    accessKeyId: process.env.MINIO_ACCESS_KEY,
    secretAccessKey: process.env.MINIO_SECRET_KEY,
  },
  forcePathStyle: true,           // required for MinIO
});

export async function getMediaUrl(moduleDir, filename) {
  const command = new GetObjectCommand({
    Bucket: 'course-media',
    Key: `${moduleDir}/${filename}`,
  });
  return getSignedUrl(s3, command, { expiresIn: 14400 }); // 4 hours
}
```

### Storage Cost (Self-Hosted)
- MinIO storage cost = VPS disk cost only (typically $0.10/GB/month on Linode)
- Current media: ~455 MB = ~$0.05/month additional disk cost
- Bandwidth: included in your VPS plan (Linode: 1–5 TB/month)

---

## 6. Frontend Upgrade

### Recommended Approach: Incremental Enhancement
The current vanilla JS architecture works fine. A full React rewrite is optional — consider the cost vs. benefit carefully. The biggest wins come from the **backend integration**, not the frontend framework.

### Priority 1: Replace localStorage with API calls

Current `saveProgress()` / `loadProgress()` in `course.js`:
```javascript
// Current
function saveProgress(key, val) {
  localStorage.setItem('bc_' + key, JSON.stringify(val));
}

// Replace with API calls
async function saveProgress(moduleId, updates) {
  if (!currentUser) return;  // not logged in — keep in localStorage as fallback
  await fetch('/api/progress/' + moduleId, {
    method: 'PUT',
    headers: { 'Authorization': 'Bearer ' + getToken(), 'Content-Type': 'application/json' },
    body: JSON.stringify(updates)
  });
}
```

### Priority 2: Add User Menu to Navigation

Add to the `<nav>` in both `index.html` and `module.html`:
```html
<div class="nav-user">
  <!-- If logged out -->
  <a href="/login.html" class="btn-secondary">Log in</a>
  <a href="/signup.html" class="btn-primary">Sign up free</a>

  <!-- If logged in -->
  <div class="user-avatar" data-initials="DB">
    <div class="user-dropdown">
      <a href="/dashboard.html">My Dashboard</a>
      <a href="/certificates.html">Certificates</a>
      <button id="logout-btn">Log out</button>
    </div>
  </div>
</div>
```

### Priority 3: Add a Dashboard Page

New page `dashboard.html` showing:
- Overall course progress (% complete across all modules)
- Per-module progress bars
- Quiz scores history
- Certificates earned
- Continue where you left off (most recent incomplete module)

### Priority 4: Module Lock/Unlock UI

For paid modules, replace the "Start Module" button with a lock icon and paywall prompt if not enrolled.

### Priority 5: Full React Rewrite (Optional — Phase 2)

If you want a modern component architecture, rewrite using:
- **React + Vite** (same stack as the dApp in Module 6)
- **React Router** for module navigation
- **TanStack Query** for data fetching + caching
- **Zustand** for lightweight global state (user, progress)
- **Tailwind CSS** (keep existing dark theme, just implement in Tailwind)

This enables:
- Component reuse across pages
- Optimistic UI updates
- Proper code splitting
- SSR with Next.js if needed for SEO

---

## 7. Content Management System

### Minimum Viable CMS

A basic admin panel (can be built as a separate `/admin` route) with:

#### Module Manager
- List all modules with status (published/draft, % content complete)
- Edit module metadata (title, subtitle, icon, color, duration, order)
- Toggle published/draft
- Upload content files per type (drag-and-drop MD, MP3, MP4, PNG, PPTX)
- Trigger NotebookLM regeneration (run the notebooklm-py pipeline)

#### Content Editor
- Monaco editor (VSCode's editor in browser) for editing markdown files in-browser
- Preview markdown as rendered lesson
- Quiz editor: visual form to add/edit/delete questions
- Flashcard editor: visual card-by-card editor

#### Media Manager
- View uploaded media files per module
- Shows file size, upload date, CDN URL
- Replace/delete media

### NotebookLM Pipeline Integration

Add an admin button "Regenerate AI Content" that triggers the existing pipeline:

```python
# Background job (Celery or a simple queue)
async def regenerate_module(module_id: str, notebook_id: str):
    # 1. Run notebooklm generate for each artifact type
    # 2. Download artifacts to temp storage
    # 3. Run LaTeX cleanup
    # 4. Upload to R2/S3
    # 5. Update module metadata in DB
    # 6. Notify admin via email
    pass
```

### Recommended Tool: Directus (Self-Hosted)

Rather than building a CMS from scratch, self-host **Directus** (open source, MIT licence):
- PostgreSQL-backed, REST + GraphQL API auto-generated from your schema
- File upload to MinIO (S3-compatible) built in
- Role-based access control
- Web-based content editor
- Webhooks to trigger NotebookLM regeneration pipeline
- Runs as a Docker container — zero licence cost

```yaml
# docker-compose.yml
directus:
  image: directus/directus:latest
  ports:
    - "8055:8055"
  environment:
    DB_CLIENT: pg
    DB_HOST: postgres
    DB_DATABASE: lms
    DB_USER: ${DB_USER}
    DB_PASSWORD: ${DB_PASSWORD}
    STORAGE_DRIVER: s3
    STORAGE_S3_ENDPOINT: http://minio:9000
    STORAGE_S3_BUCKET: course-media
    STORAGE_S3_ACCESS_KEY_ID: ${MINIO_ACCESS_KEY}
    STORAGE_S3_SECRET_ACCESS_KEY: ${MINIO_SECRET_KEY}
```

---

## 8. Analytics & Reporting

### Events to Track

Fire these to the `/api/events` endpoint (or directly to an analytics service):

| Event | Properties |
|-------|------------|
| `page_view` | module_id, tab |
| `video_play` | module_id, timestamp, duration |
| `video_complete` | module_id, percentage_watched |
| `audio_play` | module_id |
| `audio_complete` | module_id |
| `quiz_start` | module_id |
| `quiz_complete` | module_id, score, duration_sec |
| `quiz_question_answered` | module_id, question_idx, correct |
| `flashcard_flip` | module_id, card_idx |
| `flashcard_mastered` | module_id, card_idx |
| `module_complete` | module_id |
| `course_complete` | — |
| `certificate_generated` | certificate_type |
| `signup` | source (organic, referral) |
| `login` | — |

### Analytics Dashboard (Admin)

Show:
- **Overview:** Total users, active this week, course completion rate, average quiz score
- **Funnel:** Signup → Start course → Complete module 1 → Complete Stellar track
- **Per-module:** Views, completion rate, avg quiz score, avg time spent
- **Quiz insights:** Per-question pass rate (identify confusing questions)
- **Retention:** Day 1, 7, 30 return rates

### Self-Hosted Analytics Options

| Tool | What it gives you | Self-host effort |
|------|------------------|-----------------|
| **PostHog** | Full event tracking, funnels, session replay, feature flags | Medium — Docker Compose, needs 2GB+ RAM |
| **Plausible** | Privacy-friendly page view analytics, no cookies | Easy — single Docker container |
| **Umami** | Lightweight alternative to Plausible, open source | Very easy — Node.js + PostgreSQL |
| **Matomo** | Full Google Analytics replacement | Medium — PHP/MySQL stack |

**Recommendation for self-hosting:** Start with **Umami** (lightest resource footprint, PostgreSQL — reuses your existing DB):

```yaml
# docker-compose.yml
umami:
  image: ghcr.io/umami-software/umami:postgresql-latest
  ports:
    - "3001:3000"
  environment:
    DATABASE_URL: postgresql://${DB_USER}:${DB_PASSWORD}@postgres:5432/umami
    DATABASE_TYPE: postgresql
    APP_SECRET: ${UMAMI_SECRET}
```

Upgrade to **PostHog** (self-hosted) when you need per-event granularity and session replay — but note it needs a dedicated VM with 4GB+ RAM.

---

## 9. Accessibility

### Current Issues to Fix

1. **Keyboard navigation for flashcards:** 3D flip animation is mouse-only — add `Space` / `Enter` to flip, arrow keys to advance.

2. **Quiz keyboard support:** Allow keyboard number selection (1-4 for options A-D).

3. **Mind map D3 zoom:** Add keyboard zoom in/out (+ and - keys), focus trap for screen readers.

4. **Skip to content link:** Add `<a href="#main-content" class="skip-link">Skip to content</a>` at top of page.

5. **ARIA labels on icon-only buttons:** Zoom buttons, download buttons need `aria-label`.

6. **Focus indicators:** Ensure `:focus-visible` styles are visible (not just `:focus`) — check all interactive elements.

7. **Alt text for infographics:** Static PNG infographics have no alt text — add descriptive alt or a separate text description panel.

8. **Video captions:** Generated MP4 videos from NotebookLM have no captions. Either:
   - Auto-generate with **Whisper** (OpenAI, free local model) → VTT caption files
   - Add `<track kind="captions" src="module.vtt">` to video element

9. **Color contrast:** Check WCAG AA (4.5:1 for body text) — the muted text colors (`--text3`) may not meet this threshold.

10. **Semantic HTML:** Replace `<div class="tab">` with `<button role="tab">` and proper `aria-selected`, `aria-controls` ARIA pattern.

### Target Standard
WCAG 2.1 Level AA — minimum for commercial LMS products.

---

## 10. Search

### What to Search
- Lesson markdown content (all 15 modules × ~10KB = ~150KB of text)
- Quiz questions
- Flashcard Q&A pairs
- Glossary terms
- Module titles and subtitles

### Implementation Options

**Option A: Client-side (simple, no backend needed)**
Use **Fuse.js** — lightweight fuzzy search library:
```javascript
// Pre-index all content at build time into a JSON file
const index = await fetch('/search-index.json');
const fuse = new Fuse(index, { keys: ['content', 'module', 'type'], threshold: 0.3 });
const results = fuse.search('Soroban require_auth');
```

Build script generates `search-index.json` from all markdown files at deploy time.

**Option B: Server-side (scalable, better relevance)**
**Meilisearch** — open source, self-hostable, Algolia-like:
```bash
docker run -d -p 7700:7700 getmeili/meilisearch
```
- Index all content server-side
- Instant search API with typo tolerance
- Highlight matching text
- Filter by module, content type

**Recommendation:** Start with Fuse.js (zero backend needed), migrate to Meilisearch when you exceed ~50 modules.

### Search UI
Add a search bar to the index.html hero and module.html nav:
- Keyboard shortcut `Cmd+K` / `Ctrl+K` — opens search modal
- Results grouped by module and content type (Lesson, Quiz, Flashcard)
- Click result → navigate to that module + highlight the matching section

---

## 11. Monetisation

### Pricing Models

**Option A: Free + Paid Course Bundle**
- Modules 1-3 free (hooks, demonstrates value)
- Full Stellar track ($49–$99 one-time)
- Completion certificate included

**Option B: Subscription**
- Free: First module of each track
- Pro ($15/month or $99/year): All content, certificates
- Team ($29/seat/month): Progress dashboards for managers, bulk seats

**Option C: Employer-Sponsored**
- Companies pay for team access
- Manager dashboard shows employee progress
- Custom branding option

### Stripe Integration

```javascript
// Checkout flow
const session = await stripe.checkout.sessions.create({
  payment_method_types: ['card'],
  line_items: [{ price: STELLAR_TRACK_PRICE_ID, quantity: 1 }],
  mode: 'payment',  // or 'subscription'
  success_url: `${BASE_URL}/enroll-success?session_id={CHECKOUT_SESSION_ID}`,
  cancel_url: `${BASE_URL}/pricing`,
  customer_email: user.email
});
```

On `checkout.session.completed` webhook: create enrollment record in DB, unlock modules.

### Completion Certificates

On full Stellar track completion (all 8 modules, all quizzes passed):
- Generate PDF certificate with:
  - Student name
  - Course name + module list
  - Completion date
  - Unique verification code (QR code linking to public verification page)
- Email to student
- Display in dashboard with shareable LinkedIn badge link

**Tools:** `pdf-lib` (Node.js) or `reportlab` (Python) for PDF generation.

---

## 12. DevOps & Deployment

### Self-Hosted Infrastructure on a Single VPS

All services run as Docker containers on your server, managed with Docker Compose.

```
┌─────────────────────────────────────────────────┐
│  Your VPS (Linode/Hetzner/DigitalOcean)         │
│                                                  │
│  ┌──────────┐  ← DNS + TLS via Caddy or Nginx   │
│  │  Caddy   │    (auto HTTPS with Let's Encrypt) │
│  └────┬─────┘                                    │
│       │                                          │
│  ┌────▼──────┐  ┌──────────┐  ┌───────────────┐ │
│  │  Backend  │  │   MinIO  │  │  Meilisearch  │ │
│  │  Node.js  │  │  (media) │  │   (search)    │ │
│  └────┬──────┘  └──────────┘  └───────────────┘ │
│       │                                          │
│  ┌────▼──────┐  ┌──────────┐  ┌───────────────┐ │
│  │PostgreSQL │  │  Umami   │  │  Postal/SMTP  │ │
│  │    DB     │  │(analytics│  │   (email)     │ │
│  └───────────┘  └──────────┘  └───────────────┘ │
│                                                  │
│  Static course files served by Caddy/Nginx       │
└─────────────────────────────────────────────────┘
```

### docker-compose.yml (Complete Stack)

```yaml
version: '3.8'

services:
  caddy:
    image: caddy:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile
      - ./blockchain-course:/var/www/course:ro
      - caddy_data:/data
    depends_on: [backend]

  backend:
    build: ./backend
    restart: unless-stopped
    environment:
      DATABASE_URL: postgresql://${DB_USER}:${DB_PASSWORD}@postgres:5432/lms
      JWT_SECRET: ${JWT_SECRET}
      REFRESH_TOKEN_SECRET: ${REFRESH_TOKEN_SECRET}
      MINIO_ENDPOINT: minio
      MINIO_PORT: 9000
      MINIO_ACCESS_KEY: ${MINIO_ACCESS_KEY}
      MINIO_SECRET_KEY: ${MINIO_SECRET_KEY}
      SMTP_HOST: postal
      SMTP_PORT: 25
      STRIPE_SECRET_KEY: ${STRIPE_SECRET_KEY}
    depends_on: [postgres, minio]

  postgres:
    image: postgres:16-alpine
    restart: unless-stopped
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      POSTGRES_DB: lms
      POSTGRES_USER: ${DB_USER}
      POSTGRES_PASSWORD: ${DB_PASSWORD}

  minio:
    image: minio/minio:latest
    restart: unless-stopped
    volumes:
      - minio_data:/data
    environment:
      MINIO_ROOT_USER: ${MINIO_ACCESS_KEY}
      MINIO_ROOT_PASSWORD: ${MINIO_SECRET_KEY}
    command: server /data --console-address ":9001"

  meilisearch:
    image: getmeili/meilisearch:latest
    restart: unless-stopped
    volumes:
      - meili_data:/meili_data
    environment:
      MEILI_MASTER_KEY: ${MEILI_MASTER_KEY}

  umami:
    image: ghcr.io/umami-software/umami:postgresql-latest
    restart: unless-stopped
    environment:
      DATABASE_URL: postgresql://${DB_USER}:${DB_PASSWORD}@postgres:5432/umami
      APP_SECRET: ${UMAMI_SECRET}
    depends_on: [postgres]

  directus:
    image: directus/directus:latest
    restart: unless-stopped
    environment:
      DB_CLIENT: pg
      DB_HOST: postgres
      DB_DATABASE: lms
      DB_USER: ${DB_USER}
      DB_PASSWORD: ${DB_PASSWORD}
      STORAGE_DRIVER: s3
      STORAGE_S3_ENDPOINT: http://minio:9000
      STORAGE_S3_BUCKET: course-media
    depends_on: [postgres, minio]

volumes:
  postgres_data:
  minio_data:
  meili_data:
  caddy_data:
```

### Caddyfile (TLS + Routing)

```
yourdomain.com {
    # Serve static course files
    root * /var/www/course
    file_server

    # API requests → Node.js backend
    handle /api/* {
        reverse_proxy backend:3000
    }

    # Media requests → MinIO
    handle /media/* {
        rewrite * /course-media{uri}
        reverse_proxy minio:9000
    }

    # Admin CMS → Directus
    handle /cms/* {
        reverse_proxy directus:8055
    }

    # Analytics dashboard
    handle /stats/* {
        reverse_proxy umami:3000
    }

    encode gzip
}
```

Caddy automatically obtains and renews Let's Encrypt TLS certificates — no manual certificate management needed.

### Email: Self-Hosted SMTP

Two options depending on scale:

**Option A: Stalwart Mail Server** (modern, all-in-one, Docker)
```yaml
stalwart:
  image: stalwartlabs/mail-server:latest
  ports:
    - "25:25"    # SMTP
    - "587:587"  # Submission
    - "993:993"  # IMAPS
  volumes:
    - stalwart_data:/opt/stalwart-mail
```

**Option B: Use a transactional relay** (if your VPS blocks port 25)
- **Brevo** (formerly Sendinblue) — 300 emails/day free, SMTP relay
- **Amazon SES** — $0.10/1000 emails
- Configure your backend's SMTP client to use the relay credentials

### VPS Sizing Recommendation

| Users | RAM | CPU | Disk | Estimated cost |
|-------|-----|-----|------|---------------|
| < 500 | 4 GB | 2 vCPU | 80 GB | ~$24/month (Linode) |
| 500–2000 | 8 GB | 4 vCPU | 160 GB | ~$48/month |
| 2000+ | 16 GB | 8 vCPU | 320 GB | ~$96/month |

Start on 4 GB — the full Docker Compose stack (all services above) runs comfortably. Scale up when needed.

### Monthly Cost (Self-Hosted)

| Component | Provider | Monthly Cost |
|-----------|----------|-------------|
| VPS (4GB RAM) | Linode/Hetzner | ~$12–24 |
| Domain | Namecheap/Cloudflare | ~$1 |
| Backups | VPS provider snapshots | ~$2–5 |
| Email relay (optional) | Brevo free tier | $0 |
| Stripe fees | Per transaction only | ~2.9% + $0.30 |
| **Total** | | **~$15–30/month** |

No per-seat costs, no per-MAU costs, no SaaS vendor lock-in.

### CI/CD Pipeline (Deploy to Your VPS)

```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Run tests
        run: npm test

      - name: Build backend
        run: npm run build

      - name: Deploy via SSH
        uses: appleboy/ssh-action@v1
        with:
          host: ${{ secrets.VPS_HOST }}
          username: ${{ secrets.VPS_USER }}
          key: ${{ secrets.VPS_SSH_KEY }}
          script: |
            cd /opt/lms
            git pull origin main
            docker compose pull
            docker compose up -d --build backend
            # Static files are served directly — no build step needed for vanilla JS
```

### Backup Strategy

```bash
# Cron job — runs daily at 2am
0 2 * * * /opt/lms/backup.sh

# backup.sh
#!/bin/bash
DATE=$(date +%Y%m%d)
BACKUP_DIR=/opt/backups/$DATE

mkdir -p $BACKUP_DIR

# PostgreSQL dump
docker exec postgres pg_dump -U $DB_USER lms | gzip > $BACKUP_DIR/lms.sql.gz

# MinIO data (media files)
docker run --rm -v minio_data:/data -v $BACKUP_DIR:/backup \
  alpine tar czf /backup/minio.tar.gz /data

# Keep only last 30 days
find /opt/backups -maxdepth 1 -mtime +30 -exec rm -rf {} \;
```

### Environment Variables Required

```env
# Database
DB_USER=lmsuser
DB_PASSWORD=changeme_strong_password

# Auth
JWT_SECRET=changeme_64_char_random_string
REFRESH_TOKEN_SECRET=changeme_another_64_char_random_string

# MinIO
MINIO_ACCESS_KEY=changeme_access_key
MINIO_SECRET_KEY=changeme_secret_key

# Meilisearch
MEILI_MASTER_KEY=changeme_meili_key

# Analytics
UMAMI_SECRET=changeme_umami_secret

# Stripe (for payments)
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Frontend
VITE_API_URL=https://yourdomain.com/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_...
VITE_UMAMI_WEBSITE_ID=...
VITE_MEILISEARCH_HOST=https://yourdomain.com/search
VITE_MEILISEARCH_KEY=search-only-api-key
```

---

## 13. Phased Roadmap

### Phase 1 — Foundation (4–6 weeks)
*Get it running on your VPS, publicly accessible*

- [ ] Provision VPS (4 GB RAM minimum), configure SSH, firewall
- [ ] Point domain DNS to VPS IP
- [ ] Install Docker + Docker Compose on VPS
- [ ] Clone repo to `/opt/lms`, create `.env` file
- [ ] Start MinIO — upload all MP3/MP4/PNG from existing module content dirs
- [ ] Start Caddy with Caddyfile — verify HTTPS auto-certificate works
- [ ] Start PostgreSQL — run initial schema migrations
- [ ] Build and start Node.js backend API (auth + progress endpoints)
- [ ] Add login/signup pages, user menu to nav
- [ ] Wire `saveProgress()` / `loadProgress()` in course.js to API instead of localStorage
- [ ] Add copy buttons to all code blocks in lessons (pure frontend, 30 min)
- [ ] Add streak tracking (backend + homepage display)
- [ ] Fix duplicate files in module-stellar-4/content/
- [ ] Complete missing media for M5–M8 (retry NotebookLM rate limits)
- [ ] Set up daily PostgreSQL + MinIO backup cron job
- [ ] Set up GitHub Actions deploy-on-push via SSH

**Deliverable:** Publicly accessible course on your own domain, user accounts, progress persisted to PostgreSQL.

---

### Phase 2 — Learning Experience (6–8 weeks)
*Make it feel like a real LMS and actually improve learning outcomes*

**Infrastructure**
- [ ] Dashboard page — progress overview, "Resume here" card, streak display
- [ ] Quiz history — see past attempts, track improvement over time
- [ ] Time tracking — time spent per module stored server-side
- [ ] Video progress tracking — resume from where you paused
- [ ] Keyboard shortcuts for quiz (1-4) and flashcards (Space, →, ←)
- [ ] WCAG 2.1 AA audit and fixes (focus, ARIA, skip link, captions)
- [ ] Search (Fuse.js client-side, Meilisearch when ready)

**Learning Science**
- [ ] Copy button on all code blocks (no backend needed — do in Phase 1)
- [ ] SM-2 spaced repetition algorithm for flashcards
- [ ] "Due today" counter on flashcard tab label
- [ ] Weak area flagging after quiz — link to relevant lesson section
- [ ] Per-question analytics stored in `quiz_question_results` table
- [ ] Add `conceptTag` + `lessonAnchor` to quiz markdown for all 15 modules
- [ ] Prerequisite soft gates with warning banners

**Community & Context**
- [ ] Self-hosted Remark42 discussion — per-module comment threads
- [ ] Per-module notes panel with auto-save + markdown export
- [ ] Module completion gates — must pass quiz (70%) to mark complete

**Vibecoding Challenges** *(the differentiating feature)*
- [ ] Challenge tab (10th tab) added to module.html
- [ ] Challenge verification API endpoints for M8–M15
- [ ] Challenge content written for each Stellar module
- [ ] Challenge completion recorded in progress table
- [ ] Portfolio summary page — list all completed challenges with timestamps

**Deliverable:** Full progress tracking, accessible, searchable, with SM-2 flashcards, vibecoding challenges, and discussion. Meaningfully better learning outcomes than any competitor course.

---

### Phase 3 — Growth (4–6 weeks)
*Make it a business*

- [ ] Stripe checkout — paid Stellar track or full course
- [ ] Enrollment system — lock/unlock modules
- [ ] Completion certificates — PDF generation (pdf-lib) + email via self-hosted SMTP
- [ ] Deploy Umami analytics — add event tracking script to course pages
- [ ] Admin analytics dashboard — completion rates, quiz scores
- [ ] Email sequences — welcome, day 3 nudge, completion congratulations
- [ ] Landing page upgrade — testimonials, pricing, FAQ
- [ ] SEO — meta tags, Open Graph, structured data
- [ ] Referral/affiliate system (optional)

**Deliverable:** Revenue-generating product, all data stays on your server.

---

### Phase 4 — Scale (ongoing)
*Grow the content and audience*

- [ ] Admin CMS panel — manage modules without touching files
- [ ] NotebookLM pipeline automation — generate new module content from source docs via UI
- [ ] HLS video streaming — adaptive bitrate for slow connections
- [ ] Mobile app (React Native) — optional
- [ ] New course tracks (Ethereum, Bitcoin development, etc.)
- [ ] Community features — discussion per module, Discord integration
- [ ] Cohort learning — group enrollments, shared progress
- [ ] Corporate/team accounts — manager dashboard, bulk billing
- [ ] API for white-label embedding

---

## 14. Technology Choices

| Layer | Recommendation | Why |
|-------|---------------|-----|
| Web server / reverse proxy | Caddy | Auto HTTPS via Let's Encrypt, simple config, Docker-native |
| Container orchestration | Docker Compose | Simple, no Kubernetes overhead for a single VPS |
| Frontend framework | React + Vite | Matches Module 6 tech; students learn what the LMS is built with |
| Styling | Tailwind CSS | Faster than hand-written CSS, matches course theme |
| State management | Zustand | Lightweight, no boilerplate |
| Data fetching | TanStack Query | Caching, background refetch, optimistic updates |
| Backend | Node.js + Express + TypeScript | Shared language with frontend, large ecosystem |
| Auth | Custom JWT (bcrypt + HttpOnly cookies) | No third-party dependency, full control |
| Identity provider (optional) | Authentik (self-hosted) | OAuth/SSO if needed later, Docker-native |
| Database | PostgreSQL 16 (self-hosted) | Proven, no licence cost, excellent tooling |
| ORM | Prisma | Type-safe, migrations, excellent TypeScript support |
| Media storage | MinIO (self-hosted, S3-compatible) | Runs on your VPS, S3 API, presigned URLs |
| Video streaming | Nginx/Caddy range requests + FFmpeg transcode | Handles seeking; no third-party streaming cost |
| Search | Fuse.js → Meilisearch (self-hosted) | Start client-side; Meilisearch runs in Docker |
| Analytics | Umami (self-hosted) | Lightweight, PostgreSQL-backed, GDPR-friendly |
| Email | Stalwart or SMTP relay (Brevo free) | Own SMTP or free relay if port 25 blocked |
| Payments | Stripe | No self-hosted alternative; industry standard |
| Certificates | pdf-lib | Pure JS, no dependencies, runs in your backend |
| CI/CD | GitHub Actions + SSH deploy | Free, push-to-deploy to your VPS |
| Backups | Cron + pg_dump + tar + rsync | Simple, reliable, stored on-server + offsite |
| CMS (optional) | Directus (self-hosted) | Docker-native, uses your PostgreSQL + MinIO |

---

## 15. Effort Estimates

These assume one full-stack developer working solo.

| Feature | Effort |
|---------|--------|
| VPS provisioning + Docker Compose stack | 1 day |
| Caddy TLS + Nginx routing config | 0.5 days |
| MinIO setup + media upload script | 1 day |
| PostgreSQL schema + Prisma setup | 1 day |
| Custom JWT auth (register/login/refresh/reset) | 2–3 days |
| Backend API (Node + Express + TypeScript) | 3–5 days |
| Progress API + course.js integration | 2–3 days |
| Dashboard page | 2–3 days |
| Meilisearch setup + search index script | 1 day |
| Umami analytics events | 0.5 days |
| Stripe checkout + enrollment | 3–4 days |
| Certificate PDF generation + email | 2 days |
| Accessibility fixes | 2–3 days |
| GitHub Actions SSH deploy pipeline | 0.5 days |
| Backup cron job | 0.5 days |
| Admin analytics dashboard | 3–5 days |
| Directus CMS setup | 1 day |
| Admin CMS custom panel (from scratch) | 5–8 days |
| Full React rewrite of frontend | 10–15 days |
| Video captioning (Whisper local) | 2–3 days |
| Mobile app (React Native) | 20–30 days |

| Copy buttons on all code blocks | 0.5 days |
| Streak tracking (frontend + backend) | 1–2 days |
| "Resume here" card on homepage | 0.5 days |
| SM-2 spaced repetition for flashcards | 1–2 days |
| Per-question quiz analytics (admin) | 1–2 days |
| Weak area flagging after quiz | 1 day |
| Per-module notes panel | 1 day |
| Prerequisite soft/hard gates | 1 day |
| Remark42 discussion threads (self-hosted) | 1 day |
| PWA service worker + offline lesson cache | 1–2 days |
| Vibecoding challenge framework | 3–4 days |
| Claude Code challenge content (15 modules) | 3–5 days |
| Cohort learning mode | 4–6 days |
| Weekly email digest (streak + nudge) | 1–2 days |

**Phase 1 total: ~3 weeks**
**Phase 1 + 2 total: ~7 weeks**
**Phase 1 + 2 + 3 total: ~12 weeks**
**All effectiveness features: +3–4 weeks on top of Phase 2**

---

## 16. Learning Effectiveness Features

> Online course completion rates average 3–15%. Most LMS features don't address why. This section focuses exclusively on what the research and practice shows actually improves learning outcomes and retention.

---

### 16.1 Retention: Getting Learners to Come Back

#### Streak Tracking

A daily/weekly streak counter is the single most cost-effective retention feature. The psychological principle is **loss aversion** — breaking a streak feels worse than the reward of maintaining it feels good. Duolingo's entire retention strategy is built on this.

**Implementation:**
```javascript
// Backend: POST /api/progress/activity — called whenever any lesson tab is viewed
// Streak logic on the server
async function updateStreak(userId) {
  const user = await db.users.findUnique({ where: { id: userId } });
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();

  if (user.last_activity_date === today) return; // already active today

  const newStreak = user.last_activity_date === yesterday
    ? user.streak_days + 1   // consecutive day — extend streak
    : 1;                      // gap — reset to 1

  await db.users.update({
    where: { id: userId },
    data: { streak_days: newStreak, last_activity_date: today }
  });
}
```

**UI placement:** Persistent in the nav bar — a flame icon + number. On the homepage dashboard, show a streak calendar (GitHub-style heatmap of activity days).

**Database additions:**
```sql
ALTER TABLE users ADD COLUMN streak_days INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN longest_streak INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN last_activity_date DATE;
```

---

#### "Resume Here" Card on Homepage

When a logged-in user lands on the homepage, the first thing they should see is not the module grid — it's a single card: **"Continue: Module 6 — Full-Stack Stellar dApp. You left off at the Quiz tab."**

```javascript
// Homepage: fetch /api/progress?status=in_progress&limit=1
// Returns the most recently active incomplete module
const card = {
  moduleTitle: 'Full-Stack Stellar dApp',
  lastTab: 'quiz',
  percentComplete: 62,
  continueUrl: '/module.html?id=13&tab=quiz'
};
```

Render this above the module grid, full width, with a large "Continue" button. Remove all friction between opening the browser and getting back to learning.

---

#### Weekly Email Digest

A single automated email, sent every Monday morning, containing:
- Current streak + longest streak
- Modules completed this week
- Next recommended module
- One interesting fact from the upcoming lesson (pulled from the lesson markdown)

```javascript
// Cron: every Monday at 8am
// SELECT users with streak > 0 OR last_active < 7 days ago
// For each: build personalised digest, send via SMTP

const emailHtml = `
  <h2>Your week in Vibecode Blockchain</h2>
  <p>🔥 Current streak: <strong>${user.streak_days} days</strong></p>
  <p>✅ Completed this week: ${completedThisWeek.join(', ')}</p>
  <h3>Up next: ${nextModule.title}</h3>
  <p>${nextModule.subtitle}</p>
  <a href="${courseUrl}/module.html?id=${nextModule.id}">Continue learning →</a>
`;
```

For lapsed users (no activity in 7+ days): a gentler "We miss you" email with a streak-restart prompt.

---

### 16.2 Learning Science: Making the Content Actually Stick

#### Spaced Repetition (SM-2 Algorithm) for Flashcards

The current flashcard system has no memory. The **SM-2 algorithm** (the basis of Anki, the most evidence-backed flashcard system ever built) schedules each card based on how confidently you recalled it. Cards you struggle with come back tomorrow; cards you know well disappear for weeks.

**The algorithm** (implement entirely in the frontend, persist card schedules to backend):

```javascript
// SM-2 algorithm
// quality: 0 (blackout) to 5 (perfect recall)
function sm2(card, quality) {
  const MIN_EF = 1.3;

  // Ease factor — how well you know this card
  let ef = card.easeFactor ?? 2.5;
  ef = Math.max(MIN_EF, ef + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));

  // Interval — days until next review
  let interval;
  if (quality < 3) {
    interval = 1; // got it wrong — review tomorrow
  } else if (!card.interval) {
    interval = 1; // first correct answer — review tomorrow
  } else if (card.interval === 1) {
    interval = 6; // second correct — review in 6 days
  } else {
    interval = Math.round(card.interval * ef); // subsequent — multiply by ease
  }

  return {
    interval,       // days until next review
    easeFactor: ef, // updated ease factor
    dueDate: Date.now() + interval * 86400000
  };
}
```

**UI changes to the flashcard tab:**
- After flipping each card, show 4 buttons: **Again** (0), **Hard** (3), **Good** (4), **Easy** (5)
- "Due today" counter in the tab label: `🃏 Flashcards (12 due)`
- Cards not due today are hidden unless user explicitly chooses "Review all"

**Backend additions:**
```sql
CREATE TABLE flashcard_schedules (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID REFERENCES users(id) ON DELETE CASCADE,
  module_id    INTEGER REFERENCES modules(id),
  card_index   INTEGER,
  ease_factor  REAL DEFAULT 2.5,
  interval_days INTEGER DEFAULT 0,
  due_date     TIMESTAMPTZ DEFAULT NOW(),
  review_count INTEGER DEFAULT 0,
  updated_at   TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, module_id, card_index)
);
```

---

#### Weak Area Flagging After Quiz

After a quiz attempt, instead of just showing "You scored 60%", show which concepts were missed and link directly to the relevant section of the lesson:

```javascript
// After quiz completion, map wrong questions to lesson sections
const weakAreas = wrongQuestions.map(q => ({
  question: q.text,
  conceptTag: q.conceptTag,      // e.g. 'soroban-storage-types'
  lessonAnchor: q.lessonAnchor,  // e.g. '#part-5-storage-deep-dive'
  lessonUrl: `module.html?id=${moduleId}&tab=lesson${q.lessonAnchor}`
}));

// Render as a "Review these concepts" panel
// "You missed questions about: Soroban storage types, require_auth() pattern"
// Each item is a link that opens the lesson at the relevant heading
```

This requires adding `conceptTag` and `lessonAnchor` fields to the quiz markdown format:
```markdown
## Question 3
Which storage type auto-expires in Soroban?
<!-- concept: soroban-storage-types | anchor: #part-5-storage-deep-dive -->

- [x] Temporary storage
- [ ] Persistent storage
- [ ] Instance storage
```

The comment is stripped during rendering but parsed by the quiz engine for flagging.

---

#### Per-Question Analytics (Admin Dashboard)

For each question across all quiz attempts, track the pass rate:

```sql
-- View: question difficulty by module
SELECT
  module_id,
  question_index,
  COUNT(*) as attempts,
  SUM(CASE WHEN correct THEN 1 ELSE 0 END)::FLOAT / COUNT(*) as pass_rate
FROM quiz_question_results
GROUP BY module_id, question_index
ORDER BY pass_rate ASC;
```

Admin dashboard surface: a table of every question with its pass rate. Questions below 50% are flagged red — they're either confusingly worded or the lesson doesn't explain the concept well enough. This closes the feedback loop between learner performance and content improvement.

```sql
-- New table required
CREATE TABLE quiz_question_results (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  attempt_id   UUID REFERENCES quiz_attempts(id) ON DELETE CASCADE,
  module_id    INTEGER,
  question_idx INTEGER,
  correct      BOOLEAN,
  selected_idx INTEGER,
  time_taken_sec INTEGER
);
```

---

### 16.3 Code-First Features (Critical for a Coding Course)

#### Copy Button on Every Code Block

Every code snippet in every lesson currently requires manual selection + copy. A single-click copy button is expected by developers and its absence is jarring.

```javascript
// Add to renderMarkdown() in course.js after marked.parse()
function addCopyButtons(container) {
  container.querySelectorAll('pre code').forEach(block => {
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.textContent = 'Copy';
    btn.onclick = async () => {
      await navigator.clipboard.writeText(block.textContent);
      btn.textContent = 'Copied!';
      setTimeout(() => btn.textContent = 'Copy', 2000);
    };
    block.parentElement.style.position = 'relative';
    block.parentElement.appendChild(btn);
  });
}
```

```css
/* styles.css additions */
pre { position: relative; }

.copy-btn {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 4px 10px;
  font-size: 12px;
  background: var(--bg4);
  color: var(--text2);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 4px;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.2s;
}
pre:hover .copy-btn { opacity: 1; }
.copy-btn:hover { color: var(--text); }
```

This is a **30-minute implementation** with outsized impact.

---

#### Vibecoding Challenge Framework

This is the feature that makes this course uniquely valuable. At the end of each Stellar module, instead of just a quiz, learners receive a **structured Claude Code challenge**: a task they must complete by vibecoding, with a way to verify their result.

**Challenge structure per module:**

| Module | Challenge | Verification |
|--------|-----------|-------------|
| M8 — Stellar Foundations | Create a testnet account and fund it with Friendbot | Paste the public key — system checks it's a valid funded testnet account via Horizon API |
| M9 — First Payment | Send 10 XLM to a provided address | Paste the transaction hash — system verifies it on Horizon |
| M10 — Custom Assets | Issue a custom token with your chosen asset code | Paste issuer public key + asset code — system checks trustline exists |
| M11 — DEX | Place a sell offer for your token | Paste the offer ID — system verifies it in the order book |
| M12 — Soroban | Deploy the counter contract to testnet | Paste the contract ID — system calls get() via RPC |
| M13 — Full-Stack dApp | Deploy to a public URL | Paste the URL — system checks it loads and has a Connect button |
| M14 — Security | Run a security audit on provided code + list the issues | Free text — no auto-verify; self-assessed against provided rubric |
| M15 — Capstone | Build and deploy the remittance dApp | Paste the URL + repo link — peer review + auto URL check |

**Verification API endpoint:**
```javascript
// POST /api/challenges/:moduleId/verify
// Learner submits their answer; backend verifies against Horizon/Soroban

router.post('/:moduleId/verify', requireAuth, async (req, res) => {
  const { moduleId } = req.params;
  const { answer } = req.body;

  switch (parseInt(moduleId)) {
    case 8: {
      // Check Horizon: is this a valid funded testnet account?
      const account = await horizon.loadAccount(answer).catch(() => null);
      if (!account) return res.json({ passed: false, feedback: 'Account not found on testnet.' });
      const xlm = account.balances.find(b => b.asset_type === 'native');
      if (parseFloat(xlm.balance) < 9) return res.json({ passed: false, feedback: 'Account found but not funded. Run Friendbot first.' });
      return res.json({ passed: true, feedback: `Account found with ${xlm.balance} XLM. Challenge complete!` });
    }

    case 9: {
      // Check Horizon: does this transaction hash exist and is it a payment?
      const tx = await horizon.transactions().transaction(answer).call().catch(() => null);
      if (!tx) return res.json({ passed: false, feedback: 'Transaction not found. Check the hash.' });
      return res.json({ passed: true, feedback: `Transaction confirmed in ledger ${tx.ledger}. Challenge complete!` });
    }
    // ... etc for each module
  }
});
```

**UI in module.html — new "Challenge" tab (10th tab):**

```
📋 Challenge

Complete this before moving to the next module.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Your Mission

Using Claude Code:
1. Create a new Stellar testnet account
2. Fund it using Friendbot
3. Verify the balance in Stellar Laboratory

Paste your account public key below:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[ GABC...XYZ                           ]
                              [ Verify ]

💡 Stuck? Here's the vibecoding prompt to get started:
"Create a Stellar testnet account, fund it with Friendbot,
 and show me the resulting public key and balance."
```

**Why this is uniquely differentiating:** Every learner who completes all 8 challenges has actually done 8 things on the real Stellar testnet. They have transaction hashes, contract IDs, and deployed URLs they can point to. That's a portfolio, not a certificate.

---

### 16.4 Community & Context

#### Per-Module Discussion (Remark42, Self-Hosted)

Remark42 is an open-source comment system that runs in a single Docker container, stores in BoltDB (no PostgreSQL required), and drops in with 2 lines of HTML:

```yaml
# docker-compose.yml
remark42:
  image: umputun/remark42:latest
  ports:
    - "8080:8080"
  volumes:
    - remark_data:/srv/var
  environment:
    REMARK_URL: https://yourdomain.com/comments
    SECRET: ${REMARK_SECRET}
    AUTH_GOOGLE_CID: ${GOOGLE_CLIENT_ID}   # optional OAuth
    AUTH_GOOGLE_CSEC: ${GOOGLE_CLIENT_SECRET}
    ADMIN_SHARED_ID: your-google-user-id
```

```html
<!-- Add to module.html, below each content panel -->
<div id="remark42-comments"></div>
<script>
  var remark_config = {
    host: 'https://yourdomain.com/comments',
    site_id: 'blockchain-course',
    page_title: document.title,
    url: location.href
  };
</script>
<script src="https://yourdomain.com/comments/web/embed.js"></script>
```

Each module page gets its own comment thread. Learners can ask questions, share their challenge results, and answer each other. You answer once and it benefits everyone.

---

#### Per-Module Notes Panel

A collapsible sidebar (or 10th/11th tab) where learners write private notes, linked to each module. Notes are saved to the backend per user per module.

```sql
CREATE TABLE notes (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id   UUID REFERENCES users(id) ON DELETE CASCADE,
  module_id INTEGER REFERENCES modules(id),
  content   TEXT DEFAULT '',
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, module_id)
);
```

```javascript
// Auto-save with 1 second debounce
let saveTimer;
notesTextarea.addEventListener('input', () => {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    await fetch(`/api/notes/${moduleId}`, {
      method: 'PUT',
      headers: { 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: notesTextarea.value })
    });
    saveIndicator.textContent = 'Saved';
  }, 1000);
});
```

Notes are exportable as markdown from the dashboard — learners leave with a personalised study guide they wrote themselves.

---

### 16.5 Course Structure Improvements

#### Prerequisite Soft Gates

Modules 12–15 (Soroban, dApp, Security, Capstone) build on each other. Learners who jump straight to Module 12 without the foundation will struggle.

**Soft gate** (recommended): Show a warning banner but allow access:
```html
<div class="prereq-warning">
  ⚠️ This module builds on <a href="/module.html?id=9">Module 9: Your First Stellar Payment</a>.
  We recommend completing it first — especially the quiz.
</div>
```

**Hard gate** (for paid tiers only): Require a 70% quiz score on the prerequisite before unlocking:
```javascript
// On module load, check prerequisite completion
const prereqs = { 12: [9, 10], 13: [12], 14: [11, 12], 15: [8, 9, 10, 11, 12, 13, 14] };
const required = prereqs[moduleId] ?? [];
const notPassed = required.filter(id => progress[id]?.quiz_best_score < 70);
if (notPassed.length > 0 && user.subscription === 'pro') {
  showGate(notPassed); // render locked state
}
```

---

#### PWA — Offline Lesson Access

A service worker that caches lesson markdown and mind map JSON so the content works offline (on a plane, with poor signal):

```javascript
// sw.js — service worker
const CACHE = 'lms-v1';
const LESSON_ASSETS = [
  // Static app shell
  '/', '/index.html', '/module.html', '/css/styles.css', '/js/course.js',
  // All lesson text (small — ~150KB total)
  ...Array.from({length: 15}, (_, i) => `/module-stellar-${i+1}/content/lesson.md`),
  ...Array.from({length: 15}, (_, i) => `/module-stellar-${i+1}/content/mind-map.json`),
];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(LESSON_ASSETS))
));

self.addEventListener('fetch', e => e.respondWith(
  caches.match(e.request).then(cached => cached || fetch(e.request))
));
```

Register in `index.html`:
```html
<script>
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js');
  }
</script>
```

Audio and video are too large to auto-cache, but add an explicit "Save for offline" button per module that caches those files on demand.

---

### 16.6 Priority Matrix

| Feature | Learning Impact | Retention Impact | Effort | Do When |
|---------|----------------|-----------------|--------|---------|
| Copy buttons on code blocks | High | Medium | 0.5 days | Now (no backend) |
| "Resume here" card | Low | High | 0.5 days | Phase 1 |
| Streak tracking | Low | Very high | 1–2 days | Phase 1 |
| SM-2 spaced repetition | Very high | High | 1–2 days | Phase 2 |
| Vibecoding challenges | Very high | High | 5–8 days | Phase 2 |
| Weak area flagging | High | Medium | 1 day | Phase 2 |
| Per-question analytics | High (course improvement) | Low | 1–2 days | Phase 2 |
| Notes panel | Medium | Medium | 1 day | Phase 2 |
| Weekly email digest | Low | High | 1–2 days | Phase 3 |
| Remark42 discussion | Medium | High | 1 day | Phase 2 |
| Prerequisite gates | Medium | Low | 1 day | Phase 2 |
| PWA offline caching | Medium | Medium | 1–2 days | Phase 3 |
| Cohort learning mode | High | Very high | 4–6 days | Phase 4 |

---

*Generated: 2026-03-11 | Hosting model: self-hosted VPS | Stack: Docker Compose + Caddy + Node.js + PostgreSQL + MinIO + Meilisearch + Umami*
