import { SITE_CONFIG } from './config.js';
import { t } from './i18n.js';

const LOCAL_DATA_KEY = 'oliven_toscana_portal_data_v1';
const LOCAL_SESSION_KEY = 'oliven_toscana_local_auth_v1';

const FIREBASE_CDN_VERSION = '11.1.0';

const DEFAULT_LOCAL_DATA = {
  harvest_logs: [
    {
      id: 'seed-harvest-2026',
      year: 2026,
      harvest_date: '2026-11-03',
      mill: 'Frantoio Borgo Ricasoli',
      olives_kg: null,
      oil_kg: 95,
      oil_liters: 110,
      resa_percent: null,
      trees_count: null,
      notes: 'Erste Familienernte 2026 (ca. 95 kg = ca. 110 Liter). Olivengewicht & Resa jederzeit ergänzbar.',
      created_at: '2026-11-03T12:00:00.000Z'
    }
  ],
  sales: [],
  expenses: []
};

let firebaseCtxPromise = null;

export function isFirebaseConfigured() {
  const fb = SITE_CONFIG.firebase;
  return Boolean(fb?.apiKey?.trim() && fb?.authDomain?.trim() && fb?.projectId?.trim());
}

export function isCloudConfigured() {
  return isFirebaseConfigured();
}

async function getFirebaseContext() {
  if (!isFirebaseConfigured()) return null;
  if (firebaseCtxPromise) return firebaseCtxPromise;

  firebaseCtxPromise = (async () => {
    const base = `https://www.gstatic.com/firebasejs/${FIREBASE_CDN_VERSION}`;
    const [appMod, authMod, fsMod] = await Promise.all([
      import(`${base}/firebase-app.js`),
      import(`${base}/firebase-auth.js`),
      import(`${base}/firebase-firestore.js`)
    ]);

    const fbConfig = {
      apiKey: SITE_CONFIG.firebase.apiKey.trim(),
      authDomain: SITE_CONFIG.firebase.authDomain.trim(),
      projectId: SITE_CONFIG.firebase.projectId.trim(),
      ...(SITE_CONFIG.firebase.appId?.trim() ? { appId: SITE_CONFIG.firebase.appId.trim() } : {})
    };

    const existingApps = appMod.getApps();
    const app = existingApps.length ? existingApps[0] : appMod.initializeApp(fbConfig);
    const auth = authMod.getAuth(app);
    const db = fsMod.getFirestore(app);

    return { app, auth, db, authMod, fsMod };
  })().catch((err) => {
    firebaseCtxPromise = null;
    throw err;
  });

  return firebaseCtxPromise;
}

const memoryStore = {
  local: new Map(),
  session: new Map()
};

function safeStorageGet(area, key) {
  try {
    const store = area === 'session' ? globalThis.sessionStorage : globalThis.localStorage;
    return store ? store.getItem(key) : memoryStore[area].get(key) ?? null;
  } catch {
    return memoryStore[area].get(key) ?? null;
  }
}

function safeStorageSet(area, key, value) {
  try {
    const store = area === 'session' ? globalThis.sessionStorage : globalThis.localStorage;
    if (store) {
      store.setItem(key, value);
      return;
    }
  } catch {
    // Fallback to in-memory map when storage is blocked
  }
  memoryStore[area].set(key, value);
}

function safeStorageRemove(area, key) {
  try {
    const store = area === 'session' ? globalThis.sessionStorage : globalThis.localStorage;
    if (store) {
      store.removeItem(key);
      return;
    }
  } catch {
    // Fallback to in-memory map
  }
  memoryStore[area].delete(key);
}

const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
]);

function sha256FallbackHex(bytes) {
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const h = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
  ]);
  const w = new Uint32Array(64);
  const rotr = (n, x) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(7, w[i - 15]) ^ rotr(18, w[i - 15]) ^ (w[i - 15] >>> 3);
      const s1 = rotr(17, w[i - 2]) ^ rotr(19, w[i - 2]) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (hh + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      hh = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h[0] = (h[0] + a) >>> 0;
    h[1] = (h[1] + b) >>> 0;
    h[2] = (h[2] + c) >>> 0;
    h[3] = (h[3] + d) >>> 0;
    h[4] = (h[4] + e) >>> 0;
    h[5] = (h[5] + f) >>> 0;
    h[6] = (h[6] + g) >>> 0;
    h[7] = (h[7] + hh) >>> 0;
  }

  return Array.from(h)
    .map((x) => x.toString(16).padStart(8, '0'))
    .join('');
}

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  if (globalThis.crypto?.subtle) {
    try {
      const hashBuffer = await globalThis.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(hashBuffer))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    } catch {
      // Fall back to pure-JS SHA-256 if subtle crypto is unavailable
    }
  }
  return sha256FallbackHex(data);
}

function generateId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function stripUndefined(obj) {
  const clean = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) clean[k] = v;
  }
  return clean;
}

function sortRecords(harvests, sales, expenses) {
  const cmpStrDesc = (a, b) => String(b ?? '').localeCompare(String(a ?? ''));
  return {
    harvest_logs: [...harvests].sort(
      (a, b) => (Number(b.year) || 0) - (Number(a.year) || 0) || cmpStrDesc(a.harvest_date, b.harvest_date)
    ),
    sales: [...sales].sort(
      (a, b) => cmpStrDesc(a.sale_date, b.sale_date) || cmpStrDesc(a.created_at, b.created_at)
    ),
    expenses: [...expenses].sort(
      (a, b) => cmpStrDesc(a.expense_date, b.expense_date) || cmpStrDesc(a.created_at, b.created_at)
    )
  };
}

function readLocalData() {
  const raw = safeStorageGet('local', LOCAL_DATA_KEY);
  if (!raw) {
    const initial = structuredClone(DEFAULT_LOCAL_DATA);
    safeStorageSet('local', LOCAL_DATA_KEY, JSON.stringify(initial));
    return initial;
  }
  try {
    const parsed = JSON.parse(raw);
    return {
      harvest_logs: Array.isArray(parsed.harvest_logs) ? parsed.harvest_logs : [],
      sales: Array.isArray(parsed.sales) ? parsed.sales : [],
      expenses: Array.isArray(parsed.expenses) ? parsed.expenses : []
    };
  } catch {
    const initial = structuredClone(DEFAULT_LOCAL_DATA);
    safeStorageSet('local', LOCAL_DATA_KEY, JSON.stringify(initial));
    return initial;
  }
}

function writeLocalData(data) {
  safeStorageSet('local', LOCAL_DATA_KEY, JSON.stringify(data));
}

export async function getSession() {
  if (isFirebaseConfigured()) {
    const { auth, authMod } = await getFirebaseContext();
    const user = await new Promise((resolve, reject) => {
      const unsubscribe = authMod.onAuthStateChanged(
        auth,
        (u) => {
          unsubscribe();
          resolve(u);
        },
        (err) => {
          unsubscribe();
          reject(err);
        }
      );
    });
    return user ? { mode: 'firebase', userEmail: user.email || 'Familie' } : null;
  }

  const authed = safeStorageGet('session', LOCAL_SESSION_KEY) === 'true';
  return authed ? { mode: 'local', userEmail: 'Lokal-Modus' } : null;
}

export async function signIn({ email, password }) {
  if (isFirebaseConfigured()) {
    const { auth, authMod } = await getFirebaseContext();
    const cred = await authMod.signInWithEmailAndPassword(auth, email, password);
    return { mode: 'firebase', userEmail: cred.user?.email || email };
  }

  const expectedHash = (SITE_CONFIG.localDemo?.passcodeSha256 || '').trim().toLowerCase();
  const actualHash = await sha256Hex((password || '').trim());
  if (!expectedHash || actualHash !== expectedHash) {
    throw new Error(t('portal.wrongPasscode'));
  }
  safeStorageSet('session', LOCAL_SESSION_KEY, 'true');
  return { mode: 'local', userEmail: 'Lokal-Modus' };
}

export async function signOut() {
  if (isFirebaseConfigured()) {
    const { auth, authMod } = await getFirebaseContext();
    await authMod.signOut(auth);
    return;
  }
  safeStorageRemove('session', LOCAL_SESSION_KEY);
}

export async function loadAllRecords() {
  if (isFirebaseConfigured()) {
    const { db, fsMod } = await getFirebaseContext();
    const [harvestSnap, salesSnap, expensesSnap] = await Promise.all([
      fsMod.getDocs(fsMod.collection(db, 'harvest_logs')),
      fsMod.getDocs(fsMod.collection(db, 'sales')),
      fsMod.getDocs(fsMod.collection(db, 'expenses'))
    ]);

    const mapSnap = (snap) => snap.docs.map((d) => ({ ...d.data(), id: d.id }));
    return sortRecords(mapSnap(harvestSnap), mapSnap(salesSnap), mapSnap(expensesSnap));
  }

  return readLocalData();
}

export async function upsertRecord(table, payload) {
  if (!['harvest_logs', 'sales', 'expenses'].includes(table)) {
    throw new Error(t('portal.unknownTable', { table }));
  }

  if (isFirebaseConfigured()) {
    const { db, fsMod } = await getFirebaseContext();
    const { id, ...rest } = payload;
    const fields = stripUndefined(rest);

    if (id) {
      const docRef = fsMod.doc(db, table, String(id));
      await fsMod.setDoc(docRef, fields, { merge: true });
      return { id: String(id), ...fields };
    }

    fields.created_at = fields.created_at || new Date().toISOString();
    const createdRef = await fsMod.addDoc(fsMod.collection(db, table), fields);
    return { id: createdRef.id, ...fields };
  }

  const db = readLocalData();
  const nowIso = new Date().toISOString();
  if (payload.id) {
    const idx = db[table].findIndex((item) => item.id === payload.id);
    const updated = { ...(idx >= 0 ? db[table][idx] : {}), ...payload };
    if (idx >= 0) {
      db[table][idx] = updated;
    } else {
      db[table].unshift(updated);
    }
    writeLocalData(db);
    return updated;
  }

  const created = { ...payload, id: generateId(), created_at: nowIso };
  db[table].unshift(created);
  writeLocalData(db);
  return created;
}

export async function deleteRecord(table, id) {
  if (!['harvest_logs', 'sales', 'expenses'].includes(table)) {
    throw new Error(t('portal.unknownTable', { table }));
  }

  if (isFirebaseConfigured()) {
    const { db, fsMod } = await getFirebaseContext();
    await fsMod.deleteDoc(fsMod.doc(db, table, String(id)));
    return;
  }

  const db = readLocalData();
  db[table] = db[table].filter((item) => item.id !== id);
  writeLocalData(db);
}

export async function importBackupBundle(bundle, { replace = false } = {}) {
  const validHarvests = Array.isArray(bundle?.harvest_logs) ? bundle.harvest_logs : [];
  const validSales = Array.isArray(bundle?.sales) ? bundle.sales : [];
  const validExpenses = Array.isArray(bundle?.expenses) ? bundle.expenses : [];

  if (isFirebaseConfigured()) {
    const { db, fsMod } = await getFirebaseContext();

    if (replace) {
      const snaps = await Promise.all([
        fsMod.getDocs(fsMod.collection(db, 'harvest_logs')),
        fsMod.getDocs(fsMod.collection(db, 'sales')),
        fsMod.getDocs(fsMod.collection(db, 'expenses'))
      ]);
      const deletions = [];
      for (const snap of snaps) {
        for (const d of snap.docs) {
          deletions.push(fsMod.deleteDoc(d.ref));
        }
      }
      await Promise.all(deletions);
    }

    const writeRows = async (table, rows) => {
      const writes = rows.map((row) => {
        const { id, ...rest } = row;
        const fields = stripUndefined(rest);
        fields.created_at = fields.created_at || new Date().toISOString();
        const docId = id ? String(id).trim() : '';
        if (docId && !docId.includes('/')) {
          return fsMod.setDoc(fsMod.doc(db, table, docId), fields, { merge: true });
        }
        return fsMod.addDoc(fsMod.collection(db, table), fields);
      });
      await Promise.all(writes);
    };

    await Promise.all([
      writeRows('harvest_logs', validHarvests),
      writeRows('sales', validSales),
      writeRows('expenses', validExpenses)
    ]);
    return;
  }

  if (replace) {
    writeLocalData({
      harvest_logs: validHarvests,
      sales: validSales,
      expenses: validExpenses
    });
    return;
  }

  const current = readLocalData();
  const mergeById = (existing, incoming) => {
    const map = new Map(existing.map((r) => [r.id, r]));
    for (const row of incoming) {
      const id = row.id || generateId();
      map.set(id, { ...row, id });
    }
    return Array.from(map.values());
  };

  writeLocalData({
    harvest_logs: mergeById(current.harvest_logs, validHarvests),
    sales: mergeById(current.sales, validSales),
    expenses: mergeById(current.expenses, validExpenses)
  });
}
