// Phòng hình học 3D: hình trụ, nón, cầu, cầu nội tiếp trụ.
// Có phép quay tạo hình (quay một hình phẳng quanh trục), khai triển và công thức trực tiếp.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { store, math } from './app.js';

const SHAPES = {
  tru: { name: 'Hình trụ', gen: 'Quay hình chữ nhật quanh một cạnh' },
  non: { name: 'Hình nón', gen: 'Quay tam giác vuông quanh một cạnh góc vuông' },
  cau: { name: 'Hình cầu', gen: 'Quay nửa hình tròn quanh đường kính' },
  cautru: { name: 'Cầu trong trụ', gen: 'Quả bóng vừa khít trong hộp hình trụ' }
};
const n2 = v => (Math.round(v * 100) / 100).toString().replace('.', ',');

export function init(el) {
  const S = store.get('lab3d', { shape: 'tru', r: 1.5, h: 3, sweep: 360, wire: false, gen: true });
  el.innerHTML = `
  <h2>Hình học 3D: xoay, cắt, trải phẳng</h2>
  <p class="lead">Dùng chuột hoặc ngón tay để xoay hình, cuộn hoặc chụm hai ngón để phóng to. Kéo thanh “Góc quay” để thấy hình được tạo ra từ một hình phẳng quay quanh trục.</p>
  <div class="l3">
    <div>
      <div class="v3d" id="v3d"><span class="hint">Kéo để xoay · cuộn để phóng to</span></div>
    </div>
    <div class="lab">
      <div class="seg" role="group" aria-label="Chọn hình">${Object.entries(SHAPES).map(([k, v]) => `<button class="chip" data-s="${k}">${v.name}</button>`).join('')}</div>
      <p class="muted" id="genTxt" style="margin:0 0 6px;font-size:15px"></p>
      <div class="ctl"><label for="r3">Bán kính r</label><input type="range" id="r3" min="0.5" max="3" step="0.1"><output id="r3o"></output></div>
      <div class="ctl" id="hrow"><label for="h3">Chiều cao h</label><input type="range" id="h3" min="0.5" max="5" step="0.1"><output id="h3o"></output></div>
      <div class="ctl"><label for="s3">Góc quay</label><input type="range" id="s3" min="5" max="360" step="5"><output id="s3o"></output></div>
      <div class="btns" style="margin:6px 0"><button class="btn sm pri" id="play">▶ Xem quá trình quay</button></div>
      <label class="chk"><input type="checkbox" id="w3"> Hiện khung lưới</label>
      <label class="chk"><input type="checkbox" id="g3"> Hiện hình phẳng sinh ra (màu đỏ) và trục quay</label>
      <div class="read" id="f3"></div>
      <div class="net" id="net"></div>
    </div>
  </div>
  <div class="box tip" style="margin-top:18px"><b>Ghi nhớ</b>
  Trụ: \\(S_{xq}=2\\pi rh,\\ V=\\pi r^2h\\). Nón: \\(l=\\sqrt{r^2+h^2},\\ S_{xq}=\\pi rl,\\ V=\\tfrac13\\pi r^2h\\). Cầu: \\(S=4\\pi R^2,\\ V=\\tfrac43\\pi R^3\\). Một hình nón có thể tích bằng \\(\\tfrac13\\) hình trụ cùng đáy, cùng chiều cao; quả cầu nằm vừa khít trong hình trụ có thể tích bằng \\(\\tfrac23\\) hình trụ.</div>`;
  math(el);

  const $ = id => el.querySelector('#' + id);
  const box = $('v3d');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch (e) {
    box.innerHTML = '<div class="err">Trình duyệt này không hỗ trợ WebGL nên chưa xem được hình 3D. Các công thức và hình khai triển bên cạnh vẫn dùng được.</div>';
  }
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
  cam.position.set(5.6, 4.2, 6.4);
  let ctl = null;
  if (renderer) {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    box.prepend(renderer.domElement);
    ctl = new OrbitControls(cam, renderer.domElement);
    ctl.enableDamping = true; ctl.minDistance = 4; ctl.maxDistance = 30;
  }
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8090b8, 1.2));
  const sun = new THREE.DirectionalLight(0xffffff, 1.8); sun.position.set(6, 10, 7); scene.add(sun);
  const rim = new THREE.DirectionalLight(0xffe9a8, 0.6); rim.position.set(-6, 3, -6); scene.add(rim);
  const floor = new THREE.GridHelper(14, 14, 0x9aa7cc, 0xc9d3ec); scene.add(floor);
  const group = new THREE.Group(); scene.add(group);

  const matBody = () => new THREE.MeshStandardMaterial({ color: 0x2f5bd8, roughness: 0.42, metalness: 0.08, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
  const matWire = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.35 });
  const matGen = new THREE.MeshStandardMaterial({ color: 0xe8453c, side: THREE.DoubleSide, roughness: 0.5, emissive: 0x5a0e0a });
  const lineMat = c => new THREE.LineBasicMaterial({ color: c });

  function profile(shape, r, h) {
    const V = (x, y) => new THREE.Vector2(x, y);
    if (shape === 'tru') return [V(0, 0), V(r, 0), V(r, h), V(0, h)];
    if (shape === 'non') return [V(0, 0), V(r, 0), V(0, h)];
    const pts = []; for (let i = 0; i <= 48; i++) { const t = Math.PI * i / 48; pts.push(V(r * Math.sin(t), r - r * Math.cos(t))); }
    return pts;
  }
  function lathe(pts, sweep, opacity) {
    const geo = new THREE.LatheGeometry(pts, 96, 0, sweep * Math.PI / 180);
    const m = matBody(); m.opacity = opacity;
    const mesh = new THREE.Mesh(geo, m);
    const g = new THREE.Group(); g.add(mesh);
    if (S.wire) g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 24, 0, sweep * Math.PI / 180), matWire));
    // nắp phẳng khi chưa quay đủ vòng: hai mặt phẳng ở đầu và cuối
    if (sweep < 360) for (const a of [0, sweep]) {
      const sh = new THREE.Shape(pts.map(p => new THREE.Vector2(p.x, p.y)));
      const cap = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshStandardMaterial({ color: 0x8fb0ff, side: THREE.DoubleSide, transparent: true, opacity: 0.55 }));
      cap.rotation.y = a * Math.PI / 180 - Math.PI / 2; g.add(cap);
    }
    return g;
  }
  function genShape(pts, sweep) {
    const sh = new THREE.Shape(pts.map(p => new THREE.Vector2(p.x, p.y)));
    const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), matGen);
    m.rotation.y = sweep * Math.PI / 180 - Math.PI / 2;
    m.position.y = 0.002;
    return m;
  }
  function line(a, b, color) { return new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), lineMat(color)); }

  function build() {
    group.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material !== matWire && o.material !== matGen) o.material.dispose?.(); });
    group.clear();
    const { shape, r, h, sweep } = S;
    const H = shape === 'cau' ? 2 * r : shape === 'cautru' ? 2 * r : h;
    if (shape === 'cautru') {
      group.add(lathe(profile('cau', r, 0), sweep, 0.95));
      const cyl = lathe(profile('tru', r, 2 * r), sweep, 0.18);
      cyl.traverse(o => { if (o.material && o.material.color) { o.material.color.set(0xffd23f); o.material.depthWrite = false; } });
      group.add(cyl);
    } else {
      group.add(lathe(profile(shape, r, h), sweep, 0.92));
    }
    if (S.gen) {
      group.add(genShape(profile(shape === 'cautru' ? 'cau' : shape, r, h), sweep));
      group.add(line(new THREE.Vector3(0, -0.6, 0), new THREE.Vector3(0, H + 0.6, 0), 0xffb400));
    }
    // bán kính và chiều cao
    group.add(line(new THREE.Vector3(0, 0.01, 0), new THREE.Vector3(0, 0.01, r), 0xd4302a));
    group.position.y = 0;
    floor.position.y = -0.01;
    ctl && ctl.target.set(0, H / 2, 0);
  }

  function formulas() {
    const { shape, r, h } = S, pi = Math.PI;
    let rows;
    if (shape === 'tru') rows = [['Diện tích đáy πr²', n2(pi * r * r)], ['S xung quanh 2πrh', n2(2 * pi * r * h)], ['S toàn phần', n2(2 * pi * r * h + 2 * pi * r * r)], ['Thể tích πr²h', n2(pi * r * r * h)]];
    else if (shape === 'non') { const l = Math.hypot(r, h); rows = [['Đường sinh l', n2(l)], ['S xung quanh πrl', n2(pi * r * l)], ['S toàn phần', n2(pi * r * l + pi * r * r)], ['Thể tích ⅓πr²h', n2(pi * r * r * h / 3)]]; }
    else if (shape === 'cau') rows = [['Đường kính 2R', n2(2 * r)], ['Diện tích mặt cầu 4πR²', n2(4 * pi * r * r)], ['Thể tích ⁴⁄₃πR³', n2(4 / 3 * pi * r ** 3)], ['Diện tích hình tròn lớn', n2(pi * r * r)]];
    else rows = [['V quả cầu', n2(4 / 3 * pi * r ** 3)], ['V hình trụ (h = 2r)', n2(2 * pi * r ** 3)], ['Tỉ số V cầu : V trụ', '2 : 3'], ['Phần trống', n2(2 / 3 * pi * r ** 3)]];
    $('f3').innerHTML = rows.map(c => `<div>${c[0]}<b>${c[1]}</b></div>`).join('');
  }

  function net() {
    const { shape, r, h } = S;
    let svg = '';
    if (shape === 'tru') {
      const W = 2 * Math.PI * r, sc = Math.min(260 / W, 120 / (h + 4 * r));
      const w = W * sc, hh = h * sc, rr = r * sc, x0 = (300 - w) / 2, y0 = 2 * rr + 8;
      svg = `<svg viewBox="0 0 300 ${y0 + hh + 2 * rr + 30}"><rect x="${x0}" y="${y0}" width="${w}" height="${hh}" fill="var(--blue)" fill-opacity=".25" stroke="var(--blue)" stroke-width="2"/><circle cx="${x0 + rr}" cy="${y0 - rr}" r="${rr}" fill="var(--hi)" stroke="var(--ink)"/><circle cx="${x0 + rr}" cy="${y0 + hh + rr}" r="${rr}" fill="var(--hi)" stroke="var(--ink)"/><text x="150" y="${y0 + hh / 2 + 5}" text-anchor="middle" font-size="13" fill="var(--ink)">2πr = ${n2(W)} × h = ${n2(h)}</text><text x="150" y="${y0 + hh + 2 * rr + 24}" text-anchor="middle" font-size="13" fill="var(--mut)">Khai triển: 1 hình chữ nhật + 2 hình tròn đáy</text></svg>`;
    } else if (shape === 'non') {
      const l = Math.hypot(r, h), deg = 360 * r / l, sc = 100 / (l + r);
      const L = l * sc, rr = r * sc, cx = 110, cy = 112;
      const a0 = -90 - deg / 2, a1 = -90 + deg / 2, P = a => [cx + L * Math.cos(a * Math.PI / 180), cy + L * Math.sin(a * Math.PI / 180)];
      const [x1, y1] = P(a0), [x2, y2] = P(a1);
      svg = `<svg viewBox="0 0 300 ${cy + rr * 2 + 40}"><path d="M${cx} ${cy}L${x1} ${y1}A${L} ${L} 0 ${deg > 180 ? 1 : 0} 1 ${x2} ${y2}Z" fill="var(--blue)" fill-opacity=".25" stroke="var(--blue)" stroke-width="2"/><circle cx="${cx}" cy="${cy + rr + 4}" r="${rr}" fill="var(--hi)" stroke="var(--ink)"/><text x="215" y="60" font-size="13" fill="var(--ink)">Hình quạt</text><text x="215" y="78" font-size="13" fill="var(--ink)">bán kính l = ${n2(l)}</text><text x="215" y="96" font-size="13" fill="var(--ink)">góc ${Math.round(deg)}°</text><text x="150" y="${cy + rr * 2 + 30}" text-anchor="middle" font-size="13" fill="var(--mut)">Góc quạt = 360° · r : l</text></svg>`;
    } else if (shape === 'cau') {
      svg = `<svg viewBox="0 0 300 120"><g fill="var(--hi)" stroke="var(--ink)">${[45, 115, 185, 255].map(x => `<circle cx="${x}" cy="50" r="30"/>`).join('')}</g><text x="150" y="108" text-anchor="middle" font-size="13" fill="var(--mut)">Mặt cầu không trải phẳng được; diện tích bằng 4 hình tròn lớn</text></svg>`;
    } else {
      svg = `<svg viewBox="0 0 300 140"><rect x="95" y="10" width="110" height="110" fill="var(--hi)" fill-opacity=".5" stroke="var(--ink)" stroke-width="2"/><circle cx="150" cy="65" r="55" fill="var(--blue)" fill-opacity=".3" stroke="var(--blue)" stroke-width="2"/><text x="150" y="136" text-anchor="middle" font-size="13" fill="var(--mut)">Mặt cắt qua trục: hình tròn nội tiếp hình vuông</text></svg>`;
    }
    $('net').innerHTML = svg;
  }

  function sync() {
    el.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.s === S.shape)));
    $('genTxt').textContent = SHAPES[S.shape].gen + '.';
    $('hrow').hidden = S.shape === 'cau' || S.shape === 'cautru';
    $('r3').value = S.r; $('h3').value = S.h; $('s3').value = S.sweep; $('w3').checked = S.wire; $('g3').checked = S.gen;
    $('r3o').textContent = n2(S.r); $('h3o').textContent = n2(S.h); $('s3o').textContent = S.sweep + '°';
    build(); formulas(); net(); store.set('lab3d', S);
  }
  el.querySelector('.seg').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) { S.shape = b.dataset.s; sync(); } });
  $('r3').addEventListener('input', e => { S.r = +e.target.value; sync(); });
  $('h3').addEventListener('input', e => { S.h = +e.target.value; sync(); });
  $('s3').addEventListener('input', e => { S.sweep = +e.target.value; stopPlay(); sync(); });
  $('w3').addEventListener('change', e => { S.wire = e.target.checked; sync(); });
  $('g3').addEventListener('change', e => { S.gen = e.target.checked; sync(); });

  let playT = null;
  const stopPlay = () => { clearInterval(playT); playT = null; $('play').textContent = '▶ Xem quá trình quay'; };
  $('play').addEventListener('click', () => {
    if (playT) return stopPlay();
    S.sweep = 5; S.gen = true; $('play').textContent = '⏸ Dừng';
    playT = setInterval(() => { S.sweep = Math.min(360, S.sweep + 5); sync(); if (S.sweep >= 360) stopPlay(); }, 40);
  });

  const resize = () => {
    if (!renderer) return;
    const w = box.clientWidth, h = box.clientHeight;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize); ro.observe(box);
  let raf = 0;
  const loop = () => { raf = requestAnimationFrame(loop); ctl && ctl.update(); renderer && renderer.render(scene, cam); };
  sync(); resize(); loop();

  return () => {
    cancelAnimationFrame(raf); stopPlay(); ro.disconnect();
    group.traverse(o => o.geometry && o.geometry.dispose());
    ctl && ctl.dispose(); renderer && renderer.dispose();
  };
}
