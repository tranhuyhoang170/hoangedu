import { catalog } from './catalog.js';

const app = document.getElementById('app');
const cache = {};
let cleanup = null;   // hàm dọn dẹp của trang hiện tại (3D, đồng hồ…)

/* ---------- tiện ích ---------- */
export const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem('hdh:' + k)); return v ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('hdh:' + k, JSON.stringify(v)); } catch {} }
};
let mathTries = 0;
function loadScript(src) {
  return new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
}
export function math(el) {
  if (!window.renderMathInElement && ++mathTries === 16) {
    // CDN chính chậm hoặc bị chặn: tải KaTeX từ CDN dự phòng
    const b = 'https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/';
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = b + 'katex.min.css'; document.head.appendChild(l);
    (window.katex ? Promise.resolve() : loadScript(b + 'katex.min.js')).then(() => loadScript(b + 'contrib/auto-render.min.js')).catch(() => {});
  }
  if (window.renderMathInElement) {
    try {
      renderMathInElement(el, {
        delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
        throwOnError: false
      });
    } catch {}
  } else setTimeout(() => math(el), 250);
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const findCourse = slug => {
  for (const s of catalog.subjects) for (const c of s.courses) if (c.slug === slug) return { s, c };
  return null;
};
async function loadCourse(slug) {
  if (!cache[slug]) cache[slug] = (await import(`../courses/${slug}/index.js`)).default;
  return cache[slug];
}
const progKey = slug => 'prog:' + slug;
const getProg = slug => store.get(progKey(slug), { ch: {}, fm: {}, quiz: {}, exam: {} });
const setProg = (slug, p) => store.set(progKey(slug), p);

/* ---------- biểu tượng ---------- */
const IC = {
  book: '<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="var(--soft)"/><path d="M12 15c5-2 9-1 12 2 3-3 7-4 12-2v18c-5-2-9-1-12 2-3-3-7-4-12-2z" fill="none" stroke="var(--blue)" stroke-width="3" stroke-linejoin="round"/><path d="M24 17v18" stroke="var(--blue)" stroke-width="3"/></svg>',
  list: '<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="var(--soft)"/><path d="M14 16h4M14 24h4M14 32h4M22 16h12M22 24h12M22 32h12" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/></svg>',
  wave: '<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="var(--soft)"/><path d="M12 12q12 36 24 0" fill="none" stroke="var(--blue)" stroke-width="3"/><path d="M10 32L38 20" stroke="var(--red)" stroke-width="3"/></svg>',
  cube: '<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="var(--soft)"/><ellipse cx="24" cy="14" rx="10" ry="4" fill="none" stroke="var(--blue)" stroke-width="3"/><path d="M14 14v18a10 4 0 0 0 20 0V14" fill="none" stroke="var(--blue)" stroke-width="3"/></svg>',
  check: '<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="var(--soft)"/><circle cx="24" cy="24" r="12" fill="none" stroke="var(--ok)" stroke-width="3"/><path d="M18 24l4 4 8-8" fill="none" stroke="var(--ok)" stroke-width="3" stroke-linecap="round"/></svg>',
  calc: '<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="var(--soft)"/><rect x="14" y="9" width="20" height="30" rx="4" fill="none" stroke="var(--blue)" stroke-width="3"/><rect x="18" y="13" width="12" height="6" rx="1" fill="var(--hi)"/><g fill="var(--blue)"><circle cx="19" cy="25" r="1.8"/><circle cx="24" cy="25" r="1.8"/><circle cx="29" cy="25" r="1.8"/><circle cx="19" cy="31" r="1.8"/><circle cx="24" cy="31" r="1.8"/><circle cx="29" cy="31" r="1.8"/></g></svg>',
  clock: '<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="var(--soft)"/><circle cx="24" cy="25" r="12" fill="none" stroke="var(--red)" stroke-width="3"/><path d="M24 18v7l5 3M20 10h8" fill="none" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/></svg>'
};

const SECTIONS = [
  ['', 'Tổng quan', 'book'],
  ['ly-thuyet', 'Lý thuyết', 'book'],
  ['dang-bai', 'Dạng bài tổng hợp', 'list'],
  ['truc-quan', 'Trực quan 2D', 'wave'],
  ['hinh-3d', 'Hình học 3D', 'cube'],
  ['may-tinh', 'Bấm máy tính', 'calc'],
  ['trac-nghiem', 'Trắc nghiệm', 'check'],
  ['de-thi', 'Đề thi thử', 'clock']
];

/* ---------- router ---------- */
async function route() {
  if (cleanup) { try { cleanup(); } catch {} cleanup = null; }
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  const [slug, section = '', id] = parts;
  document.querySelectorAll('.mainnav a').forEach(a => {
    const n = a.dataset.nav;
    a.classList.toggle('on', (!slug && n === 'home') || (slug === 'toan-9' && ((n === '3d' && section === 'hinh-3d') || (n === 'calc' && section === 'may-tinh') || (n === 'exam' && section === 'de-thi') || (n === 'toan-9' && !['hinh-3d', 'de-thi', 'may-tinh'].includes(section)))));
  });
  try {
    if (!slug) { renderHome(); }
    else {
      const found = findCourse(slug);
      if (!found || !found.c.ready) { renderMissing(found); }
      else {
        const C = await loadCourse(slug);
        await renderCourse(C, found, section, id);
      }
    }
  } catch (e) {
    console.error(e);
    app.innerHTML = `<div class="wrap band"><h2>Không tải được trang</h2><p class="muted">Kiểm tra kết nối mạng rồi tải lại trang.</p><a class="btn" href="#/">Về trang chủ</a></div>`;
  }
  math(app);
  window.scrollTo(0, 0);
}

/* ---------- trang chủ ---------- */
function renderHome() {
  document.title = 'Học Dễ Hiểu · Học miễn phí, dễ hiểu';
  app.innerHTML = `
  <section class="band blueband">
    <div class="wrap hero">
      <div>
        <h1>Học dễ hiểu, <em>miễn phí</em> cho mọi học sinh</h1>
        <p class="lead">Bắt đầu với Toán 9 ôn thi vào lớp 10: kiến thức có hình vẽ, dạng bài tổng hợp có lời giải từng bước, hình học 3D xoay được bằng tay và đề thi thử có bấm giờ.</p>
        <div class="stats"><div><b>10</b>chủ đề lý thuyết</div><div><b>27</b>dạng bài tổng hợp</div><div><b>69</b>câu trắc nghiệm</div><div><b>5</b>đề thi thử</div></div>
        <div class="btns"><a class="btn yel" href="#/toan-9">Vào học Toán 9</a><a class="btn ghost" href="#/toan-9/hinh-3d">Xem hình 3D</a></div>
      </div>
      ${HERO}
    </div>
  </section>
  <section class="band">
    <div class="wrap">
      <h2>Chọn môn và lớp</h2>
      <p class="lead">Hiện đã có Toán 9 ôn thi vào 10. Các môn và lớp khác đang được soạn.</p>
      <div class="subjects">${catalog.subjects.map(s => `
        <div class="subject">
          <div><div class="name"><span class="dot" style="background:${s.color}">${esc(s.name[0])}</span><h3 style="margin:0">${esc(s.name)}</h3></div><p class="muted" style="margin-top:8px;font-size:15px">${esc(s.desc)}</p></div>
          <div class="courses">${s.courses.map(c => `
            <a class="course ${c.ready ? '' : 'off'}" href="#/${c.slug}" ${c.ready ? '' : 'aria-disabled="true" tabindex="-1"'}>
              <span class="tag ${c.ready ? 'g' : 'b'}">${c.ready ? 'Đang mở' : 'Sắp có'}</span>
              <b>${esc(c.grade)} · ${esc(c.title)}</b><small>${esc(c.desc)}</small>
            </a>`).join('')}</div>
        </div>`).join('')}</div>
    </div>
  </section>
  <section class="band paper">
    <div class="wrap">
      <h2>Học thế nào cho hiệu quả?</h2>
      <div class="feat">
        <div>${IC.book}<h4>Hiểu bằng hình</h4><p class="muted">Mỗi chủ đề có hình minh hoạ, công thức cần nhớ và lỗi hay gặp.</p></div>
        <div>${IC.list}<h4>Luyện theo dạng</h4><p class="muted">27 dạng bài tổng hợp: cách nhận diện, các bước giải, ví dụ và bài tự luyện.</p></div>
        <div>${IC.cube}<h4>Thấy được không gian</h4><p class="muted">Xoay hình trụ, nón, cầu; xem chúng được tạo ra bằng phép quay và trải phẳng ra sao.</p></div>
        <div>${IC.calc}<h4>Bấm máy nhanh, chắc</h4><p class="muted">Hướng dẫn Casio fx-580VN X và fx-570VN Plus: giải phương trình, hệ, kiểm tra rút gọn bằng CALC.</p></div>
        <div>${IC.clock}<h4>Thi thử như thật</h4><p class="muted">Bấm giờ 120 phút, làm ra giấy, rồi mở lời giải và biểu điểm để tự chấm.</p></div>
      </div>
    </div>
  </section>`;
}
function renderMissing(found) {
  app.innerHTML = `<div class="wrap band"><h2>${found ? esc(found.s.name + ' · ' + found.c.grade) + ' đang được soạn' : 'Không tìm thấy trang'}</h2><p class="muted">Các em quay lại sau nhé. Trong lúc chờ, hãy học Toán 9.</p><a class="btn pri" href="#/toan-9">Học Toán 9</a></div>`;
}

/* ---------- khung khoá học ---------- */
async function renderCourse(C, found, section, id) {
  const base = '#/' + C.slug;
  const head = `
  <section class="blueband chead">
    <div class="wrap">
      <div class="crumbs"><a href="#/">Môn học</a> › ${esc(found.s.name)} › ${esc(found.c.grade)}</div>
      <h1>${esc(C.title)}</h1>
      <p class="lead" style="margin:0">${esc(C.subtitle)}</p>
      <nav class="tabs" aria-label="Mục của khoá học">${SECTIONS.map(([k, n]) => `<a href="${base}${k ? '/' + k : ''}" class="${k === section ? 'on' : ''}">${n}</a>`).join('')}</nav>
    </div>
  </section>`;
  const body = document.createElement('div');
  body.className = 'wrap band';
  app.innerHTML = head;
  app.appendChild(body);
  const P = getProg(C.slug);
  const views = { '': overview, 'ly-thuyet': theory, 'dang-bai': forms, 'truc-quan': labs2d, 'hinh-3d': lab3d, 'trac-nghiem': quiz, 'de-thi': exams, 'may-tinh': calcGuide };
  const v = views[section];
  if (!v) { body.innerHTML = '<p>Không tìm thấy mục này.</p>'; return; }
  document.title = `${SECTIONS.find(s => s[0] === section)[1]} · ${C.title} · Học Dễ Hiểu`;
  await v(C, body, id, P, base);
}

/* ---------- tổng quan ---------- */
function overview(C, el, id, P, base) {
  const chDone = C.chapters.filter(c => P.ch[c.id]).length;
  const fmDone = C.forms.filter(f => P.fm[f.id]).length;
  const qDone = Object.keys(P.quiz).length, qOk = Object.entries(P.quiz).filter(([i, a]) => C.quiz[i] && C.quiz[i][3] === a).length;
  const exDone = Object.keys(P.exam).length;
  const cont = C.chapters.find(c => !P.ch[c.id]) || C.chapters[0];
  el.innerHTML = `
  <h2>Tiến độ của em</h2>
  <div class="prog">
    <div><span class="muted">Lý thuyết đã học</span><b>${chDone}/${C.chapters.length}</b><div class="bar"><i style="width:${chDone / C.chapters.length * 100}%"></i></div></div>
    <div><span class="muted">Dạng bài đã luyện</span><b>${fmDone}/${C.forms.length}</b><div class="bar"><i style="width:${fmDone / C.forms.length * 100}%"></i></div></div>
    <div><span class="muted">Trắc nghiệm đúng</span><b>${qOk}/${C.quiz.length}</b><div class="bar"><i style="width:${qOk / C.quiz.length * 100}%"></i><i class="n" style="width:${(qDone - qOk) / C.quiz.length * 100}%"></i></div></div>
    <div><span class="muted">Đề thi đã làm</span><b>${exDone}/${C.exams.length}</b><div class="bar"><i style="width:${exDone / C.exams.length * 100}%"></i></div></div>
  </div>
  <div class="btns" style="margin-top:16px"><a class="btn pri" href="${base}/ly-thuyet/${cont.id}">Học tiếp: ${esc(cont.title)}</a></div>
  <h2 style="margin-top:40px">Lộ trình 8 tuần trước kỳ thi</h2>
  <p class="lead">Phần dễ lấy điểm học trước, hình học chứng minh học sau. Thanh màu đỏ là thời gian luyện đề tính giờ.</p>
  <div class="weeks" aria-hidden="true"><span>Tuần 1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span></div>
  <div class="road">${C.roadmap.map(r => `<div class="row"><div class="lab"><b>${esc(r[0])}</b><small>${esc(r[1])}</small></div><div class="track"><i class="${r[4] ? 'r' : ''}" style="left:${r[2] / 8 * 100}%;width:${r[3] / 8 * 100}%"></i></div></div>`).join('')}</div>
  <h2 style="margin-top:40px">Học theo mục</h2>
  <div class="links">${SECTIONS.slice(1).map(([k, n, ic]) => `<a class="link" href="${base}/${k}">${IC[ic]}<span><b>${n}</b><small>${C.sectionDesc[k]}</small></span></a>`).join('')}</div>`;
}

/* ---------- lý thuyết ---------- */
function theory(C, el, id, P, base) {
  if (!id) {
    const groups = [...new Set(C.chapters.map(c => c.group))];
    el.innerHTML = `
    <h2>Lý thuyết trọng tâm</h2>
    <p class="lead">Mỗi chủ đề có hình minh hoạ, công thức cần nhớ, lỗi hay gặp, ví dụ giải mẫu và bài tự luyện.</p>
    <div class="chips" id="gf" role="group" aria-label="Lọc"><button class="chip" aria-pressed="true" data-g="">Tất cả</button>${groups.map(g => `<button class="chip" aria-pressed="false" data-g="${esc(g)}">${esc(g)}</button>`).join('')}</div>
    <div class="grid" id="cg" style="margin-top:16px">${C.chapters.map(c => `
      <a class="card" href="${base}/ly-thuyet/${c.id}" data-g="${esc(c.group)}">
        <div class="pic">${c.svg}</div>
        <div class="in"><div><span class="tag">${esc(c.group)}</span> ${P.ch[c.id] ? '<span class="done">✓ Đã học</span>' : ''}</div><h3 style="margin:0">${c.title}</h3><p>${c.sum}</p></div>
      </a>`).join('')}</div>`;
    el.querySelector('#gf').addEventListener('click', e => {
      const b = e.target.closest('.chip'); if (!b) return;
      el.querySelectorAll('#gf .chip').forEach(x => x.setAttribute('aria-pressed', x === b));
      el.querySelectorAll('#cg .card').forEach(c => c.hidden = !!b.dataset.g && c.dataset.g !== b.dataset.g);
    });
    return;
  }
  const i = C.chapters.findIndex(c => c.id === id);
  if (i < 0) { el.innerHTML = '<p>Không tìm thấy chủ đề.</p>'; return; }
  const c = C.chapters[i], prev = C.chapters[i - 1], next = C.chapters[i + 1];
  el.innerHTML = `
  <div class="split">
    <aside class="side" aria-label="Danh sách chủ đề">${C.chapters.map(x => `<a href="${base}/ly-thuyet/${x.id}" class="${x.id === id ? 'on' : ''}"><span class="ck">${P.ch[x.id] ? '✓' : ''}</span>${x.title}</a>`).join('')}</aside>
    <article class="art">
      <span class="tag">${esc(c.group)}</span>
      <h2 style="margin-top:8px">${c.title}</h2>
      <div class="fig">${c.svg}</div>
      ${c.body}
      ${practice(c.pr)}
      <div class="btns" style="margin-top:18px"><button class="btn ${P.ch[id] ? '' : 'pri'}" id="mark">${P.ch[id] ? '✓ Đã học xong (bấm để bỏ)' : 'Đánh dấu đã học xong'}</button></div>
      ${pager(prev && [base + '/ly-thuyet/' + prev.id, prev.title], next && [base + '/ly-thuyet/' + next.id, next.title])}
    </article>
  </div>`;
  el.querySelector('#mark').addEventListener('click', () => {
    const p = getProg(C.slug); p.ch[id] = !p.ch[id]; if (!p.ch[id]) delete p.ch[id]; setProg(C.slug, p); route();
  });
}
function practice(pr) {
  if (!pr || !pr.length) return '';
  return `<h3 style="margin-top:24px">Bài tự luyện</h3><ol>${pr.map(p => `<li>${p.q}<details><summary>Xem đáp số</summary><div class="sol">${p.a}</div></details></li>`).join('')}</ol>`;
}
function pager(prev, next) {
  return `<nav class="pager" aria-label="Chuyển bài">${prev ? `<a href="${prev[0]}"><small>← Bài trước</small>${prev[1]}</a>` : '<span></span>'}${next ? `<a class="nx" href="${next[0]}"><small>Bài sau →</small>${next[1]}</a>` : '<span></span>'}</nav>`;
}

/* ---------- dạng bài ---------- */
function forms(C, el, id, P, base) {
  if (!id) {
    el.innerHTML = `
    <h2>Dạng bài tổng hợp thi vào 10</h2>
    <p class="lead">${C.forms.length} dạng bài chia theo ${C.parts.length} phần, đúng thứ tự thường gặp trong đề tự luận. Mỗi dạng có cách nhận diện, các bước giải, ví dụ có lời giải và bài tự luyện.</p>
    ${C.parts.map((pt, k) => {
      const fs = C.forms.filter(f => f.part === k);
      const d = fs.filter(f => P.fm[f.id]).length;
      return `<section class="part"><h3>${esc(pt)} <small>${d}/${fs.length} đã luyện</small></h3><div class="flist">${fs.map(f => `
        <a class="fitem" href="${base}/dang-bai/${f.id}"><span><span class="tag ${f.level === 'Vận dụng cao' ? 'r' : f.level === 'Vận dụng' ? '' : 'b'}">${f.level}</span> ${P.fm[f.id] ? '<span class="done">✓ Đã luyện</span>' : ''}</span><b>${f.title}</b><small>${f.ex.length} ví dụ · ${f.pr.length} bài tự luyện</small></a>`).join('')}</div></section>`;
    }).join('')}`;
    return;
  }
  const i = C.forms.findIndex(f => f.id === id);
  if (i < 0) { el.innerHTML = '<p>Không tìm thấy dạng bài.</p>'; return; }
  const f = C.forms[i], prev = C.forms[i - 1], next = C.forms[i + 1];
  el.innerHTML = `
  <div class="split">
    <aside class="side" aria-label="Danh sách dạng bài">${C.parts.map((pt, k) => `<h4>${esc(pt)}</h4>${C.forms.filter(x => x.part === k).map(x => `<a href="${base}/dang-bai/${x.id}" class="${x.id === id ? 'on' : ''}"><span class="ck">${P.fm[x.id] ? '✓' : ''}</span>${x.title}</a>`).join('')}`).join('')}</aside>
    <article class="art">
      <span class="tag b">${esc(C.parts[f.part])}</span> <span class="tag ${f.level === 'Vận dụng cao' ? 'r' : ''}">${f.level}</span>
      <h2 style="margin-top:8px">${f.title}</h2>
      <div class="box"><b>Nhận diện</b>${f.recog}</div>
      <h3>Các bước làm</h3>
      <ol class="steps">${f.steps.map(s => `<li>${s}</li>`).join('')}</ol>
      ${f.tip ? `<div class="box tip"><b>Mẹo</b>${f.tip}</div>` : ''}
      <h3 style="margin-top:22px">Ví dụ có lời giải</h3>
      ${f.ex.map((e, k) => `<div class="ex"><div class="h">Ví dụ ${k + 1}</div>${e.q}${e.svg ? `<div class="fig">${e.svg}</div>` : ''}<details><summary>Xem lời giải</summary><div class="sol">${e.sol}</div></details></div>`).join('')}
      ${practice(f.pr)}
      <div class="btns" style="margin-top:18px"><button class="btn ${P.fm[id] ? '' : 'pri'}" id="mark">${P.fm[id] ? '✓ Đã luyện xong (bấm để bỏ)' : 'Đánh dấu đã luyện xong'}</button></div>
      ${pager(prev && [base + '/dang-bai/' + prev.id, prev.title], next && [base + '/dang-bai/' + next.id, next.title])}
    </article>
  </div>`;
  el.querySelector('#mark').addEventListener('click', () => {
    const p = getProg(C.slug); p.fm[id] = !p.fm[id]; if (!p.fm[id]) delete p.fm[id]; setProg(C.slug, p); route();
  });
}

/* ---------- trực quan ---------- */
async function labs2d(C, el) {
  el.innerHTML = '<p class="muted">Đang tải công cụ…</p>';
  const m = await import('./labs.js');
  cleanup = m.init(el);
}
async function lab3d(C, el) {
  el.innerHTML = '<p class="muted">Đang tải hình 3D…</p>';
  try {
    const m = await import('./lab3d.js');
    cleanup = m.init(el);
  } catch (e) {
    console.error(e);
    el.innerHTML = '<h2>Hình học 3D</h2><p class="muted">Không tải được thư viện 3D. Hãy kiểm tra kết nối mạng rồi tải lại trang.</p>';
  }
}

/* ---------- trắc nghiệm ---------- */
function quiz(C, el, id, P) {
  let filter = store.get('qf:' + C.slug, 'all'), pick = null;
  el.innerHTML = `
  <h2>Trắc nghiệm nhanh, chấm ngay</h2>
  <p class="lead">${C.quiz.length} câu theo ${C.quizTopics.length} chủ đề. Chọn đáp án để biết đúng sai và xem giải thích. Kết quả lưu trên máy của em.</p>
  <div class="chips" id="qf" role="group" aria-label="Lọc câu hỏi"></div>
  <div class="qbar"><div><div class="score" id="qscore"></div><div class="muted" style="font-size:14px" id="qsub"></div></div><div class="bar" id="qmeter"></div><div class="btns"><button class="btn sm pri" id="qmix">Trộn đề 10 câu</button><button class="btn sm" id="qreset">Làm lại</button></div></div>
  <div class="qs" id="qs"></div>`;
  const qf = el.querySelector('#qf'), qs = el.querySelector('#qs');
  qf.innerHTML = [['all', 'Tất cả'], ...C.quizTopics.map((t, i) => [String(i), t])].map(([k, t]) => `<button class="chip" data-q="${k}">${esc(t)}</button>`).join('');
  const ids = () => pick || C.quiz.map((_, i) => i).filter(i => filter === 'all' || String(C.quiz[i][0]) === filter);
  function draw() {
    const P = getProg(C.slug), A = P.quiz;
    qf.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', String(!pick && c.dataset.q === filter)));
    const L = ids();
    qs.innerHTML = L.map((i, n) => {
      const q = C.quiz[i], a = A[i], done = a !== undefined;
      return `<div class="q"><div class="t"><span>${esc(C.quizTopics[q[0]])}</span><span>Câu ${n + 1}</span></div><div class="ask">${q[1]}</div><div class="opts">${q[2].map((o, j) => `<button class="opt ${done && j === q[3] ? 'ok' : ''} ${done && j === a && a !== q[3] ? 'no' : ''}" data-i="${i}" data-j="${j}" ${done ? 'disabled' : ''}>${'ABCD'[j]}. ${o}</button>`).join('')}</div>${done ? `<div class="why"><b>${a === q[3] ? 'Chính xác!' : 'Chưa đúng.'}</b> ${q[4]}${q[5] ? `<div class="keys"><b>Bấm máy:</b> ${q[5]}</div>` : ''}</div>` : ''}</div>`;
    }).join('');
    const d = L.filter(i => A[i] !== undefined), ok = d.filter(i => A[i] === C.quiz[i][3]).length;
    el.querySelector('#qscore').textContent = `${ok}/${L.length} câu đúng`;
    el.querySelector('#qsub').textContent = d.length ? `Đã làm ${d.length} câu · sai ${d.length - ok}` : (pick ? 'Đề 10 câu ngẫu nhiên' : 'Chưa làm câu nào');
    el.querySelector('#qmeter').innerHTML = `<i style="width:${ok / L.length * 100}%"></i><i class="n" style="width:${(d.length - ok) / L.length * 100}%"></i>`;
    math(qs);
  }
  qf.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; pick = null; filter = b.dataset.q; store.set('qf:' + C.slug, filter); draw(); });
  qs.addEventListener('click', e => {
    const b = e.target.closest('.opt'); if (!b || b.disabled) return;
    const P = getProg(C.slug); P.quiz[b.dataset.i] = +b.dataset.j; setProg(C.slug, P); draw();
  });
  el.querySelector('#qmix').addEventListener('click', () => {
    const a = C.quiz.map((_, i) => i);
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    pick = a.slice(0, 10);
    const P = getProg(C.slug); pick.forEach(i => delete P.quiz[i]); setProg(C.slug, P); draw();
  });
  el.querySelector('#qreset').addEventListener('click', () => {
    const P = getProg(C.slug); ids().forEach(i => delete P.quiz[i]); setProg(C.slug, P); draw();
  });
  draw();
}

/* ---------- bấm máy tính ---------- */
function calcGuide(C, el) {
  let model = store.get('calcModel', '580');
  const keys = arr => arr.map(k => `<kbd>${esc(k)}</kbd>`).join(' ');
  function draw() {
    el.innerHTML = `
    <h2>Bấm máy tính Casio cho bài thi</h2>
    <p class="lead">Máy tính giúp ra kết quả nhanh và kiểm tra lại bài tự luận. Bài tự luận vẫn phải trình bày đủ các bước; máy chỉ để đối chiếu.</p>
    <div class="chips" role="group" aria-label="Chọn đời máy"><button class="chip" data-m="580" aria-pressed="${model === '580'}">Casio fx-580VN X</button><button class="chip" data-m="570" aria-pressed="${model === '570'}">Casio fx-570VN Plus</button></div>
    <div class="calcs">${C.calc.map(c => {
      const m = model === '580' ? c.m580 : c.m570;
      return `<article class="calc"><h3>${c.title}</h3><p class="muted">${c.use}</p>
        <div class="keyrow">${keys(m[0])}</div><p>${m[1]}</p>
        <div class="box tip"><b>Ví dụ</b>${c.ex}</div>${c.note ? `<p class="muted" style="font-size:15px">${c.note}</p>` : ''}</article>`;
    }).join('')}</div>
    <div class="box" style="margin-top:20px"><b>Luyện ngay</b>Vào mục <a href="#/${C.slug}/trac-nghiem">Trắc nghiệm</a>, chọn chủ đề “Bấm máy tính”. Mỗi câu có cách bấm phím trong phần giải thích.</div>
    <p class="muted" style="font-size:14px">Tên và vị trí mục cài đặt có thể lệch nhẹ giữa các đời máy; nếu không thấy, hãy tìm theo tên mục hiện trên màn hình.</p>`;
    el.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { model = b.dataset.m; store.set('calcModel', model); draw(); math(el); }));
  }
  draw();
}

/* ---------- đề thi ---------- */
function exams(C, el, id, P, base) {
  if (!id) {
    el.innerHTML = `
    <h2>Đề thi thử</h2>
    <p class="lead">Mỗi đề 120 phút, thang 10 điểm, theo cấu trúc thường gặp: thống kê – xác suất, rút gọn, phương trình và bài toán thực tế, hình thực tế, hình đường tròn, câu vận dụng cao. Làm ra giấy như thi thật rồi mới mở lời giải.</p>
    <div class="grid">${C.exams.map((x, k) => `
      <a class="card" href="${base}/de-thi/${k + 1}"><div class="in">
        <div><span class="tag ${P.exam[k] ? 'g' : 'b'}">${P.exam[k] ? 'Đã làm · ' + esc(P.exam[k]) + ' điểm' : '120 phút'}</span></div>
        <h3 style="margin:0">${esc(x.title)}</h3><p>${esc(x.note)}</p></div></a>`).join('')}</div>`;
    return;
  }
  const k = +id - 1, x = C.exams[k];
  if (!x) { el.innerHTML = '<p>Không tìm thấy đề.</p>'; return; }
  const tk = 'timer:' + C.slug + ':' + k;
  let T = store.get(tk, { left: 7200, run: false, at: 0 });
  if (T.run) { T.left = Math.max(0, T.left - Math.round((Date.now() - T.at) / 1000)); }
  el.innerHTML = `
  <div class="ebar"><span class="clock" id="clock"></span><button class="btn sm pri" id="tgo"></button><button class="btn sm" id="tre">Đặt lại</button><span class="sp"></span>
    <label class="chk" style="min-height:38px">Tự chấm: <input type="number" id="pt" min="0" max="10" step="0.25" style="width:5.5em;height:38px;border:1.5px solid var(--line);border-radius:8px;padding:0 8px;background:var(--bg);color:var(--ink)" value="${esc(P.exam[k] ?? '')}"> điểm</label>
    <a class="btn sm" href="${base}/de-thi">Danh sách đề</a></div>
  <div class="exam">
    <div class="head"><b>${esc(x.title.toUpperCase())}</b><span class="muted">Môn Toán · Thời gian làm bài 120 phút</span></div>
    ${x.items.map((b, n) => `<div class="bai"><h3>Bài ${n + 1} <em>(${b.pts} điểm)</em></h3>${b.q}<details><summary>Lời giải và biểu điểm</summary><div class="sol">${b.svg ? `<div class="fig">${b.svg}</div>` : ''}${b.sol}</div></details></div>`).join('')}
  </div>
  ${pager(C.exams[k - 1] && [base + '/de-thi/' + k, C.exams[k - 1].title], C.exams[k + 1] && [base + '/de-thi/' + (k + 2), C.exams[k + 1].title])}`;
  const clock = el.querySelector('#clock'), go = el.querySelector('#tgo');
  let iv = null;
  const save = () => store.set(tk, { ...T, at: Date.now() });
  const show = () => {
    clock.textContent = T.left > 0 ? `${String(Math.floor(T.left / 60)).padStart(2, '0')}:${String(T.left % 60).padStart(2, '0')}` : 'Hết giờ!';
    go.textContent = T.run ? 'Tạm dừng' : T.left < 7200 && T.left > 0 ? 'Tiếp tục' : 'Bắt đầu làm bài';
  };
  const run = on => {
    T.run = on; clearInterval(iv);
    if (on) iv = setInterval(() => { T.left = Math.max(0, T.left - 1); if (!T.left) run(false); if (T.left % 5 === 0) save(); show(); }, 1000);
    save(); show();
  };
  go.addEventListener('click', () => { if (!T.left) T.left = 7200; run(!T.run); });
  el.querySelector('#tre').addEventListener('click', () => { T.left = 7200; run(false); });
  el.querySelector('#pt').addEventListener('change', e => {
    const p = getProg(C.slug), v = e.target.value;
    if (v === '') delete p.exam[k]; else p.exam[k] = Math.min(10, Math.max(0, +v));
    setProg(C.slug, p);
  });
  run(T.run);
  cleanup = () => { clearInterval(iv); save(); };
}

/* ---------- hình minh hoạ trang chủ ---------- */
const HERO = `<svg viewBox="0 0 520 420" role="img" aria-label="Parabol cắt đường thẳng, tứ giác nội tiếp đường tròn và hình trụ 3D">
<defs><pattern id="hg" width="30" height="30" patternUnits="userSpaceOnUse" y="20"><path d="M30 0H0V30" fill="none" stroke="#ffffff1f"/></pattern>
<linearGradient id="cy" x1="0" x2="1"><stop offset="0" stop-color="#ffe45c"/><stop offset=".55" stop-color="#fff6c2"/><stop offset="1" stop-color="#e0bd1f"/></linearGradient></defs>
<rect x="6" y="6" width="508" height="408" rx="18" fill="#17318a"/><rect x="6" y="6" width="508" height="408" rx="18" fill="url(#hg)"/>
<g stroke="#ffffffaa" stroke-width="1.5"><line x1="24" y1="260" x2="300" y2="260"/><line x1="150" y1="398" x2="150" y2="34"/></g>
<path d="M300 260l-9-5v10zM150 34l-5 9h10z" fill="#ffffffaa"/>
<path d="M42 65.6Q150 454.4 258 65.6" fill="none" stroke="#ffe45c" stroke-width="4" stroke-linecap="round"/>
<line x1="45" y1="222.5" x2="276" y2="107" stroke="#ff7c72" stroke-width="3.5" stroke-linecap="round"/>
<g stroke="#ffffff88" stroke-dasharray="4 4"><line x1="90" y1="200" x2="90" y2="260"/><line x1="240" y1="125" x2="240" y2="260"/></g>
<circle cx="90" cy="200" r="7" fill="#fff" stroke="#17318a" stroke-width="2"/><circle cx="240" cy="125" r="7" fill="#fff" stroke="#17318a" stroke-width="2"/>
<g fill="#fff" font-size="14" font-family="inherit"><text x="78" y="282">−2</text><text x="236" y="282">3</text><text x="136" y="278">O</text></g>
<text x="186" y="60" fill="#ffe45c" font-size="15" font-weight="700">y = ½x²</text>
<rect x="24" y="300" width="226" height="56" rx="10" fill="#0f2468" stroke="#ffffff33"/>
<text x="38" y="324" fill="#fff" font-size="14">x² − x − 6 = 0</text>
<text x="38" y="345" fill="#ffe45c" font-size="14" font-weight="700">x₁ + x₂ = 1 · x₁x₂ = −6</text>
<circle cx="400" cy="130" r="74" fill="#ffffff10" stroke="#fff" stroke-width="2.5"/>
<polygon points="374.7,60.5 330.5,155.3 425.3,199.5 469.5,104.7" fill="#ffe45c22" stroke="#ffe45c" stroke-width="3" stroke-linejoin="round"/>
<g fill="#fff" font-size="14" font-weight="700"><text x="364" y="52">A</text><text x="312" y="162">B</text><text x="424" y="220">C</text><text x="476" y="104">D</text></g>
<text x="340" y="232" fill="#fff" font-size="13">Â + Ĉ = 180°</text>
<ellipse cx="400" cy="372" rx="60" ry="16" fill="#c9a514"/>
<rect x="340" y="282" width="120" height="90" fill="url(#cy)"/>
<ellipse cx="400" cy="282" rx="60" ry="16" fill="#fff3a8" stroke="#c9a514" stroke-width="2"/>
<line x1="400" y1="282" x2="460" y2="282" stroke="#d4302a" stroke-width="3"/><text x="420" y="276" fill="#d4302a" font-size="14" font-weight="800">r</text>
<line x1="474" y1="282" x2="474" y2="372" stroke="#fff" stroke-width="2"/><text x="480" y="332" fill="#fff" font-size="14" font-weight="700">h</text>
<text x="300" y="404" fill="#fff" font-size="13">V = πr²h</text>
</svg>`;

addEventListener('hashchange', route);
route();
