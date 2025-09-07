// deno-lint-ignore-file no-explicit-any
import {
  assertEquals,
  assertRejects,
} from 'https://deno.land/std@0.224.0/assert/mod.ts';
import {
  checkAndIncrementRateLimit,
  type RateLimitConfig,
} from './rateLimit.ts';

type ExistingRow = { id: string; value: { count: number } };

type MockOptions = {
  existing?: ExistingRow | null;
  selectError?: Error | null;
  updateError?: Error | null;
  insertError?: Error | null;
};

type MockState = {
  lastUpdatePayload?: unknown;
  lastUpdateEq?: { col: string; val: unknown };
  lastInsertPayload?: unknown;
  selectCalls: { key: string }[];
};

type MockAdmin = {
  from: (table: string) => {
    select: (cols: string) => {
      eq: (col: string, val: string) => {
        maybeSingle: () => Promise<{ data: ExistingRow | null; error: Error | null }>;
      };
    };
    update: (payload: unknown) => {
      eq: (col: string, val: unknown) => Promise<{ error: Error | null }>;
    };
    insert: (payload: unknown) => Promise<{ error: Error | null }>;
  };
  _state: MockState;
};

function createMockAdmin(options: MockOptions): MockAdmin {
  const state: MockState = { selectCalls: [] };

  const tableApi = {
    select: (_cols: string) => ({
      eq: (_col: string, val: string) => ({
        maybeSingle: () => {
          state.selectCalls.push({ key: val });
          return Promise.resolve({
            data: options.existing ?? null,
            error: options.selectError ?? null,
          });
        },
      }),
    }),
    update: (payload: unknown) => ({
      eq: (col: string, val: unknown) => {
        state.lastUpdatePayload = payload;
        state.lastUpdateEq = { col, val };
        return Promise.resolve({ error: options.updateError ?? null });
      },
    }),
    insert: (payload: unknown) => {
      state.lastInsertPayload = payload;
      return Promise.resolve({ error: options.insertError ?? null });
    },
  } as const;

  const from = (_table: string) => tableApi;

  return { from, _state: state };
}

const config: RateLimitConfig = { requestsPerMinute: 3, keyPrefix: 'test' };

Deno.test('inserts when no existing record', async () => {
  const admin = createMockAdmin({ existing: null });
  const ok = await checkAndIncrementRateLimit('user-1', config, admin as any);
  assertEquals(ok, true);
  const inserted = admin._state.lastInsertPayload as {
    key: string;
    value: { count: number };
  };
  // should insert with count 1
  assertEquals(inserted.value.count, 1);
  // key shape includes prefix and user id
  const keyPartsOk = inserted.key.startsWith(`${config.keyPrefix}:user-1:`);
  assertEquals(keyPartsOk, true);
});

Deno.test('updates when under limit', async () => {
  const admin = createMockAdmin({ existing: { id: '1', value: { count: 2 } } });
  const ok = await checkAndIncrementRateLimit('user-2', config, admin as any);
  assertEquals(ok, true);
  assertEquals(admin._state.lastUpdatePayload, {
    value: { count: 3 },
  });
  assertEquals(admin._state.lastUpdateEq, { col: 'id', val: '1' });
});

Deno.test('returns false when at limit', async () => {
  const admin = createMockAdmin({ existing: { id: '1', value: { count: 3 } } });
  const ok = await checkAndIncrementRateLimit('user-3', config, admin as any);
  assertEquals(ok, false);
  assertEquals(admin._state.lastUpdatePayload, undefined);
  assertEquals(admin._state.lastInsertPayload, undefined);
});

Deno.test('throws on select error', async () => {
  const admin = createMockAdmin({ selectError: new Error('select error') });
  await assertRejects(() =>
    checkAndIncrementRateLimit('user-4', config, admin as any)
  );
});

Deno.test('throws on update error', async () => {
  const admin = createMockAdmin({
    existing: { id: '1', value: { count: 1 } },
    updateError: new Error('update error'),
  });
  await assertRejects(() =>
    checkAndIncrementRateLimit('user-5', config, admin as any)
  );
});

Deno.test('throws on insert error', async () => {
  const admin = createMockAdmin({
    existing: null,
    insertError: new Error('insert error'),
  });
  await assertRejects(() =>
    checkAndIncrementRateLimit('user-6', config, admin as any)
  );
});
