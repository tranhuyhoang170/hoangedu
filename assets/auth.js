/* Đăng nhập, phân quyền, đồng bộ tiến độ và bảng quản lý của admin. */
import { firebaseConfig } from './firebase-config.js';
import { firebaseBackend, localBackend } from './auth-backend.js';
import { catalog } from './catalog.js';

export const AUTH = { on: false, user: null, be: null, ready: false };
let X;                 // các hàm dùng chung từ app.js
let doc = null;        // bản tiến độ đang dùng: { data, log, logins, updatedAt }
let timer = null, dirty = false;

/* ---------- quyền học theo lớp / khoá ---------- */
const GRADES = [9, 10, 11, 12];
const allSlugs = () => catalog.subjects.flatMap(s => s.courses.map(c => c.slug));
// Admin xem mọi khoá. Tài khoản cũ chưa có danh sách khoá thì được học tất cả.
export const canSee = (slug, u = AUTH.user) => !AUTH.on || !u || u.role === 'admin' || !Array.isArray(u.courses) || u.courses.includes(slug);
const allowedOf = u => !u || u.role === 'admin' || !Array.isArray(u.courses) ? allSlugs() : u.courses;
function accessLabel(u) {
  if (u.role === 'admin') return 'Tất cả khoá';
  const A = allowedOf(u);
  if (!A.length) return 'Chưa được mở khoá nào';
  const parts = [];
  for (const k of GRADES) {
    const g = catalog.subjects.map(s => s.courses.find(c => c.grade === 'Lớp ' + k)).filter(Boolean);
    const on = g.filter(c => A.includes(c.slug));
    if (!on.length) continue;
    parts.push(on.length === g.length ? 'Lớp ' + k : on.map(c => catalog.subjects.find(s => s.courses.includes(c)).short + ' ' + k).join(', '));
  }
  return parts.join(' · ');
}
function coursePicker(sel) {
  const { esc } = X;
  return `<fieldset class="picker"><legend>Được học lớp nào, khoá nào</legend><p class="muted small">Tích “Cả lớp” để mở mọi môn của lớp đó, kể cả môn sắp có. Học sinh chỉ thấy các khoá được tích.</p>
    <div class="pgrid">${GRADES.map(k => {
      const cs = catalog.subjects.map(s => ({ s, c: s.courses.find(c => c.grade === 'Lớp ' + k) })).filter(x => x.c);
      const all = cs.every(x => sel.includes(x.c.slug));
      return `<div class="pcol"><label class="pg"><input type="checkbox" data-grade="${k}" ${all ? 'checked' : ''}> <b>Cả lớp ${k}</b></label>
        ${cs.map(({ s, c }) => `<label class="pc"><input type="checkbox" data-slug="${c.slug}" data-g="${k}" ${sel.includes(c.slug) ? 'checked' : ''}> ${esc(s.name)}${c.ready ? '' : ' <small>sắp có</small>'}</label>`).join('')}</div>`;
    }).join('')}</div></fieldset>`;
}
function wirePicker(root) {
  const sync = k => { const L = [...root.querySelectorAll(`[data-g="${k}"]`)]; const g = root.querySelector(`[data-grade="${k}"]`); g.checked = L.every(i => i.checked); g.indeterminate = !g.checked && L.some(i => i.checked); };
  root.querySelectorAll('[data-grade]').forEach(g => { g.addEventListener('change', () => { root.querySelectorAll(`[data-g="${g.dataset.grade}"]`).forEach(i => { i.checked = g.checked; }); }); sync(g.dataset.grade); });
  root.querySelectorAll('[data-slug]').forEach(i => i.addEventListener('change', () => sync(i.dataset.g)));
}
const picked = root => [...root.querySelectorAll('[data-slug]:checked')].map(i => i.dataset.slug);

/* ---------- thiết bị đang đăng nhập ---------- */
function deviceId() {
  let id = localStorage.getItem('hdh-device');
  if (!id) { id = Math.random().toString(36).slice(2, 10); localStorage.setItem('hdh-device', id); }
  return id;
}
export function deviceInfo() {
  const ua = navigator.userAgent, touchMac = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  const tab = /iPad|Tablet/.test(ua) || (/Android/.test(ua) && !/Mobile/.test(ua)) || touchMac;
  const mob = !tab && (navigator.userAgentData?.mobile ?? /Mobi|iPhone|iPod|Android.*Mobile/.test(ua));
  const av = (ua.match(/Android ([\d.]+)/) || [])[1];
  const os = /Windows/.test(ua) ? 'Windows' : /iPhone|iPod/.test(ua) ? 'iPhone (iOS)' : /iPad/.test(ua) || touchMac ? 'iPad' :
    /CrOS/.test(ua) ? 'ChromeOS' : /Android/.test(ua) ? 'Android' + (av ? ' ' + av : '') : /Mac OS X/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'Khác';
  const br = /Zalo/i.test(ua) ? 'Zalo' : /FBAN|FBAV/.test(ua) ? 'Facebook' : /coc_coc|CocCoc/i.test(ua) ? 'Cốc Cốc' : /Edg\//.test(ua) ? 'Edge' :
    /OPR\/|Opera/.test(ua) ? 'Opera' : /SamsungBrowser/.test(ua) ? 'Samsung Internet' : /Firefox|FxiOS/.test(ua) ? 'Firefox' :
    /Chrome|CriOS/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : 'Khác';
  let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch {}
  return { t: Date.now(), id: deviceId(), dev: tab ? 'Máy tính bảng' : mob ? 'Điện thoại' : 'Máy tính', os, br, tz, scr: `${screen.width}×${screen.height}` };
}

/* ---------- khởi động ---------- */
export async function startAuth(ctx) {
  X = ctx;
  let be = null;
  try {
    // chế độ thử (chỉ bật tay trên máy kiểm thử) được ưu tiên để không đụng dữ liệu thật
    if (localStorage.getItem('hdh-demo-auth') === '1') be = localBackend();
    else if (firebaseConfig) be = await firebaseBackend(firebaseConfig);
  } catch (e) { console.error(e); }
  if (!be) { AUTH.ready = true; return; }
  AUTH.on = true; AUTH.be = be;
  countVisit(be);
  X.setStoreHook(onStore);
  addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
  addEventListener('pagehide', flush);
  await new Promise(done => {
    be.onUser(async u => {
      const prev = AUTH.user;
      if (u && (u.missing || u.disabled)) {
        AUTH.blocked = u.disabled ? 'Tài khoản này đang bị khoá. Em hãy liên hệ thầy cô quản lý.' : 'Tài khoản chưa được cấp quyền vào học. Em hãy liên hệ thầy cô quản lý.';
        await be.logout(); return;
      }
      if (u && (!prev || prev.uid !== u.uid)) await pull(u);
      if (!u) { doc = null; }
      // admin chủ = người tạo trang (meta/setup.by): người duy nhất xem được mật khẩu và quản lý các admin khác
      AUTH.owner = !!u && u.role === 'admin' && (await be.ownerId().catch(() => null)) === u.uid;
      AUTH.user = u;
      if (!AUTH.ready) { AUTH.ready = true; done(); } else X.route();
    });
  });
}

/* ---------- đếm lượt vào trang (không lưu IP hay danh tính, chỉ đếm) ---------- */
const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
function countVisit(be) {
  if (/^(localhost|127\.)/.test(location.hostname) && be.kind !== 'local') return;   // máy làm web không tính
  if (sessionStorage.getItem('hdh-hit')) return;                                      // tải lại trang trong cùng tab không tính thêm
  sessionStorage.setItem('hdh-hit', '1');
  const d = today(), fresh = localStorage.getItem('hdh-seen') !== d;
  localStorage.setItem('hdh-seen', d);
  be.hit(d, fresh).catch(e => console.warn('Không đếm được lượt vào', e));
}

/* ---------- đồng bộ tiến độ ---------- */
const UI_ONLY = /^(qf:|bf:|calcModel|last$)/;
function localData() {
  const d = {};
  for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('hdh:')) d[k.slice(4)] = localStorage.getItem(k); }
  return d;
}
function clearLocal() { Object.keys(localData()).forEach(k => localStorage.removeItem('hdh:' + k)); }
async function pull(u) {
  let d = null;
  try { d = await AUTH.be.getProgress(u.uid); } catch (e) { console.error(e); }
  const mine = localStorage.getItem('hdh-owner') === u.uid;
  if (d && d.data) { clearLocal(); for (const [k, v] of Object.entries(d.data)) localStorage.setItem('hdh:' + k, v); }
  else if (!mine) clearLocal();   // máy dùng chung: không lấy tiến độ của người khác
  localStorage.setItem('hdh-owner', u.uid);
  doc = { data: localData(), log: d?.log || [], logins: d?.logins || [], updatedAt: Date.now() };
  // ghi lại lần đăng nhập trên máy này (mở lại trang trong 30 phút trên cùng máy không tính là lần mới)
  const info = deviceInfo(), last = doc.logins[0];
  if (!last || last.id !== info.id || info.t - last.t > 30 * 60 * 1000) doc.logins.unshift(info);
  else last.t = info.t;
  doc.logins = doc.logins.slice(0, 50);
  AUTH.be.touch(u.uid, { lastSeen: info.t, lastDevice: `${info.dev} · ${info.os} · ${info.br}` }).catch(() => {});
  dirty = true; await flush();
  askLocation();
}
/* Vị trí gần đúng khi đăng nhập: trình duyệt hỏi học sinh trước, em có thể từ chối.
   Làm tròn 2 chữ số thập phân (khoảng 1 km) để không lộ địa chỉ chính xác. */
function askLocation() {
  const rec = doc?.logins?.[0];
  if (!rec || rec.geo || !navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(p => {
    rec.geo = { lat: Math.round(p.coords.latitude * 100) / 100, lng: Math.round(p.coords.longitude * 100) / 100, acc: Math.max(1000, Math.round(p.coords.accuracy)) };
    dirty = true; flush();
  }, e => { rec.geo = e.code === 1 ? 'denied' : 'none'; dirty = true; flush(); }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 10 * 60 * 1000 });
}
function onStore(k, v, oldRaw) {
  if (!AUTH.user || !doc) return;
  let old = null; try { old = JSON.parse(oldRaw); } catch {}
  const ev = [], t = Date.now();
  let m;
  if ((m = k.match(/^prog:(.+)$/))) {
    const s = m[1];
    for (const [f, e] of [['ch', 'ch'], ['fm', 'fm']]) for (const id of Object.keys(v?.[f] || {})) if (v[f][id] && !old?.[f]?.[id]) ev.push({ t, e, s, id });
    for (const id of Object.keys(v?.exam || {})) if (v.exam[id] !== old?.exam?.[id]) ev.push({ t, e: 'ex', s, id, sc: v.exam[id] });
    const qn = Object.keys(v?.quiz || {}).length, qo = Object.keys(old?.quiz || {}).length;
    if (qn > qo) ev.push({ t, e: 'qz', s, n: qn - qo });
  } else if ((m = k.match(/^hy:(.+):(\d+)$/))) {
    if (v?.sub && !old?.sub) ev.push({ t, e: 'hy', s: m[1], id: +m[2], sc: v.score, ...(v.t ? { ti: v.t } : {}) });
    else if (v?.start && !old?.start) ev.push({ t, e: 'hs', s: m[1], id: +m[2], ...(v.t ? { ti: v.t } : {}) });
  } else if ((m = k.match(/^bank:(.+)$/))) {
    for (const id of Object.keys(v || {})) if (v[id] && !old?.[id]) ev.push({ t, e: 'bk', s: m[1], id });
  }
  // gộp các câu trắc nghiệm liên tiếp thành một dòng
  for (const e of ev) { const p = doc.log[0]; if (e.e === 'qz' && p && p.e === 'qz' && p.s === e.s && t - p.t < 30 * 60 * 1000) { p.n += e.n; p.t = t; } else doc.log.unshift(e); }
  doc.log = doc.log.slice(0, 300);
  if (UI_ONLY.test(k) && !ev.length) return;
  dirty = true; clearTimeout(timer); timer = setTimeout(flush, ev.some(e => e.e === 'hy') ? 300 : 6000);
}
export async function flush() {
  if (!dirty || !AUTH.user || !doc) return;
  dirty = false; clearTimeout(timer);
  doc.data = localData(); doc.updatedAt = Date.now();
  try { await AUTH.be.saveProgress(AUTH.user.uid, doc); } catch (e) { console.error(e); dirty = true; }
}

/* ---------- tiện ích hiển thị ---------- */
const MSG = {
  'auth/invalid-credential': 'Sai tên đăng nhập hoặc mật khẩu.', 'auth/wrong-password': 'Sai tên đăng nhập hoặc mật khẩu.',
  'auth/user-not-found': 'Sai tên đăng nhập hoặc mật khẩu.', 'auth/invalid-email': 'Tên đăng nhập không hợp lệ.',
  'auth/too-many-requests': 'Nhập sai nhiều lần. Em đợi vài phút rồi thử lại.', 'auth/network-request-failed': 'Không kết nối được mạng. Kiểm tra wifi rồi thử lại.',
  'auth/email-already-in-use': 'Tên đăng nhập này đã có người dùng. Hãy chọn tên khác.', 'auth/weak-password': 'Mật khẩu cần ít nhất 6 ký tự.',
  'permission-denied': 'Không có quyền làm việc này.'
};
const msg = e => MSG[e?.code] || 'Có lỗi xảy ra, thử lại sau ít phút.' + (e?.code ? ` (${e.code})` : '');
const cleanName = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().trim();
const okName = u => /^[a-z0-9][a-z0-9._-]{2,29}$/.test(u);
export const ago = t => {
  if (!t) return 'Chưa vào lần nào'; const s = (Date.now() - t) / 1000;
  if (s < 60) return 'Vừa xong'; if (s < 3600) return Math.floor(s / 60) + ' phút trước'; if (s < 86400) return Math.floor(s / 3600) + ' giờ trước';
  if (s < 86400 * 30) return Math.floor(s / 86400) + ' ngày trước'; return new Date(t).toLocaleDateString('vi-VN');
};
const when = t => new Date(t).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' });
const genPass = () => { const a = 'abcdefghjkmnpqrstuvwxyz', d = '23456789'; let s = ''; for (let i = 0; i < 4; i++) s += a[Math.random() * a.length | 0]; for (let i = 0; i < 4; i++) s += d[Math.random() * d.length | 0]; return s; };
const eye = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const pwField = (id, label, ac, hint = '') => `<label class="fld"><span>${label}</span><span class="pw"><input id="${id}" type="password" autocomplete="${ac}" required minlength="6"><button type="button" class="eye" data-eye="${id}" aria-label="Hiện mật khẩu">${eye}</button></span>${hint ? `<small>${hint}</small>` : ''}</label>`;
function wireEyes(root) {
  root.querySelectorAll('[data-eye]').forEach(b => b.addEventListener('click', () => {
    const i = root.querySelector('#' + b.dataset.eye), show = i.type === 'password';
    i.type = show ? 'text' : 'password'; b.setAttribute('aria-label', show ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'); b.classList.toggle('on', show);
  }));
}
const busy = (btn, on, txt) => { btn.disabled = on; if (txt) btn.textContent = txt; };

/* ---------- màn đăng nhập ---------- */
export async function renderLogin() {
  const { app, esc } = X;
  document.body.classList.add('locked');
  document.title = 'Đăng nhập · HoangEdu';
  let setup = false;
  try { setup = await AUTH.be.needsSetup(); } catch {}
  const blocked = AUTH.blocked; AUTH.blocked = null;
  app.innerHTML = `<div class="authw"><div class="authc">
    <div class="authb"><svg viewBox="0 0 40 40" width="44" height="44" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#f07a1a"/><path d="M8 12c5-2 9-1 12 2 3-3 7-4 12-2v17c-5-2-9-1-12 2-3-3-7-4-12-2z" fill="#fff"/></svg><span>Hoang<b>Edu</b></span></div>
    ${setup ? `<h1>Tạo tài khoản quản lý</h1><p class="muted">Trang chưa có admin. Tài khoản em tạo bây giờ có quyền cao nhất: tạo tài khoản cho học sinh và xem kết quả học của các em.</p>`
            : `<h1>Đăng nhập để học</h1><p class="muted">Dùng tên đăng nhập và mật khẩu thầy cô đã cấp cho em.</p>`}
    ${blocked ? `<div class="alert">${esc(blocked)}</div>` : ''}
    <form id="af" novalidate>
      ${setup ? `<label class="fld"><span>Họ và tên</span><input id="nm" autocomplete="name" required placeholder="VD: Trần Huy Hoàng"></label>` : ''}
      <label class="fld"><span>Tên đăng nhập</span><input id="un" autocomplete="username" autocapitalize="none" spellcheck="false" required ${setup ? 'placeholder="VD: admin"' : ''}>${setup ? '<small>Viết liền, không dấu: chữ, số, dấu chấm hoặc gạch.</small>' : ''}</label>
      ${pwField('pw', 'Mật khẩu', setup ? 'new-password' : 'current-password', setup ? 'Ít nhất 6 ký tự. Hãy ghi lại để không quên.' : '')}
      <p class="err" id="er" role="alert"></p>
      <button class="btn pri big" id="sb2">${setup ? 'Tạo tài khoản và vào trang' : 'Đăng nhập'}</button>
    </form>
    ${setup ? '' : `<p class="muted small">Quên mật khẩu hoặc chưa có tài khoản? Em hãy nhắn thầy cô quản lý để được cấp lại.</p>
    <p class="muted small">Sau khi đăng nhập, trình duyệt sẽ hỏi quyền vị trí. Nếu em cho phép, thầy cô thấy nơi em đăng nhập ở mức gần đúng (khoảng 1 km). Em có thể chọn không cho phép.</p>`}
    ${AUTH.be.kind === 'local' ? '<p class="muted small">Đang ở chế độ thử: tài khoản chỉ lưu trên trình duyệt này.</p>' : ''}
  </div></div>`;
  wireEyes(app);
  const f = app.querySelector('#af'), er = app.querySelector('#er'), btn = app.querySelector('#sb2');
  const un = app.querySelector('#un');
  un.addEventListener('input', () => { er.textContent = ''; });
  app.querySelector('#pw').addEventListener('input', () => { er.textContent = ''; });
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const u = cleanName(un.value), p = app.querySelector('#pw').value;
    const nm = setup ? app.querySelector('#nm').value.trim() : '';
    if (setup && !nm) { er.textContent = 'Nhập họ và tên.'; app.querySelector('#nm').focus(); return; }
    if (!u) { er.textContent = 'Nhập tên đăng nhập.'; un.focus(); return; }
    if (setup && !okName(u)) { er.textContent = 'Tên đăng nhập 3–30 ký tự, viết liền không dấu.'; un.focus(); return; }
    if (p.length < 6) { er.textContent = 'Mật khẩu cần ít nhất 6 ký tự.'; app.querySelector('#pw').focus(); return; }
    busy(btn, true, setup ? 'Đang tạo…' : 'Đang đăng nhập…');
    try {
      if (setup) await AUTH.be.setupAdmin(u, nm, p); else await AUTH.be.login(u, p);
      document.body.classList.remove('locked');
      if (setup) location.hash = '#/quan-ly';
    } catch (err) { er.textContent = msg(err); busy(btn, false, setup ? 'Tạo tài khoản và vào trang' : 'Đăng nhập'); }
  });
  (setup ? app.querySelector('#nm') : un).focus();
}

export async function logout() {
  await flush();
  clearLocal(); localStorage.removeItem('hdh-owner');
  await AUTH.be.logout();
  location.hash = '#/';
}

/* ---------- trang tài khoản của em ---------- */
export function renderAccount() {
  const { app, esc, setTop } = X, u = AUTH.user;
  setTop('Tài khoản của em', 'Đổi mật khẩu và xem các lần đăng nhập');
  document.title = 'Tài khoản · HoangEdu';
  app.innerHTML = `<div class="pad body"><div class="dash">
    <div class="dmain">
      <div class="panel"><h3>Thông tin</h3><ul class="kv">
        <li><span>Họ và tên</span><b>${esc(u.name || u.username)}</b></li>
        <li><span>Tên đăng nhập</span><b>${esc(u.username)}</b></li>
        ${u.cls ? `<li><span>Lớp</span><b>${esc(u.cls)}</b></li>` : ''}
        <li><span>Vai trò</span><b>${u.role === 'admin' ? 'Quản lý' : 'Học sinh'}</b></li>
        <li><span>Được học</span><b>${esc(accessLabel(u))}</b></li></ul>
        <button class="btn" id="lo" style="margin-top:14px">Đăng xuất</button></div>
      <div class="panel"><h3>Đổi mật khẩu</h3>
        <form id="cp" class="form" novalidate>
          ${pwField('p0', 'Mật khẩu hiện tại', 'current-password')}
          ${pwField('p1', 'Mật khẩu mới', 'new-password', 'Ít nhất 6 ký tự.')}
          <p class="err" id="er" role="alert"></p>
          <button class="btn pri" id="cb">Đổi mật khẩu</button>
        </form></div>
    </div>
    <aside class="daside"><div class="panel"><h3>Các lần đăng nhập</h3>${loginList(doc?.logins || [])}</div></aside>
  </div></div>`;
  wireEyes(app);
  app.querySelector('#lo').addEventListener('click', logout);
  const er = app.querySelector('#er'), cb = app.querySelector('#cb');
  app.querySelector('#cp').addEventListener('submit', async e => {
    e.preventDefault();
    const a = app.querySelector('#p0').value, b = app.querySelector('#p1').value;
    if (b.length < 6) { er.textContent = 'Mật khẩu mới cần ít nhất 6 ký tự.'; return; }
    busy(cb, true, 'Đang đổi…');
    try { await AUTH.be.changePassword(a, b); er.className = 'ok'; er.textContent = 'Đã đổi mật khẩu. Lần sau đăng nhập bằng mật khẩu mới.'; e.target.reset(); }
    catch (x) { er.className = 'err'; er.textContent = x?.code === 'auth/invalid-credential' || x?.code === 'auth/wrong-password' ? 'Mật khẩu hiện tại chưa đúng.' : msg(x); }
    busy(cb, false, 'Đổi mật khẩu');
  });
}
function loginList(L, n = 10) {
  const { esc } = X;
  if (!L.length) return '<p class="muted">Chưa có lần đăng nhập nào.</p>';
  const devs = new Set(L.map(l => l.id)).size;
  return `<p class="muted" style="margin:0 0 8px">${L.length} lần trên ${devs} máy khác nhau</p><ul class="logins">${L.slice(0, n).map(l => `<li>
    <span class="dico">${l.dev === 'Điện thoại' ? '📱' : l.dev === 'Máy tính bảng' ? '📲' : '💻'}</span>
    <span><b>${esc(l.dev)} · ${esc(l.os)}</b><small>${esc(l.br)} · màn ${esc(l.scr)}${l.tz ? ' · ' + esc((/^Asia\/(Ho_Chi_Minh|Saigon|Bangkok)$/.test(l.tz) ? 'múi giờ Việt Nam' : l.tz)) : ''} · máy #${esc(l.id.slice(0, 4))}</small></span>
    <time title="${when(l.t)}">${ago(l.t)}</time>
    <span class="geo">${l.geo && l.geo.lat != null ? `<a href="https://www.google.com/maps/search/?api=1&query=${l.geo.lat},${l.geo.lng}" target="_blank" rel="noopener">📍 Xem trên Google Maps</a> <small>gần đúng ±${Math.round(l.geo.acc / 1000)} km</small>` : `<small class="muted">${l.geo === 'denied' ? 'Không chia sẻ vị trí' : l.geo === 'none' ? 'Không lấy được vị trí' : 'Chưa có vị trí'}</small>`}</span></li>`).join('')}</ul>
    ${L.some(l => l.geo && l.geo.lat != null) ? `<a class="btn sm" style="margin-top:8px" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/${L.filter(l => l.geo && l.geo.lat != null).slice(0, 10).map(l => l.geo.lat + ',' + l.geo.lng).join('/')}">Xem các nơi đăng nhập trên bản đồ</a>` : ''}`;
}

/* ---------- bảng quản lý (admin) ---------- */
const rowStore = data => ({ get(k, d) { const v = data?.[k]; if (v == null) return d; try { return JSON.parse(v) ?? d; } catch { return d; } } });
async function loadAll() {
  const { catalog, loadCourse } = X, out = [];
  for (const s of catalog.subjects) for (const c of s.courses) if (c.ready) { try { out.push({ s, c, C: await loadCourse(c.slug) }); } catch {} }
  return out;
}
function summary(courses, P, u) {
  const S = rowStore(P?.data), per = courses.filter(o => canSee(o.c.slug, u)).map(o => ({ ...o, st: X.courseStats(o.C, S) }));
  const hys = P?.log ? P.log.filter(e => e.e === 'hy') : [];
  const scores = per.flatMap(o => o.C.hy ? o.C.hy.exams.map((_, k) => S.get(`hy:${o.c.slug}:${k}`, {})).filter(x => x.sub).map(x => x.score || 0) : []);
  return { per, sub: scores.length, best: scores.length ? Math.max(...scores) : null, avg: scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null, hys,
    learned: per.reduce((a, o) => a + o.st.ch[0], 0), totalCh: per.reduce((a, o) => a + o.st.ch[1], 0), lastAct: P?.log?.[0]?.t || null };
}
async function drawVisits(el, rows) {
  const { esc } = X, DAY = 86400000, key = t => new Date(t).toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
  const days = [...Array(30)].map((_, i) => key(Date.now() - (29 - i) * DAY));
  let st = {};
  try { st = await AUTH.be.listStats(days[0]); }
  catch (e) { console.error(e); el.innerHTML = '<h3 style="margin-top:0">Lượt vào trang web</h3><p class="err">Chưa đọc được số liệu. Kiểm tra luật bảo mật Firestore đã cập nhật chưa.</p>'; return; }
  const g = d => st[d] || { v: 0, d: 0 }, sum = (L, f) => L.reduce((a, d) => a + (g(d)[f] || 0), 0);
  const t = days.at(-1), w7 = days.slice(-7), last14 = days.slice(-14);
  const learnToday = rows.filter(r => r.u.lastSeen && key(r.u.lastSeen) === t).length;
  const max = Math.max(1, ...last14.map(d => g(d).v));
  const dm = d => d.slice(8) + '/' + d.slice(5, 7);
  el.innerHTML = `<h3 style="margin-top:0">Lượt vào trang web</h3>
    <div class="tiles">
      <div class="tile"><small>Hôm nay</small><b>${g(t).v}</b><span>lượt mở trang · ${g(t).d} máy khác nhau</span></div>
      <div class="tile"><small>7 ngày qua</small><b>${sum(w7, 'v')}</b><span>lượt · ${sum(w7, 'd')} lượt máy theo ngày</span></div>
      <div class="tile"><small>30 ngày qua</small><b>${sum(days, 'v')}</b><span>lượt mở trang</span></div>
      <div class="tile"><small>Đăng nhập học hôm nay</small><b>${learnToday}</b><span>tài khoản đã vào</span></div>
    </div>
    <div class="vbars" role="img" aria-label="Lượt mở trang 14 ngày gần nhất">${last14.map(d => `<div class="vb" title="${dm(d)}: ${g(d).v} lượt, ${g(d).d} máy"><em>${g(d).v || ''}</em><i style="height:${Math.round(g(d).v / max * 72)}%"></i><small>${esc(dm(d))}</small></div>`).join('')}</div>
    <p class="muted small" style="margin:8px 0 0">Đếm mỗi lần có người mở link (kể cả chưa đăng nhập). Không lưu địa chỉ IP hay danh tính người xem.</p>`;
}
export async function renderAdmin(id) {
  const { app, esc, setTop } = X;
  if (AUTH.user?.role !== 'admin') { setTop('Không có quyền'); app.innerHTML = '<div class="pad"><div class="panel"><p>Chỉ tài khoản quản lý mới xem được trang này.</p><a class="btn pri" href="#/">Về trang chủ</a></div></div>'; return; }
  if (id) return renderStudent(id);
  setTop('Quản lý học sinh', 'Tạo tài khoản, theo dõi việc học, thi và các máy đăng nhập');
  document.title = 'Quản lý học sinh · HoangEdu';
  app.innerHTML = '<div class="pad body"><p class="muted">Đang tải danh sách…</p></div>';
  await flush();
  const [users, courses] = await Promise.all([AUTH.be.listUsers(), loadAll()]);
  const progs = await Promise.all(users.map(u => AUTH.be.getProgress(u.uid).catch(() => null)));
  const pw = AUTH.owner ? await AUTH.be.listSecrets().catch(() => ({})) : {};
  const ownerId = await AUTH.be.ownerId().catch(() => null);
  const rows = users.map((u, i) => ({ u, P: progs[i], m: summary(courses, progs[i], u) }))
    .sort((a, b) => (a.u.role === 'admin') - (b.u.role === 'admin') || (b.u.lastSeen || 0) - (a.u.lastSeen || 0));
  const studs = rows.filter(r => r.u.role !== 'admin');
  const week = Date.now() - 7 * 86400000;
  const active = studs.filter(r => (r.u.lastSeen || 0) > week).length;
  const subs = studs.reduce((a, r) => a + r.m.sub, 0);
  const allSc = studs.filter(r => r.m.avg != null);
  const avg = allSc.length ? allSc.reduce((a, r) => a + r.m.avg, 0) / allSc.length : null;
  const classes = [...new Set(users.map(u => u.cls).filter(Boolean))].sort();
  app.innerHTML = `<div class="pad body">
    <div class="tiles">
      <div class="tile"><small>Học sinh</small><b>${studs.length}</b><span>${studs.filter(r => r.u.disabled).length} tài khoản đang khoá</span></div>
      <div class="tile"><small>Vào học 7 ngày qua</small><b>${active}</b><span>trên ${studs.length} học sinh</span></div>
      <div class="tile"><small>Đề tự chấm đã nộp</small><b>${subs}</b><span>tính cả các lần làm lại gần nhất</span></div>
      <div class="tile"><small>Điểm trung bình</small><b>${avg == null ? '—' : X.fmtPt(avg)}</b><span>của các đề đã nộp</span></div>
    </div>
    <div class="panel vis" id="vis"><h3 style="margin-top:0">Lượt vào trang web</h3><p class="muted small">Đang tải…</p></div>
    <div class="sech"><h3>Danh sách tài khoản</h3><button class="btn pri" id="new">+ Tạo tài khoản</button></div>
    <div class="panel newu" id="nu" hidden></div>
    <div class="filt"><input id="fq" type="search" placeholder="Tìm theo tên hoặc tên đăng nhập" aria-label="Tìm học sinh">
      ${classes.length ? `<select id="fc" aria-label="Lọc theo lớp"><option value="">Tất cả lớp</option>${classes.map(c => `<option>${esc(c)}</option>`).join('')}</select>` : ''}</div>
    <div class="utable" id="ut"></div>
  </div>`;
  drawVisits(app.querySelector('#vis'), rows);
  const ut = app.querySelector('#ut');
  const draw = () => {
    const q = cleanName(app.querySelector('#fq').value), c = app.querySelector('#fc')?.value || '';
    const L = rows.filter(r => (!q || cleanName((r.u.name || '') + ' ' + r.u.username).includes(q)) && (!c || r.u.cls === c));
    ut.innerHTML = L.length ? `<div class="uh"><span>Học sinh</span><span>Tiến độ các khoá</span><span>Thi thử</span><span>Lần cuối vào</span></div>` + L.map(({ u, m }) => `
      <a class="ur ${u.disabled ? 'off' : ''}" href="#/quan-ly/${u.uid}">
        <span class="who"><span class="av sm">${esc((u.name || u.username)[0].toUpperCase())}</span><span><b>${esc(u.name || u.username)}</b><small>@${esc(u.username)}${u.cls ? ' · ' + esc(u.cls) : ''}${u.uid === ownerId ? ' · Admin chủ' : u.role === 'admin' ? ' · Quản lý' : ''}${u.disabled ? ' · Đang khoá' : ''}</small><small class="acc">Học: ${esc(accessLabel(u))}</small>${pw[u.uid] ? `<small class="acc">Mật khẩu: <code>${esc(pw[u.uid])}</code></small>` : ''}</span></span>
        <span class="minis">${m.per.length ? '' : '<small class="muted">Chưa được mở khoá nào</small>'}${m.per.map(o => `<span title="${esc(o.C.title)}: ${o.st.pct}%"><i>${esc((o.s.short || o.s.name))} ${esc(o.c.grade.replace('Lớp ', ''))}</i><span class="bar"><i style="width:${o.st.pct}%"></i></span><em>${o.st.pct}%</em></span>`).join('')}</span>
        <span class="sc">${m.sub ? `<b>${X.fmtPt(m.best)}</b><small>cao nhất · ${m.sub} đề</small>` : '<small class="muted">Chưa thi</small>'}</span>
        <span class="seen"><b>${ago(u.lastSeen)}</b><small>${esc(u.lastDevice || '')}</small></span>
      </a>`).join('') : '<p class="muted" style="padding:16px">Chưa có tài khoản nào khớp.</p>';
  };
  draw();
  app.querySelector('#fq').addEventListener('input', draw);
  app.querySelector('#fc')?.addEventListener('change', draw);
  app.querySelector('#new').addEventListener('click', () => newUserForm(app.querySelector('#nu'), classes));
}
/* ---------- khung thông tin đăng nhập có nút sao chép ---------- */
const SITE = () => location.origin + location.pathname;
async function copyText(t, btn, ok) {
  try { await navigator.clipboard.writeText(t); }
  catch { const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
  const old = btn.textContent; btn.textContent = ok; setTimeout(() => { btn.textContent = old; }, 1800);
}
function credHTML(u, pass, showPass = true) {
  const { esc } = X;
  const lines = [['Trang web', SITE()], ['Tên đăng nhập', u.username], ...(showPass ? [['Mật khẩu', pass]] : [])];
  return `<div class="creds">${lines.map(([k, v], i) => `<div class="cr"><small>${k}</small>${v ? `<code>${esc(v)}</code><button type="button" class="btn sm" data-cp="${i}">Sao chép</button>` : `<span class="muted small">Chưa lưu: tài khoản tạo trước khi có tính năng này. Xem cách lấy lại bên dưới.</span>`}</div>`).join('')}</div>`;
}
function wireCred(root, u, pass) {
  const lines = [SITE(), u.username, pass];
  root.querySelectorAll('[data-cp]').forEach(b => b.addEventListener('click', () => copyText(lines[+b.dataset.cp], b, 'Đã chép')));
  const all = `Chào ${u.name || u.username}, đây là tài khoản học trên HoangEdu:\nTrang web: ${SITE()}\nTên đăng nhập: ${u.username}` + (pass ? `\nMật khẩu: ${pass}` : '') + (u.role === 'admin' ? '' : `\nĐược học: ${accessLabel(u)}`) + '\nVào trang web, nhập tên đăng nhập và mật khẩu để học nhé.';
  root.querySelector('[data-cpall]')?.addEventListener('click', e => copyText(all, e.target, 'Đã sao chép, dán vào Zalo nhé'));
}
function newUserForm(box, classes) {
  const { esc } = X;
  box.hidden = false;
  box.innerHTML = `<h3>Tạo tài khoản mới</h3><p class="muted" style="margin-top:0">Chỉ cần tên đăng nhập và mật khẩu. Gửi hai thông tin này cho học sinh để các em đăng nhập.</p>
    <form id="nf" class="grid2" novalidate>
      <label class="fld"><span>Họ và tên học sinh</span><input id="n1" autocomplete="off" placeholder="VD: Nguyễn Văn An"></label>
      <label class="fld"><span>Tên đăng nhập</span><input id="n2" autocomplete="off" autocapitalize="none" spellcheck="false" required placeholder="VD: an.nguyen"><small>Viết liền, không dấu. Tự gợi ý theo họ tên.</small></label>
      <label class="fld"><span>Mật khẩu</span><span class="pw"><input id="n3" autocomplete="new-password" required minlength="6"><button type="button" class="btn sm" id="gp">Tạo ngẫu nhiên</button></span><small>Ít nhất 6 ký tự.</small></label>
      <label class="fld"><span>Lớp (không bắt buộc)</span><input id="n4" list="cl" placeholder="VD: 9A"><datalist id="cl">${classes.map(c => `<option>${esc(c)}</option>`).join('')}</datalist></label>
      <label class="fld"><span>Vai trò</span><select id="n5"><option value="member">Học sinh</option>${AUTH.owner ? '<option value="admin">Quản lý (thêm admin phụ)</option>' : ''}</select></label>
      <div class="full" id="pk">${coursePicker(catalog.subjects.map(s => s.courses[0].slug))}</div>
      <div class="fld act"><p class="err" id="ne" role="alert"></p><span><button class="btn pri" id="nb">Tạo tài khoản</button> <button type="button" class="btn" id="nx">Đóng</button></span></div>
    </form><div id="made"></div>`;
  const $ = s => box.querySelector(s), n1 = $('#n1'), n2 = $('#n2'), n3 = $('#n3');
  let touched = false;
  n3.value = genPass();
  n1.addEventListener('input', () => { if (!touched) { const p = cleanName(n1.value).split(/\s+/).filter(Boolean); n2.value = p.length ? (p.at(-1) + (p.length > 1 ? '.' + p.slice(0, -1).map(x => x[0]).join('') : '')).replace(/[^a-z0-9._-]/g, '') : ''; } $('#ne').textContent = ''; });
  n2.addEventListener('input', () => { touched = true; $('#ne').textContent = ''; });
  $('#gp').addEventListener('click', () => { n3.value = genPass(); });
  wirePicker($('#pk'));
  $('#n5').addEventListener('change', () => { $('#pk').hidden = $('#n5').value === 'admin'; });
  $('#nx').addEventListener('click', () => { box.hidden = true; });
  n1.focus();
  $('#nf').addEventListener('submit', async e => {
    e.preventDefault();
    const u = cleanName(n2.value), p = n3.value, er = $('#ne'), b = $('#nb');
    if (!okName(u)) { er.textContent = 'Tên đăng nhập 3–30 ký tự, viết liền không dấu (chữ, số, . _ -).'; n2.focus(); return; }
    if (p.length < 6) { er.textContent = 'Mật khẩu cần ít nhất 6 ký tự.'; n3.focus(); return; }
    const role = $('#n5').value, courses = role === 'admin' ? [] : picked($('#pk'));
    if (role !== 'admin' && !courses.length) { er.textContent = 'Chọn ít nhất một khoá cho học sinh này.'; return; }
    busy(b, true, 'Đang tạo…');
    try {
      await AUTH.be.createUser({ username: u, name: n1.value.trim() || u, pass: p, role, cls: $('#n4').value.trim(), courses });
      const nu = { username: u, name: n1.value.trim() || u, role, courses };
      $('#made').innerHTML = `<div class="made"><b>✅ Đã tạo tài khoản cho ${esc(nu.name)}</b>
        <p class="small" style="margin:0">Gửi 3 thông tin này cho học sinh. Chỉ admin chủ xem lại được mật khẩu này trong trang của học sinh.</p>
        ${credHTML(nu, p)}
        <span><button type="button" class="btn sm pri" data-cpall>Sao chép tất cả để gửi Zalo</button> <button type="button" class="btn sm" id="more">Tạo thêm</button> <button type="button" class="btn sm" id="done">Xong, tải lại danh sách</button></span></div>`;
      $('#nf').style.display = 'none';
      $('#made').scrollIntoView({ behavior: 'smooth', block: 'center' });
      wireCred($('#made'), nu, p);
      $('#more').addEventListener('click', () => newUserForm(box, classes));
      $('#done').addEventListener('click', () => X.route());
    } catch (x) { er.textContent = msg(x); busy(b, false, 'Tạo tài khoản'); }
  });
}
function evText(e, byS) {
  const { esc } = X, o = byS[e.s], C = o?.C, tag = o ? `${o.s.short || o.s.name} ${o.c.grade.replace('Lớp ', '')}` : /^tl-/.test(e.s) ? 'Tài liệu' : e.s;
  const t = (arr, id) => { const x = (arr || []).find(z => z.id === id); return x ? x.title : id; };
  switch (e.e) {
    case 'ch': return ['📘', `Học xong lý thuyết “${t(C?.chapters, e.id)}”`, tag];
    case 'fm': return ['✏️', `Luyện xong dạng “${t(C?.forms, e.id)}”`, tag];
    case 'bk': return ['✅', `Làm xong một bài luyện`, tag];
    case 'qz': return ['❓', `Làm ${e.n} câu trắc nghiệm nhanh`, tag];
    case 'hs': return ['⏱️', `Bắt đầu làm “${e.ti || C?.hy?.exams[e.id]?.title || 'đề ' + (e.id + 1)}”`, tag];
    case 'hy': return ['🏁', `Nộp “${e.ti || C?.hy?.exams[e.id]?.title || 'đề ' + (e.id + 1)}”: ${X.fmtPt(e.sc || 0)} điểm`, tag];
    case 'ex': return ['📝', `Tự chấm đề tự luận ${+e.id + 1}: ${e.sc == null ? 'bỏ điểm' : X.fmtPt(e.sc) + ' điểm'}`, tag];
    default: return ['•', esc(e.e), tag];
  }
}
async function renderStudent(uid) {
  const { app, esc, setTop, ring } = X;
  app.innerHTML = '<div class="pad body"><p class="muted">Đang tải…</p></div>';
  const [u, P, courses, pass] = await Promise.all([AUTH.be.getUser(uid), AUTH.be.getProgress(uid).catch(() => null), loadAll(), AUTH.owner ? AUTH.be.getSecret(uid).catch(() => null) : null]);
  if (!u) { setTop('Không tìm thấy tài khoản'); app.innerHTML = '<div class="pad"><a class="btn" href="#/quan-ly">Về danh sách</a></div>'; return; }
  const m = summary(courses, P, u), S = rowStore(P?.data), byS = Object.fromEntries(courses.map(o => [o.c.slug, o]));
  setTop(u.name || u.username, `@${u.username}${u.cls ? ' · Lớp ' + u.cls : ''} · ${u.role === 'admin' ? 'Quản lý' : 'Học sinh'}${u.disabled ? ' · Đang khoá' : ''}`, `<a href="#/">Trang chủ</a> › <a href="#/quan-ly">Quản lý học sinh</a>`);
  document.title = `${u.name || u.username} · Quản lý · HoangEdu`;
  const started = m.per.filter(o => o.st.done > 0);
  const show = started.length ? started : m.per;
  const exRows = courses.flatMap(o => o.C.hy ? o.C.hy.exams.map((x, k) => ({ o, x, st: S.get(`hy:${o.c.slug}:${k}`, {}) })).filter(r => r.st.sub || r.st.start) : []);
  const me = AUTH.user.uid === uid;
  app.innerHTML = `<div class="pad body"><div class="dash"><div class="dmain">
    <div class="panel made" id="acc"><b>Thông tin đăng nhập</b>${credHTML(u, pass, AUTH.owner)}
      <span><button type="button" class="btn sm pri" data-cpall>Sao chép tất cả để gửi Zalo</button></span>
      ${!AUTH.owner ? '<p class="small muted" style="margin:0">Chỉ admin chủ (người tạo trang) xem được mật khẩu.</p>' : pass ? '' : `<p class="small muted" style="margin:0">Muốn có mật khẩu cho tài khoản này: vào Firebase Console › Authentication, xoá tài khoản <b>${esc(u.username)}</b>, rồi tạo lại trên trang với cùng tên đăng nhập. Tiến độ học được giữ nguyên.</p>`}</div>
    <div class="tiles">
      <div class="tile"><small>Lý thuyết đã học</small><b>${m.learned}/${m.totalCh}</b><span>chủ đề, tất cả các khoá</span></div>
      <div class="tile"><small>Đề tự chấm đã nộp</small><b>${m.sub}</b><span>${m.sub ? 'trung bình ' + X.fmtPt(m.avg) + ' điểm' : 'chưa nộp đề nào'}</span></div>
      <div class="tile"><small>Điểm cao nhất</small><b>${m.best == null ? '—' : X.fmtPt(m.best)}</b><span>trên thang 10</span></div>
      <div class="tile"><small>Hoạt động gần nhất</small><b class="sm">${ago(m.lastAct || u.lastSeen)}</b><span>${esc(u.lastDevice || '')}</span></div>
    </div>
    <div class="sech"><h3>Tiến độ từng khoá</h3><span class="muted">${started.length ? started.length + ' khoá đã bắt đầu' : 'Chưa bắt đầu khoá nào'}</span></div>
    <div class="cgrid">${show.map(o => `<div class="panel cprog"><div class="ringw">${ring(o.st.pct, 110)}</div><div><b>${esc(o.s.name)} · ${esc(o.c.grade)}</b>
      <ul class="kv tight">
        <li><span>Lý thuyết</span><b>${o.st.ch[0]}/${o.st.ch[1]}</b></li>
        ${o.st.fm[1] ? `<li><span>Dạng bài</span><b>${o.st.fm[0]}/${o.st.fm[1]}</b></li>` : ''}
        ${o.st.bank[1] ? `<li><span>Bài luyện</span><b>${o.st.bank[0]}/${o.st.bank[1]}</b></li>` : ''}
        ${o.st.qN ? `<li><span>Trắc nghiệm đúng</span><b>${o.st.qOk}/${o.st.qN}</b></li>` : ''}
        ${o.st.hy[1] ? `<li><span>Đề tự chấm đã nộp</span><b>${o.st.hy[0]}/${o.st.hy[1]}</b></li>` : ''}
        ${o.st.ex[1] ? `<li><span>Đề tự luận đã làm</span><b>${o.st.ex[0]}/${o.st.ex[1]}</b></li>` : ''}
      </ul></div></div>`).join('')}</div>
    <div class="sech"><h3>Kết quả thi thử</h3></div>
    <div class="rows">${exRows.length ? exRows.map(r => `<div class="rowi"><span class="num">${r.st.sub ? X.fmtPt(r.st.score || 0) : '…'}</span><span><b>${esc(r.x.title)}</b><small>${esc(r.o.s.name)} ${esc(r.o.c.grade)} · ${r.st.sub ? 'Đã nộp' : 'Đang làm dở'}</small></span><span class="tag ${r.st.sub ? ((r.st.score || 0) >= 8 ? 'g' : (r.st.score || 0) >= 5 ? 'b' : 'r') : 'b'}">${r.st.sub ? ((r.st.score || 0) >= 8 ? 'Tốt' : (r.st.score || 0) >= 5 ? 'Đạt' : 'Cần ôn thêm') : 'Chưa nộp'}</span></div>`).join('') : '<p class="muted" style="padding:12px 14px;margin:0">Chưa làm đề thi thử nào.</p>'}</div>
    <div class="sech"><h3>Nhật ký học tập</h3><span class="muted">${(P?.log || []).length} hoạt động gần nhất</span></div>
    <div class="rows">${(P?.log || []).length ? P.log.slice(0, 60).map(e => { const [i, t, tag] = evText(e, byS); return `<div class="rowi"><span class="ei" aria-hidden="true">${i}</span><span><b>${esc(t)}</b><small>${esc(tag)}</small></span><time class="muted" title="${when(e.t)}">${ago(e.t)}</time></div>`; }).join('') : '<p class="muted" style="padding:12px 14px;margin:0">Chưa có hoạt động.</p>'}</div>
  </div>
  <aside class="daside">
    <div class="panel"><h3>Đăng nhập ở đâu</h3>${loginList(P?.logins || [], 15)}</div>
    ${u.role === 'admin' && !AUTH.owner && !me ? '<div class="panel"><h3>Quản lý tài khoản</h3><p class="muted small" style="margin:0">Đây là tài khoản quản lý. Chỉ admin chủ mới sửa, khoá hoặc đổi quyền được.</p></div>' : `<div class="panel"><h3>Quản lý tài khoản</h3>
      <form id="ef" class="form" novalidate>
        <label class="fld"><span>Họ và tên</span><input id="e1" value="${esc(u.name || '')}"></label>
        <label class="fld"><span>Lớp</span><input id="e2" value="${esc(u.cls || '')}"></label>
        <label class="fld"><span>Vai trò</span><select id="e3" ${me ? 'disabled' : ''}><option value="member" ${u.role !== 'admin' ? 'selected' : ''}>Học sinh</option>${AUTH.owner || u.role === 'admin' ? `<option value="admin" ${u.role === 'admin' ? 'selected' : ''}>Quản lý</option>` : ''}</select></label>
        <div id="epk" ${u.role === 'admin' ? 'hidden' : ''}>${coursePicker(allowedOf(u))}</div>
        <p class="err" id="ee" role="alert"></p>
        <button class="btn pri" id="eb">Lưu thay đổi</button>
      </form>
      ${me ? '' : `<hr><button class="btn ${u.disabled ? 'pri' : 'danger'}" id="lk" style="width:100%">${u.disabled ? 'Mở khoá tài khoản' : 'Khoá tài khoản'}</button>
      <p class="muted small">${u.disabled ? 'Mở khoá để học sinh đăng nhập lại.' : 'Khoá thì học sinh không đăng nhập được nữa. Tiến độ vẫn được giữ.'}</p>`}
      <details class="help"><summary>Học sinh quên mật khẩu?</summary><p class="small">Học sinh tự đổi mật khẩu trong mục Tài khoản khi còn nhớ mật khẩu cũ. Nếu đã quên: vào Firebase Console › Authentication, xoá tài khoản <b>${esc(u.username)}</b>, rồi quay lại đây tạo lại đúng tên đăng nhập đó với mật khẩu mới. Tiến độ học cũ được chuyển sang tự động.</p></details>
    </div>`}
  </aside></div></div>`;
  const ee = app.querySelector('#ee'), epk = app.querySelector('#epk');
  wireCred(app.querySelector('#acc'), u, pass);
  if (!epk) return;
  wirePicker(epk);
  app.querySelector('#e3').addEventListener('change', ev => { epk.hidden = ev.target.value === 'admin'; });
  app.querySelector('#ef').addEventListener('submit', async e => {
    e.preventDefault(); const b = app.querySelector('#eb');
    const patch = { name: app.querySelector('#e1').value.trim(), cls: app.querySelector('#e2').value.trim() };
    if (!me) patch.role = app.querySelector('#e3').value;
    if (patch.role === 'member' || (!me && u.role !== 'admin' && !patch.role)) { patch.courses = picked(epk); if (!patch.courses.length) { ee.className = 'err'; ee.textContent = 'Chọn ít nhất một khoá.'; return; } }
    busy(b, true, 'Đang lưu…');
    try { await AUTH.be.setUser(uid, patch); ee.className = 'ok'; ee.textContent = 'Đã lưu.'; setTimeout(() => X.route(), 600); }
    catch (x) { ee.className = 'err'; ee.textContent = msg(x); busy(b, false, 'Lưu thay đổi'); }
  });
  app.querySelector('#lk')?.addEventListener('click', async ev => {
    if (!u.disabled && !confirm(`Khoá tài khoản ${u.name || u.username}? Học sinh sẽ không đăng nhập được cho tới khi em mở khoá.`)) return;
    busy(ev.target, true, 'Đang lưu…');
    try { await AUTH.be.setUser(uid, { disabled: !u.disabled }); X.route(); } catch (x) { ee.textContent = msg(x); busy(ev.target, false); }
  });
}
