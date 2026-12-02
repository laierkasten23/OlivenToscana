import { SITE_CONFIG } from './config.js';

const LOCAL_DATA_KEY = 'oliven_toscana_portal_data_v1';
const LOCAL_SESSION_KEY = 'oliven_toscana_local_auth_v1';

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

let supabaseClient = null;

export function isSupabaseConfigured() {
  return Boolean(SITE_CONFIG.supabase?.url?.trim() && SITE_CONFIG.supabase?.anonKey?.trim());
}

async function getSupabaseClient() {
  if (!isSupabaseConfigured()) return null;
  if (supabaseClient) return supabaseClient;

  const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
  supabaseClient = createClient(SITE_CONFIG.supabase.url.trim(), SITE_CONFIG.supabase.anonKey.trim());
  return supabaseClient;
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
  if (isSupabaseConfigured()) {
    const client = await getSupabaseClient();
    const { data, error } = await client.auth.getSession();
    if (error) throw error;
    return data.session ? { mode: 'supabase', userEmail: data.session.user?.email || 'Familie' } : null;
  }

  const authed = safeStorageGet('session', LOCAL_SESSION_KEY) === 'true';
  return authed ? { mode: 'local', userEmail: 'Lokal-Modus' } : null;
}

export async function signIn({ email, password }) {
  if (isSupabaseConfigured()) {
    const client = await getSupabaseClient();
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return { mode: 'supabase', userEmail: data.user?.email || email };
  }

  const expectedHash = (SITE_CONFIG.localDemo?.passcodeSha256 || '').trim().toLowerCase();
  const actualHash = await sha256Hex((password || '').trim());
  if (!expectedHash || actualHash !== expectedHash) {
    throw new Error('Passwort stimmt nicht. Standard im Lokal-Modus ist "toscana2026".');
  }
  safeStorageSet('session', LOCAL_SESSION_KEY, 'true');
  return { mode: 'local', userEmail: 'Lokal-Modus' };
}

export async function signOut() {
  if (isSupabaseConfigured()) {
    const client = await getSupabaseClient();
    await client.auth.signOut();
    return;
  }
  safeStorageRemove('session', LOCAL_SESSION_KEY);
}

export async function loadAllRecords() {
  if (isSupabaseConfigured()) {
    const client = await getSupabaseClient();
    const [harvestRes, salesRes, expensesRes] = await Promise.all([
      client.from('harvest_logs').select('*').order('year', { ascending: false }).order('harvest_date', { ascending: false }),
      client.from('sales').select('*').order('sale_date', { ascending: false }).order('created_at', { ascending: false }),
      client.from('expenses').select('*').order('expense_date', { ascending: false }).order('created_at', { ascending: false })
    ]);

    if (harvestRes.error) throw harvestRes.error;
    if (salesRes.error) throw salesRes.error;
    if (expensesRes.error) throw expensesRes.error;

    return {
      harvest_logs: harvestRes.data || [],
      sales: salesRes.data || [],
      expenses: expensesRes.data || []
    };
  }

  return readLocalData();
}

export async function upsertRecord(table, payload) {
  if (!['harvest_logs', 'sales', 'expenses'].includes(table)) {
    throw new Error(`Unbekannte Tabelle: ${table}`);
  }

  if (isSupabaseConfigured()) {
    const client = await getSupabaseClient();
    const clean = { ...payload };
    if (!clean.id) delete clean.id;

    const { data, error } = clean.id
      ? await client.from(table).update(clean).eq('id', clean.id).select().single()
      : await client.from(table).insert(clean).select().single();

    if (error) throw error;
    return data;
  }

  const db = readLocalData();
  const nowIso = new Date().toISOString();
  if (payload.id) {
    const idx = db[table].findIndex((item) => item.id === payload.id);
    const updated = { ...db[table][idx], ...payload };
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
    throw new Error(`Unbekannte Tabelle: ${table}`);
  }

  if (isSupabaseConfigured()) {
    const client = await getSupabaseClient();
    const { error } = await client.from(table).delete().eq('id', id);
    if (error) throw error;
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

  if (isSupabaseConfigured()) {
    const client = await getSupabaseClient();
    const stripMeta = (row) => {
      const copy = { ...row };
      if (!replace || !copy.id || String(copy.id).startsWith('seed-') || String(copy.id).startsWith('id-')) {
        delete copy.id;
      }
      delete copy.created_at;
      return copy;
    };

    if (replace) {
      await Promise.all([
        client.from('harvest_logs').delete().neq('year', -1),
        client.from('sales').delete().neq('year', -1),
        client.from('expenses').delete().neq('year', -1)
      ]);
    }

    if (validHarvests.length) {
      const { error } = await client.from('harvest_logs').insert(validHarvests.map(stripMeta));
      if (error) throw error;
    }
    if (validSales.length) {
      const { error } = await client.from('sales').insert(validSales.map(stripMeta));
      if (error) throw error;
    }
    if (validExpenses.length) {
      const { error } = await client.from('expenses').insert(validExpenses.map(stripMeta));
      if (error) throw error;
    }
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
