// ===== COURSE DATA =====
let MODULES = [
  {
    id: 1, dir: 'module-1-intro',
    title: 'Introduction to Blockchain',
    subtitle: 'What is blockchain, why it matters, and its history',
    icon: '🔗',
    color: '#6366f1',
    description: 'Start your blockchain journey. Discover what blockchain is, the problem it solves, and how it evolved from a 2008 whitepaper into a global technology revolution.',
    duration: '45 min'
  },
  {
    id: 2, dir: 'module-2-technical',
    title: 'Technical Foundations',
    subtitle: 'Cryptography, hashing, consensus mechanisms',
    icon: '⚙️',
    color: '#8b5cf6',
    description: 'Go under the hood. Learn how cryptographic hashing creates tamper-proof chains, how digital signatures prove identity, and how consensus mechanisms let strangers agree on truth.',
    duration: '60 min'
  },
  {
    id: 3, dir: 'module-3-bitcoin',
    title: 'Bitcoin & Cryptocurrencies',
    subtitle: 'The first blockchain application',
    icon: '₿',
    color: '#f59e0b',
    description: 'Explore the original cryptocurrency. Understand UTXOs, wallets, mining, halving, and the broader ecosystem of altcoins, stablecoins, and exchanges.',
    duration: '55 min'
  },
  {
    id: 4, dir: 'module-4-smart-contracts',
    title: 'Smart Contracts & Ethereum',
    subtitle: 'Programmable blockchain and dApps',
    icon: '📜',
    color: '#06b6d4',
    description: 'Discover programmable money. Learn how Ethereum extended blockchain into a world computer, enabling self-executing contracts, DAOs, and decentralised applications.',
    duration: '60 min'
  },
  {
    id: 5, dir: 'module-5-defi-nfts',
    title: 'DeFi & NFTs',
    subtitle: 'Decentralised finance and digital ownership',
    icon: '🏦',
    color: '#10b981',
    description: 'Explore the new financial frontier. Understand automated market makers, lending protocols, yield farming, and how NFTs are transforming ownership of digital and real-world assets.',
    duration: '55 min'
  },
  {
    id: 6, dir: 'module-6-enterprise',
    title: 'Enterprise & Use Cases',
    subtitle: 'Real-world blockchain deployments',
    icon: '🏢',
    color: '#ec4899',
    description: 'See blockchain in action. Explore real deployments in supply chain, healthcare, trade finance, real estate, and identity — plus an honest assessment of when blockchain is and isn\'t the answer.',
    duration: '50 min'
  },
  {
    id: 7, dir: 'module-7-future',
    title: 'Regulation & Future',
    subtitle: 'CBDCs, Web3, and what comes next',
    icon: '🔮',
    color: '#f43f5e',
    description: 'Look ahead. Understand global regulation (MiCA, US, UK), central bank digital currencies, the Web3 vision, and emerging trends like ZK-proofs, RWA tokenisation, and AI+blockchain.',
    duration: '50 min'
  },
  {
    id: 8, dir: 'module-stellar-1',
    title: 'Vibecode Blockchain: Stellar Foundations',
    subtitle: 'Build on Stellar with AI — no coding experience needed',
    icon: '⭐',
    color: '#7c3aed',
    badge: 'NEW',
    description: 'Enter the Vibecode era. Learn what Stellar blockchain is, why it powers global payments and financial inclusion, and how to use Claude Code to build real Stellar applications through conversation — zero prior coding experience required.',
    duration: '45 min'
  },
  {
    id: 9, dir: 'module-stellar-2',
    title: 'Your First Stellar Payment',
    subtitle: 'Send XLM, read transactions, explore accounts',
    icon: '💸',
    color: '#0ea5e9',
    badge: 'NEW',
    description: 'Build your first real blockchain application. Vibecode a payment CLI that sends XLM, reads transaction history, and streams real-time payments — using the Stellar JavaScript SDK and Claude Code.',
    duration: '60 min'
  },
  {
    id: 10, dir: 'module-stellar-3',
    title: 'Custom Assets & Token Creation',
    subtitle: 'Issue your own token — no smart contract needed',
    icon: '🪙',
    color: '#f59e0b',
    badge: 'NEW',
    description: 'Create your own Stellar token in minutes — no Solidity, no gas fees, no smart contracts. Vibecode a complete token system with issuer/distributor architecture, trustlines, DEX trading, and a real-world loyalty points application.',
    duration: '90 min'
  },
  {
    id: 11, dir: 'module-stellar-4',
    title: 'The Stellar DEX & Cross-Border Payments',
    subtitle: 'Trade assets, path payments, and remittances',
    icon: '🌍',
    color: '#10b981',
    badge: 'NEW',
    description: 'Unlock the full power of Stellar\'s built-in exchange. Vibecode a trading bot, execute cross-currency path payments, and build a real remittance application — converting currencies in one 5-second transaction for a fraction of a cent.',
    duration: '90 min'
  },
  {
    id: 12, dir: 'module-stellar-5',
    title: 'Soroban Smart Contracts',
    subtitle: 'Write and deploy Rust contracts on Stellar',
    icon: '🦀',
    color: '#ef4444',
    badge: 'NEW',
    description: 'Enter the world of programmable blockchain. Vibecode counter, escrow, and voting contracts in Rust using Soroban — Stellar\'s smart contract platform. No prior Rust experience needed — Claude Code handles the syntax while you focus on understanding.',
    duration: '120 min'
  },
  {
    id: 13, dir: 'module-stellar-6',
    title: 'Full-Stack Stellar dApp',
    subtitle: 'Build a complete, deployable decentralised app',
    icon: '🚀',
    color: '#8b5cf6',
    badge: 'NEW',
    description: 'Put it all together. Vibecode a full-stack Token Dashboard — Freighter wallet connection, live balance display, XLM payments, Soroban contract interaction, and real-time transaction history via SSE streaming. Deploy to Vercel or IPFS.',
    duration: '120 min'
  },
  {
    id: 14, dir: 'module-stellar-7',
    title: 'Security & Production Best Practices',
    subtitle: 'Build production-ready Stellar applications safely',
    icon: '🔒',
    color: '#dc2626',
    badge: 'NEW',
    description: 'Go from working code to production-ready applications. Learn key management, input validation, Soroban contract auditing, transaction safety, testnet-to-mainnet migration, and real-time monitoring. Use Claude Code as your security auditor.',
    duration: '90 min'
  },
  {
    id: 15, dir: 'module-stellar-8',
    title: 'Capstone: Remittance Application',
    subtitle: 'Build a complete, portfolio-worthy real-world dApp',
    icon: '🌐',
    color: '#059669',
    badge: 'NEW',
    description: 'Apply everything from the course. Vibecode a complete remittance application — live DEX exchange rates, cross-border path payments, optional Soroban escrow, SSE transaction history, and production security. A real dApp solving a real problem.',
    duration: '120 min'
  }
];

// ===== UTILITY =====
function $(sel, ctx = document) { return ctx.querySelector(sel); }
function $$(sel, ctx = document) { return [...ctx.querySelectorAll(sel)]; }

function showToast(msg, duration = 3000) {
  let t = document.getElementById('toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

// Progress keys are namespaced per course. The original course keeps the
// historical un-prefixed keys (bc_quiz_1 …) so existing learners keep their
// progress; every other course uses bc_<slug>:<key>. The streak is global.
let CURRENT_COURSE = null;
function setCurrentCourse(slug) { CURRENT_COURSE = slug; }
function storageKey(key, slug = CURRENT_COURSE) {
  const global = key.startsWith('streak_');
  return 'bc_' + (slug && slug !== 'blockchain-academy' && !global ? slug + ':' : '') + key;
}
function saveProgress(key, val) {
  try { localStorage.setItem(storageKey(key), JSON.stringify(val)); } catch(e) {}
}
function loadProgress(key, def) {
  try { const v = localStorage.getItem(storageKey(key)); return v ? JSON.parse(v) : def; } catch(e) { return def; }
}

// ===== STREAK TRACKING =====
function recordActivity() {
  const today = new Date().toISOString().slice(0, 10);
  const lastDate = loadProgress('streak_last', null);
  let count = loadProgress('streak_count', 0);
  if (lastDate === today) return count;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  if (lastDate === yesterday) { count++; }
  else { count = 1; }
  saveProgress('streak_last', today);
  saveProgress('streak_count', count);
  return count;
}

function getStreak() {
  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const lastDate = loadProgress('streak_last', null);
  if (lastDate === today || lastDate === yesterday) return loadProgress('streak_count', 0);
  return 0;
}

// ===== MARKDOWN PARSER =====
async function renderMarkdown(path, targetEl) {
  targetEl.innerHTML = '<div class="loading"><div class="spinner"></div> Loading...</div>';
  try {
    const r = await fetch(path);
    if (!r.ok) throw new Error('Not found');
    const text = await r.text();
    targetEl.innerHTML = markdownToHtml(text);
    // Inject copy buttons into code blocks
    targetEl.querySelectorAll('pre').forEach(pre => {
      const btn = document.createElement('button');
      btn.className = 'copy-btn';
      btn.textContent = 'Copy';
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const code = pre.querySelector('code');
        const txt = code ? code.textContent : pre.textContent;
        try {
          await navigator.clipboard.writeText(txt);
          btn.textContent = 'Copied!';
          btn.classList.add('copied');
          setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 2000);
        } catch (_) {}
      });
      pre.style.position = 'relative';
      pre.appendChild(btn);
    });
    enhanceMarkdown(targetEl);
  } catch(e) {
    targetEl.innerHTML = `<p style="color:var(--text3)">Content not available: ${path}</p>`;
  }
}

// ===== QUIZ ENGINE =====
// Understands three layouts:
//  1. legacy / draft:  options marked `- [x]` / `- [ ]`, `**Hint:**`, optional `**Explanation:**`
//  2. finalized:       every option `- [ ]`, answers in a trailing `## Answer key` <details> block
//  3. short answer:    `## Question N (Short answer)` with `**Model answer:**` and `**Rubric:**`
const QUIZ_FIELDS = 'Hint|Explanation|Model answer|Rubric';

// Quiz and flashcard text: inline markdown and maths, or full markdown when it holds a code block.
// Call renderMath(container) once the HTML is on the page.
function mdText(s) {
  s = String(s ?? '');
  return window.marked ? markdownToHtml(s, !/^\s*```/m.test(s)) : escapeHtml(s);
}

function parseAnswerKey(text) {
  const key = {};
  const body = text.replace(/<\/?details>|<summary>[\s\S]*?<\/summary>/g, '');
  const entry = /^\*\*(\d+)\.\s+([\s\S]*?)(?=^\*\*\d+\.\s|(?![\s\S]))/gm;
  let m;
  while ((m = entry.exec(body))) {
    const rest = m[2].trim();
    const letter = /^([A-Z])\s+[—–-]\s+[\s\S]*?\*\*\s*([\s\S]*)$/.exec(rest);
    if (letter) { key[m[1]] = { letter: letter[1], explanation: letter[2].trim() }; continue; }
    const model = /^Model answer:\*\*\s*([\s\S]*?)(?:\*Rubric:\*\s*([\s\S]*))?$/.exec(rest);
    if (model) key[m[1]] = { modelAnswer: model[1].trim(), rubric: (model[2] || '').trim() };
  }
  return key;
}

function parseQuiz(markdown) {
  const [qText, ...keyParts] = markdown.split(/^## Answer key\s*$/m);
  const key = keyParts.length ? parseAnswerKey(keyParts.join('\n')) : {};
  const questions = [];
  const re = /^## Question (\d+)([^\n]*)\n/gm;
  const heads = [...qText.matchAll(re)];
  heads.forEach((h, idx) => {
    const end = idx + 1 < heads.length ? heads[idx + 1].index : qText.length;
    const block = qText.slice(h.index + h[0].length, end).replace(/\n---\s*$/, '');
    const n = h[1];
    const isShort = /short/i.test(h[2]);
    const fields = {};
    block.replace(new RegExp(`\\*\\*(${QUIZ_FIELDS}):\\*\\*[ \\t]*([\\s\\S]*?)(?=\\n[ \\t]*\\*\\*(?:${QUIZ_FIELDS}):\\*\\*|$(?![\\s\\S]))`, 'g'),
      (_, name, val) => { fields[name] = val.trim(); return ''; });
    const options = [];
    const questionLines = [];
    let correctIndex = -1;
    let inCode = false;
    block.split('\n').forEach(line => {
      if (!options.length && (inCode || /^\s*```/.test(line))) {
        if (/^\s*```/.test(line)) inCode = !inCode;
        questionLines.push('\n' + line + (inCode ? '' : '\n'));
        return;
      }
      const opt = line.match(/^- \[( |x)\] (.+)/);
      if (opt) {
        if (opt[1] === 'x') correctIndex = options.length;
        options.push(opt[2].trim());
      } else if (!options.length && !/^\*\*(Hint|Explanation|Model answer|Rubric):\*\*/.test(line) && line.trim()) {
        questionLines.push(line.trim());
      }
    });
    const k = key[n] || {};
    if (correctIndex < 0 && k.letter) correctIndex = k.letter.charCodeAt(0) - 65;
    const question = questionLines.reduce((t, l) => t + (t && l[0] !== '\n' && !t.endsWith('\n') ? ' ' : '') + l, '');
    if (!question) return;
    if (options.length && !isShort) {
      questions.push({ type: 'mcq', question, options, correctIndex, hint: fields['Hint'] || '', explanation: fields['Explanation'] || k.explanation || '' });
    } else if (isShort || fields['Model answer'] || k.modelAnswer) {
      questions.push({ type: 'short', question, hint: fields['Hint'] || '',
        modelAnswer: fields['Model answer'] || k.modelAnswer || '', rubric: fields['Rubric'] || k.rubric || '' });
    }
  });
  return questions;
}

function initQuiz(container, questions, moduleId) {
  // Fisher-Yates: sort(() => Math.random() - 0.5) is NOT a uniform shuffle
  // (V8's sort is biased toward small permutations for tiny arrays), which
  // left correct answers landing disproportionately on certain options.
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Randomize question order and option order (per attempt) so the answer
  // position can't be memorized; correctIndex is remapped to match.
  // Short-answer questions keep their order and come last.
  const mcqs = shuffle(questions.filter(q => q.type !== 'short')).map(q => {
    const order = shuffle(q.options.map((_, i) => i));
    return { ...q, options: order.map(i => q.options[i]), correctIndex: order.indexOf(q.correctIndex) };
  });
  questions = [...mcqs, ...questions.filter(q => q.type === 'short')];

  let current = 0, score = 0, answered = false;

  function render() {
    if (current >= questions.length) return showResult();
    const q = questions[current];
    answered = false;
    const isShort = q.type === 'short';
    container.innerHTML = `
      <div class="quiz-progress">
        <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${(current/questions.length)*100}%"></div></div>
        <span class="quiz-progress-text">${current + 1} / ${questions.length}</span>
      </div>
      <div class="quiz-card">
        ${isShort ? '<div class="quiz-type">Short answer · self-graded</div>' : ''}
        <div class="quiz-question">${mdText(q.question)}</div>
        ${isShort ? `
          <textarea class="quiz-short-input" id="short-input" rows="4" placeholder="Write your answer in your own words, then reveal the model answer to compare…"></textarea>
          <button class="btn btn-secondary" id="reveal-btn" style="margin-top:12px">Show model answer</button>
          <div class="quiz-model" id="short-model" style="display:none">
            <div class="quiz-model-title">Model answer</div>
            <div>${mdText(q.modelAnswer)}</div>
            ${q.rubric ? `<div class="quiz-model-title" style="margin-top:12px">Rubric</div><div>${mdText(q.rubric)}</div>` : ''}
            <div class="quiz-selfgrade">
              <span>How did you do?</span>
              <button class="btn btn-secondary" data-grade="0">Missed it</button>
              <button class="btn btn-secondary" data-grade="0.5">Partly</button>
              <button class="btn btn-secondary" data-grade="1">Got it</button>
            </div>
          </div>` : `
          <div class="quiz-options">
            ${q.options.map((opt, i) => `
              <div class="quiz-option" data-idx="${i}">
                <span class="option-letter">${String.fromCharCode(65+i)}</span>
                <span>${mdText(opt)}</span>
              </div>`).join('')}
          </div>`}
        ${q.hint ? `<div class="quiz-hint" style="display:none"><span>Hint:</span> ${mdText(q.hint)}</div>` : ''}
        <div class="quiz-explain" id="quiz-explain" style="display:none"></div>
      </div>
      <div class="quiz-nav">
        <span class="quiz-score">Score: ${score}/${current}</span>
        <div style="display:flex;gap:8px">
          ${q.hint ? '<button class="btn btn-secondary" id="hint-btn" style="font-size:0.85rem;padding:8px 16px">Show Hint</button>' : ''}
          <button class="btn btn-primary" id="next-btn" disabled>${current === questions.length - 1 ? 'Finish' : 'Next →'}</button>
        </div>
      </div>`;

    renderMath(container);
    if (isShort) {
      $('#reveal-btn', container).addEventListener('click', e => {
        $('#short-model', container).style.display = 'block';
        e.target.style.display = 'none';
      });
      $$('.quiz-selfgrade button', container).forEach(b => b.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        score += parseFloat(b.dataset.grade);
        $$('.quiz-selfgrade button', container).forEach(x => x.classList.toggle('picked', x === b));
        $('#next-btn', container).disabled = false;
        saveProgress(`quiz_${moduleId}`, { score, total: questions.length });
      }));
    } else {
      $$('.quiz-option', container).forEach(opt => {
        opt.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const idx = parseInt(opt.dataset.idx);
          $$('.quiz-option', container).forEach((o, i) => {
            if (i === q.correctIndex) o.classList.add('correct');
            else if (i === idx) o.classList.add('wrong');
          });
          if (idx === q.correctIndex) score++;
          if (q.explanation) {
            const ex = $('#quiz-explain', container);
            ex.innerHTML = `<strong>${idx === q.correctIndex ? 'Correct.' : 'Not quite.'}</strong> ${mdText(q.explanation)}`;
            ex.style.display = 'block';
            renderMath(ex);
          }
          $('#next-btn', container).disabled = false;
          saveProgress(`quiz_${moduleId}`, { score, total: questions.length });
        });
      });
    }
    const hb = $('#hint-btn', container);
    if (hb) hb.addEventListener('click', () => {
      const h = $('.quiz-hint', container);
      h.style.display = h.style.display === 'none' ? 'block' : 'none';
    });
    $('#next-btn', container).addEventListener('click', () => { current++; render(); });
  }

  function showResult() {
    const pct = Math.round((score / questions.length) * 100);
    const msg = pct >= 80 ? '🎉 Excellent work!' : pct >= 60 ? '👍 Good effort!' : '📚 Keep studying!';
    const shown = Number.isInteger(score) ? score : score.toFixed(1);
    container.innerHTML = `
      <div class="quiz-result">
        <div class="result-score">${pct}%</div>
        <div class="result-label">${shown} / ${questions.length} correct — ${msg}</div>
        <div class="result-bar-wrap"><div class="result-bar" style="width:0%" id="rbar"></div></div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-primary" onclick="location.reload()">Retake Quiz</button>
        </div>
      </div>`;
    setTimeout(() => { const b = document.getElementById('rbar'); if(b) b.style.width = pct + '%'; }, 100);
    saveProgress(`quiz_${moduleId}`, { score, total: questions.length, completed: true });
  }

  render();
}

// ===== FLASHCARD ENGINE =====
function parseFlashcards(markdown) {
  const cards = [];
  const blocks = markdown.split(/^## Card \d+/m).slice(1);
  blocks.forEach(block => {
    const qMatch = block.match(/\*\*Q:\*\* (.+?)(?=\n\n\*\*A:\*\*|\n\*\*A:\*\*)/s);
    const aMatch = block.match(/\*\*A:\*\* (.+?)(?=\n---|\n## |$)/s);
    if (qMatch && aMatch) {
      cards.push({ q: qMatch[1].trim(), a: aMatch[1].trim() });
    }
  });
  return cards;
}

function initFlashcards(container, cards, moduleId) {
  let current = 0, flipped = false;
  let seen = new Set(loadProgress(`fc_seen_${moduleId}`, []));

  function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }
  let deck = [...cards];

  function render() {
    const card = deck[current];
    flipped = false;
    container.innerHTML = `
      <div class="fc-controls">
        <span class="fc-progress">Card ${current + 1} of ${deck.length} • ${seen.size} mastered</span>
        <div style="display:flex;gap:8px">
          <button class="btn btn-secondary" id="shuffle-btn" style="font-size:0.8rem;padding:6px 14px">🔀 Shuffle</button>
          <button class="btn btn-secondary" id="reset-btn" style="font-size:0.8rem;padding:6px 14px">↺ Reset</button>
        </div>
      </div>
      <div class="fc-scene" id="fc-scene">
        <div class="fc-card" id="fc-card">
          <div class="fc-face fc-front">
            <div class="fc-label">Question</div>
            <div class="fc-text">${mdText(card.q)}</div>
            <div class="fc-hint">Click to reveal answer</div>
          </div>
          <div class="fc-face fc-back">
            <div class="fc-label">Answer</div>
            <div class="fc-text">${mdText(card.a)}</div>
          </div>
        </div>
      </div>
      <div class="fc-nav">
        <button class="btn btn-secondary" id="prev-btn" ${current === 0 ? 'disabled' : ''}>← Prev</button>
        <span class="fc-counter">${current + 1} / ${deck.length}</span>
        <button class="btn btn-secondary" id="next-btn" ${current >= deck.length-1 ? 'disabled' : ''}>Next →</button>
      </div>
      <div style="display:flex;gap:8px;justify-content:center;margin-top:16px">
        <button class="btn btn-secondary" id="mastered-btn" style="font-size:0.8rem;padding:8px 16px;color:var(--green)">✓ Mark Mastered</button>
      </div>`;

    renderMath(container);
    $('#fc-scene', container).addEventListener('click', () => {
      flipped = !flipped;
      $('#fc-card', container).classList.toggle('flipped', flipped);
    });
    $('#prev-btn', container).addEventListener('click', () => { if(current > 0) { current--; render(); } });
    $('#next-btn', container).addEventListener('click', () => { if(current < deck.length-1) { current++; render(); } });
    $('#shuffle-btn', container).addEventListener('click', () => { deck = shuffle(deck); current = 0; render(); showToast('Cards shuffled!'); });
    $('#reset-btn', container).addEventListener('click', () => { seen.clear(); saveProgress(`fc_seen_${moduleId}`, []); current = 0; render(); showToast('Progress reset'); });
    $('#mastered-btn', container).addEventListener('click', () => {
      seen.add(current);
      saveProgress(`fc_seen_${moduleId}`, [...seen]);
      if (current < deck.length - 1) { current++; render(); }
      showToast('Marked as mastered! ✓');
    });
  }
  render();
}

// ===== SM-2 SPACED REPETITION FLASHCARDS =====
function initSM2Flashcards(container, cards, moduleId) {
  const SM2_KEY = `sm2_${moduleId}`;

  function loadState() {
    const saved = loadProgress(SM2_KEY, null);
    if (saved && saved.length === cards.length) return saved;
    return cards.map(() => ({ interval: 0, ef: 2.5, reps: 0, due: 0 }));
  }
  function saveState(st) { saveProgress(SM2_KEY, st); }

  function sm2Grade(s, grade) {
    let { interval, ef, reps } = s;
    if (grade < 2) {
      reps = 0; interval = 1;
      ef = Math.max(1.3, ef - (grade === 0 ? 0.2 : 0.1));
    } else {
      if (reps === 0) interval = 1;
      else if (reps === 1) interval = 6;
      else interval = Math.round(interval * ef);
      reps++;
      if (grade === 3) ef = Math.min(3.0, ef + 0.1);
    }
    return { interval, ef, reps, due: Date.now() + interval * 86400000 };
  }

  let state = loadState();
  let pos = 0, flipped = false;

  function buildDeck() {
    const now = Date.now();
    const indexed = cards.map((c, i) => ({ card: c, st: state[i], i }));
    const due = indexed.filter(x => x.st.due <= now).sort((a, b) => a.st.due - b.st.due);
    const future = indexed.filter(x => x.st.due > now).sort((a, b) => a.st.due - b.st.due);
    return [...due, ...future];
  }
  let deck = buildDeck();

  function nextIntervalLabel(s, grade) {
    const tmp = sm2Grade(s, grade);
    return tmp.interval + (tmp.interval === 1 ? 'd' : 'd');
  }

  function render() {
    if (!deck.length) {
      container.innerHTML = '<p style="color:var(--text2);padding:40px;text-align:center">No flashcards.</p>';
      return;
    }
    const { card, st } = deck[pos];
    flipped = false;
    const dueNow = deck.filter(x => x.st.due <= Date.now()).length;

    container.innerHTML = `
      <div class="fc-controls">
        <span class="fc-progress">Card ${pos + 1} / ${deck.length} &bull; <span style="color:var(--yellow)">${dueNow} due</span></span>
        <div style="display:flex;gap:8px">
          <button class="btn btn-secondary" id="sm2-shuffle" style="font-size:0.8rem;padding:6px 14px">🔀 Shuffle</button>
          <button class="btn btn-secondary" id="sm2-reset" style="font-size:0.8rem;padding:6px 14px">↺ Reset</button>
        </div>
      </div>
      <div class="fc-scene" id="fc-scene">
        <div class="fc-card" id="fc-card">
          <div class="fc-face fc-front">
            <div class="fc-label">${st.reps > 0 ? `Interval: ${st.interval}d` : 'New card'}</div>
            <div class="fc-text">${mdText(card.q)}</div>
            <div class="fc-hint">Click to reveal answer</div>
          </div>
          <div class="fc-face fc-back">
            <div class="fc-label">Answer</div>
            <div class="fc-text">${mdText(card.a)}</div>
          </div>
        </div>
      </div>
      <div class="sm2-buttons" id="sm2-rating" style="display:none">
        <button class="sm2-btn sm2-btn-again" data-grade="0">Again<small>&lt;1d</small></button>
        <button class="sm2-btn sm2-btn-hard"  data-grade="1">Hard<small>${nextIntervalLabel(st,1)}</small></button>
        <button class="sm2-btn sm2-btn-good"  data-grade="2">Good<small>${nextIntervalLabel(st,2)}</small></button>
        <button class="sm2-btn sm2-btn-easy"  data-grade="3">Easy<small>${nextIntervalLabel(st,3)}</small></button>
      </div>
      <div class="sm2-info" id="sm2-info">Flip the card, then rate your recall</div>
      <div class="fc-nav" style="margin-top:12px">
        <button class="btn btn-secondary" id="prev-btn" ${pos === 0 ? 'disabled' : ''}>← Prev</button>
        <span class="fc-counter">${pos + 1} / ${deck.length}</span>
        <button class="btn btn-secondary" id="next-btn" ${pos >= deck.length - 1 ? 'disabled' : ''}>Next →</button>
      </div>`;

    renderMath(container);
    $('#fc-scene', container).addEventListener('click', () => {
      flipped = !flipped;
      $('#fc-card', container).classList.toggle('flipped', flipped);
      if (flipped) {
        $('#sm2-rating', container).style.display = 'flex';
        $('#sm2-info', container).textContent = 'Rate your recall — schedules the next review';
      }
    });

    $$('.sm2-btn', container).forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const grade = parseInt(btn.dataset.grade);
        const { i, st: cardSt } = deck[pos];
        state[i] = sm2Grade(cardSt, grade);
        saveState(state);
        deck = buildDeck();
        if (pos >= deck.length) pos = Math.max(0, deck.length - 1);
        const labels = ['Again 🔴', 'Hard 🟡', 'Good 🔵', 'Easy 🟢'];
        showToast(`${labels[grade]} — next in ${state[i].interval} day${state[i].interval === 1 ? '' : 's'}`);
        render();
      });
    });

    $('#prev-btn', container).addEventListener('click', () => { if (pos > 0) { pos--; render(); } });
    $('#next-btn', container).addEventListener('click', () => { if (pos < deck.length - 1) { pos++; render(); } });
    $('#sm2-shuffle', container).addEventListener('click', () => {
      deck = buildDeck().sort(() => Math.random() - 0.5);
      pos = 0; render(); showToast('Cards shuffled!');
    });
    $('#sm2-reset', container).addEventListener('click', () => {
      state = cards.map(() => ({ interval: 0, ef: 2.5, reps: 0, due: 0 }));
      saveState(state); deck = buildDeck(); pos = 0; render(); showToast('SM-2 progress reset');
    });
  }
  render();
}

// ===== MIND MAP =====
async function initMindMap(container, path) {
  const svg = container.querySelector('#mindmap-svg');
  if (!svg) return;

  try {
    const r = await fetch(path);
    if (!r.ok) throw new Error('Not found');
    const data = await r.json();
    renderMindMap(svg, data);
  } catch(e) {
    svg.innerHTML = `<text x="50%" y="50%" text-anchor="middle" fill="var(--text3)">Mind map not available</text>`;
  }
}

function renderMindMap(svgEl, data) {
  const W = svgEl.clientWidth || 900, H = 580;
  const margin = { top: 20, right: 120, bottom: 20, left: 120 };
  const iW = W - margin.left - margin.right;
  const iH = H - margin.top - margin.bottom;

  // Use D3 tree layout
  const hierarchy = d3.hierarchy(data);
  const treeLayout = d3.tree().size([iH, iW]);
  const root = treeLayout(hierarchy);

  const svg = d3.select(svgEl);
  svg.selectAll('*').remove();
  svg.attr('viewBox', `0 0 ${W} ${H}`);

  const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

  // Zoom
  const zoom = d3.zoom().scaleExtent([0.3, 2]).on('zoom', e => g.attr('transform', e.transform));
  svg.call(zoom).call(zoom.transform, d3.zoomIdentity.translate(margin.left, margin.top));

  // Links
  g.selectAll('.link').data(root.links()).enter()
    .append('path').attr('class', 'link')
    .attr('d', d3.linkHorizontal().x(d => d.y).y(d => d.x));

  // Nodes
  const node = g.selectAll('.node').data(root.descendants()).enter()
    .append('g').attr('class', d => 'node' + (d.depth === 0 ? ' root' : ''))
    .attr('transform', d => `translate(${d.y},${d.x})`);

  node.append('circle').attr('r', d => d.depth === 0 ? 8 : d.depth === 1 ? 6 : 4)
    .attr('fill', d => {
      if (d.depth === 0) return 'var(--accent)';
      if (d.depth === 1) return 'var(--bg4)';
      return 'var(--bg3)';
    })
    .attr('stroke', d => {
      if (d.depth === 0) return 'var(--accent2)';
      if (d.depth === 1) return 'var(--cyan)';
      return 'var(--border)';
    })
    .attr('stroke-width', 2);

  node.append('text')
    .attr('dy', '0.31em')
    .attr('x', d => d.children ? -10 : 10)
    .attr('text-anchor', d => d.children ? 'end' : 'start')
    .attr('fill', d => d.depth === 0 ? 'var(--text)' : d.depth === 1 ? 'var(--accent)' : 'var(--text2)')
    .attr('font-size', d => d.depth === 0 ? 14 : d.depth === 1 ? 12 : 11)
    .attr('font-weight', d => d.depth <= 1 ? 700 : 400)
    .text(d => { const n = String(d.data.name ?? d.data.label ?? ''); return n.length > 30 ? n.slice(0, 28) + '…' : n; });
}

// ===== INFOGRAPHIC ZOOM =====
function initInfographic(container) {
  let scale = 1;
  const img = container.querySelector('.infographic-img-wrap img');
  if (!img) return;
  container.querySelector('#zoom-in').addEventListener('click', () => { scale = Math.min(3, scale + 0.25); img.style.transform = `scale(${scale})`; updateZoom(); });
  container.querySelector('#zoom-out').addEventListener('click', () => { scale = Math.max(0.5, scale - 0.25); img.style.transform = `scale(${scale})`; updateZoom(); });
  container.querySelector('#zoom-reset').addEventListener('click', () => { scale = 1; img.style.transform = 'scale(1)'; updateZoom(); });
  function updateZoom() { container.querySelector('#zoom-label').textContent = Math.round(scale * 100) + '%'; }
}

// ===== KEYBOARD SHORTCUTS =====
function initKeyboardShortcuts() {
  const modal = document.createElement('div');
  modal.id = 'shortcut-modal';
  modal.className = 'shortcut-modal';
  modal.innerHTML = `
    <div class="shortcut-box">
      <h3>⌨️ Keyboard Shortcuts</h3>
      <div class="shortcut-row"><span>Show/hide this help</span><kbd class="shortcut-key">?</kbd></div>
      <div class="shortcut-row"><span>Next card / question</span><kbd class="shortcut-key">→</kbd></div>
      <div class="shortcut-row"><span>Previous card</span><kbd class="shortcut-key">←</kbd></div>
      <div class="shortcut-row"><span>Flip flashcard</span><kbd class="shortcut-key">Space</kbd></div>
      <div class="shortcut-row"><span>Rate: Again</span><kbd class="shortcut-key">1</kbd></div>
      <div class="shortcut-row"><span>Rate: Hard</span><kbd class="shortcut-key">2</kbd></div>
      <div class="shortcut-row"><span>Rate: Good</span><kbd class="shortcut-key">3</kbd></div>
      <div class="shortcut-row"><span>Rate: Easy</span><kbd class="shortcut-key">4</kbd></div>
      <div class="shortcut-row"><span>Close / dismiss</span><kbd class="shortcut-key">Esc</kbd></div>
      <div style="margin-top:20px;text-align:center">
        <button class="btn btn-secondary" onclick="document.getElementById('shortcut-modal').classList.remove('open')" style="font-size:0.85rem;padding:8px 20px">Close</button>
      </div>
    </div>`;
  document.body.appendChild(modal);
  modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });

  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === '?') { modal.classList.toggle('open'); return; }
    if (e.key === 'Escape') { modal.classList.remove('open'); return; }
    if (e.key === ' ') {
      e.preventDefault();
      const scene = document.getElementById('fc-scene');
      if (scene) scene.click();
      return;
    }
    if (e.key === 'ArrowRight') {
      const btn = document.getElementById('next-btn');
      if (btn && !btn.disabled) { btn.click(); }
      return;
    }
    if (e.key === 'ArrowLeft') {
      const btn = document.getElementById('prev-btn');
      if (btn && !btn.disabled) { btn.click(); }
      return;
    }
    if (['1','2','3','4'].includes(e.key)) {
      const rating = document.getElementById('sm2-rating');
      if (rating && rating.style.display !== 'none') {
        const grade = parseInt(e.key) - 1;
        const btn = rating.querySelector(`[data-grade="${grade}"]`);
        if (btn) btn.click();
      }
    }
  });
}

// ===== NOTES PANEL =====
function initNotes(container, moduleId) {
  const key = `notes_${moduleId}`;
  const saved = loadProgress(key, '');
  let saveTimer = null;
  container.innerHTML = `
    <div class="notes-container">
      <div class="notes-header">
        <h3>📝 My Notes — Module ${moduleId}</h3>
        <span class="notes-status" id="notes-status">Saved</span>
      </div>
      <textarea class="notes-textarea" id="notes-area" placeholder="Take notes as you study... These are saved automatically in your browser.">${saved}</textarea>
      <div class="notes-hint">Notes are saved locally in your browser and persist between visits. They won't sync between devices.</div>
    </div>`;
  document.getElementById('notes-area').addEventListener('input', e => {
    document.getElementById('notes-status').textContent = 'Saving...';
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      saveProgress(key, e.target.value);
      document.getElementById('notes-status').textContent = 'Saved ✓';
    }, 800);
  });
}

// ===== PREREQUISITE CHECK =====
function checkPrerequisites(moduleId) {
  if (moduleId <= 1) return;
  const prevQuiz = loadProgress(`quiz_${moduleId - 1}`, null);
  if (!prevQuiz) {
    const banner = document.getElementById('prereq-banner');
    if (banner) {
      banner.style.display = 'flex';
      const cs = CURRENT_COURSE && CURRENT_COURSE !== 'blockchain-academy' ? `course=${encodeURIComponent(CURRENT_COURSE)}&` : '';
      banner.innerHTML = `⚠️ Recommended: complete the <a href="module.html?${cs}id=${moduleId - 1}">Module ${moduleId - 1}</a> quiz before starting this module.`;
    }
  }
}

// ===== VIBECODING CHALLENGES =====
const CHALLENGES = {
  8:  { title: 'Create a Testnet Account',      icon: '⭐', type: 'account',
        desc: 'Use Stellar Friendbot to create a funded testnet account, then verify it exists on Horizon.',
        prompt: '"Create a Stellar testnet account using Friendbot and print the account details from Horizon."',
        hint: 'Run the Friendbot URL then fetch https://horizon-testnet.stellar.org/accounts/YOUR_KEY' },
  9:  { title: 'Send Your First XLM Payment',   icon: '💸', type: 'tx',
        desc: 'Send at least 1 XLM between two testnet accounts. Paste the transaction hash to verify.',
        prompt: '"Write a Node.js script that sends 1 XLM from my testnet account to another address and prints the tx hash."',
        hint: 'The tx hash is the 64-character hex string returned by server.submitTransaction()' },
  10: { title: 'Issue Your Own Token',           icon: '🪙', type: 'account',
        desc: 'Create a custom asset on Stellar testnet using issuer/distributor architecture. Enter your issuer public key.',
        prompt: '"Create a Stellar testnet token called LEARN with issuer and distributor accounts. Set up the trustline."',
        hint: 'Your issuer public key starts with G and is 56 characters' },
  11: { title: 'Execute a Path Payment',         icon: '🌍', type: 'tx',
        desc: 'Execute a cross-currency path payment on the Stellar testnet DEX. Paste the transaction hash.',
        prompt: '"Build a pathPaymentStrictSend on Stellar testnet converting XLM through the DEX."',
        hint: 'Use Operation.pathPaymentStrictSend() from @stellar/stellar-sdk' },
  12: { title: 'Deploy a Soroban Contract',      icon: '🦀', type: 'contract',
        desc: 'Deploy a Soroban smart contract to Stellar testnet. Paste your contract ID.',
        prompt: '"Deploy the hello_world Soroban contract to testnet using soroban contract deploy."',
        hint: 'Contract IDs start with C and are ~55 characters long' },
  13: { title: 'Connect Freighter Wallet',       icon: '🚀', type: 'account',
        desc: 'Build a component that connects to Freighter wallet on testnet and reads your public key.',
        prompt: '"Write a React component using @stellar/freighter-api to connect and display the XLM balance."',
        hint: 'Install the Freighter browser extension first, switch it to testnet' },
  14: { title: 'Submit a Timed Transaction',     icon: '🔒', type: 'tx',
        desc: 'Submit any Stellar testnet transaction with .setTimeout(30) set. Paste the transaction hash.',
        prompt: '"Show a TransactionBuilder with .setTimeout(30) correctly applied before signing."',
        hint: 'Call .setTimeout(30) on the TransactionBuilder before .build()' },
  15: { title: 'Deploy Your Remittance dApp',    icon: '🌐', type: 'url',
        desc: 'Deploy the stellar-remittance dApp to Vercel or an IPFS gateway. Paste the live URL.',
        prompt: '"Deploy the stellar-remittance React app to Vercel with testnet environment variables."',
        hint: 'URL should start with https:// and be publicly accessible' }
};

async function verifyChallenge(type, input) {
  input = input.trim();
  if (!input) return { ok: false, msg: 'Please enter a value.' };
  const HORIZON = 'https://horizon-testnet.stellar.org';
  try {
    if (type === 'account') {
      if (input.length !== 56 || !input.startsWith('G'))
        return { ok: false, msg: 'Invalid public key — must start with G and be 56 characters.' };
      const r = await fetch(`${HORIZON}/accounts/${input}`);
      if (!r.ok) return { ok: false, msg: 'Account not found on Stellar testnet. Did you fund it with Friendbot?' };
      const data = await r.json();
      const xlm = data.balances?.find(b => b.asset_type === 'native');
      return { ok: true, msg: `✅ Account verified! Balance: ${parseFloat(xlm?.balance || 0).toFixed(2)} XLM on testnet.` };
    }
    if (type === 'tx') {
      if (input.length !== 64) return { ok: false, msg: 'Invalid transaction hash — must be exactly 64 hex characters.' };
      const r = await fetch(`${HORIZON}/transactions/${input}`);
      if (!r.ok) return { ok: false, msg: 'Transaction not found on Stellar testnet.' };
      const data = await r.json();
      return { ok: true, msg: `✅ Transaction verified! Ledger: ${data.ledger}. Time: ${new Date(data.created_at).toLocaleString()}` };
    }
    if (type === 'contract') {
      if (!input.startsWith('C') || input.length < 50)
        return { ok: false, msg: 'Invalid contract ID — Soroban contract IDs start with C.' };
      return { ok: true, msg: `✅ Contract ID format looks correct! Great work deploying your first Soroban contract.` };
    }
    if (type === 'url') {
      if (!input.startsWith('http')) return { ok: false, msg: 'Please enter a valid URL starting with https://' };
      return { ok: true, msg: `✅ Deployment URL recorded! Your app is live at: ${input}` };
    }
    return { ok: false, msg: 'Unknown verification type.' };
  } catch (e) {
    return { ok: false, msg: `Verification error: ${e.message}` };
  }
}

function initChallenge(container, moduleId) {
  const ch = CHALLENGES[moduleId];
  if (!ch) {
    container.innerHTML = '<p style="color:var(--text2);padding:40px">No challenge for this module.</p>';
    return;
  }
  const completedKey = `challenge_${moduleId}`;
  const completed = loadProgress(completedKey, null);

  container.innerHTML = `
    <div class="challenge-container">
      <div class="challenge-card">
        <div class="challenge-header">
          <div class="challenge-icon-lg">${ch.icon}</div>
          <div>
            <div class="challenge-title">${ch.title}</div>
            ${completed ? '<span class="challenge-completed-badge">✓ Completed</span>' : ''}
          </div>
        </div>
        <div class="challenge-desc">${ch.desc}</div>
        <div class="challenge-prompt"><strong>Vibecoding prompt to try:</strong><br>${ch.prompt}</div>
        <div class="challenge-input-wrap">
          <input class="challenge-input" id="challenge-input" type="text"
            placeholder="${ch.type === 'account' ? 'G... (56-char public key)' : ch.type === 'tx' ? 'Transaction hash (64 chars)' : ch.type === 'contract' ? 'C... (contract ID)' : 'https://...'}"
            value="${completed ? completed.input : ''}">
          <button class="btn btn-primary" id="challenge-verify-btn">Verify ✓</button>
        </div>
        <div class="challenge-status ${completed ? 'success' : ''}" id="challenge-status">${completed ? completed.msg : ''}</div>
        <div style="margin-top:12px;font-size:0.8rem;color:var(--text3)">💡 Hint: ${ch.hint}</div>
      </div>
    </div>`;

  document.getElementById('challenge-verify-btn').addEventListener('click', async () => {
    const input = document.getElementById('challenge-input').value;
    const btn = document.getElementById('challenge-verify-btn');
    const status = document.getElementById('challenge-status');
    btn.disabled = true; btn.textContent = 'Verifying...';
    status.className = 'challenge-status'; status.textContent = '';
    const result = await verifyChallenge(ch.type, input);
    status.textContent = result.msg;
    status.className = 'challenge-status ' + (result.ok ? 'success' : 'error');
    if (result.ok) {
      saveProgress(completedKey, { input, msg: result.msg, completedAt: new Date().toISOString() });
      showToast('Challenge completed! 🎉');
      recordActivity();
    }
    btn.disabled = false; btn.textContent = 'Verify ✓';
  });
}

// ===== PWA SERVICE WORKER =====
function registerSW() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}

// ===== TABS =====
function initTabs(panelData) {
  const tabs = $$('.tab');
  const panels = $$('.panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById('panel-' + target);
      if (panel) {
        panel.classList.add('active');
        if (panelData[target] && !panelData[target].loaded) {
          panelData[target].load();
          panelData[target].loaded = true;
        }
      }
    });
  });
}
