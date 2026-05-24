import { db } from './db';
import { supabase, isSupabaseConfigured } from './supabase';

export async function syncToSupabase(userId) {
  if (!isSupabaseConfigured() || !supabase || !userId) return;

  try {
    const queue = await db.syncQueue.where('synced').equals(0).toArray().catch(() => []);
    for (const item of queue) {
      if (item.action === 'upsert') {
        await supabase.from(item.table).upsert({ ...item.data, user_id: userId });
      } else if (item.action === 'delete') {
        await supabase.from(item.table).delete().eq('id', item.recordId);
      }
    }
    await db.syncQueue.clear();
  } catch (err) {
    console.warn('Sync failed:', err);
  }
}

export async function addToSyncQueue(table, action, data, recordId = null) {
  await db.syncQueue.add({ table, action, data, recordId, createdAt: new Date().toISOString(), synced: 0 });
}

export function setupOnlineListener(userId) {
  window.addEventListener('online', () => syncToSupabase(userId));
}
