window.SUPABASE_URL = "https://gyqkjdohyqiuazdxvppb.supabase.co";
window.SUPABASE_KEY = "sb_publishable_OGNGGmYvrKHTe11_RjOJXw_Q8Q7z3AL";

if (window.supabase) {
    window.sb = window.supabase.createClient(
        window.SUPABASE_URL,
        window.SUPABASE_KEY
    );
}
