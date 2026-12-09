
const SUPABASE_URL = "https://gaalgvvocpagxbgrdcjp.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_27aQJuKpZVLS6vcpg__SNQ_ym_3TTdh";

let supabaseClient = null;

if (
  window.supabase &&
  SUPABASE_URL.startsWith("https://gaalgvvocpagxbgrdcjp.supabase.co") &&
  !SUPABASE_URL.includes("MASUKKAN_") &&
  !SUPABASE_ANON_KEY.includes("sb_publishable_27aQJuKpZVLS6vcpg__SNQ_ym_3TTdh")
) {
  supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
  );
}
