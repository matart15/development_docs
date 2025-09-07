import { getSupabaseAdmin } from './supabaseAdmin.ts';

export type RateLimitConfig = {
  requestsPerMinute: number;
  keyPrefix: string;
};

export async function checkAndIncrementRateLimit(
  userId: string,
  config: RateLimitConfig,
  adminClient?: ReturnType<typeof getSupabaseAdmin>,
): Promise<boolean> {
  const admin = adminClient || getSupabaseAdmin();
  const bucket = new Date();
  bucket.setSeconds(0, 0);
  const key = `${config.keyPrefix}:${userId}:${bucket.toISOString()}`;

  const { data: existing, error: getErr } = await admin
    .from('app_settings')
    .select('id, value')
    .eq('key', key)
    .maybeSingle();

  if (getErr) {
    throw getErr;
  }

  const currentCount = existing?.value?.count ?? 0;
  if (currentCount >= config.requestsPerMinute) {
    return false;
  }

  const newValue = { count: currentCount + 1 };
  if (existing) {
    const { error: updErr } = await admin
      .from('app_settings')
      .update({ value: newValue })
      .eq('id', existing.id);
    if (updErr) {
      throw updErr;
    }
  } else {
    const { error: insErr } = await admin
      .from('app_settings')
      .insert({ key, value: newValue });
    if (insErr) {
      throw insErr;
    }
  }

  return true;
}

// for testing purpose
export const _internals = { checkAndIncrementRateLimit };
