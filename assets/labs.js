// Công cụ trực quan 2D: parabol, lượng giác, góc nội tiếp, Vi-ét giao điểm.
import { store, math } from './app.js';

const f2 = v => (Math.round(v * 100) / 100).toString().replace('.', ',');
const f3 = v => v.toFixed(3).replace('.', ',');

export function init(el) {
  const S = store.get('labs', { a: 1, b: -1, c: -6, al: 35, arc: 100, cAng: -90, m: 1 });
  el.innerHTML = `
  <h2>Kéo thanh trượt để thấy toán “chạy”</h2>
  <p class="lead">Thay đổi số liệu và quan sát hình thay đổi theo. Mỗi công cụ gắn với một dạng bài hay gặp trong đề.</p>
  <div class="labs">
    <div class="lab">
      <h3>Phương trình \\(ax^2+bx+c=0\\) và đồ thị</h3>
      <svg id="qsvg" class="plot" viewBox="0 0 400 300" aria-label="Đồ thị parabol"></svg>
      <div class="ctl"><label for="qa">a</label><input type="range" id="qa" min="-3" max="3" step="0.5"><output id="qao"></output></div>
      <div class="ctl"><label for="qb">b</label><input type="range" id="qb" min="-6" max="6" step="1"><output id="qbo"></output></div>
      <div class="ctl"><label for="qc">c</label><input type="range" id="qc" min="-6" max="6" step="1"><output id="qco"></output></div>
      <div class="read" id="qread"></div>
      <p class="muted" style="font-size:15px;margin-top:10px">Nghiệm của phương trình chính là hoành độ giao điểm (chấm đỏ) của parabol với trục Ox.</p>
    </div>
    <div class="lab">
      <h3>Parabol \\(y=x^2\\) cắt đường thẳng \\(y=2x+m\\)</h3>
      <svg id="dsvg" class="plot" viewBox="0 0 400 300" aria-label="Parabol và đường thẳng"></svg>
      <div class="ctl"><label for="dm">m</label><input type="range" id="dm" min="-3" max="6" step="0.5"><output id="dmo"></output></div>
      <div class="read" id="dread"></div>
      <p class="muted" style="font-size:15px;margin-top:10px">Phương trình hoành độ giao điểm \\(x^2-2x-m=0\\), \\(\\Delta'=1+m\\). Kéo m về \\(-1\\) để thấy đường thẳng tiếp xúc parabol.</p>
    </div>
    <div class="lab">
      <h3>Tỉ số lượng giác của góc α</h3>
      <svg id="tsvg" class="plot" viewBox="0 0 400 300" aria-label="Tam giác vuông cạnh huyền 1"></svg>
      <div class="ctl"><label for="ta">Góc α</label><input type="range" id="ta" min="5" max="85" step="1"><output id="tao"></output></div>
      <div class="read" id="tread"></div>
      <p class="muted" style="font-size:15px;margin-top:10px">Cạnh huyền bằng 1 nên cạnh đối chính là sin α, cạnh kề chính là cos α. Góc tăng thì sin tăng, cos giảm.</p>
    </div>
    <div class="lab">
      <h3>Góc nội tiếp luôn bằng nửa cung bị chắn</h3>
      <svg id="gsvg" class="plot" viewBox="0 0 400 300" aria-label="Đường tròn với góc nội tiếp, kéo điểm C"></svg>
      <div class="ctl"><label for="ga">Cung AB</label><input type="range" id="ga" min="30" max="300" step="5"><output id="gao"></output></div>
      <div class="read" id="gread"></div>
      <p class="muted" style="font-size:15px;margin-top:10px"><b>Kéo điểm C</b> (chấm đỏ) chạy trên đường tròn: số đo góc ACB không đổi khi C ở cùng một phía của dây AB.</p>
    </div>
  </div>`;

  const $ = id => el.querySelector('#' + id);
  const save = () => store.set('labs', S);
  const grid = (sx, sy, xr, yr, ys) => {
    let g = '';
    for (let x = -xr; x <= xr; x++) g += `<line x1="${sx(x)}" y1="0" x2="${sx(x)}" y2="300" stroke="var(--grid)"/>`;
    for (let y = -yr; y <= yr; y += ys) g += `<line x1="0" y1="${sy(y)}" x2="400" y2="${sy(y)}" stroke="var(--grid)"/>`;
    return g + `<line x1="0" y1="${sy(0)}" x2="400" y2="${sy(0)}" stroke="var(--mut)" stroke-width="1.5"/><line x1="${sx(0)}" y1="0" x2="${sx(0)}" y2="300" stroke="var(--mut)" stroke-width="1.5"/>`;
  };
  const cells = list => list.map(c => `<div>${c[0]}<b>${c[1]}</b></div>`).join('');

  /* 1. parabol */
  function drawP() {
    const a = +$('qa').value || 0.5, b = +$('qb').value, c = +$('qc').value;
    Object.assign(S, { a, b, c });
    $('qao').textContent = a; $('qbo').textContent = b; $('qco').textContent = c;
    const sx = x => 200 + x * 25, sy = y => 150 - y * 12;
    let g = grid(sx, sy, 8, 12, 2), p = '';
    for (let i = 0; i <= 160; i++) { const x = -8 + i * 0.1, y = a * x * x + b * x + c; p += (i ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + Math.max(-600, Math.min(900, sy(y))).toFixed(1); }
    g += `<path d="${p}" fill="none" stroke="var(--blue)" stroke-width="3.5"/>`;
    const D = b * b - 4 * a * c, xv = -b / (2 * a), yv = a * xv * xv + b * xv + c;
    let R = [];
    if (D > 0) R = [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].sort((u, v) => u - v);
    else if (D === 0) R = [xv];
    R.forEach((r, k) => g += `<circle cx="${sx(r)}" cy="150" r="7" fill="var(--red)" stroke="var(--paper)" stroke-width="2"/><text x="${sx(r)}" y="${k ? 172 : 140}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--red)">${f2(r)}</text>`);
    if (sy(yv) > 8 && sy(yv) < 292) g += `<circle cx="${sx(xv)}" cy="${sy(yv)}" r="4.5" fill="var(--ink)"/>`;
    $('qsvg').innerHTML = g;
    $('qread').innerHTML = cells([['Δ = b² − 4ac', f2(D)], ['Số nghiệm', D > 0 ? '2 nghiệm' : D === 0 ? 'Nghiệm kép' : 'Vô nghiệm'], ['Nghiệm', R.length ? R.map(f2).join(' ; ') : '—'], ['S = x₁ + x₂', D >= 0 ? f2(-b / a) : '—'], ['P = x₁x₂', D >= 0 ? f2(c / a) : '—'], ['Đỉnh', `(${f2(xv)}; ${f2(yv)})`]]);
  }

  /* 2. parabol – đường thẳng */
  function drawD() {
    const m = +$('dm').value; S.m = m; $('dmo').textContent = m;
    const sx = x => 200 + x * 40, sy = y => 270 - y * 22;
    let g = '';
    for (let x = -5; x <= 5; x++) g += `<line x1="${sx(x)}" y1="0" x2="${sx(x)}" y2="300" stroke="var(--grid)"/>`;
    for (let y = 0; y <= 13; y++) g += `<line x1="0" y1="${sy(y)}" x2="400" y2="${sy(y)}" stroke="var(--grid)"/>`;
    g += `<line x1="0" y1="${sy(0)}" x2="400" y2="${sy(0)}" stroke="var(--mut)" stroke-width="1.5"/><line x1="200" y1="0" x2="200" y2="300" stroke="var(--mut)" stroke-width="1.5"/>`;
    let p = ''; for (let i = 0; i <= 100; i++) { const x = -5 + i * 0.1; p += (i ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(x * x).toFixed(1); }
    g += `<path d="${p}" fill="none" stroke="var(--blue)" stroke-width="3.5"/>`;
    g += `<line x1="${sx(-5)}" y1="${sy(-10 + m)}" x2="${sx(5)}" y2="${sy(10 + m)}" stroke="var(--red)" stroke-width="3"/>`;
    const D = 1 + m; let R = [];
    if (D > 0) R = [1 - Math.sqrt(D), 1 + Math.sqrt(D)]; else if (D === 0) R = [1];
    R.forEach(x => g += `<circle cx="${sx(x)}" cy="${sy(x * x)}" r="7" fill="var(--hi)" stroke="var(--ink)" stroke-width="2"/>`);
    g += `<text x="${sx(2.3)}" y="${sy(9.5)}" font-size="14" font-weight="700" fill="var(--blue)">y = x²</text>`;
    $('dsvg').innerHTML = g;
    $('dread').innerHTML = cells([["Δ' = 1 + m", f2(D)], ['Vị trí', D > 0 ? 'Cắt tại 2 điểm' : D === 0 ? 'Tiếp xúc' : 'Không giao'], ['Hoành độ', R.length ? R.map(f2).join(' ; ') : '—'], ['x₁ + x₂', D >= 0 ? '2' : '—'], ['x₁x₂ = −m', D >= 0 ? f2(-m) : '—'], ['x₁² + x₂²', D >= 0 ? f2(4 + 2 * m) : '—']]);
  }

  /* 3. lượng giác */
  function drawT() {
    const al = +$('ta').value; S.al = al; $('tao').textContent = al + '°';
    const r = al * Math.PI / 180, ox = 50, oy = 265;
    const L = Math.min(300 / Math.cos(r) * 0.95, 235 / Math.sin(r), 300);
    const X = ox + L * Math.cos(r), Y = oy - L * Math.sin(r);
    let g = `<polygon points="${ox},${oy} ${X},${oy} ${X},${Y}" fill="var(--hi)" fill-opacity=".45" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>`;
    g += `<path d="M${X - 12} ${oy}v-12h12" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
    g += `<line x1="${X}" y1="${oy}" x2="${X}" y2="${Y}" stroke="var(--red)" stroke-width="6"/><line x1="${ox}" y1="${oy}" x2="${X}" y2="${oy}" stroke="var(--blue)" stroke-width="6"/>`;
    g += `<path d="M${ox + 42} ${oy}A42 42 0 0 0 ${ox + 42 * Math.cos(r)} ${oy - 42 * Math.sin(r)}" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="${ox + 50}" y="${oy - 8}" font-size="15" font-weight="800" fill="var(--ink)">α</text>`;
    g += `<text x="${Math.min(X + 8, 340)}" y="${(oy + Y) / 2}" font-size="14" font-weight="700" fill="var(--red)">đối</text><text x="${(ox + X) / 2 - 10}" y="${oy + 24}" font-size="14" font-weight="700" fill="var(--blue)">kề</text>`;
    g += `<text x="${(ox + X) / 2 - 40}" y="${(oy + Y) / 2 - 8}" font-size="14" font-weight="700" fill="var(--ink)">huyền</text>`;
    $('tsvg').innerHTML = g;
    $('tread').innerHTML = cells([['sin α = đối/huyền', f3(Math.sin(r))], ['cos α = kề/huyền', f3(Math.cos(r))], ['tan α = đối/kề', f3(Math.tan(r))], ['cot α = kề/đối', f3(1 / Math.tan(r))]]);
  }

  /* 4. góc nội tiếp */
  const O = [200, 150], RR = 115;
  const pt = deg => [O[0] + RR * Math.cos(deg * Math.PI / 180), O[1] + RR * Math.sin(deg * Math.PI / 180)];
  function drawG() {
    const arc = +$('ga').value; S.arc = arc; $('gao').textContent = arc + '°';
    const aA = 90 + arc / 2, aB = 90 - arc / 2;         // cung AB chứa điểm thấp nhất (90°)
    const A = pt(aA), B = pt(aB), C = pt(S.cAng);
    const v1 = [A[0] - C[0], A[1] - C[1]], v2 = [B[0] - C[0], B[1] - C[1]];
    const ang = Math.acos((v1[0] * v2[0] + v1[1] * v2[1]) / Math.hypot(...v1) / Math.hypot(...v2)) * 180 / Math.PI;
    let d = ((S.cAng - aB) % 360 + 360) % 360;       // C có nằm trên cung AB (đi từ B tới A qua 90°) không
    const onArc = d < arc;
    let g = `<circle cx="${O[0]}" cy="${O[1]}" r="${RR}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
    const la = arc > 180 ? 1 : 0;
    g += `<path d="M${B[0]} ${B[1]}A${RR} ${RR} 0 ${la} 1 ${A[0]} ${A[1]}" fill="none" stroke="var(--blue)" stroke-width="6" stroke-linecap="round" opacity=".55"/>`;
    g += `<polygon points="${O[0]},${O[1]} ${A[0]},${A[1]} ${B[0]},${B[1]}" fill="var(--blue)" fill-opacity=".08" stroke="var(--blue)" stroke-width="2" stroke-dasharray="5 4"/>`;
    g += `<path d="M${A[0]} ${A[1]}L${C[0]} ${C[1]}L${B[0]} ${B[1]}" fill="none" stroke="var(--red)" stroke-width="3"/>`;
    g += `<circle cx="${O[0]}" cy="${O[1]}" r="3.5" fill="var(--ink)"/><text x="${O[0] + 8}" y="${O[1] - 6}" font-size="14" font-weight="700" fill="var(--ink)">O</text>`;
    const lab = (P, t, deg) => `<text x="${P[0] + 18 * Math.cos(deg * Math.PI / 180) - 5}" y="${P[1] + 18 * Math.sin(deg * Math.PI / 180) + 5}" font-size="15" font-weight="800" fill="var(--ink)">${t}</text>`;
    g += `<circle cx="${A[0]}" cy="${A[1]}" r="5" fill="var(--ink)"/><circle cx="${B[0]}" cy="${B[1]}" r="5" fill="var(--ink)"/>` + lab(A, 'A', aA) + lab(B, 'B', aB) + lab(C, 'C', S.cAng);
    g += `<circle cx="${C[0]}" cy="${C[1]}" r="13" fill="var(--red)" fill-opacity=".25"/><circle cx="${C[0]}" cy="${C[1]}" r="8" fill="var(--red)" stroke="var(--paper)" stroke-width="2" style="cursor:grab"/>`;
    $('gsvg').innerHTML = g;
    $('gread').innerHTML = cells([['Góc ở tâm AOB', (arc <= 180 ? arc : 360 - arc) + '°'], ['Cung AB (xanh)', arc + '°'], ['Góc nội tiếp ACB', Math.round(ang) + '°'], ['Vì C chắn cung', onArc ? `${360 - arc}° → ${f2((360 - arc) / 2)}°` : `${arc}° → ${f2(arc / 2)}°`]]);
  }
  const gs = $('gsvg');
  let drag = false;
  const moveC = e => {
    const r = gs.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * 400, y = (e.clientY - r.top) / r.height * 300;
    S.cAng = Math.atan2(y - O[1], x - O[0]) * 180 / Math.PI; drawG();
  };
  gs.addEventListener('pointerdown', e => { drag = true; gs.setPointerCapture(e.pointerId); moveC(e); });
  gs.addEventListener('pointermove', e => { if (drag) moveC(e); });
  gs.addEventListener('pointerup', () => { drag = false; save(); });

  const bind = (id, v, fn) => { $(id).value = v; $(id).addEventListener('input', () => { fn(); save(); }); };
  bind('qa', S.a, drawP); bind('qb', S.b, drawP); bind('qc', S.c, drawP);
  bind('dm', S.m, drawD); bind('ta', S.al, drawT); bind('ga', S.arc, drawG);
  drawP(); drawD(); drawT(); drawG();
  math(el);
  return () => save();
}
