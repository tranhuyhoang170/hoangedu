import { catalog } from './catalog.js';
import { AUTH, startAuth, renderLogin, renderAccount, renderAdmin, logout, flush, canSee } from './auth.js';
import { initMaterials, renderMaterials, renderMaterialsAdmin } from './materials.js';

const app = document.getElementById('app');
const cache = {};
let cleanup = null;
let ANS = 'Xem đáp số';  // nhãn nút xem đáp án (Văn dùng “Xem gợi ý”)   // hàm dọn dẹp của trang hiện tại (3D, đồng hồ…)

/* ---------- tiện ích ---------- */
export const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem('hdh:' + k)); return v ?? d; } catch { return d; } },
  set(k, v) { let old = null; try { old = localStorage.getItem('hdh:' + k); localStorage.setItem('hdh:' + k, JSON.stringify(v)); } catch {} if (storeHook) try { storeHook(k, v, old); } catch (e) { console.error(e); } }
};
let storeHook = null;
const setStoreHook = f => { storeHook = f; };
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
  star: '<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="var(--soft)"/><path d="M24 10l4.2 8.6 9.4 1.4-6.8 6.6 1.6 9.4L24 31.6l-8.4 4.4 1.6-9.4-6.8-6.6 9.4-1.4z" fill="var(--hi)" stroke="var(--red)" stroke-width="2.4" stroke-linejoin="round"/></svg>',
  pen: '<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="var(--soft)"/><path d="M14 34l3-9 14-14 6 6-14 14z" fill="none" stroke="var(--blue)" stroke-width="3" stroke-linejoin="round"/><path d="M13 38h22" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/></svg>',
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
// Mỗi khoá học có thể tự khai báo C.sections; không có thì dùng mặc định ở trên.
const secs = C => C.sections || SECTIONS;

/* ---------- biểu tượng nhỏ cho menu (nét theo màu chữ) ---------- */
const SI = {
  home: '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
  book: '<path d="M4 6c3-1.5 5.5-1 8 1 2.5-2 5-2.5 8-1v12c-3-1.5-5.5-1-8 1-2.5-2-5-2.5-8-1z"/><path d="M12 7v12"/>',
  list: '<path d="M9 7h11M9 12h11M9 17h11M4 7h1M4 12h1M4 17h1"/>',
  pen: '<path d="M5 19l2-6 9-9 4 4-9 9z"/><path d="M4 21h16"/>',
  check: '<circle cx="12" cy="12" r="8"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  star: '<path d="M12 4l2.5 5 5.5.8-4 3.9.9 5.5L12 16.6 7.1 19.2l.9-5.5-4-3.9 5.5-.8z"/>',
  clock: '<circle cx="12" cy="13" r="7"/><path d="M12 9v4l3 2M10 3h4"/>',
  cube: '<ellipse cx="12" cy="6.5" rx="6" ry="2.5"/><path d="M6 6.5v11a6 2.5 0 0 0 12 0v-11"/>',
  wave: '<path d="M4 5q8 22 16 0"/><path d="M3 16l18-6"/>',
  calc: '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c1.8.7 3 2.5 3.5 5.2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.2 4.2-6.5 8-6.5s7 2.3 8 6.5"/>',
  out: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 16l-4-4 4-4M6 12h10"/>',
  lock: '<rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/>'
};
const si = (k, s = 20) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SI[k] || SI.book}</svg>`;

/* ---------- tiến độ chung của một khoá ---------- */
function courseStats(C, S = store) {
  const P = S.get(progKey(C.slug), { ch: {}, fm: {}, quiz: {}, exam: {} }), ch = C.chapters || [], fm = C.forms || [], qz = C.quiz || [];
  const bankMap = C.bank ? S.get('bank:' + C.slug, {}) : {};
  const hySt = C.hy ? C.hy.exams.map((_, k) => S.get(`hy:${C.slug}:${k}`, {})) : [];
  const r = {
    ch: [ch.filter(c => P.ch[c.id]).length, ch.length],
    fm: [fm.filter(f => P.fm[f.id]).length, fm.length],
    bank: [Object.keys(bankMap).length, C.bank ? C.bank.length : 0],
    hy: [hySt.filter(s => s.sub).length, hySt.length],
    ex: [Object.keys(P.exam).length, (C.exams || []).length],
    qOk: Object.entries(P.quiz).filter(([i, a]) => qz[i] && qz[i][3] === a).length, qN: qz.length,
    best: Math.max(0, ...hySt.filter(s => s.sub).map(s => s.score || 0))
  };
  const parts = [r.ch, r.fm, r.bank, r.hy, r.ex];
  const done = parts.reduce((s, x) => s + x[0], 0), tot = parts.reduce((s, x) => s + x[1], 0);
  r.pct = tot ? Math.round(done / tot * 100) : 0; r.done = done; r.tot = tot;
  return r;
}
const ring = (pct, size = 150) => {
  const R = 58, L = 2 * Math.PI * R;
  return `<svg class="ring" viewBox="0 0 140 140" width="${size}" height="${size}" role="img" aria-label="Hoàn thành ${pct}%"><circle cx="70" cy="70" r="${R}" fill="none" stroke="var(--soft)" stroke-width="12"/><circle cx="70" cy="70" r="${R}" fill="none" stroke="var(--brand)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${L * pct / 100} ${L}" transform="rotate(-90 70 70)"/><text x="70" y="70" text-anchor="middle" font-size="28" font-weight="800" fill="var(--ink)">${pct}%</text><text x="70" y="92" text-anchor="middle" font-size="12" fill="var(--mut)">hoàn thành</text></svg>`;
};

/* ---------- thanh trên ---------- */
function setTop(title, sub = '', crumbs = '') {
  const t = document.getElementById('tbt');
  if (t) t.innerHTML = `${crumbs ? `<div class="crumbs">${crumbs}</div>` : ''}<h1>${esc(title)}</h1>${sub ? `<p>${esc(sub)}</p>` : ''}`;
}

/* ---------- menu trái ---------- */
let curCourse = null;
function renderSide(slug, section) {
  const nav = document.getElementById('sbnav'); if (!nav) return;
  const f = slug && findCourse(slug);
  const C = f && f.c.ready ? cache[slug] : null;
  const item = (href, ic, label, on, extra = '') => `<a href="${href}" class="${on ? 'on' : ''}"${on ? ' aria-current="page"' : ''}>${si(ic)}<span>${label}</span>${extra}</a>`;
  let h = item('#/', 'home', 'Trang chủ', !slug);
  if (AUTH.user?.role === 'admin') h += item('#/quan-ly', 'users', 'Quản lý học sinh', slug === 'quan-ly' && section !== 'tai-lieu') + item('#/quan-ly/tai-lieu', 'pen', 'Soạn tài liệu, giải đề', slug === 'quan-ly' && section === 'tai-lieu');
  if (AUTH.user) h += item('#/tai-lieu', 'list', 'Tài liệu thầy cô', slug === 'tai-lieu') + item('#/tai-khoan', 'user', 'Tài khoản của em', slug === 'tai-khoan');
  if (C) {
    h += `<div class="sbh">${esc(f.s.short || f.s.name)} ${esc(f.c.grade.replace('Lớp ', ''))} · mục học</div>`;
    h += secs(C).map(([k, n, ic]) => item(`#/${slug}${k ? '/' + k : ''}`, k ? ic || 'book' : 'home', esc(n), k === (section || ''))).join('');
  }
  h += `<div class="sbh">Môn học</div>`;
  h += catalog.subjects.filter(s => s.courses.some(c => canSee(c.slug))).map(s => {
    const open = f && f.s.id === s.id;
    return `<details class="sbs" ${open ? 'open' : ''}><summary><span class="dot" style="background:${s.color}">${esc(s.name[0])}</span><span>${esc(s.name)}</span></summary>
      ${s.courses.filter(c => canSee(c.slug)).map(c => c.ready ? `<a href="#/${c.slug}" class="sub ${c.slug === slug ? 'on' : ''}">${esc(c.grade)}<small>${esc(c.title)}</small></a>` : `<span class="sub off">${esc(c.grade)}<small>Sắp có</small></span>`).join('')}</details>`;
  }).join('');
  nav.innerHTML = h;
  // thẻ "Học tiếp" ở cuối menu
  const last = store.get('last', null), foot = document.getElementById('sbfoot');
  const L = last && canSee(last.slug) && cache[last.slug];
  foot.innerHTML = (L ? (() => { const st = courseStats(L); return `<div class="sbcard"><small class="muted">Đang học</small><b>${esc(L.title)}</b><div class="bar"><i style="width:${st.pct}%"></i></div><small class="muted">${st.pct}% hoàn thành</small><a class="btn pri sm" href="${last.hash}">Học tiếp</a></div>`; })() : '') +
    `<div class="sbcard help"><b>Cần giúp đỡ?</b><small class="muted">Làm bài ra giấy trước, rồi mới mở lời giải. Thấy lỗi sai, hãy báo thầy cô.</small></div>`;
}
function renderUser() {
  const hi = document.querySelector('.hi'); if (!hi) return;
  const u = AUTH.user;
  if (!u) { hi.innerHTML = '<span class="av" aria-hidden="true">H</span><span><small>Chào em,</small><b>Học vui nhé!</b></span>'; return; }
  const nm = u.name || u.username, first = nm.trim().split(/\s+/).pop();
  hi.innerHTML = `<a class="me" href="#/tai-khoan" title="Tài khoản của em"><span class="av" aria-hidden="true">${esc(first[0].toUpperCase())}</span><span><small>${u.role === 'admin' ? 'Quản lý' : 'Chào ' + esc(first) + ','}</small><b>${u.role === 'admin' ? esc(nm) : 'Học vui nhé!'}</b></span></a><button class="iconb" id="logout" title="Đăng xuất" aria-label="Đăng xuất">${si('out', 20)}</button>`;
  hi.querySelector('#logout').addEventListener('click', () => { if (confirm('Đăng xuất khỏi HoangEdu?')) logout(); });
}
function closeSide() { document.body.classList.remove('sbopen'); document.getElementById('scrim').hidden = true; document.getElementById('menu')?.setAttribute('aria-expanded', 'false'); }
function initShell() {
  const menu = document.getElementById('menu'), scrim = document.getElementById('scrim');
  menu?.addEventListener('click', () => { const o = !document.body.classList.contains('sbopen'); document.body.classList.toggle('sbopen', o); scrim.hidden = !o; menu.setAttribute('aria-expanded', String(o)); });
  scrim?.addEventListener('click', closeSide);
  document.getElementById('sb')?.addEventListener('click', e => { if (e.target.closest('a')) closeSide(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeSide(); hideRes(); } });
  // tìm kiếm trong mọi khoá đang mở
  const q = document.getElementById('q'), res = document.getElementById('sres');
  let idx = null;
  const build = async () => {
    if (idx && idx.uid === (AUTH.user?.uid || '')) return idx;
    const out = [];
    for (const s of catalog.subjects) for (const c of s.courses) if (c.ready && canSee(c.slug)) {
      const C = await loadCourse(c.slug), tag = `${s.short || s.name} ${c.grade.replace('Lớp ', '')}`;
      out.push([C.title, `#/${c.slug}`, tag, 'Khoá học']);
      (C.chapters || []).forEach(x => out.push([x.title, `#/${c.slug}/ly-thuyet/${x.id}`, tag, 'Lý thuyết']));
      (C.forms || []).forEach(x => out.push([x.title, `#/${c.slug}/dang-bai/${x.id}`, tag, 'Dạng bài']));
      if (C.hy) C.hy.exams.forEach((x, k) => out.push([x.title, `#/${c.slug}/${secs(C).find(z => z[0] === 'de-hung-yen' || z[0] === 'de-trac-nghiem')?.[0] || 'de-hung-yen'}/${k + 1}`, tag, 'Đề tự chấm']));
      (C.exams || []).forEach((x, k) => out.push([x.title, `#/${c.slug}/de-thi/${k + 1}`, tag, 'Đề thi']));
    }
    out.uid = AUTH.user?.uid || ''; return idx = out;
  };
  const norm = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().replace(/\\[a-z]+/g, ' ').replace(/[^a-z0-9]+/g, '');
  const show = async () => {
    const v = norm(q.value.trim());
    if (!v) { hideRes(); return; }
    const L = (await build()).filter(r => norm(r[0] + ' ' + r[2] + ' ' + r[3]).includes(v)).slice(0, 8);
    res.innerHTML = L.length ? L.map(r => `<a href="${r[1]}"><b>${esc(r[0])}</b><small>${esc(r[2])} · ${esc(r[3])}</small></a>`).join('') : '<p class="muted">Không tìm thấy. Thử từ khoá khác.</p>';
    res.hidden = false; math(res);
  };
  q?.addEventListener('focus', build);
  q?.addEventListener('input', show);
  res?.addEventListener('click', e => { if (e.target.closest('a')) { q.value = ''; hideRes(); } });
  document.addEventListener('click', e => { if (!e.target.closest('.search')) hideRes(); });
}
function hideRes() { const r = document.getElementById('sres'); if (r) r.hidden = true; }

/* ---------- router ---------- */
async function route() {
  if (cleanup) { try { cleanup(); } catch {} cleanup = null; }
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  const [slug, section = '', id] = parts;
  if (AUTH.on && !AUTH.user) { await renderLogin(); window.scrollTo(0, 0); return; }
  document.body.classList.remove('locked');
  renderUser();
  try {
    if (!slug) { renderHome(); }
    else if (AUTH.on && slug === 'quan-ly') { if (section === 'tai-lieu') await renderMaterialsAdmin(id); else await renderAdmin(section); }
    else if (AUTH.on && slug === 'tai-lieu') { await renderMaterials(section); }
    else if (AUTH.on && slug === 'tai-khoan') { renderAccount(); }
    else {
      const found = findCourse(slug);
      if (!found || !found.c.ready) { renderMissing(found); }
      else if (!canSee(slug)) { renderNoAccess(found); }
      else {
        const C = await loadCourse(slug);
        store.set('last', { slug, hash: location.hash });
        await renderCourse(C, found, section, id);
      }
    }
  } catch (e) {
    console.error(e);
    setTop('Không tải được trang');
    app.innerHTML = `<div class="pad"><p class="muted">Kiểm tra kết nối mạng rồi tải lại trang.</p><a class="btn" href="#/">Về trang chủ</a></div>`;
  }
  renderSide(slug, section);
  math(app);
  window.scrollTo(0, 0);
}

/* ---------- trang chủ ---------- */
async function renderHome() {
  document.title = 'HoangEdu · Học miễn phí, dễ hiểu';
  const nm = AUTH.user ? (AUTH.user.name || AUTH.user.username).trim().split(/\s+/).pop() : '';
  setTop(nm ? `Chào ${nm}!` : 'Bảng học tập', 'Ôn thi vào lớp 10 Hưng Yên và học lớp 10, miễn phí cho mọi học sinh');
  const fresh = !store.get('last', null) && !store.get('hideSteps', false);
  const ready = catalog.subjects.flatMap(s => s.courses.filter(c => c.ready && canSee(c.slug)).map(c => ({ s, c })));
  const last = store.get('last', null), lf = last && canSee(last.slug) && findCourse(last.slug);
  const heroBtns = [['toan-9', 'de-hung-yen', 'Thi thử Toán'], ['van-9', 'de-thi', 'Đề Văn'], ['anh-9', 'de-trac-nghiem', 'Đề Tiếng Anh']].filter(b => canSee(b[0]));
  app.innerHTML = `<div class="pad dash">
  <div class="dmain">
    <section class="hero2">
      ${heroBtns.length ? `<div><span class="kick">Kỳ thi vào lớp 10 · Hưng Yên</span>
      <h2>Ôn đúng đề, chấm điểm ngay</h2>
      <p>Toán trắc nghiệm 90 phút và Tiếng Anh 60 phút có phòng thi tự chấm. Ngữ văn 120 phút có bài mẫu và hướng dẫn chấm.</p>
      <div class="btns">${heroBtns.map((b, i) => `<a class="btn ${i ? 'light' : 'pri'}" href="#/${b[0]}/${b[1]}">${b[2]}</a>`).join('')}</div></div>`
      : `<div><span class="kick">${ready.length} khoá đang mở cho em</span><h2>Học từng chủ đề, kiểm tra ngay</h2><p>Lý thuyết có hình minh hoạ, câu hỏi trắc nghiệm và đề kiểm tra có đáp án.</p>
      ${ready[0] ? `<div class="btns"><a class="btn pri" href="#/${ready[0].c.slug}">Vào học ${esc(ready[0].s.name)} ${esc(ready[0].c.grade.replace('Lớp ', ''))}</a></div>` : ''}</div>`}
      <div class="heroart" aria-hidden="true">${HERO}</div>
    </section>
    ${fresh ? `<section class="steps3" aria-label="Bắt đầu trong 3 bước"><div class="sech" style="margin:0"><h3>Mới vào? Bắt đầu trong 3 bước</h3><button class="linkb" id="hideSteps">Ẩn hướng dẫn</button></div>
      <ol>
        <li><b>Chọn môn</b><span>Bấm vào một khoá học bên dưới, ví dụ Toán 9.</span></li>
        <li><b>Học lý thuyết</b><span>Đọc từng chủ đề, xem hình minh hoạ, rồi bấm “Đánh dấu đã học xong”.</span></li>
        <li><b>Thi thử</b><span>Làm đề bấm giờ, nộp bài là có điểm và lời giải từng câu.</span></li>
      </ol></section>` : ''}
    <div class="sech"><h3>Khoá học đang mở</h3><span class="muted">${ready.length} khoá</span></div>
    ${ready.length ? '' : '<div class="panel"><p style="margin:0">Tài khoản của em chưa được mở khoá học nào. Em hãy nhắn thầy cô quản lý.</p></div>'}
    <div class="ccards">${ready.map(({ s, c }) => `<a class="ccard" href="#/${c.slug}"><span class="cic" style="background:${s.color}1a;color:${s.color}">${esc(s.short || s.name)}</span><span class="cb"><b>${esc(s.name)} · ${esc(c.grade)}</b><small>${esc(c.title)}</small><em data-slug="${c.slug}"></em></span></a>`).join('')}</div>
    <div class="sech"><h3>Tất cả môn học</h3></div>
    <div class="cats">${catalog.subjects.filter(s => s.courses.some(c => canSee(c.slug))).map(s => { const n = s.courses.filter(c => c.ready && canSee(c.slug)).length; return `<div class="cat"><span class="cic" style="background:${s.color}1a;color:${s.color}">${esc(s.name[0])}</span><span><b>${esc(s.name)}</b><small>${n ? n + ' khoá đang mở' : 'Đang soạn'}</small></span></div>`; }).join('')}</div>
    <div class="sech"><h3>Học thế nào cho hiệu quả?</h3></div>
    <div class="rows">
      <div class="rowi">${si('book', 22)}<span><b>Hiểu bằng hình</b><small>Mỗi chủ đề có hình minh hoạ, công thức cần nhớ và lỗi hay gặp.</small></span></div>
      <div class="rowi">${si('pen', 22)}<span><b>Luyện theo dạng</b><small>Toán: 27 dạng bài và 89 bài luyện. Văn: 14 dạng câu hỏi và 30 bài luyện có bài mẫu.</small></span></div>
      <div class="rowi">${si('cube', 22)}<span><b>Thấy được không gian</b><small>Xoay hình trụ, nón, cầu bằng tay trong mục Hình học 3D.</small></span></div>
      <div class="rowi">${si('clock', 22)}<span><b>Thi thử như thật</b><small>Đề trắc nghiệm bấm giờ, nộp là có điểm; đề tự luận có hướng dẫn chấm.</small></span></div>
    </div>
  </div>
  <aside class="daside">
    <div class="panel" id="homeprog"><h3>Tiến độ của em</h3><p class="muted">Đang tải…</p></div>
    <div class="panel"><h3>Con số</h3><ul class="kv">
      <li>${si('star', 18)}<span>Đề tự chấm</span><b>9</b></li>
      <li>${si('clock', 18)}<span>Đề Văn Hưng Yên</span><b>8</b></li>
      <li>${si('pen', 18)}<span>Bài Toán dạng đề</span><b>89</b></li>
      <li>${si('book', 18)}<span>Khoá đang mở</span><b>${ready.length}</b></li></ul></div>
  </aside></div>`;
  app.querySelector('#hideSteps')?.addEventListener('click', () => { store.set('hideSteps', true); app.querySelector('.steps3').remove(); });
  // tiến độ thật của từng khoá (tải dữ liệu khoá rồi tính)
  const rows = [];
  for (const { s, c } of ready) {
    let C; try { C = await loadCourse(c.slug); } catch { continue; }
    const st = courseStats(C);
    const em = app.querySelector(`em[data-slug="${c.slug}"]`);
    if (em) em.innerHTML = `<span class="bar"><i style="width:${st.pct}%"></i></span><span>${st.pct}%</span>`;
    rows.push({ s, c, st });
  }
  const box = app.querySelector('#homeprog'); if (!box || !rows.length) return;
  if (location.hash.replace(/^#\/?/, '') === '') renderSide('', '');
  const cur = rows.find(r => lf && r.c.slug === lf.c.slug) || rows[0];
  box.innerHTML = `<h3>Tiến độ của em</h3><p class="muted" style="margin:0">${esc(cur.s.name)} · ${esc(cur.c.grade)}</p>
    <div class="ringw">${ring(cur.st.pct)}</div><p class="muted" style="text-align:center;margin:0 0 12px">${cur.st.done}/${cur.st.tot} mục đã xong</p>
    <a class="btn pri" style="width:100%" href="${lf && last.slug === cur.c.slug ? last.hash : '#/' + cur.c.slug}">Học tiếp</a>
    <div class="mods">${rows.map(r => `<a href="#/${r.c.slug}"><span class="st ${r.st.pct >= 100 ? 'ok' : r.st.pct ? 'half' : ''}"></span><span>${esc(r.s.short || r.s.name)} ${esc(r.c.grade.replace('Lớp ', ''))}</span><small>${r.st.pct}%</small></a>`).join('')}</div>`;
}

function renderNoAccess(found) {
  setTop(found.s.name + ' · ' + found.c.grade, 'Khoá này chưa được mở cho tài khoản của em');
  app.innerHTML = `<div class="pad"><div class="panel"><p>Thầy cô chưa mở khoá <b>${esc(found.s.name)} ${esc(found.c.grade)}</b> cho em. Nếu em cần học khoá này, hãy nhắn thầy cô quản lý.</p><a class="btn pri" href="#/">Về các khoá của em</a></div></div>`;
}
function renderMissing(found) {
  setTop(found ? found.s.name + ' · ' + found.c.grade : 'Không tìm thấy trang', found ? 'Đang được soạn' : '');
  app.innerHTML = `<div class="pad"><div class="panel"><p class="muted">Các em quay lại sau nhé. Trong lúc chờ, hãy ôn Toán 9.</p><a class="btn pri" href="#/toan-9">Học Toán 9</a></div></div>`;
}

/* ---------- khung khoá học ---------- */
async function renderCourse(C, found, section, id) {
  const base = '#/' + C.slug;
  setTop(C.title, C.subtitle, `<a href="#/">Trang chủ</a> › ${esc(found.s.name)} › ${esc(found.c.grade)}`);
  app.innerHTML = `<div class="pad"><nav class="tabs" aria-label="Mục của khoá học">${secs(C).map(([k, n]) => `<a href="${base}${k ? '/' + k : ''}" class="${k === section ? 'on' : ''}"${k === section ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav></div>`;
  const body = document.createElement('div');
  body.className = 'pad body';
  app.appendChild(body);
  ANS = C.ansLabel || 'Xem đáp số';
  const P = getProg(C.slug);
  const views = { '': overview, 'ly-thuyet': theory, 'dang-bai': forms, 'truc-quan': labs2d, 'hinh-3d': lab3d, 'trac-nghiem': quiz, 'de-thi': exams, 'may-tinh': calcGuide, 'de-hung-yen': hyExam, 'bai-tap': bankView, 'de-trac-nghiem': hyExam };
  const v = views[section];
  const sec = secs(C).find(s => s[0] === section);
  if (!v || !sec) { body.innerHTML = '<p>Không tìm thấy mục này.</p>'; return; }
  document.title = `${sec[1]} · ${C.title} · HoangEdu`;
  await v(C, body, id, P, base);
  app.querySelector('.tabs .on')?.scrollIntoView({ block: 'nearest', inline: 'center' });
}

/* ---------- tổng quan khoá học (bảng học tập) ---------- */
function overview(C, el, id, P, base) {
  const st = courseStats(C), ch = C.chapters || [];
  const cont = ch.find(c => !P.ch[c.id]) || ch[0];
  const ci = cont ? ch.indexOf(cont) : 0;
  const hySec = secs(C).find(s => s[0] === 'de-hung-yen' || s[0] === 'de-trac-nghiem');
  const kv = (ic, label, v) => `<li>${si(ic, 18)}<span>${label}</span><b>${v}</b></li>`;
  const counts = { 'ly-thuyet': ch.length + ' chủ đề', 'dang-bai': (C.forms || []).length + ' dạng', 'bai-tap': (C.bank || []).length + ' bài', 'trac-nghiem': (C.quiz || []).length + ' câu', 'de-thi': (C.exams || []).length + ' đề', 'de-hung-yen': (C.hy ? C.hy.exams.length : 0) + ' đề', 'de-trac-nghiem': (C.hy ? C.hy.exams.length : 0) + ' đề', 'may-tinh': (C.calc || []).length + ' bài', 'truc-quan': 'tương tác', 'hinh-3d': 'xoay được' };
  el.innerHTML = `<div class="dash">
  <div class="dmain">
    <section class="hero2 course">
      <div><span class="kick">${cont ? `Chủ đề ${ci + 1} / ${ch.length} · ${esc(cont.group || '')}` : 'Bắt đầu học'}</span>
      <h2>${cont ? esc(cont.title) : esc(C.title)}</h2>
      <p>${cont ? esc(cont.sum || '') : ''}</p>
      <div class="hbar"><i style="width:${st.ch[1] ? st.ch[0] / st.ch[1] * 100 : 0}%"></i></div>
      <small>Đã học ${st.ch[0]}/${st.ch[1]} chủ đề lý thuyết</small>
      <div class="btns" style="margin-top:14px">${cont ? `<a class="btn pri" href="${base}/ly-thuyet/${cont.id}">${P.ch[cont.id] ? 'Ôn lại' : 'Học tiếp'}</a>` : ''}${hySec ? `<a class="btn light" href="${base}/${hySec[0]}">${esc(hySec[1])}</a>` : ''}</div></div>
    </section>
    ${C.examInfo ? `<div class="note"><b>${esc(C.examInfo[0])}</b><span>${C.examInfo[1]}</span></div>` : ''}
    <div class="sech"><h3>Mục học</h3></div>
    <div class="cats">${secs(C).slice(1).map(([k, n, ic]) => `<a class="cat" href="${base}/${k}"><span class="cic">${si(ic || 'book', 22)}</span><span><b>${n}</b><small>${counts[k] || ''}</small></span></a>`).join('')}</div>
    <div class="sech"><h3>Chủ đề lý thuyết</h3><a href="${base}/ly-thuyet">Xem tất cả</a></div>
    <div class="rows">${ch.map((c, i) => `<a class="rowi" href="${base}/ly-thuyet/${c.id}"><span class="num">${i + 1}</span><span><b>${c.title}</b><small>${esc(c.group || '')}</small></span><span class="tag ${P.ch[c.id] ? 'g' : 'b'}">${P.ch[c.id] ? 'Đã học' : 'Chưa học'}</span></a>`).join('')}</div>
    ${C.roadmap ? `<div class="sech"><h3>${esc(C.roadTitle || 'Lộ trình 8 tuần trước kỳ thi')}</h3></div>
    <div class="panel"><p class="muted" style="margin-top:0">${C.roadLead || 'Phần dễ lấy điểm học trước, phần khó học sau. Thanh màu đỏ là thời gian luyện đề tính giờ.'}</p>
    <div class="weeks" aria-hidden="true" style="grid-template-columns:repeat(${C.roadWeeks || 8},1fr)">${Array.from({ length: C.roadWeeks || 8 }, (_, i) => `<span>${i ? i + 1 : 'Tuần 1'}</span>`).join('')}</div>
    <div class="road">${C.roadmap.map(r => `<div class="row"><div class="lab"><b>${esc(r[0])}</b><small>${esc(r[1])}</small></div><div class="track"><i class="${r[4] ? 'r' : ''}" style="left:${r[2] / (C.roadWeeks || 8) * 100}%;width:${r[3] / (C.roadWeeks || 8) * 100}%"></i></div></div>`).join('')}</div></div>` : ''}
  </div>
  <aside class="daside">
    <div class="panel"><h3>Tiến độ khoá học</h3><p class="muted" style="margin:0">${esc(C.title)}</p>
      <div class="ringw">${ring(st.pct)}</div>
      <p class="muted" style="text-align:center;margin:0 0 12px">${st.done}/${st.tot} mục đã xong</p>
      ${cont ? `<a class="btn pri" style="width:100%" href="${base}/ly-thuyet/${cont.id}">Tiếp tục học</a>` : ''}
      <div class="mods"><small class="muted">Các chủ đề</small>${ch.map((c, i) => `<a href="${base}/ly-thuyet/${c.id}"><span class="st ${P.ch[c.id] ? 'ok' : c === cont ? 'half' : ''}"></span><span>${i + 1}. ${c.title}</span></a>`).join('')}</div>
    </div>
    <div class="panel"><h3>Thống kê của em</h3><ul class="kv">
      ${st.fm[1] ? kv('list', 'Dạng bài đã luyện', `${st.fm[0]}/${st.fm[1]}`) : ''}
      ${st.bank[1] ? kv('pen', 'Bài luyện đã làm', `${st.bank[0]}/${st.bank[1]}`) : ''}
      ${st.qN ? kv('check', 'Trắc nghiệm đúng', `${st.qOk}/${st.qN}`) : ''}
      ${st.hy[1] ? kv('star', 'Đề tự chấm đã nộp', `${st.hy[0]}/${st.hy[1]}`) : ''}
      ${st.hy[0] ? kv('clock', 'Điểm cao nhất', fmtPt(st.best)) : ''}
      ${st.ex[1] ? kv('book', 'Đề tự luận đã làm', `${st.ex[0]}/${st.ex[1]}`) : ''}
    </ul></div>
  </aside></div>`;
}

/* ---------- lý thuyết ---------- */
function theory(C, el, id, P, base) {
  if (!id) {
    const groups = [...new Set(C.chapters.map(c => c.group))];
    el.innerHTML = `
    <h2>${esc(C.theoryTitle || 'Lý thuyết trọng tâm')}</h2>
    <p class="lead">${C.theoryLead || 'Mỗi chủ đề có hình minh hoạ, công thức cần nhớ, lỗi hay gặp, ví dụ giải mẫu và bài tự luyện.'}</p>
    <div class="chips" id="gf" role="group" aria-label="Lọc"><button class="chip" aria-pressed="true" data-g="">Tất cả</button>${groups.map(g => `<button class="chip" aria-pressed="false" data-g="${esc(g)}">${esc(g)}</button>`).join('')}</div>
    <div class="grid" id="cg" style="margin-top:16px">${C.chapters.map(c => `
      <a class="card" href="${base}/ly-thuyet/${c.id}" data-g="${esc(c.group)}">
        ${c.svg ? `<div class="pic">${c.svg}</div>` : `<div class="pic txt" aria-hidden="true">${esc(c.icon || c.title[0])}</div>`}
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
      ${c.svg ? `<div class="fig">${c.svg}</div>` : ''}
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
  return `<h3 style="margin-top:24px">Bài tự luyện</h3><ol>${pr.map(p => `<li>${p.q}<details><summary>${ANS}</summary><div class="sol">${p.a}</div></details></li>`).join('')}</ol>`;
}
function pager(prev, next) {
  return `<nav class="pager" aria-label="Chuyển bài">${prev ? `<a href="${prev[0]}"><small>← Bài trước</small>${prev[1]}</a>` : '<span></span>'}${next ? `<a class="nx" href="${next[0]}"><small>Bài sau →</small>${next[1]}</a>` : '<span></span>'}</nav>`;
}

/* ---------- dạng bài ---------- */
function forms(C, el, id, P, base) {
  if (!id) {
    el.innerHTML = `
    <h2>${esc(C.formsTitle || 'Dạng bài tổng hợp thi vào 10')}</h2>
    <p class="lead">${C.forms.length} dạng chia theo ${C.parts.length} phần. ${C.formsLead || 'Đúng thứ tự thường gặp trong đề tự luận. Mỗi dạng có cách nhận diện, các bước giải, ví dụ có lời giải và bài tự luyện.'}</p>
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
      <h3 style="margin-top:22px">${C.exLabel || 'Ví dụ có lời giải'}</h3>
      ${f.ex.map((e, k) => `<div class="ex"><div class="h">Ví dụ ${k + 1}</div>${e.q}${e.svg ? `<div class="fig">${e.svg}</div>` : ''}<details><summary>${C.solLabel || 'Xem lời giải'}</summary><div class="sol">${e.sol}</div></details></div>`).join('')}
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
  <h2>${esc(C.quizTitle || 'Trắc nghiệm nhanh, chấm ngay')}</h2>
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

/* ---------- luyện bài dạng đề (ngân hàng bài) ---------- */
function bankView(C, el) {
  const B = C.bank, key = 'bank:' + C.slug;
  let ft = store.get('bf:' + C.slug, 'all'), fl = 'all';
  el.innerHTML = `
  <h2>${esc(C.bankTitle || 'Luyện bài dạng đề thi')}</h2>
  <p class="lead">${B.length} bài theo ${C.bankTopics.length} chủ đề, có ba mức: ${C.bankLevels.join(', ').toLowerCase()}. ${C.bankLead || 'Tự làm ra giấy rồi mở đáp số, sau đó xem lời giải chi tiết.'}</p>
  <div class="chips" id="bt" role="group" aria-label="Lọc theo chủ đề"></div>
  <div class="chips" id="bl" role="group" aria-label="Lọc theo mức độ" style="margin-top:8px"></div>
  <div class="qbar"><div><div class="score" id="bs"></div><div class="muted" style="font-size:14px" id="bsub"></div></div><div class="btns"><button class="btn sm pri" id="brand">Chọn một bài chưa làm</button></div></div>
  <div class="qs" id="bq"></div>`;
  const bt = el.querySelector('#bt'), bl = el.querySelector('#bl'), bq = el.querySelector('#bq');
  bt.innerHTML = [['all', 'Tất cả chủ đề'], ...C.bankTopics.map((t, i) => [String(i), t])].map(([k, t]) => `<button class="chip" data-t="${k}">${esc(t)}</button>`).join('');
  bl.innerHTML = [['all', 'Mọi mức'], ...C.bankLevels.map((t, i) => [String(i), t])].map(([k, t]) => `<button class="chip" data-l="${k}">${esc(t)}</button>`).join('');
  const ids = () => B.map((_, i) => i).filter(i => (ft === 'all' || String(B[i][0]) === ft) && (fl === 'all' || String(B[i][1]) === fl));
  function draw() {
    const D = store.get(key, {}), L = ids();
    bt.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.t === ft)));
    bl.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.l === fl)));
    bq.innerHTML = L.length ? L.map((i, n) => {
      const b = B[i];
      return `<div class="q" id="b${i}"><div class="t"><span>${esc(C.bankTopics[b[0]])} · <span class="tag ${b[1] === 2 ? 'r' : b[1] === 1 ? '' : 'b'}">${C.bankLevels[b[1]]}</span></span><span>Bài ${n + 1}</span></div>
        <div class="ask">${b[2]}</div>
        <details><summary>${esc(C.bankAnsLabel || 'Xem đáp số')}</summary><div class="sol">${b[3]}</div></details>
        <details><summary>${esc(C.bankSolLabel || 'Xem lời giải chi tiết')}</summary><div class="sol">${b[4]}</div></details>
        <div class="btns" style="margin-top:8px"><button class="btn sm ${D[i] ? '' : 'pri'}" data-d="${i}">${D[i] ? '✓ Đã làm được (bấm để bỏ)' : 'Em đã làm được bài này'}</button></div></div>`;
    }).join('') : '<p class="muted">Không có bài nào khớp bộ lọc. Hãy chọn chủ đề hoặc mức khác.</p>';
    const d = L.filter(i => D[i]).length;
    el.querySelector('#bs').textContent = `${d}/${L.length} bài đã làm được`;
    el.querySelector('#bsub').textContent = `Tổng cộng ${Object.keys(D).length}/${B.length} bài trong ngân hàng`;
    math(bq);
  }
  bt.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; ft = b.dataset.t; store.set('bf:' + C.slug, ft); draw(); });
  bl.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; fl = b.dataset.l; draw(); });
  bq.addEventListener('click', e => {
    const b = e.target.closest('[data-d]'); if (!b) return;
    const D = store.get(key, {}), i = b.dataset.d;
    if (D[i]) delete D[i]; else D[i] = 1;
    store.set(key, D);
    b.className = 'btn sm ' + (D[i] ? '' : 'pri');
    b.textContent = D[i] ? '✓ Đã làm được (bấm để bỏ)' : 'Em đã làm được bài này';
    const L = ids(); el.querySelector('#bs').textContent = `${L.filter(j => D[j]).length}/${L.length} bài đã làm được`;
    el.querySelector('#bsub').textContent = `Tổng cộng ${Object.keys(D).length}/${B.length} bài trong ngân hàng`;
  });
  el.querySelector('#brand').addEventListener('click', () => {
    const D = store.get(key, {}), L = ids().filter(i => !D[i]);
    if (!L.length) { alert('Em đã làm hết các bài trong bộ lọc này. Giỏi lắm!'); return; }
    const i = L[Math.floor(Math.random() * L.length)], card = el.querySelector('#b' + i);
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.classList.add('flash'); setTimeout(() => card.classList.remove('flash'), 1600);
  });
  draw();
}

/* ---------- đề trắc nghiệm theo định dạng Hưng Yên (tự chấm) ---------- */
const numOf = v => { const t = String(v ?? '').trim().replace(/\s/g, '').replace(',', '.'); return t === '' ? NaN : Number(t); };
const TF_PTS = [0, 0.1, 0.25, 0.5, 1];
function hyGrade(E, a, F = {}) {
  const mp = F.mcPts ?? 0.25, sp = F.saPts ?? 0.25;
  const mc = E.mc.map((q, i) => a.mc[i] === q[2]);
  const tf = E.tf.map((t, i) => t.items.map((it, j) => (a.tf[i] || {})[j] === it[1]));
  const sa = E.sa.map((q, i) => { const x = numOf(a.sa[i]), y = numOf(q[1]); return !isNaN(x) && Math.abs(x - y) < 1e-9; });
  const p1 = mc.filter(Boolean).length * mp, p2 = tf.reduce((s, r) => s + TF_PTS[r.filter(Boolean).length], 0), p3 = sa.filter(Boolean).length * sp;
  return { mc, tf, sa, p1, p2, p3, m1: E.mc.length * mp, m2: E.tf.length, m3: E.sa.length * sp, total: Math.round((p1 + p2 + p3) * 100) / 100 };
}
const fmtPt = x => String(Math.round(x * 100) / 100).replace('.', ',');
function hyExam(C, el, id, P, base) {
  const H = C.hy, F = H.format, sec = C.hySec || location.hash.split('/')[2];
  if (!id) {
    el.innerHTML = `
    <h2>${esc(H.title)}</h2>
    <p class="lead">${H.lead}</p>
    <div class="box"><b>Cấu trúc đề</b><ul style="margin:6px 0 0">${F.parts.map(p => `<li><b>${esc(p[0])}</b>: ${p[1]}</li>`).join('')}</ul><p style="margin:8px 0 0">Thời gian làm bài: <b>${F.minutes} phút</b>. Bấm “Nộp bài” để máy chấm ngay và xem giải thích từng câu.</p></div>
    <div class="grid">${H.exams.map((x, k) => {
      const st = store.get(`hy:${C.slug}:${k}`, {});
      return `<a class="card" href="${base}/${sec}/${k + 1}"><div class="in">
        <div><span class="tag ${st.sub ? 'g' : 'b'}">${st.sub ? 'Đã nộp · ' + fmtPt(st.score) + ' điểm' : F.minutes + ' phút · tự chấm'}</span></div>
        <h3 style="margin:0">${esc(x.title)}</h3><p>${esc(x.note)}</p></div></a>`;
    }).join('')}</div>
    ${H.sources ? `<p class="muted" style="font-size:14px;margin-top:18px">${H.sources}</p>` : ''}`;
    return;
  }
  const k = +id - 1, E = H.exams[k];
  if (!E) { el.innerHTML = '<p>Không tìm thấy đề.</p>'; return; }
  const sk = `hy:${C.slug}:${k}`;
  let S = store.get(sk, { a: { mc: {}, tf: {}, sa: {} }, start: 0, sub: false });
  const save = () => { if (C.hySec) S.t = E.title; store.set(sk, S); };
  const G = S.sub ? hyGrade(E, S.a, F) : null;
  const L = 'ABCD';
  el.innerHTML = `
  <div class="ebar"><span class="clock" id="clock"></span><span id="cnt" class="muted" style="font-size:14px"></span><span class="sp"></span>
    ${S.sub ? `<button class="btn sm pri" id="again">Làm lại đề này</button>` : `<button class="btn sm pri" id="go">${S.start ? 'Nộp bài' : 'Bắt đầu làm bài'}</button>`}
    <a class="btn sm" href="${base}/${sec}">Danh sách đề</a></div>
  ${G ? `<div class="result"><div class="big">${fmtPt(G.total)}<small>/10 điểm</small></div><div class="parts3"${!E.tf.length && !E.sa.length ? ' style="display:none"' : ''}><div><b>${fmtPt(G.p1)}</b>/${fmtPt(G.m1)}<span>Phần I · đúng ${G.mc.filter(Boolean).length}/${E.mc.length} câu</span></div>${E.tf.length ? `<div><b>${fmtPt(G.p2)}</b>/${fmtPt(G.m2)}<span>Phần II · đúng ${G.tf.flat().filter(Boolean).length}/${E.tf.length * 4} ý</span></div>` : ''}${E.sa.length ? `<div><b>${fmtPt(G.p3)}</b>/${fmtPt(G.m3)}<span>Phần III · đúng ${G.sa.filter(Boolean).length}/${E.sa.length} câu</span></div>` : ''}</div>${!E.tf.length && !E.sa.length ? `<p style="margin:6px 0 0">Đúng <b>${G.mc.filter(Boolean).length}/${E.mc.length}</b> câu.</p>` : ''}<p class="muted" style="margin:8px 0 0;font-size:14px">Câu sai được tô đỏ, đáp án đúng tô xanh. Đọc giải thích bên dưới từng câu.</p></div>` : ''}
  <div class="exam hy ${S.start || S.sub ? '' : 'locked'}">
    <div class="head"><b>${esc(E.title.toUpperCase())}</b><span class="muted">Môn ${esc(C.subjectName || "Toán")} · Thời gian làm bài ${F.minutes} phút</span></div>
    ${!S.start && !S.sub ? `<div class="cover"><p>Đề có ${E.mc.length + E.tf.length + E.sa.length} câu. Khi bấm <b>Bắt đầu làm bài</b>, đồng hồ ${F.minutes} phút sẽ chạy. Hết giờ máy tự nộp bài.</p><button class="btn pri" id="go2">Bắt đầu làm bài</button></div>` : ''}
    <h3 class="ph">${esc(F.parts[0][0])}</h3><p class="muted">${F.parts[0][1]}</p>
    ${E.mc.map((q, i) => `${q[4] ? `<div class="pre">${q[4]}</div>` : ''}<div class="hq ${G ? (G.mc[i] ? 'good' : 'bad') : ''}"><div class="ask"><b>Câu ${i + 1}.</b> ${q[0]}</div>
      <div class="opts four">${q[1].map((o, j) => `<button class="opt ${G && j === q[2] ? 'ok' : ''} ${G && S.a.mc[i] === j && j !== q[2] ? 'no' : ''}" data-mc="${i}" data-j="${j}" aria-pressed="${S.a.mc[i] === j}" ${G ? 'disabled' : ''}>${L[j]}. ${o}</button>`).join('')}</div>
      ${G ? `<div class="why"><b>Đáp án ${L[q[2]]}.</b> ${q[3]}</div>` : ''}</div>`).join('')}
    ${E.tf.length ? `<h3 class="ph">${esc(F.parts[1][0])}</h3><p class="muted">${F.parts[1][1]}</p>` : ''}
    ${E.tf.map((t, i) => `<div class="hq"><div class="ask"><b>Câu ${i + 1}.</b> ${t.stem}</div>
      <div class="tfl">${t.items.map((it, j) => { const v = (S.a.tf[i] || {})[j]; return `<div class="tfr ${G ? (G.tf[i][j] ? 'good' : 'bad') : ''}"><span class="st"><b>${'abcd'[j]})</b> ${it[0]}</span>
        <span class="tfb"><button class="opt sm ${G && it[1] ? 'ok' : ''} ${G && v === true && !it[1] ? 'no' : ''}" data-tf="${i}" data-j="${j}" data-v="1" aria-pressed="${v === true}" ${G ? 'disabled' : ''}>Đúng</button><button class="opt sm ${G && !it[1] ? 'ok' : ''} ${G && v === false && it[1] ? 'no' : ''}" data-tf="${i}" data-j="${j}" data-v="0" aria-pressed="${v === false}" ${G ? 'disabled' : ''}>Sai</button></span>
        ${G ? `<div class="why"><b>${it[1] ? 'Đúng.' : 'Sai.'}</b> ${it[2]}</div>` : ''}</div>`; }).join('')}</div>
      ${G ? `<p class="muted" style="font-size:14px;margin:6px 0 0">Câu này được ${fmtPt(TF_PTS[G.tf[i].filter(Boolean).length])} điểm.</p>` : ''}</div>`).join('')}
    ${E.sa.length ? `<h3 class="ph">${esc(F.parts[2][0])}</h3><p class="muted">${F.parts[2][1]}</p>` : ''}
    ${E.sa.map((q, i) => `<div class="hq ${G ? (G.sa[i] ? 'good' : 'bad') : ''}"><div class="ask"><b>Câu ${i + 1}.</b> ${q[0]}</div>
      <label class="sa">Đáp số: <input inputmode="decimal" data-sa="${i}" value="${esc(S.a.sa[i] ?? '')}" ${G ? 'disabled' : ''} autocomplete="off"></label>
      ${G ? `<div class="why"><b>Đáp số đúng: ${esc(q[1])}.</b> ${q[2]}</div>` : ''}</div>`).join('')}
    ${!G && S.start ? `<div class="btns" style="justify-content:center;margin-top:20px"><button class="btn pri" id="go3">Nộp bài và chấm điểm</button></div>` : ''}
  </div>
  ${pager(H.exams[k - 1] && [`${base}/${sec}/${k}`, H.exams[k - 1].title], H.exams[k + 1] && [`${base}/${sec}/${k + 2}`, H.exams[k + 1].title])}`;
  const clock = el.querySelector('#clock'), cnt = el.querySelector('#cnt');
  const total = E.mc.length + E.tf.length * 4 + E.sa.length;
  const count = () => Object.keys(S.a.mc).length + Object.values(S.a.tf).reduce((s, o) => s + Object.keys(o).length, 0) + Object.values(S.a.sa).filter(v => String(v).trim() !== '').length;
  const left = () => Math.max(0, F.minutes * 60 - Math.floor((Date.now() - S.start) / 1000));
  const tick = () => {
    if (S.sub) { clock.textContent = 'Đã nộp'; cnt.textContent = ''; return; }
    const l = S.start ? left() : F.minutes * 60;
    clock.textContent = `${String(Math.floor(l / 60)).padStart(2, '0')}:${String(l % 60).padStart(2, '0')}`;
    cnt.textContent = `Đã trả lời ${count()}/${total}`;
    if (S.start && !l) submit(true);
  };
  function submit(auto) {
    if (!auto && count() < total && !confirm(`Em còn ${total - count()} chỗ chưa trả lời. Vẫn nộp bài?`)) return;
    S.sub = true; S.score = hyGrade(E, S.a, F).total; save(); route();
  }
  const start = () => { S.start = Date.now(); save(); route(); };
  el.querySelector('#go')?.addEventListener('click', () => S.start ? submit() : start());
  el.querySelector('#go2')?.addEventListener('click', start);
  el.querySelector('#go3')?.addEventListener('click', () => submit());
  el.querySelector('#again')?.addEventListener('click', () => { if (confirm('Xoá bài làm cũ và làm lại từ đầu?')) { S = { a: { mc: {}, tf: {}, sa: {} }, start: 0, sub: false }; save(); route(); } });
  const ex = el.querySelector('.exam');
  ex.addEventListener('click', e => {
    const b = e.target.closest('button.opt'); if (!b || b.disabled || !S.start || S.sub) return;
    if (b.dataset.mc !== undefined) {
      S.a.mc[b.dataset.mc] = +b.dataset.j;
      b.parentElement.querySelectorAll('.opt').forEach(o => o.setAttribute('aria-pressed', String(o === b)));
    } else {
      const i = b.dataset.tf; (S.a.tf[i] = S.a.tf[i] || {})[b.dataset.j] = b.dataset.v === '1';
      b.parentElement.querySelectorAll('.opt').forEach(o => o.setAttribute('aria-pressed', String(o === b)));
    }
    save(); tick();
  });
  ex.addEventListener('input', e => { const i = e.target.dataset.sa; if (i === undefined) return; S.a.sa[i] = e.target.value; save(); tick(); });
  tick();
  const iv = setInterval(tick, 1000);
  cleanup = () => clearInterval(iv);
}

/* ---------- đề thi ---------- */
function exams(C, el, id, P, base) {
  if (!id) {
    el.innerHTML = `
    <h2>${esc(C.examTitle || 'Đề thi thử')}</h2>
    <p class="lead">${C.examLead || 'Mỗi đề 120 phút, thang 10 điểm, theo cấu trúc thường gặp: thống kê – xác suất, rút gọn, phương trình và bài toán thực tế, hình thực tế, hình đường tròn, câu vận dụng cao. Làm ra giấy như thi thật rồi mới mở lời giải.'}</p>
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
    <div class="head"><b>${esc(x.title.toUpperCase())}</b><span class="muted">Môn ${esc(C.subjectName || 'Toán')} · Thời gian làm bài 120 phút</span></div>
    ${x.items.map((b, n) => `<div class="bai">${b.h ? `<h3 class="ph" style="margin-top:6px">${b.h}</h3>` : ''}<h3>${b.label || (C.itemWord || 'Bài') + ' ' + (n + 1)} <em>(${b.pts} điểm)</em></h3>${b.q}<details><summary>${C.examSolLabel || 'Lời giải và biểu điểm'}</summary><div class="sol">${b.svg ? `<div class="fig">${b.svg}</div>` : ''}${b.sol}</div></details></div>`).join('')}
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
<linearGradient id="cy" x1="0" x2="1"><stop offset="0" stop-color="#ffb15c"/><stop offset=".55" stop-color="#ffe2c2"/><stop offset="1" stop-color="#d9822b"/></linearGradient></defs>
<rect x="6" y="6" width="508" height="408" rx="18" fill="#2a1f16"/><rect x="6" y="6" width="508" height="408" rx="18" fill="url(#hg)"/>
<g stroke="#ffffffaa" stroke-width="1.5"><line x1="24" y1="260" x2="300" y2="260"/><line x1="150" y1="398" x2="150" y2="34"/></g>
<path d="M300 260l-9-5v10zM150 34l-5 9h10z" fill="#ffffffaa"/>
<path d="M42 65.6Q150 454.4 258 65.6" fill="none" stroke="#ffb15c" stroke-width="4" stroke-linecap="round"/>
<line x1="45" y1="222.5" x2="276" y2="107" stroke="#ff7c72" stroke-width="3.5" stroke-linecap="round"/>
<g stroke="#ffffff88" stroke-dasharray="4 4"><line x1="90" y1="200" x2="90" y2="260"/><line x1="240" y1="125" x2="240" y2="260"/></g>
<circle cx="90" cy="200" r="7" fill="#fff" stroke="#2a1f16" stroke-width="2"/><circle cx="240" cy="125" r="7" fill="#fff" stroke="#2a1f16" stroke-width="2"/>
<g fill="#fff" font-size="14" font-family="inherit"><text x="78" y="282">−2</text><text x="236" y="282">3</text><text x="136" y="278">O</text></g>
<text x="186" y="60" fill="#ffb15c" font-size="15" font-weight="700">y = ½x²</text>
<rect x="24" y="300" width="226" height="56" rx="10" fill="#1d1611" stroke="#ffffff33"/>
<text x="38" y="324" fill="#fff" font-size="14">x² − x − 6 = 0</text>
<text x="38" y="345" fill="#ffb15c" font-size="14" font-weight="700">x₁ + x₂ = 1 · x₁x₂ = −6</text>
<circle cx="400" cy="130" r="74" fill="#ffffff10" stroke="#fff" stroke-width="2.5"/>
<polygon points="374.7,60.5 330.5,155.3 425.3,199.5 469.5,104.7" fill="#ffb15c22" stroke="#ffb15c" stroke-width="3" stroke-linejoin="round"/>
<g fill="#fff" font-size="14" font-weight="700"><text x="364" y="52">A</text><text x="312" y="162">B</text><text x="424" y="220">C</text><text x="476" y="104">D</text></g>
<text x="340" y="232" fill="#fff" font-size="13">Â + Ĉ = 180°</text>
<ellipse cx="400" cy="372" rx="60" ry="16" fill="#c06a1c"/>
<rect x="340" y="282" width="120" height="90" fill="url(#cy)"/>
<ellipse cx="400" cy="282" rx="60" ry="16" fill="#ffd9b0" stroke="#c06a1c" stroke-width="2"/>
<line x1="400" y1="282" x2="460" y2="282" stroke="#d4302a" stroke-width="3"/><text x="420" y="276" fill="#d4302a" font-size="14" font-weight="800">r</text>
<line x1="474" y1="282" x2="474" y2="372" stroke="#fff" stroke-width="2"/><text x="480" y="332" fill="#fff" font-size="14" font-weight="700">h</text>
<text x="300" y="404" fill="#fff" font-size="13">V = πr²h</text>
</svg>`;

initShell();
await startAuth({ store, app, setTop, esc, si, catalog, loadCourse, courseStats, fmtPt, ring, route, setStoreHook });
initMaterials({ store, app, setTop, esc, si, math, catalog, findCourse, hyExam, route, fmtPt });
addEventListener('hashchange', route);
route();
