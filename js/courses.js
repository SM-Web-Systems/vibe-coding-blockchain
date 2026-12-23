// ===== MULTI-COURSE SUPPORT =====
// Loaded after course.js. Provides: course registry + per-course loading,
// enhanced markdown (YouTube players, KaTeX, Mermaid, callouts), the MIT
// lecture/notes tab, the slide-outline previewer and the licence notice.
//
// The original course ("blockchain-academy") is "legacy": its modules stay in
// the MODULES array in course.js, its content lives in module-*/content/ and
// its saved progress keeps the original un-prefixed localStorage keys.
// Every other course is described by courses/<slug>/course.json (written by
// `ocwforge export-lms`) and listed in courses.json (see scripts/register-course.py).

const LEGACY_SLUG = 'blockchain-academy';

function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ----- registry / course loading -----
async function loadRegistry() {
  try {
    const r = await fetch('courses.json', { cache: 'no-cache' });
    if (!r.ok) throw new Error('registry missing');
    return await r.json();
  } catch (e) {
    // Registry unreachable (offline first load, file:// …): behave like the single-course LMS.
    return { default: LEGACY_SLUG, courses: [{ slug: LEGACY_SLUG, title: 'Blockchain Academy', legacy: true }] };
  }
}

// Resolve ?course=<slug> and load it. Without a slug the default course opens. A slug that is
// not in courses.json still opens if its course.json exists; otherwise this throws.
async function loadCourse(slugParam) {
  const registry = await loadRegistry();
  const slug = slugParam || registry.default || LEGACY_SLUG;
  const entry = (registry.courses || []).find(c => c.slug === slug);
  let course;
  if ((entry && entry.legacy) || slug === LEGACY_SLUG) {
    course = {
      slug: LEGACY_SLUG, legacy: true, title: (entry && entry.title) || 'Blockchain Academy',
      subtitle: (entry && entry.subtitle) || '', modules: MODULES, license: null, media_base_url: null
    };
  } else {
    if (!/^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(slug)) throw new Error('Invalid course name');
    const r = await fetch((entry && entry.path) || `courses/${slug}/course.json`, { cache: 'no-cache' });
    if (!r.ok) throw new Error(`Course "${slug}" not found`);
    course = await r.json();
    course.slug = slug;
    course.legacy = false;
    course.icon = (entry && entry.icon) || '📘';
  }
  setCurrentCourse(course.slug);
  return { course, registry };
}

// "owned" = SM Web Systems' own course: no MIT material, so never mention MIT or a CC licence.
function licenseMode(course) {
  return (course.content_license && course.content_license.mode) || 'cc-adapt';
}
function isOwned(course) { return licenseMode(course) === 'owned'; }

function moduleUrl(course, id) {
  return `module.html?${course.legacy ? '' : `course=${encodeURIComponent(course.slug)}&`}id=${id}`;
}
function courseUrl(slug) {
  return slug === LEGACY_SLUG ? 'index.html?course=' + LEGACY_SLUG : `index.html?course=${encodeURIComponent(slug)}`;
}

// Media (mp4/mp3/png/pptx) may live on a CDN: course.json.media_base_url + "/<module-XX>/<file>".
function contentUrl(course, module, file, isMedia) {
  if (isMedia && course.media_base_url) {
    const folder = module.dir.split('/').pop();
    return `${course.media_base_url.replace(/\/$/, '')}/${folder}/${file}`;
  }
  return `${module.dir}/content/${file}`;
}

// ----- lazy third-party libraries (only fetched when a page needs them) -----
const _libs = {};
function loadScript(url) {
  return _libs[url] || (_libs[url] = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = url; s.onload = resolve; s.onerror = () => reject(new Error('Failed to load ' + url));
    document.head.appendChild(s);
  }));
}
function loadCss(url) {
  return _libs[url] || (_libs[url] = new Promise(resolve => {
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = url; l.onload = resolve; l.onerror = resolve;
    document.head.appendChild(l);
  }));
}
const KATEX = 'https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/';
const MERMAID = 'https://cdnjs.cloudflare.com/ajax/libs/mermaid/10.9.1/mermaid.min.js';

// ----- YouTube players (click-to-load facade: nothing is contacted until play) -----
const YT_ID = /^[A-Za-z0-9_-]{6,20}$/;

function ytFacadeHtml(id, title) {
  if (!YT_ID.test(id)) return '';
  const t = escapeHtml(title || 'Lecture video');
  return `<div class="yt-embed" data-yt="${id}">` +
    `<button type="button" class="yt-facade" aria-label="Play: ${t}" style="background-image:url('https://i.ytimg.com/vi/${id}/hqdefault.jpg')">` +
    `<span class="yt-play">▶</span></button>` +
    `<a class="yt-link" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Open on YouTube ↗</a></div>`;
}

function ytActivate(wrap, startSeconds) {
  const id = wrap.dataset.yt;
  if (!YT_ID.test(id)) return;
  let iframe = wrap.querySelector('iframe');
  if (!iframe) {
    const start = startSeconds ? `&start=${Math.floor(startSeconds)}` : '';
    iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&enablejsapi=1${start}`;
    iframe.title = 'Lecture video';
    iframe.allow = 'accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    wrap.querySelector('.yt-facade').replaceWith(iframe);
  } else if (startSeconds != null) {
    const send = (func, args) => iframe.contentWindow && iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args: args || [] }), '*');
    send('seekTo', [startSeconds, true]); send('playVideo');
  }
}

// Clicking a facade starts the video; clicking a timestamp link seeks the matching player.
function bindYoutube(container) {
  container.addEventListener('click', e => {
    const facade = e.target.closest('.yt-facade');
    if (facade) { ytActivate(facade.closest('.yt-embed')); return; }
    const a = e.target.closest('a[href*="youtube.com/watch"]');
    if (!a || a.classList.contains('yt-link')) return;
    let u; try { u = new URL(a.href); } catch { return; }
    const id = u.searchParams.get('v');
    const wrap = id && [...container.querySelectorAll('.yt-embed')].find(w => w.dataset.yt === id);
    if (!wrap) return;                      // no player for it here: let the link open YouTube
    e.preventDefault();
    const t = parseInt((u.searchParams.get('t') || '0').replace(/s$/, ''), 10) || 0;
    ytActivate(wrap, t);
    wrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

// ----- enhanced markdown -----
// `<!-- lms:youtube ID -->` followed by the thumbnail link line becomes a player.
const YT_MARKER = /<!--\s*lms:youtube\s+([A-Za-z0-9_-]{6,20})\s*-->[ \t]*\r?\n?(?:[ \t]*\[!\[[^\]\n]*\]\([^)\n]*\)\]\([^)\n]*\)[ \t]*(?:\r?\n|$))?/g;

// Pull LaTeX out before marked sees it (so _ and * inside maths survive).
// Pandoc's rule keeps prices like "$41 … $66 million" from being read as maths:
// the opening $ is followed by a non-space and the closing $ is not preceded by a
// space nor followed by a digit.
function extractMath(text, store) {
  const parts = text.split(/(```[\s\S]*?```|~~~[\s\S]*?~~~|`[^`\n]*`)/g);   // odd parts are code
  const stash = (tex, display) => { store.push({ tex, display }); return `@@MATH${store.length - 1}@@`; };
  return parts.map((part, i) => {
    if (i % 2) return part;
    return part
      .replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => stash(t.trim(), true))
      .replace(/(?<![\\$\w])\$(?![\s$])((?:[^$\\\n]|\\.)+?)(?<![\s\\])\$(?![\d\w$])/g, (_, t) => stash(t, false));
  }).join('');
}

function markdownToHtml(text, inline = false) {
  const math = [];
  text = text.replace(YT_MARKER, (_, id) => `\n\n${ytFacadeHtml(id)}\n\n`);
  text = extractMath(text, math);
  let html = inline ? marked.parseInline(text) : marked.parse(text);
  html = html.replace(/@@MATH(\d+)@@/g, (_, n) => {
    const m = math[+n];
    const src = escapeHtml(m.display ? `$$${m.tex}$$` : `$${m.tex}$`);
    return `<span class="lms-math${m.display ? ' display' : ''}" data-tex="${escapeHtml(m.tex)}">${src}</span>`;
  });
  return html;
}

const CALLOUT_TITLES = { NOTE: 'Note', TIP: 'Tip', IMPORTANT: 'Important', WARNING: 'Warning', CAUTION: 'Caution' };

function renderMath(el) {
  const maths = [...el.querySelectorAll('.lms-math')];
  if (!maths.length) return;
  Promise.all([loadCss(KATEX + 'katex.min.css'), loadScript(KATEX + 'katex.min.js')]).then(() => {
    maths.forEach(span => {
      try {
        katex.render(span.dataset.tex, span, { displayMode: span.classList.contains('display'), throwOnError: false });
      } catch (_) { /* leave the TeX source visible */ }
    });
  }).catch(() => {});
}

function enhanceMarkdown(el) {
  // GitHub alerts: > [!NOTE] …
  el.querySelectorAll('blockquote').forEach(bq => {
    const p = bq.firstElementChild;
    const m = p && /^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(<br\s*\/?>)?\s*/i.exec(p.innerHTML);
    if (!m) return;
    const kind = m[1].toUpperCase();
    p.innerHTML = p.innerHTML.slice(m[0].length);
    bq.classList.add('callout', 'callout-' + kind.toLowerCase());
    const title = document.createElement('div');
    title.className = 'callout-title';
    title.textContent = CALLOUT_TITLES[kind];
    bq.prepend(title);
  });
  // Mermaid diagrams
  const diagrams = [...el.querySelectorAll('pre > code.language-mermaid')].map(code => {
    const div = document.createElement('div');
    div.className = 'mermaid';
    div.textContent = code.textContent;
    code.parentElement.replaceWith(div);
    return div;
  });
  if (diagrams.length) {
    loadScript(MERMAID).then(() => {
      mermaid.initialize({ startOnLoad: false, theme: 'dark', securityLevel: 'strict' });
      return mermaid.run({ nodes: diagrams });
    }).catch(() => diagrams.forEach(d => d.classList.add('mermaid-failed')));
  }
  renderMath(el);
  // External links open in a new tab
  el.querySelectorAll('a[href^="http"]').forEach(a => {
    if (!a.closest('.yt-embed')) { a.target = '_blank'; a.rel = 'noopener'; }
  });
  bindYoutube(el);
}

// ----- lectures tab (course.json `lectures` + lecture-notes.md) -----
async function initLectures(container, course, module) {
  const lectures = module.lectures || [];
  let html = '<div class="lectures">';
  if (!lectures.length) html += '<p style="color:var(--text3)">No MIT lecture videos are attached to this module.</p>';
  lectures.forEach(l => {
    const ocw = l.ocw_url ? `<a href="${escapeHtml(l.ocw_url)}" target="_blank" rel="noopener">OCW page ↗</a>` : '';
    const yt = l.youtube_id && YT_ID.test(l.youtube_id)
      ? ytFacadeHtml(l.youtube_id, l.title)
      : '<p class="lecture-novideo">No video for this session on OCW.</p>';
    html += `<section class="lecture-card"><h3>${escapeHtml(l.title || l.id)}</h3>${yt}<div class="lecture-links">${ocw}</div></section>`;
  });
  html += '</div><div class="prose lecture-notes" id="lecture-notes-body"></div>';
  container.innerHTML = html;
  bindYoutube(container);
  const notes = container.querySelector('#lecture-notes-body');
  try {
    const r = await fetch(contentUrl(course, module, 'lecture-notes.md'));
    if (!r.ok) throw new Error();
    notes.innerHTML = markdownToHtml(await r.text());
    enhanceMarkdown(notes);
  } catch (e) {
    notes.remove();
  }
}

// ----- slide outline previewer -----
function parseSlideOutline(md) {
  const [head, ...rest] = md.split(/^## Slide:\s*/m);
  const title = (/^#\s+(.+)$/m.exec(head) || [, 'Slides'])[1].trim();
  const subtitle = ((/^subtitle:\s*(.+)$/m.exec(head) || [])[1] || '').trim();
  const slides = rest.map(chunk => {
    const lines = chunk.split('\n');
    const slide = { title: lines.shift().trim(), layout: 'bullets', source: '', notes: '', body: [] };
    let inNotes = false;
    lines.forEach(line => {
      const m = /^(layout|source|notes):\s*(.*)$/.exec(line);
      if (m) { inNotes = m[1] === 'notes'; slide[m[1]] = m[2].trim(); return; }
      if (inNotes && line.trim()) { slide.notes += ' ' + line.trim(); return; }
      if (!line.trim()) inNotes = false;
      slide.body.push(line);
    });
    slide.body = slide.body.join('\n').trim();
    return slide;
  });
  return { title, subtitle, slides };
}

function initSlidePreview(container, deck) {
  const slides = [{ title: deck.title, layout: 'title', body: deck.subtitle, notes: '', source: '' }, ...deck.slides];
  let i = 0, showNotes = false;
  function render() {
    const s = slides[i];
    const body = s.layout === 'title'
      ? `<p class="slide-sub">${escapeHtml(s.body)}</p>`
      : (window.marked ? marked.parse(s.body) : `<pre>${escapeHtml(s.body)}</pre>`);
    container.innerHTML = `
      <div class="slide-frame slide-${escapeHtml(s.layout)}">
        <div class="slide-inner"><h3>${escapeHtml(s.title)}</h3><div class="slide-body">${body}</div></div>
        ${s.source ? `<div class="slide-source">Source: ${escapeHtml(s.source)}</div>` : ''}
      </div>
      <div class="slide-controls">
        <button class="btn btn-secondary" id="slide-prev" ${i === 0 ? 'disabled' : ''}>← Prev</button>
        <span>${i + 1} / ${slides.length}</span>
        <button class="btn btn-secondary" id="slide-next" ${i === slides.length - 1 ? 'disabled' : ''}>Next →</button>
        ${s.notes ? `<button class="btn btn-secondary" id="slide-notes-btn">${showNotes ? 'Hide' : 'Show'} speaker notes</button>` : ''}
      </div>
      ${showNotes && s.notes ? `<div class="slide-notes"><strong>Speaker notes</strong><p>${escapeHtml(s.notes.trim())}</p></div>` : ''}`;
    container.querySelector('#slide-prev').onclick = () => { if (i > 0) { i--; render(); } };
    container.querySelector('#slide-next').onclick = () => { if (i < slides.length - 1) { i++; render(); } };
    const nb = container.querySelector('#slide-notes-btn');
    if (nb) nb.onclick = () => { showNotes = !showNotes; render(); };
  }
  render();
}

// ----- licence notice -----
function licenseNoticeHtml(course) {
  const mode = licenseMode(course);
  if (mode === 'owned') {
    const cl = course.content_license;
    const notice = cl.notice || `© 2026 ${cl.owner || 'SM Web Systems'}. All rights reserved.`;
    return `<p class="license-notice">${escapeHtml(notice)}</p>`;
  }
  if (!course.license) return '';
  const o = course.ocw || {};
  const who = (o.instructors || []).length ? `, ${escapeHtml(o.instructors.join(', '))}` : '';
  const link = o.url ? `<a href="${escapeHtml(o.url)}" target="_blank" rel="noopener">MIT OpenCourseWare ${escapeHtml(o.number || '')} ${escapeHtml(course.title)}</a>` : `MIT OpenCourseWare ${escapeHtml(o.number || '')} ${escapeHtml(course.title)}`;
  const lic = course.license_url ? `<a href="${escapeHtml(course.license_url)}" target="_blank" rel="noopener">${escapeHtml(course.license)}</a>` : escapeHtml(course.license);
  const source = `${link}${o.term ? `, ${escapeHtml(o.term)}` : ''}${who}`;
  const terms = {
    // our own writing that only links to MIT: the MIT material keeps its own terms
    'link-only': `Original material that links to ${source}; the linked MIT material keeps its own terms. This course's text is licensed under ${lic}.`,
    'mit-adapt': `Based on ${source}. Licensed under the ${lic}.`
  }[mode] || `Based on ${source}. Licensed under ${lic}: attribution required, <strong>non-commercial use only</strong>, ` +
    `adaptations shared under the same licence. Additional material (summaries, quizzes, scripts, “Modern Update” boxes) was produced for this course.`;
  return `<p class="license-notice">${terms} ${escapeHtml(course.disclaimer || 'Not affiliated with or endorsed by MIT.')}</p>`;
}
