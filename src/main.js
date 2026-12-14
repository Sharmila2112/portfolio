// =========================================================
// Sharmila Abdulrazak · cinematic portfolio
// Vanilla JS, no dependencies.
// =========================================================

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const GH = 'https://github.com/Sharmila2112/';

// ============ Project catalogue (all real projects from the site) ============
const CAT_LABEL = {
  genai: 'GenAI & RAG',
  agents: 'Agents & automation',
  fullstack: 'Full-stack',
  cv: 'Computer vision',
};

const projects = [
  {
    id: 'forgevision',
    title: 'ForgeVision AI',
    kicker: 'Industrial inspection',
    badge: 'New',
    cats: ['cv', 'fullstack', 'genai'],
    hue: ['#071a24', '#ff8a3d', '#ffd29a'],
    motif: 'inspect',
    highlight: '192 tests · 8 CI jobs passing',
    summary:
      'A full-stack industrial visual inspection platform. Upload an image of a manufactured part and it runs whichever trained models are available (classification, anomaly detection, object detection and defect segmentation), stores every result against the SHA-256-verified checkpoint that produced it, shows why the model decided with Grad-CAM, anomaly heatmaps, boxes and masks, and writes an inspection report that may only restate stored evidence. If no model can run, it says so instead of guessing.',
    facts: [
      'Small CNN, ResNet-18 and ViT classifiers, Faster R-CNN detection, U-Net segmentation and an autoencoder anomaly detector trained on normal parts only, all served on CPU',
      'Evidence-grounded reports: TF-IDF retrieval over a licensed knowledge base, a template writer and an optional local LLM whose text is rejected unless every number and citation traces to stored results',
      'FastAPI, PostgreSQL 16 and Next.js in Docker Compose, with Alembic migrations, upload validation and a CI job that builds and boots the Docker image',
      'Licence-gated Colab notebooks for KolektorSDD2 are ready; they have not run on real data yet, so no real-data metric is claimed',
    ],
    stack: ['PyTorch', 'Faster R-CNN', 'U-Net', 'Grad-CAM', 'FastAPI', 'PostgreSQL', 'Next.js', 'Docker'],
    links: [
      { label: 'Code', href: GH + 'ForgeVision-AI' },
      { label: 'Architecture', href: GH + 'ForgeVision-AI/blob/main/docs/ARCHITECTURE.md' },
    ],
    shot: { src: '/forgevision-overview.webp', caption: 'Inspection dashboard, running with labelled synthetic smoke-test models' },
  },
  {
    id: 'research',
    title: 'AI Research Paper Assistant',
    kicker: 'Flagship',
    badge: 'Flagship',
    cats: ['genai'],
    hue: ['#2a0f05', '#ff6a3d', '#ffb547'],
    motif: 'rag',
    highlight: 'Top-1 accuracy 63% → 71%',
    summary:
      'A RAG assistant for research papers. It answers questions grounded in the text and cited by page, writes structured summaries, compares papers and drafts literature reviews. I built a 38-question benchmark over real papers and compared 18 retrieval configurations; hybrid BM25 + dense search with Reciprocal Rank Fusion raised top-1 accuracy from 63% to 71% and MRR from 0.703 to 0.765.',
    facts: [
      'FastAPI service with upload validation and clear error codes',
      'Docker image built and smoke-tested in GitHub Actions',
      '38 tests, including end-to-end upload → embed → retrieve',
    ],
    stack: ['LangChain', 'ChromaDB', 'BGE embeddings', 'BM25 + RRF', 'Gemini', 'FastAPI', 'Docker', 'pytest'],
    links: [
      { label: 'Code', href: GH + 'ai-research-paper-assistant' },
      { label: 'Evaluation results', href: GH + 'ai-research-paper-assistant#evaluation' },
    ],
    chart: true,
  },
  {
    id: 'notes',
    title: 'Notes to Action',
    kicker: 'LLM reliability',
    cats: ['fullstack', 'genai'],
    hue: ['#0b1433', '#5b7cff', '#9fb4ff'],
    motif: 'notes',
    highlight: 'Retry → strict JSON → fallback',
    summary:
      'Turns messy meeting notes into owned, prioritised tasks. Model failures are handled explicitly: a retry, a strict-JSON retry, then a deterministic fallback. Duplicates are merged, and every run is stored as step events you can replay as a diagram.',
    stack: ['TypeScript', 'React', 'Express', 'PostgreSQL', 'OpenAPI', 'Playwright'],
    links: [{ label: 'Code', href: GH + 'Notes-to-Action' }],
  },
  {
    id: 'laptop',
    title: 'AI Laptop Customer Support Agent',
    kicker: 'Email agent',
    cats: ['agents'],
    hue: ['#06201c', '#18b8a6', '#7cf2e2'],
    motif: 'mail',
    highlight: 'LLM extracts, code decides',
    summary:
      'An email sales assistant. An LLM extracts budget, RAM and storage from free text; deterministic JavaScript normalises "80k", "1 lakh" and "1 TB"; a parameterised SQL query searches inventory; and Gmail replies with matches and the assumptions it made, or asks for clarification.',
    stack: ['n8n', 'OpenAI', 'PostgreSQL', 'Gmail API', 'JavaScript'],
    links: [{ label: 'Code', href: GH + 'ai-laptop-customer-support-agent' }],
  },
  {
    id: 'taskmgr',
    title: 'AI Task Manager',
    kicker: 'Multi-user app',
    cats: ['fullstack', 'genai'],
    hue: ['#1a0b2e', '#8b6cff', '#d3c6ff'],
    motif: 'kanban',
    highlight: '22 pytest tests in CI',
    summary:
      'A multi-user Flask app where a Gemini assistant turns plain English into tasks using schema-constrained JSON and writes progress reports. Includes CSRF protection, an open-redirect fix, per-user data isolation and 22 pytest tests in CI.',
    stack: ['Flask', 'SQLAlchemy', 'PostgreSQL', 'Gemini', 'pytest'],
    links: [{ label: 'Code', href: GH + 'ai-task-manager' }],
  },
  {
    id: 'research-agent',
    title: 'n8n AI Research Agent',
    kicker: 'Tool-using agent · MCP',
    cats: ['agents', 'genai'],
    hue: ['#081a2e', '#2f8cff', '#8fd0ff'],
    motif: 'web',
    highlight: 'Cited reports by email',
    summary:
      'A tool-using agent that researches a topic on the live web through Tavily over MCP, then emails a cited report in a fixed structure, with a Word attachment. Source rules keep citations to reputable outlets and label vendor claims.',
    stack: ['n8n', 'OpenAI', 'Tavily MCP', 'Gmail'],
    links: [{ label: 'Code', href: GH + 'n8n-ai-research-agent' }],
  },
  {
    id: 'sheets',
    title: 'Google Sheets Task Agent',
    kicker: 'Chat agent',
    cats: ['agents'],
    hue: ['#08210f', '#2fbf63', '#a6f5c2'],
    motif: 'grid',
    highlight: 'Reads and updates via tool calls',
    summary:
      "A chat agent that reads and updates a task tracker in Google Sheets through tool calls. Ask what's overdue or what to focus on, or tell it to add a task or mark one done; today's date is in the prompt so it can reason about deadlines.",
    stack: ['n8n', 'OpenAI', 'Google Sheets', 'Tool calling'],
    links: [{ label: 'Code', href: GH + 'n8n-data-analyst-agent' }],
  },
  {
    id: 'airdraw',
    title: 'Anime AirDraw',
    kicker: 'Real-time vision',
    cats: ['cv'],
    hue: ['#2b0620', '#ff4fa3', '#ffc1e3'],
    motif: 'hand',
    highlight: 'Draw in the air with gestures',
    summary:
      'Real-time drawing in the air with hand gestures. MediaPipe hand tracking with adaptive landmark smoothing and gesture debouncing, particle effects, GPU bloom, and a browser control panel backed by a hardened local API.',
    stack: ['MediaPipe', 'OpenCV', 'ModernGL', 'Python'],
    links: [{ label: 'Code', href: GH + 'anime-airdraw' }],
  },
  {
    id: 'yolo',
    title: 'Real-Time Object Detection',
    kicker: '80 COCO classes',
    cats: ['cv'],
    hue: ['#241a02', '#e0a800', '#ffe48a'],
    motif: 'detect',
    highlight: 'CPU-only YOLOv3-tiny',
    summary:
      'Detects 80 COCO object classes from a webcam or video file with a pretrained YOLOv3-tiny network on OpenCV DNN, with confidence filtering and non-max suppression. CPU-only, with a configurable command-line interface and tests.',
    stack: ['YOLO', 'OpenCV DNN', 'NumPy', 'Python'],
    links: [{ label: 'Code', href: GH + 'Object-detection-using-yolo' }],
  },
];

const rowsDef = [
  { key: 'top', title: 'Top picks', sub: 'Start here', ids: ['forgevision', 'research', 'notes', 'laptop', 'taskmgr'], ranked: true },
  { key: 'genai', title: 'GenAI & RAG', sub: 'Grounded, cited, benchmarked' },
  { key: 'agents', title: 'Agents & automation', sub: 'Tools, workflows and email' },
  { key: 'fullstack', title: 'Full-stack builds', sub: 'Apps with tests in CI' },
  { key: 'cv', title: 'Computer vision', sub: 'Real-time, on the camera' },
];

// ============ Poster art: generated SVG, one motif per project ============
function art(p, uid) {
  const [dark, mid, light] = p.hue;
  const g = `g${uid}`;
  const glow = `w${uid}`;
  const motifs = {
    inspect: `
      <g transform="translate(150 50)">
        <rect width="270" height="180" rx="10" fill="#2a3138" stroke="${light}" stroke-opacity=".35"/>
        ${Array.from({ length: 16 }, (_, i) => `<line x1="10" y1="${14 + i * 10}" x2="260" y2="${14 + i * 10}" stroke="#fff" stroke-opacity="${0.03 + (i % 3) * 0.015}"/>`).join('')}
        <path d="M70 120 L150 92 L176 96" stroke="#11161b" stroke-width="5" stroke-linecap="round" fill="none"/>
        <ellipse cx="128" cy="104" rx="70" ry="38" fill="url(#h${uid})"/>
        <rect x="56" y="74" width="134" height="58" rx="3" fill="none" stroke="${light}" stroke-width="3"/>
        <rect x="56" y="54" width="148" height="20" fill="${light}"/>
        <text x="62" y="69" font-family="JetBrains Mono,monospace" font-size="13" font-weight="700" fill="${dark}">scratch · anomaly</text>
      </g>
      <line x1="140" y1="150" x2="430" y2="150" stroke="${mid}" stroke-width="2" opacity=".8" filter="url(#${glow})"/>
      <g transform="translate(40 60)" fill="none" stroke="${light}" stroke-width="3" opacity=".75"><path d="M0 22V0h22M78 0h22v22M100 78v22H78M22 100H0V78"/></g>`,
    rag: `
      <g opacity=".9">
        ${[0, 1, 2].map((i) => `<rect x="${330 + i * 34}" y="${40 + i * 18}" width="120" height="150" rx="8" fill="${dark}" stroke="${light}" stroke-opacity=".5"/>
        ${[0, 1, 2, 3, 4, 5].map((j) => `<rect x="${344 + i * 34}" y="${62 + i * 18 + j * 18}" width="${70 + ((i + j) % 3) * 12}" height="5" rx="2.5" fill="${light}" opacity="${0.25 + j * 0.05}"/>`).join('')}`).join('')}
      </g>
      <g stroke="${light}" stroke-width="1.4" opacity=".7">
        <line x1="150" y1="120" x2="330" y2="80"/><line x1="150" y1="120" x2="364" y2="150"/><line x1="150" y1="120" x2="398" y2="210"/>
      </g>
      <circle cx="150" cy="120" r="34" fill="url(#${g})" filter="url(#${glow})"/>
      <circle cx="150" cy="120" r="14" fill="#fff" opacity=".9"/>`,
    notes: `
      ${[[60, 50, -8], [170, 70, 6], [100, 140, 3]].map(([x, y, r]) => `<g transform="rotate(${r} ${x + 50} ${y + 45})"><rect x="${x}" y="${y}" width="100" height="90" rx="6" fill="${light}" opacity=".85"/><rect x="${x + 12}" y="${y + 18}" width="60" height="5" rx="2" fill="${dark}" opacity=".5"/><rect x="${x + 12}" y="${y + 32}" width="72" height="5" rx="2" fill="${dark}" opacity=".4"/></g>`).join('')}
      <path d="M300 130h60" stroke="${light}" stroke-width="4" stroke-linecap="round" marker-end="url(#a${uid})"/>
      ${[0, 1, 2, 3].map((i) => `<g transform="translate(390 ${64 + i * 36})"><rect width="22" height="22" rx="5" fill="none" stroke="${light}" stroke-width="2.5"/><path d="M5 11l5 5 8-10" stroke="${mid}" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="34" y="8" width="${80 - i * 8}" height="6" rx="3" fill="${light}" opacity=".6"/></g>`).join('')}`,
    mail: `
      <g transform="translate(70 60)" filter="url(#${glow})"><rect width="170" height="120" rx="10" fill="url(#${g})"/><path d="M0 8l85 62 85-62" fill="none" stroke="#fff" stroke-width="5" opacity=".85"/></g>
      <g transform="translate(300 70)"><rect width="190" height="118" rx="8" fill="${dark}" stroke="${light}" stroke-opacity=".6" stroke-width="2"/><rect x="12" y="12" width="166" height="94" rx="4" fill="${mid}" opacity=".25"/><rect x="-18" y="118" width="226" height="12" rx="6" fill="${light}" opacity=".55"/>
      <text x="95" y="70" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="20" fill="${light}">₹80k · 16GB</text></g>`,
    kanban: `
      ${[0, 1, 2].map((c) => `<g transform="translate(${80 + c * 140} 40)"><rect width="120" height="200" rx="10" fill="${dark}" stroke="${light}" stroke-opacity=".35"/><rect x="12" y="12" width="50" height="7" rx="3" fill="${light}" opacity=".7"/>
        ${[0, 1, 2].slice(0, 3 - c).map((k) => `<rect x="12" y="${34 + k * 52}" width="96" height="42" rx="7" fill="url(#${g})" opacity="${0.95 - k * 0.2}"/>`).join('')}</g>`).join('')}`,
    web: `
      <g transform="translate(160 130)"><circle r="92" fill="none" stroke="${light}" stroke-opacity=".6" stroke-width="2"/><ellipse rx="40" ry="92" fill="none" stroke="${light}" stroke-opacity=".45"/><ellipse rx="92" ry="34" fill="none" stroke="${light}" stroke-opacity=".45"/><line x1="-92" x2="92" stroke="${light}" stroke-opacity=".4"/></g>
      ${[[330, 60], [420, 110], [360, 190], [460, 210]].map(([x, y]) => `<line x1="250" y1="130" x2="${x}" y2="${y}" stroke="${light}" stroke-opacity=".5"/><circle cx="${x}" cy="${y}" r="10" fill="url(#${g})" filter="url(#${glow})"/>`).join('')}`,
    grid: `
      <g transform="translate(70 40)">${Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<rect x="${c * 64}" y="${r * 34}" width="60" height="30" rx="3" fill="${(r * 7 + c * 3) % 5 === 0 ? mid : dark}" stroke="${light}" stroke-opacity=".25" opacity="${r === 0 ? 1 : 0.85}"/>`).join('')).join('')}</g>
      <g transform="translate(380 150)" filter="url(#${glow})"><rect width="120" height="64" rx="16" fill="url(#${g})"/><circle cx="34" cy="32" r="6" fill="#fff"/><circle cx="60" cy="32" r="6" fill="#fff"/><circle cx="86" cy="32" r="6" fill="#fff"/></g>`,
    hand: `
      <path d="M40 200 C 120 40, 220 260, 300 110 S 460 60, 520 150" fill="none" stroke="url(#${g})" stroke-width="10" stroke-linecap="round" filter="url(#${glow})"/>
      ${Array.from({ length: 22 }, (_, i) => `<circle cx="${60 + i * 21 + (i % 3) * 6}" cy="${80 + ((i * 47) % 140)}" r="${1.5 + (i % 4)}" fill="${light}" opacity="${0.3 + (i % 5) * 0.12}"/>`).join('')}
      <g fill="${light}" opacity=".9">${[[420, 70], [440, 60], [460, 66], [478, 80], [404, 98]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === 4 ? 7 : 6}"/>`).join('')}</g>`,
    detect: `
      ${[[60, 60, 130, 150, 'person 0.91'], [230, 110, 110, 90, 'cup 0.84'], [370, 50, 140, 170, 'laptop 0.88']].map(([x, y, w, h, t]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${mid}" fill-opacity=".1" stroke="${light}" stroke-width="3"/><rect x="${x}" y="${y - 20}" width="${t.length * 8.5 + 10}" height="20" fill="${light}"/><text x="${x + 6}" y="${y - 5}" font-family="JetBrains Mono,monospace" font-size="13" fill="${dark}" font-weight="700">${t}</text>`).join('')}`,
  };
  return `<svg class="poster-art" viewBox="0 0 560 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${light}"/><stop offset="1" stop-color="${mid}"/></linearGradient>
      <radialGradient id="r${uid}" cx=".75" cy=".2" r=".9"><stop offset="0" stop-color="${mid}" stop-opacity=".55"/><stop offset="1" stop-color="${dark}" stop-opacity="0"/></radialGradient>
      <filter id="${glow}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <radialGradient id="h${uid}"><stop offset="0" stop-color="#ff3d2e" stop-opacity=".85"/><stop offset=".5" stop-color="#ffb547" stop-opacity=".45"/><stop offset="1" stop-color="#ffb547" stop-opacity="0"/></radialGradient>
      <marker id="a${uid}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="${light}"/></marker>
    </defs>
    <rect width="560" height="280" fill="${dark}"/>
    <rect width="560" height="280" fill="url(#r${uid})"/>
    <g opacity=".08" stroke="#fff">${Array.from({ length: 14 }, (_, i) => `<line x1="${i * 44}" y1="0" x2="${i * 44 - 120}" y2="280"/>`).join('')}</g>
    ${motifs[p.motif] || ''}
  </svg>`;
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ICON = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>',
  info: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  ext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
};

let uidCounter = 0;
function tileHTML(p, rank) {
  const uid = ++uidCounter;
  const code = p.links[0].href;
  return `<article class="tile" data-id="${p.id}">
    ${rank ? `<span class="rank" aria-hidden="true">${rank}</span>` : ''}
    <div class="poster" style="--p-bg:${p.hue[0]}">
      ${art(p, uid)}
      ${p.badge ? `<span class="poster-badge">${esc(p.badge)}</span>` : ''}
      <div class="poster-label"><small>${esc(p.kicker)}</small><strong>${esc(p.title)}</strong></div>
    </div>
    <button class="tile-btn" type="button" aria-label="${esc(p.title)}: details" data-open="${p.id}"></button>
    <div class="peek" data-open="${p.id}">
      <p class="peek-name">${esc(p.title)}</p>
      <div class="peek-actions">
        <a class="round solid" href="${code}" target="_blank" rel="noopener" aria-label="Open ${esc(p.title)} code on GitHub" tabindex="-1">${ICON.play}</a>
        <button class="round push" type="button" data-open="${p.id}" aria-label="More about ${esc(p.title)}" tabindex="-1">${ICON.info}</button>
      </div>
      <p class="peek-meta"><span class="hl">${esc(p.highlight)}</span></p>
      <ul class="peek-tags">${p.stack.slice(0, 3).map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
    </div>
  </article>`;
}

function rowHTML(def) {
  const list = def.ids ? def.ids.map((id) => projects.find((p) => p.id === id)) : projects.filter((p) => p.cats.includes(def.key));
  return `<section class="row" data-row="${def.key}" aria-labelledby="row-${def.key}">
    <div class="row-head"><h2 class="row-title" id="row-${def.key}">${esc(def.title)}</h2><span class="row-sub">${esc(def.sub)}</span></div>
    <div class="rail-wrap">
      <button class="rail-btn prev" type="button" aria-label="Scroll ${esc(def.title)} left" disabled>${ICON.left}</button>
      <div class="rail${def.ranked ? ' top10' : ''}">${list.map((p, i) => tileHTML(p, def.ranked ? i + 1 : 0)).join('')}</div>
      <button class="rail-btn next" type="button" aria-label="Scroll ${esc(def.title)} right">${ICON.right}</button>
    </div>
  </section>`;
}

const rowsEl = document.getElementById('rows');
function spotlightHTML() {
  const p = projects.find((x) => x.id === 'forgevision');
  return `<section class="spotlight" data-row="top" aria-labelledby="spot-title">
    <div class="spot-copy">
      <p class="row-eyebrow">Latest project</p>
      <h2 class="spot-title" id="spot-title">${esc(p.title)}</h2>
      <p class="spot-tag">Industrial visual inspection with traceable model outputs, visual explanations and evidence-grounded reports.</p>
      <ul class="spot-points">
        <li><b>4</b>vision tasks: classify, detect, segment, anomaly</li>
        <li><b>192</b>automated tests across ML and backend</li>
        <li><b>8</b>CI jobs passing on GitHub</li>
      </ul>
      <div class="m-actions">
        <button class="btn btn-play" type="button" data-open="${p.id}">${ICON.play}See how it works</button>
        <a class="btn btn-glass" href="${p.links[0].href}" target="_blank" rel="noopener">${ICON.ext}Code</a>
      </div>
    </div>
    <div class="spot-screen">
      <div class="screen-frame"><img src="${p.shot.src}" alt="${esc(p.title)} inspection dashboard" width="1200" height="1042" loading="lazy" decoding="async" /><span class="scan" aria-hidden="true"></span></div>
      <p class="screen-cap">${esc(p.shot.caption)}</p>
    </div>
  </section>`;
}
rowsEl.innerHTML = rowsDef.map((d, i) => rowHTML(d) + (i === 0 ? spotlightHTML() : '')).join('');

// Rail arrows
rowsEl.querySelectorAll('.rail-wrap').forEach((wrap) => {
  const rail = wrap.querySelector('.rail');
  const prev = wrap.querySelector('.prev');
  const next = wrap.querySelector('.next');
  const update = () => {
    prev.disabled = rail.scrollLeft <= 4;
    next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
  };
  const step = (dir) => rail.scrollBy({ left: dir * rail.clientWidth * 0.85, behavior: reduceMotion ? 'auto' : 'smooth' });
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  rail.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
});

// Genre filter
const genres = document.querySelectorAll('.genre');
genres.forEach((btn) =>
  btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    genres.forEach((b) => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    rowsEl.querySelectorAll('.row, .spotlight').forEach((row) => {
      row.hidden = row.classList.contains('spotlight') ? f !== 'all' : !(f === 'all' || row.dataset.row === f);
      if (!row.hidden) row.classList.add('in-view');
    });
    window.dispatchEvent(new Event('resize'));
  })
);

// ============ Details modal ============
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const panel = modal.querySelector('.modal-panel');
let lastFocus = null;

function openModal(id) {
  const p = projects.find((x) => x.id === id);
  if (!p) return;
  lastFocus = document.activeElement;
  const uid = ++uidCounter;
  modalBody.innerHTML = `
    <div class="m-hero" style="--p-bg:${p.hue[0]}">
      ${art(p, uid)}
      <div class="m-hero-copy">
        <small>${esc(p.kicker.toUpperCase())}</small>
        <h2 id="modal-title">${esc(p.title)}</h2>
        <div class="m-actions">
          ${p.links.map((l, i) => `<a class="btn ${i === 0 ? 'btn-play' : 'btn-glass'}" href="${l.href}" target="_blank" rel="noopener">${i === 0 ? ICON.play : ICON.ext}${esc(l.label)}</a>`).join('')}
        </div>
      </div>
    </div>
    <div class="m-body">
      <div>
        <p class="m-meta"><span class="hl">${esc(p.highlight)}</span>${p.cats.map((c) => `<span class="meta-box">${esc(CAT_LABEL[c])}</span>`).join('')}</p>
        <p>${esc(p.summary)}</p>
        ${p.facts ? `<ul class="m-facts">${p.facts.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}
      </div>
      <dl class="m-side">
        <dt>Stack</dt><dd>${p.stack.map(esc).join(', ')}</dd>
        <dt>Genres</dt><dd>${p.cats.map((c) => esc(CAT_LABEL[c])).join(', ')}</dd>
        <dt>Source</dt><dd><a href="${p.links[0].href}" target="_blank" rel="noopener">GitHub repository</a></dd>
      </dl>
      ${p.shot ? `
      <figure class="m-shot"><img src="${p.shot.src}" alt="${esc(p.title)} ${esc(p.shot.caption.toLowerCase())}" loading="lazy" /><figcaption>${esc(p.shot.caption)}</figcaption></figure>` : ''}
      ${p.chart ? `
      <div class="m-chart" aria-label="Retrieval benchmark: top-1 accuracy rose from 63% to 71%, MRR from 0.703 to 0.765">
        <h3>Retrieval benchmark</h3>
        <div class="bar-row"><span>Top-1, baseline</span><div class="bar"><div class="bar-fill muted" style="--w:63%"></div></div><span class="bar-val">63%</span></div>
        <div class="bar-row"><span>Top-1, hybrid</span><div class="bar"><div class="bar-fill" style="--w:71%"></div></div><span class="bar-val">71%</span></div>
        <div class="bar-row"><span>MRR, baseline</span><div class="bar"><div class="bar-fill muted" style="--w:70.3%"></div></div><span class="bar-val">0.703</span></div>
        <div class="bar-row"><span>MRR, hybrid</span><div class="bar"><div class="bar-fill" style="--w:76.5%"></div></div><span class="bar-val">0.765</span></div>
        <p class="chart-note">38 labelled questions over real arXiv papers.</p>
      </div>` : ''}
    </div>`;
  modal.hidden = false;
  document.body.classList.add('no-scroll');
  modal.scrollTop = 0;
  panel.focus({ preventScroll: true });
  const chart = modalBody.querySelector('.m-chart');
  if (chart) requestAnimationFrame(() => requestAnimationFrame(() => chart.classList.add('go')));
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove('no-scroll');
  if (lastFocus) lastFocus.focus();
}

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href]');
  if (link && !link.hasAttribute('data-open')) return;
  const opener = e.target.closest('[data-open]');
  if (opener) { e.preventDefault(); openModal(opener.dataset.open); return; }
  if (e.target.closest('[data-close]')) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (modal.hidden) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'Tab') {
    const f = [...panel.querySelectorAll('a[href], button:not([disabled])')];
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

document.getElementById('more-info').addEventListener('click', () => {
  document.getElementById('about').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
});

// ============ Top bar ============
const topbar = document.querySelector('.topbar');
const onScroll = () => topbar.classList.toggle('solid', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const menuBtn = document.getElementById('menu-btn');
const navMenu = document.getElementById('nav-menu');
menuBtn.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
navMenu.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  })
);

// Highlight the current section in the nav
const navLinks = [...navMenu.querySelectorAll('a')];
const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const id = en.target.classList.contains('billboard') ? 'main' : en.target.id;
      navLinks.forEach((a) => a.classList.toggle('is-current', a.getAttribute('href') === '#' + id));
    }),
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.filter((s) => s.id !== 'main').forEach((s) => spy.observe(s));
  spy.observe(document.querySelector('.billboard'));
  navLinks[0].classList.add('is-current');
}

try {
// ============ Opening ident (once per visit) ============
const ident = document.getElementById('ident');
try {
  if (!reduceMotion && !sessionStorage.getItem('sa-ident')) {
    sessionStorage.setItem('sa-ident', '1');
    ident.classList.add('play');
    ident.addEventListener('click', () => ident.remove());
    setTimeout(() => ident.remove(), 2200);
  } else ident.remove();
} catch { ident.remove(); }
} catch (err) { console.warn('enhancement skipped', err); }

// ============ Billboard backdrop: drifting neural network ============
(function backdrop() {
  const cv = document.getElementById('bb-canvas');
  if (!cv || reduceMotion) return;
  const ctx = cv.getContext('2d');
  let w, h, dpr, nodes, raf, running = true;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = cv.clientWidth; h = cv.clientHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(70, (w * h) / 22000));
    nodes = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      c: Math.random() < 0.7 ? '255,166,80' : '150,120,255',
    }));
  };
  const tick = () => {
    ctx.clearRect(0, 0, w, h);
    for (const a of nodes) {
      a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;
    }
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 150) {
          ctx.strokeStyle = `rgba(${a.c},${0.16 * (1 - d / 150)})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      ctx.fillStyle = `rgba(${a.c},0.55)`;
      ctx.beginPath(); ctx.arc(a.x, a.y, 1.6, 0, Math.PI * 2); ctx.fill();
    }
    if (running) raf = requestAnimationFrame(tick);
  };
  resize();
  window.addEventListener('resize', resize);
  const io = new IntersectionObserver(([e]) => {
    running = e.isIntersecting && !document.hidden;
    cancelAnimationFrame(raf);
    if (running) raf = requestAnimationFrame(tick);
  });
  io.observe(cv);
  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
    cancelAnimationFrame(raf);
    if (running) raf = requestAnimationFrame(tick);
  });
  tick();
})();

// ============ Reveal on scroll ============
const revealTargets = document.querySelectorAll('.band-title, .band-text, .principles li, .episode, .extra-card, .genre-tile, .contact-form, .contact-list, .about-poster');
try {
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
      }),
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );
    revealTargets.forEach((el) => { el.classList.add('reveal'); io.observe(el); });
    document.documentElement.classList.add('can-reveal');
    // Safety net: never leave content hidden if the observer stalls
    setTimeout(() => revealTargets.forEach((el) => el.classList.add('in-view')), 6000);
  }
} catch {
  document.documentElement.classList.remove('can-reveal');
}

try {
// Count-up for the stat strip
if (!reduceMotion) {
  document.querySelectorAll('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const t0 = performance.now() + 400;
    const step = (t) => {
      const k = Math.min(1, Math.max(0, (t - t0) / 1200));
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    el.textContent = '0';
    requestAnimationFrame(step);
  });
}
} catch (err) { console.warn('enhancement skipped', err); }

try {
// ============ Card glare (follows the pointer) ============
if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
  rowsEl.addEventListener('pointermove', (e) => {
    const tile = e.target.closest('.tile');
    if (!tile) return;
    const r = tile.getBoundingClientRect();
    tile.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
    tile.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
  }, { passive: true });
}
} catch (err) { console.warn('enhancement skipped', err); }

// ============ Scroll progress ============
const progress = document.getElementById('progress');
const setProgress = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
};
window.addEventListener('scroll', setProgress, { passive: true });
setProgress();

// ============ Contact form (Formspree, no page reload) ============
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Sending…';
  status.textContent = '';
  try {
    const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(String(res.status));
    form.reset();
    status.textContent = 'Thanks, your message was sent. I’ll reply by email.';
  } catch {
    status.textContent = 'Sorry, that didn’t send. Please email me directly at sharmila949231@gmail.com.';
  } finally {
    btn.disabled = false;
    btn.textContent = 'Send message';
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
