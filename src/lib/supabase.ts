import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  },
  global: {
    fetch: fetch.bind(globalThis)
  }
});

// Add error handling for auth state changes
supabase.auth.onAuthStateChange((event, session) => {
  if (event === 'SIGNED_IN') {
    console.log('Signed in:', session?.user?.email);
  } else if (event === 'SIGNED_OUT') {
    console.log('Signed out');
  } else if (event === 'USER_UPDATED') {
    console.log('User updated:', session?.user?.email);
  } else if (event === 'USER_DELETED') {
    console.log('User deleted');
  } else if (event === 'PASSWORD_RECOVERY') {
    console.log('Password recovery requested');
  }
});