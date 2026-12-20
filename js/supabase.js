/* ============================================
   KO ZNA ZNA - supabase.js
   Veza sa Supabase bazom i učitavanje pitanja.
   Zahtijeva Supabase biblioteku u index.html.
   ============================================ */

// Publishable ključ smije biti u kodu. Pristup štiti Row Level Security u bazi.
const SUPABASE_URL = "https://iugcdycnyhedtucfdfow.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_v7MrU13XfU92bbXBeazppw_gGjoEXNT";

let supabaseKlijent = null;

// Pravi vezu sa Supabaseom (samo jednom) ili vraća null ako biblioteka nije učitana
function dohvatiKlijenta() {
  if (!supabaseKlijent && window.supabase) {
    supabaseKlijent = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  }
  return supabaseKlijent;
}

// Čita sva pitanja iz tabele "pitanja"
function dohvatiPitanjaSaSupabasea() {
  const klijent = dohvatiKlijenta();
  if (!klijent) {
    return Promise.reject(new Error("Supabase biblioteka nije učitana."));
  }
  return klijent
    .from("pitanja")
    .select("id, kategorija, tezina, pitanje, odgovori, tacan")
    .order("id")
    .then(({ data, error }) => {
      if (error) throw error;
      return data;
    });
}

// Pitanja za igru: sa Supabasea, a ako ne uspije, lokalni niz PITANJA
function ucitajPitanja() {
  return dohvatiPitanjaSaSupabasea()
    .then((pitanja) => {
      if (!pitanja || pitanja.length === 0) throw new Error("Tabela je prazna.");
      return pitanja;
    })
    .catch((greska) => {
      console.warn("Koristim lokalna pitanja:", greska.message);
      return PITANJA;
    });
}
