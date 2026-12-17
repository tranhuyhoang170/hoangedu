/* Tài liệu thầy cô: admin tự nhập đề và lời giải (hoặc nhờ người soạn sẵn rồi dán vào),
   chọn khoá rồi đăng. Học sinh được học khoá đó sẽ thấy và làm bài, máy tự chấm. */
import { AUTH, canSee } from './auth.js';

let X;
export function initMaterials(ctx) { X = ctx; }

const L4 = 'ABCD';

const tx = s => X.esc(s ?? '').replace(/\n/g, '<br>');
const allCourses = () => X.catalog.subjects.flatMap(s => s.courses.map(c => ({ s, c })));
const courseName = slug => { const f = X.findCourse(slug); return f ? `${f.s.name} ${f.c.grade.replace('Lớp ', '')}` : slug; };
const nQ = m => (m.mc?.length || 0) + (m.tf?.length || 0) + (m.sa?.length || 0) + (m.essay?.length || 0);
const day = t => t ? new Date(t).toLocaleDateString('vi-VN') : '';
const noRight = () => { X.setTop('Không có quyền'); X.app.innerHTML = '<div class="pad"><div class="panel"><p>Chỉ tài khoản quản lý mới vào được trang này.</p><a class="btn pri" href="#/">Về trang chủ</a></div></div>'; };

/* ---------- đề trong tài liệu -> định dạng của trình chấm đề Hưng Yên ---------- */
function toExam(m) {
  const mc = m.mc || [], tf = m.tf || [], sa = m.sa || [];
  if (!mc.length && !tf.length && !sa.length) return null;
  // Mỗi câu đúng/sai tối đa 1 điểm như đề Hưng Yên; phần còn lại của thang 10 chia đều cho trắc nghiệm và trả lời ngắn.
  const rest = 10 - tf.length, per = mc.length + sa.length ? (rest > 0 ? rest / (mc.length + sa.length) : 0.25) : 0.25;
  return {
    C: {
      slug: 'tl-' + m.id, hySec: 'tai-lieu', subjectName: X.findCourse(m.course)?.s.name || '',
      hy: {
        title: m.title, lead: '', exams: [{
          title: m.title, note: m.note || '',
          mc: mc.map(q => [tx(q.q), (q.opts || []).map(tx), q.ans, tx(q.why), q.passage ? tx(q.passage) : '']),
          tf: tf.map(t => ({ stem: tx(t.stem), items: (t.items || []).map(i => [tx(i.s), !!i.v, tx(i.why)]) })),
          sa: sa.map(q => [tx(q.q), String(q.ans ?? ''), tx(q.why)])
        }],
        format: {
          minutes: m.minutes || 90, mcPts: per, saPts: per,
          parts: [['Phần I. Trắc nghiệm nhiều lựa chọn', 'Chọn một phương án đúng.'], ['Phần II. Trắc nghiệm đúng sai', 'Mỗi ý a), b), c), d) chọn Đúng hoặc Sai.'], ['Phần III. Trả lời ngắn', 'Ghi đáp số (số thập phân dùng dấu phẩy hoặc chấm).']]
        }
      }
    }
  };
}

/* ---------- trang học sinh: #/tai-lieu và #/tai-lieu/<id> ---------- */
export async function renderMaterials(id) {
  const { app, esc, setTop, store } = X, u = AUTH.user, admin = u?.role === 'admin';
  if (id) return showMaterial(id);
  setTop('Tài liệu thầy cô', 'Đề và bài giảng thầy cô đăng thêm, có lời giải từng câu');
  document.title = 'Tài liệu thầy cô · HoangEdu';
  app.innerHTML = '<div class="pad body"><p class="muted">Đang tải…</p></div>';
  const L = (await AUTH.be.listMaterials(admin ? null : Array.isArray(u?.courses) ? u.courses : undefined))
    .filter(m => (admin || m.published) && canSee(m.course)).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  const cs = [...new Set(L.map(m => m.course))];
  const draw = f => {
    const R = L.filter(m => !f || m.course === f);
    app.querySelector('#tlg').innerHTML = R.length ? R.map(m => {
      const st = store.get(`hy:tl-${m.id}:0`, {});
      return `<a class="card" href="#/tai-lieu/${encodeURIComponent(m.id)}"><div class="in">
        <div><span class="tag b">${esc(courseName(m.course))}</span>${!m.published ? ' <span class="tag r">Nháp</span>' : ''}${st.sub ? ` <span class="tag g">Đã nộp · ${X.fmtPt(st.score || 0)} điểm</span>` : ''}</div>
        <h3 style="margin:0">${esc(m.title)}</h3><p>${esc(m.note || '')}</p>
        <p class="muted small" style="margin:0">${nQ(m)} câu · ${day(m.createdAt)}</p></div></a>`;
    }).join('') : '<p class="muted">Chưa có tài liệu nào cho khoá này.</p>';
  };
  app.innerHTML = `<div class="pad body">
    ${L.length ? `${cs.length > 1 ? `<div class="filt"><select id="tlf" aria-label="Lọc theo khoá"><option value="">Tất cả khoá (${L.length})</option>${cs.map(c => `<option value="${esc(c)}">${esc(courseName(c))}</option>`).join('')}</select></div>` : ''}<div class="grid" id="tlg"></div>`
      : `<div class="panel"><p class="muted" style="margin:0">Thầy cô chưa đăng tài liệu nào cho các khoá của em. Trong lúc chờ, hãy ôn ở các khoá học nhé.</p></div>`}
    ${admin ? '<p style="margin-top:18px"><a class="btn pri" href="#/quan-ly/tai-lieu">+ Soạn tài liệu mới</a></p>' : ''}</div>`;
  if (L.length) { draw(''); app.querySelector('#tlf')?.addEventListener('change', e => draw(e.target.value)); }
}

async function showMaterial(id) {
  const { app, esc, setTop, hyExam } = X, admin = AUTH.user?.role === 'admin';
  app.innerHTML = '<div class="pad body"><p class="muted">Đang tải…</p></div>';
  let m = null; try { m = await AUTH.be.getMaterial(id); } catch {}
  if (!m || (!admin && (!m.published || !canSee(m.course)))) {
    setTop('Không mở được tài liệu'); app.innerHTML = '<div class="pad"><div class="panel"><p>Tài liệu này không có hoặc em chưa được học khoá của nó.</p><a class="btn" href="#/tai-lieu">Về danh sách</a></div></div>'; return;
  }
  setTop(m.title, `${courseName(m.course)}${m.note ? ' · ' + m.note : ''}`, `<a href="#/">Trang chủ</a> › <a href="#/tai-lieu">Tài liệu thầy cô</a>`);
  document.title = `${m.title} · HoangEdu`;
  const E = toExam(m);
  app.innerHTML = `<div class="pad body">
    ${admin ? `<div class="alert" style="margin-bottom:14px">${m.published ? 'Học sinh đang thấy tài liệu này.' : 'Bản nháp: học sinh chưa thấy.'} <a href="#/quan-ly/tai-lieu/${encodeURIComponent(m.id)}">Sửa tài liệu</a></div>` : ''}
    ${(m.summary || []).length ? `<div class="box"><b>Kiến thức cần nhớ</b><ul style="margin:6px 0 0">${m.summary.map(s => `<li>${tx(s)}</li>`).join('')}</ul></div>` : ''}
    <div id="tlx"></div>
    ${(m.essay || []).length ? `<h3 class="ph">${E ? 'Phần tự luận' : 'Các bài tập'}</h3><p class="muted">Làm ra giấy trước rồi mới mở lời giải.</p>
      ${m.essay.map((q, i) => `<div class="hq"><div class="ask"><b>Bài ${i + 1}.</b> ${tx(q.q)}</div><details class="sol"><summary>Xem lời giải</summary><div class="why">${tx(q.sol)}</div></details></div>`).join('')}` : ''}
    ${m.source ? `<p class="muted small" style="margin-top:18px">Nguồn: ${esc(m.source)}</p>` : ''}
  </div>`;
  if (E) hyExam(E.C, app.querySelector('#tlx'), '1', null, '#');
}

/* ---------- trang admin: #/quan-ly/tai-lieu[/<id>] ---------- */
export async function renderMaterialsAdmin(id) {
  if (AUTH.user?.role !== 'admin') return noRight();
  if (id) return editMaterial(id);
  const { app, esc, setTop } = X;
  setTop('Soạn tài liệu', 'Nhập đề, đáp án và lời giải, chọn khoá rồi đăng cho học sinh', `<a href="#/">Trang chủ</a> › <a href="#/quan-ly">Quản lý</a>`);
  document.title = 'Soạn tài liệu · HoangEdu';
  app.innerHTML = `<div class="pad body">
    <div class="panel newu">
      <h3 style="margin-top:0">Tạo tài liệu mới</h3>
      <div class="grid2">
        <label class="fld"><span>Tên tài liệu</span><input id="nt" placeholder="VD: Đề thi thử Toán vào 10 số 1"></label>
        <label class="fld"><span>Dành cho khoá</span><select id="uc">${allCourses().map(({ s, c }) => `<option value="${c.slug}">${esc(s.name)} · ${esc(c.grade)}</option>`).join('')}</select></label>
      </div>
      <div class="btns"><button class="btn pri" id="go">Tạo và bắt đầu soạn</button><span id="ust" class="muted" role="status"></span></div>
      <p class="muted small" style="margin:0">Tài liệu mới là bản nháp: thêm câu trắc nghiệm, đúng/sai, trả lời ngắn hoặc tự luận, xem trước công thức, rồi bấm “Đăng cho học sinh”.</p>
    </div>
    <div class="sech"><h3>Tài liệu đã soạn</h3><a class="btn" href="#/tai-lieu">Xem như học sinh</a></div>
    <div id="ml"><p class="muted">Đang tải…</p></div>
  </div>`;
  app.querySelector('#go').addEventListener('click', async e => {
    e.target.disabled = true;
    const m = { title: app.querySelector('#nt').value.trim() || 'Tài liệu mới', note: '', minutes: 90, course: app.querySelector('#uc').value, source: '',
      summary: [], warnings: [], mc: [], tf: [], sa: [], essay: [], published: false, createdAt: Date.now(), createdBy: AUTH.user.uid };
    try { const id = await AUTH.be.saveMaterial(null, m); location.hash = '#/quan-ly/tai-lieu/' + encodeURIComponent(id); }
    catch (x) { console.error(x); app.querySelector('#ust').innerHTML = '<span class="err">Không tạo được. Kiểm tra mạng, hoặc luật bảo mật Firestore đã cập nhật chưa (xem FIREBASE.md).</span>'; e.target.disabled = false; }
  });
  listAdmin(app.querySelector('#ml'));
}

async function listAdmin(el) {
  const { esc } = X;
  let L = [];
  try { L = (await AUTH.be.listMaterials(null)).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)); }
  catch (e) { console.error(e); el.innerHTML = '<p class="err">Không tải được danh sách. Nếu vừa thêm tính năng này, kiểm tra đã cập nhật luật bảo mật Firestore chưa (xem FIREBASE.md).</p>'; return; }
  el.innerHTML = L.length ? `<div class="rows">${L.map(m => `<div class="rowi"><span class="ei" aria-hidden="true">${m.published ? '📗' : '📝'}</span>
    <span><b><a href="#/quan-ly/tai-lieu/${encodeURIComponent(m.id)}">${esc(m.title)}</a></b><small>${esc(courseName(m.course))} · ${nQ(m)} câu · ${m.published ? 'Đã đăng' : 'Nháp'} · ${day(m.createdAt)}</small></span>
    <a class="btn sm" href="#/tai-lieu/${encodeURIComponent(m.id)}">Xem</a></div>`).join('')}</div>`
    : '<p class="muted">Chưa có tài liệu nào. Tải đề đầu tiên ở trên.</p>';
}

/* ---------- sửa tài liệu ---------- */
async function editMaterial(id) {
  const { app, esc, setTop, math } = X;
  app.innerHTML = '<div class="pad body"><p class="muted">Đang tải…</p></div>';
  const m = await AUTH.be.getMaterial(id);
  if (!m) { setTop('Không tìm thấy tài liệu'); app.innerHTML = '<div class="pad"><a class="btn" href="#/quan-ly/tai-lieu">Về danh sách</a></div>'; return; }
  setTop('Xem lại và sửa tài liệu', m.published ? 'Đang đăng cho học sinh' : 'Bản nháp, học sinh chưa thấy', `<a href="#/">Trang chủ</a> › <a href="#/quan-ly/tai-lieu">Soạn tài liệu</a>`);
  document.title = 'Sửa tài liệu · HoangEdu';
  const ta = (name, v, rows = 2, ph = '') => `<textarea name="${name}" rows="${rows}" placeholder="${esc(ph)}">${esc(v ?? '')}</textarea>`;
  const inp = (name, v, ph = '') => `<input name="${name}" value="${esc(v ?? '')}" placeholder="${esc(ph)}">`;
  const del = (sec, i) => `<button type="button" class="linkb" data-del="${sec}.${i}">Xoá câu này</button>`;
  const qMc = (q, i) => `<div class="qe" data-k="mc.${i}"><div class="qh"><b>Câu ${i + 1}</b>${del('mc', i)}</div>
    <details ${q.passage ? 'open' : ''}><summary class="small muted">Đoạn văn / bảng dùng chung (nếu có)</summary>${ta(`mc.${i}.passage`, q.passage, 3)}</details>
    <label class="fld"><span>Đề bài</span>${ta(`mc.${i}.q`, q.q, 3)}</label>
    <div class="grid2">${[0, 1, 2, 3].map(j => `<label class="fld"><span>${L4[j]}.</span>${inp(`mc.${i}.opts.${j}`, q.opts[j])}</label>`).join('')}</div>
    <label class="fld"><span>Đáp án đúng</span><select name="mc.${i}.ans">${[0, 1, 2, 3].map(j => `<option value="${j}" ${q.ans === j ? 'selected' : ''}>${L4[j]}</option>`).join('')}</select></label>
    <label class="fld"><span>Lời giải</span>${ta(`mc.${i}.why`, q.why, 4)}</label><div class="pv"></div></div>`;
  const qTf = (t, i) => `<div class="qe" data-k="tf.${i}"><div class="qh"><b>Câu ${i + 1}</b>${del('tf', i)}</div>
    <label class="fld"><span>Phần dẫn</span>${ta(`tf.${i}.stem`, t.stem, 3)}</label>
    ${[0, 1, 2, 3].map(j => { const it = t.items[j] || { s: '', v: false, why: '' }; return `<div class="tfe"><label class="fld"><span>${'abcd'[j]})</span>${inp(`tf.${i}.items.${j}.s`, it.s)}</label>
      <select name="tf.${i}.items.${j}.v" aria-label="Ý ${'abcd'[j]} đúng hay sai"><option value="1" ${it.v ? 'selected' : ''}>Đúng</option><option value="0" ${!it.v ? 'selected' : ''}>Sai</option></select>
      ${ta(`tf.${i}.items.${j}.why`, it.why, 2, 'Giải thích')}</div>`; }).join('')}<div class="pv"></div></div>`;
  const qSa = (q, i) => `<div class="qe" data-k="sa.${i}"><div class="qh"><b>Câu ${i + 1}</b>${del('sa', i)}</div>
    <label class="fld"><span>Đề bài</span>${ta(`sa.${i}.q`, q.q, 3)}</label>
    <label class="fld"><span>Đáp số (một con số)</span>${inp(`sa.${i}.ans`, q.ans)}</label>
    <label class="fld"><span>Lời giải</span>${ta(`sa.${i}.why`, q.why, 4)}</label><div class="pv"></div></div>`;
  const qEs = (q, i) => `<div class="qe" data-k="essay.${i}"><div class="qh"><b>Bài ${i + 1}</b>${del('essay', i)}</div>
    <label class="fld"><span>Đề bài</span>${ta(`essay.${i}.q`, q.q, 3)}</label>
    <label class="fld"><span>Lời giải</span>${ta(`essay.${i}.sol`, q.sol, 6)}</label><div class="pv"></div></div>`;
  const SEC = [['mc', 'Phần I. Trắc nghiệm nhiều lựa chọn', qMc, { passage: '', q: '', opts: ['', '', '', ''], ans: 0, why: '' }],
    ['tf', 'Phần II. Đúng sai', qTf, { stem: '', items: [0, 1, 2, 3].map(() => ({ s: '', v: false, why: '' })) }],
    ['sa', 'Phần III. Trả lời ngắn', qSa, { q: '', ans: '', why: '' }],
    ['essay', 'Tự luận', qEs, { q: '', sol: '' }]];
  app.innerHTML = '<div class="pad body" id="mew"></div>';
  const W = app.querySelector('#mew');
  const draw = () => {
    W.innerHTML = `<form id="me" class="tle" autocomplete="off">
      ${(m.warnings || []).length ? `<div class="alert"><b>Ghi chú cần kiểm tra:</b><ul style="margin:6px 0 0">${m.warnings.map(w => `<li>${tx(w)}</li>`).join('')}</ul></div>` : ''}
      <div class="panel newu"><div class="grid2">
        <label class="fld"><span>Tên tài liệu</span>${inp('title', m.title)}</label>
        <label class="fld"><span>Dành cho khoá</span><select name="course">${allCourses().map(({ s, c }) => `<option value="${c.slug}" ${c.slug === m.course ? 'selected' : ''}>${esc(s.name)} · ${esc(c.grade)}</option>`).join('')}</select></label>
        <label class="fld"><span>Mô tả ngắn</span>${inp('note', m.note)}</label>
        <label class="fld"><span>Thời gian làm bài (phút)</span><input name="minutes" type="number" min="5" max="240" value="${m.minutes || 90}"></label>
        <label class="fld"><span>Nguồn đề</span>${inp('source', m.source)}</label>
      </div>
      <label class="fld"><span>Kiến thức cần nhớ (mỗi dòng một ý)</span>${ta('summary', (m.summary || []).join('\n'), 5)}</label>
      <p class="muted small" style="margin:0">Công thức viết giữa <code>\\(</code> và <code>\\)</code>, ví dụ <code>\\(x^2 - 5x + 6 = 0\\)</code>. Bên dưới mỗi câu có bản xem trước để kiểm tra.</p></div>
      ${SEC.map(([k, name, f]) => `<div class="sech"><h3>${name} <small class="muted">(${(m[k] || []).length})</small></h3><button type="button" class="btn sm" data-add="${k}">+ Thêm câu</button></div>${(m[k] || []).map(f).join('')}`).join('')}
      <div class="btns tlbar">
        <button type="submit" class="btn pri" data-pub="${m.published ? 1 : 0}">${m.published ? 'Lưu thay đổi' : 'Lưu nháp'}</button>
        <button type="button" class="btn ${m.published ? '' : 'pri'}" id="pub">${m.published ? 'Ẩn khỏi học sinh' : 'Đăng cho học sinh'}</button>
        <a class="btn" href="#/tai-lieu/${encodeURIComponent(id)}">Xem như học sinh</a>
        <button type="button" class="btn" id="rm">Xoá tài liệu</button>
        <span id="mst" class="muted" role="status"></span>
      </div></form>`;
    W.querySelectorAll('.qe').forEach(preview);
  };
  // gom dữ liệu trong form về lại m
  const collect = () => {
    const f = app.querySelector('#me'), g = n => f.elements[n]?.value ?? '';
    m.title = g('title').trim() || 'Tài liệu'; m.course = g('course'); m.note = g('note').trim(); m.source = g('source').trim();
    m.minutes = Math.max(5, Math.min(240, parseInt(g('minutes')) || 90));
    m.summary = g('summary').split('\n').map(s => s.trim()).filter(Boolean);
    m.mc = (m.mc || []).map((q, i) => { const o = [0, 1, 2, 3].map(j => g(`mc.${i}.opts.${j}`).trim()); const n = o.filter(Boolean).length; return { passage: g(`mc.${i}.passage`).trim(), q: g(`mc.${i}.q`).trim(), opts: o.slice(0, Math.max(2, o.findLastIndex(Boolean) + 1)), ans: Math.min(+g(`mc.${i}.ans`), Math.max(1, n) - 1), why: g(`mc.${i}.why`).trim() }; });
    m.tf = (m.tf || []).map((t, i) => ({ stem: g(`tf.${i}.stem`).trim(), items: [0, 1, 2, 3].map(j => ({ s: g(`tf.${i}.items.${j}.s`).trim(), v: g(`tf.${i}.items.${j}.v`) === '1', why: g(`tf.${i}.items.${j}.why`).trim() })).filter(it => it.s) }));
    m.sa = (m.sa || []).map((q, i) => ({ q: g(`sa.${i}.q`).trim(), ans: g(`sa.${i}.ans`).trim(), why: g(`sa.${i}.why`).trim() }));
    m.essay = (m.essay || []).map((q, i) => ({ q: g(`essay.${i}.q`).trim(), sol: g(`essay.${i}.sol`).trim() }));
  };
  function preview(box) {
    const [k, i] = box.dataset.k.split('.'), f = app.querySelector('#me'), g = n => f.elements[`${k}.${i}.${n}`]?.value ?? '';
    let h = '';
    if (k === 'mc') h = `${g('passage') ? `<div class="pre">${tx(g('passage'))}</div>` : ''}<div class="ask">${tx(g('q'))}</div><div>${[0, 1, 2, 3].filter(j => g('opts.' + j)).map(j => `<div${+g('ans') === j ? ' class="okt"' : ''}>${L4[j]}. ${tx(g('opts.' + j))}</div>`).join('')}</div><div class="why">${tx(g('why'))}</div>`;
    if (k === 'tf') h = `<div class="ask">${tx(g('stem'))}</div>${[0, 1, 2, 3].filter(j => g(`items.${j}.s`)).map(j => `<div><b>${'abcd'[j]})</b> ${tx(g(`items.${j}.s`))} <b class="${g(`items.${j}.v`) === '1' ? 'okt' : 'not'}">${g(`items.${j}.v`) === '1' ? 'Đúng' : 'Sai'}</b></div>`).join('')}`;
    if (k === 'sa') h = `<div class="ask">${tx(g('q'))}</div><div class="why"><b>Đáp số: ${esc(g('ans'))}.</b> ${tx(g('why'))}</div>`;
    if (k === 'essay') h = `<div class="ask">${tx(g('q'))}</div><div class="why">${tx(g('sol'))}</div>`;
    const pv = box.querySelector('.pv'); pv.innerHTML = `<small class="muted">Xem trước</small>${h}`; math(pv);
  }
  const st = () => app.querySelector('#mst');
  async function save(pub) {
    collect(); m.published = pub; m.updatedAt = Date.now();
    const { id: _, ...data } = m;
    if (JSON.stringify(data).length > 900000) { st().innerHTML = '<span class="err">Tài liệu quá dài để lưu một lần. Tách thành hai tài liệu nhé.</span>'; return false; }
    st().textContent = 'Đang lưu…';
    try { await AUTH.be.saveMaterial(id, data); st().textContent = pub ? 'Đã lưu. Học sinh của khoá này đang thấy tài liệu.' : 'Đã lưu nháp.'; return true; }
    catch (e) { console.error(e); st().innerHTML = '<span class="err">Không lưu được. Kiểm tra mạng, hoặc luật bảo mật Firestore đã cập nhật chưa.</span>'; return false; }
  }
  draw();
  let tm = 0;
  W.addEventListener('input', e => { const b = e.target.closest('.qe'); if (!b) return; clearTimeout(tm); tm = setTimeout(() => preview(b), 400); });
  W.addEventListener('change', e => { const b = e.target.closest('.qe'); if (b) preview(b); });
  W.addEventListener('click', async e => {
    const a = e.target.closest('[data-add]'), d = e.target.closest('[data-del]');
    if (a) { collect(); const s = SEC.find(x => x[0] === a.dataset.add); (m[s[0]] = m[s[0]] || []).push(JSON.parse(JSON.stringify(s[3]))); draw(); app.querySelectorAll(`[data-k^="${s[0]}."]`)[m[s[0]].length - 1]?.scrollIntoView({ block: 'center' }); }
    if (d) { if (!confirm('Xoá câu này?')) return; collect(); const [k, i] = d.dataset.del.split('.'); m[k].splice(+i, 1); draw(); }
    if (e.target.id === 'pub') { if (await save(!m.published)) { const t = st().innerHTML; draw(); st().innerHTML = t; } setTop('Xem lại và sửa tài liệu', m.published ? 'Đang đăng cho học sinh' : 'Bản nháp, học sinh chưa thấy'); }
    if (e.target.id === 'rm') { if (!confirm(`Xoá hẳn “${m.title}”? Không khôi phục được.`)) return; await AUTH.be.deleteMaterial(id); location.hash = '#/quan-ly/tai-lieu'; }
  });
  W.addEventListener('submit', e => { e.preventDefault(); save(m.published); });
}
