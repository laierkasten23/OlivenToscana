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

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function generateId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function readLocalData() {
  const raw = localStorage.getItem(LOCAL_DATA_KEY);
  if (!raw) {
    const initial = structuredClone(DEFAULT_LOCAL_DATA);
    localStorage.setItem(LOCAL_DATA_KEY, JSON.stringify(initial));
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
    localStorage.setItem(LOCAL_DATA_KEY, JSON.stringify(initial));
    return initial;
  }
}

function writeLocalData(data) {
  localStorage.setItem(LOCAL_DATA_KEY, JSON.stringify(data));
}

export async function getSession() {
  if (isSupabaseConfigured()) {
    const client = await getSupabaseClient();
    const { data, error } = await client.auth.getSession();
    if (error) throw error;
    return data.session ? { mode: 'supabase', userEmail: data.session.user?.email || 'Familie' } : null;
  }

  const authed = sessionStorage.getItem(LOCAL_SESSION_KEY) === 'true';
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
  const actualHash = await sha256Hex(password || '');
  if (!expectedHash || actualHash !== expectedHash) {
    throw new Error('Passwort stimmt nicht. Standard im Lokal-Modus ist "toscana2026".');
  }
  sessionStorage.setItem(LOCAL_SESSION_KEY, 'true');
  return { mode: 'local', userEmail: 'Lokal-Modus' };
}

export async function signOut() {
  if (isSupabaseConfigured()) {
    const client = await getSupabaseClient();
    await client.auth.signOut();
    return;
  }
  sessionStorage.removeItem(LOCAL_SESSION_KEY);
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
