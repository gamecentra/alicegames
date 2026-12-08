
const SUPABASE_URL = "MASUKKAN_SUPABASE_PROJECT_URL";
const SUPABASE_ANON_KEY = "MASUKKAN_SUPABASE_ANON_KEY";

let supabaseClient = null;

if (
  window.supabase &&
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("MASUKKAN_") &&
  !SUPABASE_ANON_KEY.includes("MASUKKAN_")
) {
  supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
  );
}
