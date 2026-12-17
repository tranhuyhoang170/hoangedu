/* Nơi lưu tài khoản và tiến độ.
   - firebase: dùng khi có cấu hình trong firebase-config.js (dữ liệu dùng chung mọi máy).
   - local: chế độ thử, chỉ lưu trong trình duyệt này; bật bằng localStorage['hdh-demo-auth'] = '1'.
   Cả hai có cùng các hàm nên phần giao diện không cần biết đang dùng loại nào. */

export const DOMAIN = 'users.hoangedu.app';   // tên đăng nhập được đổi thành email nội bộ: ten@users.hoangedu.app
export const toEmail = u => `${u}@${DOMAIN}`;

const V = '10.12.2', G = `https://www.gstatic.com/firebasejs/${V}/`;

export async function firebaseBackend(cfg) {
  const [A, Au, F] = await Promise.all([import(G + 'firebase-app.js'), import(G + 'firebase-auth.js'), import(G + 'firebase-firestore.js')]);
  const app = A.initializeApp(cfg);
  const auth = Au.getAuth(app);
  const db = F.getFirestore(app);
  const uref = uid => F.doc(db, 'users', uid), pref = uid => F.doc(db, 'progress', uid);
  const profile = async uid => { const s = await F.getDoc(uref(uid)); return s.exists() ? { uid, ...s.data() } : null; };
  return {
    kind: 'firebase',
    onUser(cb) {
      return Au.onAuthStateChanged(auth, async u => {
        if (!u) return cb(null);
        try { cb((await profile(u.uid)) || { uid: u.uid, missing: true }); } catch (e) { cb({ uid: u.uid, missing: true, err: e }); }
      });
    },
    async needsSetup() { const s = await F.getDoc(F.doc(db, 'meta', 'setup')); return !s.exists(); },
    async ownerId() { const s = await F.getDoc(F.doc(db, 'meta', 'setup')); return s.exists() ? s.data().by : null; },
    /* đếm lượt vào trang: stats/{YYYY-MM-DD} = { v: lượt mở trang, d: số máy khác nhau trong ngày } */
    hit: (day, newDevice) => F.setDoc(F.doc(db, 'stats', day), { v: F.increment(1), d: F.increment(newDevice ? 1 : 0) }, { merge: true }),
    async listStats(fromDay) { const r = await F.getDocs(F.query(F.collection(db, 'stats'), F.where(F.documentId(), '>=', fromDay))); return Object.fromEntries(r.docs.map(d => [d.id, d.data()])); },
    login: (u, p) => Au.signInWithEmailAndPassword(auth, toEmail(u), p),
    logout: () => Au.signOut(auth),
    async setupAdmin(username, name, pass) {
      const c = await Au.createUserWithEmailAndPassword(auth, toEmail(username), pass);
      const b = F.writeBatch(db);
      b.set(uref(c.user.uid), { username, name, role: 'admin', cls: '', disabled: false, createdAt: Date.now() });
      b.set(F.doc(db, 'meta', 'setup'), { at: Date.now(), by: c.user.uid });
      await b.commit();
    },
    async createUser({ username, name, pass, role, cls, courses }) {
      // dùng một phiên đăng nhập phụ để admin không bị đăng xuất khi tạo tài khoản mới
      const sec = A.initializeApp(cfg, 'tao-' + Date.now());
      try {
        const sa = Au.initializeAuth(sec, { persistence: Au.inMemoryPersistence });
        const c = await Au.createUserWithEmailAndPassword(sa, toEmail(username), pass);
        await Au.signOut(sa);
        const old = await F.getDocs(F.query(F.collection(db, 'users'), F.where('username', '==', username)));
        await F.setDoc(uref(c.user.uid), { username, name, role, cls, courses: courses || [], disabled: false, createdAt: Date.now() });
        await F.setDoc(F.doc(db, 'secrets', c.user.uid), { pass, at: Date.now() }).catch(e => console.error(e));
        // tài khoản cũ cùng tên (đã xoá trong Firebase Console để đặt lại mật khẩu): chuyển tiến độ sang
        for (const d of old.docs) if (d.id !== c.user.uid) {
          const p = await F.getDoc(pref(d.id));
          if (p.exists()) await F.setDoc(pref(c.user.uid), p.data());
          await F.deleteDoc(pref(d.id)).catch(() => {});
          await F.deleteDoc(uref(d.id)).catch(() => {});
        }
        return c.user.uid;
      } finally { A.deleteApp(sec).catch(() => {}); }
    },
    async listUsers() { return (await F.getDocs(F.collection(db, 'users'))).docs.map(d => ({ uid: d.id, ...d.data() })); },
    getUser: profile,
    setUser: (uid, patch) => F.updateDoc(uref(uid), patch),
    async getProgress(uid) { const s = await F.getDoc(pref(uid)); return s.exists() ? s.data() : null; },
    saveProgress: (uid, doc) => F.setDoc(pref(uid), doc),
    touch: (uid, patch) => F.updateDoc(uref(uid), patch),
    async changePassword(oldPass, newPass) {
      const u = auth.currentUser;
      await Au.reauthenticateWithCredential(u, Au.EmailAuthProvider.credential(u.email, oldPass));
      await Au.updatePassword(u, newPass);
      await F.setDoc(F.doc(db, 'secrets', u.uid), { pass: newPass, at: Date.now() }).catch(e => console.error(e));
    },
    /* mật khẩu đã lưu để admin xem lại (secrets/{uid}, chỉ admin đọc) */
    async getSecret(uid) { const s = await F.getDoc(F.doc(db, 'secrets', uid)); return s.exists() ? s.data().pass : null; },
    async listSecrets() { return Object.fromEntries((await F.getDocs(F.collection(db, 'secrets'))).docs.map(d => [d.id, d.data().pass])); },
    /* tài liệu thầy cô: materials/{id} */
    async listMaterials(courses) {
      const col = F.collection(db, 'materials'), rd = q => F.getDocs(q).then(r => r.docs.map(d => ({ id: d.id, ...d.data() })));
      if (courses === null) return rd(col);                                   // admin: mọi tài liệu, kể cả nháp
      if (courses === undefined) return rd(F.query(col, F.where('published', '==', true)));   // tài khoản cũ học mọi khoá
      const L = await Promise.all(courses.map(c => rd(F.query(col, F.where('published', '==', true), F.where('course', '==', c)))));
      return L.flat();
    },
    async getMaterial(id) { const s = await F.getDoc(F.doc(db, 'materials', id)); return s.exists() ? { id, ...s.data() } : null; },
    async saveMaterial(id, data) {
      const r = id ? F.doc(db, 'materials', id) : F.doc(F.collection(db, 'materials'));
      await F.setDoc(r, JSON.parse(JSON.stringify(data)));
      return r.id;
    },
    deleteMaterial: id => F.deleteDoc(F.doc(db, 'materials', id))
  };
}

/* ---------- chế độ thử trên máy ---------- */
export function localBackend() {
  const K = 'hdh-demo-db', SK = 'hdh-demo-session';
  const load = () => { try { return JSON.parse(localStorage.getItem(K)) || { users: {}, progress: {}, setup: false }; } catch { return { users: {}, progress: {}, setup: false }; } };
  const save = d => localStorage.setItem(K, JSON.stringify(d));
  const hash = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('hoangedu|' + s)))].map(b => b.toString(16).padStart(2, '0')).join('');
  const err = code => Object.assign(new Error(code), { code });
  const pub = (uid, u) => { const { pass, ...r } = u; return { uid, ...r }; };
  let cb = null;
  const emit = () => { const id = localStorage.getItem(SK), d = load(); cb && cb(id && d.users[id] ? pub(id, d.users[id]) : null); };
  const make = async (d, { username, name, pass, role, cls, courses }) => {
    if (Object.values(d.users).some(u => u.username === username)) throw err('auth/email-already-in-use');
    if (pass.length < 6) throw err('auth/weak-password');
    const uid = 'u' + Math.random().toString(36).slice(2, 10);
    d.users[uid] = { username, name, role, cls: cls || '', courses: courses || [], disabled: false, createdAt: Date.now(), pass: await hash(pass) };
    return uid;
  };
  return {
    kind: 'local',
    onUser(f) { cb = f; setTimeout(emit); return () => { cb = null; }; },
    async needsSetup() { return !load().setup; },
    async ownerId() { return load().owner || null; },
    async hit(day, newDevice) { const d = load(); d.stats = d.stats || {}; const x = d.stats[day] = d.stats[day] || { v: 0, d: 0 }; x.v++; if (newDevice) x.d++; save(d); },
    async listStats(fromDay) { return Object.fromEntries(Object.entries(load().stats || {}).filter(([k]) => k >= fromDay)); },
    async login(username, pass) {
      const d = load(), h = await hash(pass);
      const e = Object.entries(d.users).find(([, u]) => u.username === username && u.pass === h);
      if (!e) throw err('auth/invalid-credential');
      localStorage.setItem(SK, e[0]); emit();
    },
    async logout() { localStorage.removeItem(SK); emit(); },
    async setupAdmin(username, name, pass) {
      const d = load(); if (d.setup) throw err('permission-denied');
      const uid = await make(d, { username, name, pass, role: 'admin' }); d.setup = true; d.owner = uid; save(d);
      localStorage.setItem(SK, uid); emit();
    },
    async createUser(o) { const d = load(); const uid = await make(d, o); (d.secrets = d.secrets || {})[uid] = o.pass; save(d); return uid; },
    async listUsers() { return Object.entries(load().users).map(([id, u]) => pub(id, u)); },
    async getUser(uid) { const u = load().users[uid]; return u ? pub(uid, u) : null; },
    async setUser(uid, patch) { const d = load(); Object.assign(d.users[uid], patch); save(d); },
    async getProgress(uid) { return load().progress[uid] || null; },
    async saveProgress(uid, doc) { const d = load(); d.progress[uid] = JSON.parse(JSON.stringify(doc)); save(d); },
    async touch(uid, patch) { const d = load(); if (d.users[uid]) { Object.assign(d.users[uid], patch); save(d); } },
    async changePassword(oldPass, newPass) {
      const d = load(), id = localStorage.getItem(SK), u = d.users[id];
      if (!u || u.pass !== await hash(oldPass)) throw err('auth/invalid-credential');
      if (newPass.length < 6) throw err('auth/weak-password');
      u.pass = await hash(newPass); (d.secrets = d.secrets || {})[id] = newPass; save(d);
    },
    async getSecret(uid) { return (load().secrets || {})[uid] || null; },
    async listSecrets() { return { ...(load().secrets || {}) }; },
    async listMaterials(courses) {
      const M = Object.entries(load().materials || {}).map(([id, m]) => ({ id, ...m }));
      return courses === null ? M : M.filter(m => m.published && (!courses || courses.includes(m.course)));
    },
    async getMaterial(id) { const m = (load().materials || {})[id]; return m ? { id, ...m } : null; },
    async saveMaterial(id, data) { const d = load(); d.materials = d.materials || {}; id = id || 'm' + Math.random().toString(36).slice(2, 10); d.materials[id] = JSON.parse(JSON.stringify(data)); save(d); return id; },
    async deleteMaterial(id) { const d = load(); delete (d.materials || {})[id]; save(d); }
  };
}
