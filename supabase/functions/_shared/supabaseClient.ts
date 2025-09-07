import type { SupportedStorage } from 'https://esm.sh/@supabase/supabase-js@2';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// Create a Supabase client with the Auth context of the logged in user.
const getSupabaseClient = (req: Request) => {
  const supabaseClient = createClient(
    // Supabase API URL - env var exported by default.
    Deno.env.get('SUPABASE_URL') ?? '',
    // Supabase API ANON KEY - env var exported by default.
    Deno.env.get('SUPABASE_ANON_KEY') ?? '',
    // Create client with Auth context of the user that called the function.
    // This way your row-level-security (RLS) policies are applied.
    {
      auth: { storage: inMemoryStorageProvider() },
      ...(req && {
        global: {
          headers: { Authorization: req.headers.get('Authorization')! },
        },
      }),
    },
  );
  return supabaseClient;
};

function inMemoryStorageProvider(): SupportedStorage {
  const items = new Map();
  return {
    getItem: (key: string) => items.get(key),
    setItem: (key: string, value: string) => {
      items.set(key, value);
    },
    removeItem: (key: string) => {
      items.delete(key);
    },
  } as SupportedStorage;
}
export const getAuthUser = async (req: Request) => {
  const supabaseClient = _internals.getSupabaseClient(req);
  // Now we can get the session or user object
  const result = await supabaseClient.auth.getUser();
  const {
    data: { user },
  } = result;
  if (!user) {
    throw new Error('No user found');
  }
  return user;
};
export async function getRequestUser(req: Request) {
  const currentUser = await _internals.getAuthUser(req);
  if (!currentUser) {
    throw new Error('No user id found');
  }
  return currentUser.id;
}

export async function getAuthUserId(req: Request) {
  const id = await _internals.getRequestUser(req);
  if (!id) {
    throw new Error('No user id found');
  }
  return id;
}

// for testing purpose
export const _internals = { getSupabaseClient, getAuthUser, getRequestUser };
