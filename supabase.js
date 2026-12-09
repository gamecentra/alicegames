
const SUPABASE_URL = "https://gaalgvvocpagxbgrdcjp.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_27aQJuKpZVLS6vcpg__SNQ_ym_3TTdh";

let supabaseClient = null;

if (window.supabase) {
  supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
  );
} else {
  console.error("Library Supabase belum dimuat!");
}
