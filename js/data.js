/* ============================================
   KO ZNA ZNA - data.js
   Postavke igre, rangovi, kategorije s titulama
   i lokalna pitanja (rezerva za Supabase).
   Samo podaci, bez logike igre.
   ============================================ */

/* ---------- POSTAVKE IGRE ---------- */
const BROJ_PITANJA_DAILY = 10;        // broj pitanja u dnevnom izazovu
const PITANJA_PO_TEZINI = 5;          // 3 težine x 5 = 15 pitanja po rundi
const BROJ_ZIVOTA = 3;
const VRIJEME_PO_PITANJU = 30;        // sekunde
const POENI_PO_TEZINI = { 1: 100, 2: 200, 3: 400 };

/* ---------- RANGOVI (po ukupnim poenima) ---------- */
const RANGOVI = [
  { naziv: "Početnik",     prag: 0 },
  { naziv: "Učenik",       prag: 1500 },
  { naziv: "Znatiželjnik", prag: 5000 },
  { naziv: "Poznavalac",   prag: 12000 },
  { naziv: "Stručnjak",    prag: 25000 },
  { naziv: "Majstor",      prag: 45000 },
  { naziv: "Profesor",     prag: 75000 },
  { naziv: "Legenda",      prag: 120000 }
];

/* ---------- KATEGORIJE I TITULE ---------- */
const KATEGORIJE = [
  {
    id: "geografija",
    naziv: "Geografija",
    ikona: "🌍",
    ljestvice: [
      { nivo: 1, titula: "Putnik",    prag: 2000,  opis: "Poznaješ glavne gradove i rijeke." },
      { nivo: 2, titula: "Kartograf", prag: 6000, opis: "Snalaziš se na karti bolje od GPS-a." },
      { nivo: 3, titula: "Geograf",   prag: 15000, opis: "Svijet ti nema tajni." }
    ]
  },
  {
    id: "historija",
    naziv: "Historija",
    ikona: "🏛️",
    ljestvice: [
      { nivo: 1, titula: "Čitač kronika", prag: 2000,  opis: "Znaš najvažnije datume i ličnosti." },
      { nivo: 2, titula: "Arhivist",      prag: 6000, opis: "Prošlost ti je otvorena knjiga." },
      { nivo: 3, titula: "Historičar",    prag: 15000, opis: "Povijest pamtiš bolje od udžbenika." }
    ]
  },
  {
    id: "nauka",
    naziv: "Nauka",
    ikona: "🔬",
    ljestvice: [
      { nivo: 1, titula: "Laborant",   prag: 2000,  opis: "Snalaziš se u osnovama nauke." },
      { nivo: 2, titula: "Istraživač", prag: 6000, opis: "Postavljaš prava pitanja i znaš odgovore." },
      { nivo: 3, titula: "Naučnik",    prag: 15000, opis: "Laboratorij ti je drugi dom." }
    ]
  },
  {
    id: "bih",
    naziv: "Bosna i Hercegovina",
    ikona: "🌉",
    ljestvice: [
      { nivo: 1, titula: "Domaćin",       prag: 2000,  opis: "Znaš gradove, rijeke i običaje svoje zemlje." },
      { nivo: 2, titula: "Kroničar",      prag: 6000, opis: "Pamtiš priče i ličnosti iz bosanske prošlosti." },
      { nivo: 3, titula: "Čuvar baštine", prag: 15000, opis: "Bosnu poznaješ do posljednjeg kamena." }
    ]
  },
  {
    id: "sport",
    naziv: "Sport",
    ikona: "⚽",
    ljestvice: [
      { nivo: 1, titula: "Rekreativac", prag: 2000,  opis: "Pratiš sport i znaš osnovna pravila." },
      { nivo: 2, titula: "Takmičar",    prag: 6000, opis: "Pamtiš rezultate, rekorde i velike turnire." },
      { nivo: 3, titula: "Šampion",     prag: 15000, opis: "Sportsku historiju znaš napamet." }
    ]
  },
  {
    id: "kultura",
    naziv: "Kultura i umjetnost",
    ikona: "🎭",
    ljestvice: [
      { nivo: 1, titula: "Ljubitelj", prag: 2000,  opis: "Znaš poznata djela, pisce i slikare." },
      { nivo: 2, titula: "Kritičar",  prag: 6000, opis: "Razlikuješ stilove, pokrete i autore." },
      { nivo: 3, titula: "Mecena",    prag: 15000, opis: "Umjetnost ti je druga priroda." }
    ]
  }
  // Nova kategorija: dodaj objekat ovdje + pitanja sa istim "kategorija" id-em.
];

/* ---------- LOKALNA PITANJA ----------
   Glavni izvor pitanja je Supabase. Ovaj niz se koristi samo
   kao rezerva ako Supabase nije dostupan.
   Kategorije "bih", "sport" i "kultura" su samo u Supabaseu, pa se u rezervi ne nude.
   tezina: 1 (lako), 2 (srednje), 3 (teško)
   tacan: indeks tačnog odgovora u nizu "odgovori" (počinje od 0)
   Za svaku kategoriju treba najmanje 6 pitanja po težini
   (5 se koristi, 1 je rezerva za džoker "Preskoči"). */
const PITANJA = [

  /* ===== GEOGRAFIJA ===== */
  // Težina 1
  { id: "g1",  kategorija: "geografija", tezina: 1, pitanje: "Koji je glavni grad Bosne i Hercegovine?", odgovori: ["Mostar", "Sarajevo", "Banja Luka", "Tuzla"], tacan: 1 },
  { id: "g2",  kategorija: "geografija", tezina: 1, pitanje: "Koji je najveći kontinent na svijetu?", odgovori: ["Afrika", "Sjeverna Amerika", "Azija", "Evropa"], tacan: 2 },
  { id: "g3",  kategorija: "geografija", tezina: 1, pitanje: "Koja rijeka protiče kroz Mostar?", odgovori: ["Neretva", "Bosna", "Drina", "Una"], tacan: 0 },
  { id: "g4",  kategorija: "geografija", tezina: 1, pitanje: "Koji je glavni grad Francuske?", odgovori: ["Lion", "Pariz", "Marseille", "Nica"], tacan: 1 },
  { id: "g5",  kategorija: "geografija", tezina: 1, pitanje: "Koji je najveći okean na svijetu?", odgovori: ["Atlantski", "Indijski", "Arktički", "Tihi"], tacan: 3 },
  { id: "g6",  kategorija: "geografija", tezina: 1, pitanje: "Koliko kontinenata ima na Zemlji?", odgovori: ["5", "6", "7", "8"], tacan: 2 },
  // Težina 2
  { id: "g7",  kategorija: "geografija", tezina: 2, pitanje: "Koji je najviši vrh u Bosni i Hercegovini?", odgovori: ["Bjelašnica", "Maglić", "Vranica", "Treskavica"], tacan: 1 },
  { id: "g8",  kategorija: "geografija", tezina: 2, pitanje: "Koji je glavni grad Australije?", odgovori: ["Sydney", "Melbourne", "Canberra", "Perth"], tacan: 2 },
  { id: "g9",  kategorija: "geografija", tezina: 2, pitanje: "Koja je najduža rijeka u Evropi?", odgovori: ["Dunav", "Rajna", "Volga", "Dnjepar"], tacan: 2 },
  { id: "g10", kategorija: "geografija", tezina: 2, pitanje: "Kroz koji grad protiče rijeka Vrbas?", odgovori: ["Zenica", "Banja Luka", "Bihać", "Brčko"], tacan: 1 },
  { id: "g11", kategorija: "geografija", tezina: 2, pitanje: "Koji je glavni grad Kanade?", odgovori: ["Ottawa", "Toronto", "Vancouver", "Montreal"], tacan: 0 },
  { id: "g12", kategorija: "geografija", tezina: 2, pitanje: "Koja je najmanja država na svijetu po površini?", odgovori: ["Monako", "San Marino", "Lihtenštajn", "Vatikan"], tacan: 3 },
  // Težina 3
  { id: "g13", kategorija: "geografija", tezina: 3, pitanje: "Koji je glavni grad Kazahstana?", odgovori: ["Astana", "Almati", "Taškent", "Biškek"], tacan: 0 },
  { id: "g14", kategorija: "geografija", tezina: 3, pitanje: "Koje je najdublje jezero na svijetu?", odgovori: ["Tanganjika", "Bajkalsko", "Viktorijino", "Gornje jezero"], tacan: 1 },
  { id: "g15", kategorija: "geografija", tezina: 3, pitanje: "Koji je glavni grad Etiopije?", odgovori: ["Nairobi", "Kampala", "Adis Abeba", "Kartum"], tacan: 2 },
  { id: "g16", kategorija: "geografija", tezina: 3, pitanje: "Koji je najveći otok na svijetu?", odgovori: ["Madagaskar", "Borneo", "Nova Gvineja", "Grenland"], tacan: 3 },
  { id: "g17", kategorija: "geografija", tezina: 3, pitanje: "Koji tjesnac razdvaja Evropu i Afriku na zapadu Mediterana?", odgovori: ["Bosfor", "Mesinski", "Otrantski", "Gibraltarski"], tacan: 3 },
  { id: "g18", kategorija: "geografija", tezina: 3, pitanje: "Koja je najviša planina Afrike?", odgovori: ["Mount Kenija", "Kilimandžaro", "Atlas", "Ruvenzori"], tacan: 1 },

  /* ===== HISTORIJA ===== */
  // Težina 1
  { id: "h1",  kategorija: "historija", tezina: 1, pitanje: "Koje je godine počeo Drugi svjetski rat?", odgovori: ["1914", "1939", "1945", "1929"], tacan: 1 },
  { id: "h2",  kategorija: "historija", tezina: 1, pitanje: "Ko je bio prvi predsjednik Sjedinjenih Američkih Država?", odgovori: ["Abraham Lincoln", "Thomas Jefferson", "George Washington", "John Adams"], tacan: 2 },
  { id: "h3",  kategorija: "historija", tezina: 1, pitanje: "U kojoj se državi nalaze čuvene piramide u Gizi?", odgovori: ["Irak", "Egipat", "Meksiko", "Sudan"], tacan: 1 },
  { id: "h4",  kategorija: "historija", tezina: 1, pitanje: "Koje je godine potonuo Titanic?", odgovori: ["1912", "1905", "1920", "1898"], tacan: 0 },
  { id: "h5",  kategorija: "historija", tezina: 1, pitanje: "Ko je bio prvi čovjek koji je kročio na Mjesec?", odgovori: ["Buzz Aldrin", "Jurij Gagarin", "Neil Armstrong", "Michael Collins"], tacan: 2 },
  { id: "h6",  kategorija: "historija", tezina: 1, pitanje: "U kojem se gradu nalazi Koloseum?", odgovori: ["Atina", "Rim", "Napulj", "Firenca"], tacan: 1 },
  // Težina 2
  { id: "h7",  kategorija: "historija", tezina: 2, pitanje: "Koje je godine pao Berlinski zid?", odgovori: ["1961", "1989", "1991", "1979"], tacan: 1 },
  { id: "h8",  kategorija: "historija", tezina: 2, pitanje: "Ko je 1492. godine otplovio preko Atlantika i stigao na Karibe?", odgovori: ["Vasco da Gama", "Ferdinand Magellan", "Kristofor Kolumbo", "Marko Polo"], tacan: 2 },
  { id: "h9",  kategorija: "historija", tezina: 2, pitanje: "Koje je godine počela Francuska revolucija?", odgovori: ["1789", "1799", "1776", "1815"], tacan: 0 },
  { id: "h10", kategorija: "historija", tezina: 2, pitanje: "Ko se 1804. godine proglasio carem Francuske?", odgovori: ["Luj XVI", "Napoleon Bonaparte", "Šarl de Gol", "Robespjer"], tacan: 1 },
  { id: "h11", kategorija: "historija", tezina: 2, pitanje: "Koji je austrougarski prijestolonasljednik ubijen u Sarajevu 1914. godine?", odgovori: ["Franjo Josip", "Franc Ferdinand", "Karlo I", "Rudolf"], tacan: 1 },
  { id: "h12", kategorija: "historija", tezina: 2, pitanje: "Koji je starogrčki grad-država bio poznat po strogoj vojnoj disciplini?", odgovori: ["Atina", "Korint", "Sparta", "Teba"], tacan: 2 },
  // Težina 3
  { id: "h13", kategorija: "historija", tezina: 3, pitanje: "Koje je godine vođena Bitka na Kosovu?", odgovori: ["1389", "1453", "1241", "1526"], tacan: 0 },
  { id: "h14", kategorija: "historija", tezina: 3, pitanje: "Ko je bio prvi rimski car?", odgovori: ["Julije Cezar", "Oktavijan Avgust", "Neron", "Trajan"], tacan: 1 },
  { id: "h15", kategorija: "historija", tezina: 3, pitanje: "Kojim mirom je 1648. godine završen Tridesetogodišnji rat?", odgovori: ["Versajskim", "Utrehtskim", "Westfalskim", "Bečkim"], tacan: 2 },
  { id: "h16", kategorija: "historija", tezina: 3, pitanje: "Koje je godine potpisan Dejtonski mirovni sporazum?", odgovori: ["1992", "1994", "1995", "1996"], tacan: 2 },
  { id: "h17", kategorija: "historija", tezina: 3, pitanje: "Ko je 1453. godine osvojio Carigrad?", odgovori: ["Sulejman Veličanstveni", "Murat II", "Selim I", "Mehmed II Fatih"], tacan: 3 },
  { id: "h18", kategorija: "historija", tezina: 3, pitanje: "Ko je 1377. godine okrunjen za prvog bosanskog kralja?", odgovori: ["Stjepan Kotromanić", "Tvrtko I Kotromanić", "Stjepan Tomaš", "Ninoslav"], tacan: 1 },

  /* ===== NAUKA ===== */
  // Težina 1
  { id: "n1",  kategorija: "nauka", tezina: 1, pitanje: "Koja je hemijska formula vode?", odgovori: ["CO2", "H2O", "O2", "NaCl"], tacan: 1 },
  { id: "n2",  kategorija: "nauka", tezina: 1, pitanje: "Koja je planeta najbliža Suncu?", odgovori: ["Venera", "Zemlja", "Merkur", "Mars"], tacan: 2 },
  { id: "n3",  kategorija: "nauka", tezina: 1, pitanje: "Koliko nogu ima pauk?", odgovori: ["6", "8", "10", "12"], tacan: 1 },
  { id: "n4",  kategorija: "nauka", tezina: 1, pitanje: "Koji plin biljke upijaju iz zraka za fotosintezu?", odgovori: ["Kisik", "Ugljik-dioksid", "Dušik", "Vodik"], tacan: 1 },
  { id: "n5",  kategorija: "nauka", tezina: 1, pitanje: "Koji je najtvrđi prirodni materijal?", odgovori: ["Zlato", "Željezo", "Dijamant", "Kvarc"], tacan: 2 },
  { id: "n6",  kategorija: "nauka", tezina: 1, pitanje: "Koliko planeta ima u našem Sunčevom sistemu?", odgovori: ["7", "8", "9", "10"], tacan: 1 },
  // Težina 2
  { id: "n7",  kategorija: "nauka", tezina: 2, pitanje: "Koji je hemijski simbol za zlato?", odgovori: ["Ag", "Au", "Go", "Zl"], tacan: 1 },
  { id: "n8",  kategorija: "nauka", tezina: 2, pitanje: "Koja je najveća planeta Sunčevog sistema?", odgovori: ["Saturn", "Jupiter", "Neptun", "Uran"], tacan: 1 },
  { id: "n9",  kategorija: "nauka", tezina: 2, pitanje: "Otprilike kolika je brzina svjetlosti u vakuumu?", odgovori: ["300 km/s", "3.000 km/s", "300.000 km/s", "3.000.000 km/s"], tacan: 2 },
  { id: "n10", kategorija: "nauka", tezina: 2, pitanje: "Ko je autor teorije relativnosti?", odgovori: ["Isaac Newton", "Nikola Tesla", "Albert Einstein", "Niels Bohr"], tacan: 2 },
  { id: "n11", kategorija: "nauka", tezina: 2, pitanje: "Koji je najlakši hemijski element?", odgovori: ["Helij", "Vodik", "Litij", "Kisik"], tacan: 1 },
  { id: "n12", kategorija: "nauka", tezina: 2, pitanje: "Koje krvne ćelije prenose kisik kroz tijelo?", odgovori: ["Bijela krvna zrnca", "Trombociti", "Crvena krvna zrnca", "Plazma"], tacan: 2 },
  // Težina 3
  { id: "n13", kategorija: "nauka", tezina: 3, pitanje: "Koliki je atomski broj ugljika?", odgovori: ["4", "6", "8", "12"], tacan: 1 },
  { id: "n14", kategorija: "nauka", tezina: 3, pitanje: "Ko je otkrio penicilin?", odgovori: ["Louis Pasteur", "Alexander Fleming", "Marie Curie", "Robert Koch"], tacan: 1 },
  { id: "n15", kategorija: "nauka", tezina: 3, pitanje: "Koji je plin najzastupljeniji u Zemljinoj atmosferi?", odgovori: ["Kisik", "Argon", "Dušik", "Ugljik-dioksid"], tacan: 2 },
  { id: "n16", kategorija: "nauka", tezina: 3, pitanje: "Koliko hromosoma ima većina ljudskih tjelesnih ćelija?", odgovori: ["23", "44", "46", "48"], tacan: 2 },
  { id: "n17", kategorija: "nauka", tezina: 3, pitanje: "Koja je najbliža zvijezda Zemlji nakon Sunca?", odgovori: ["Sirijus", "Proxima Centauri", "Betelgeze", "Polaris"], tacan: 1 },
  { id: "n18", kategorija: "nauka", tezina: 3, pitanje: "Koji vitamin tijelo stvara pod djelovanjem sunčeve svjetlosti?", odgovori: ["Vitamin C", "Vitamin A", "Vitamin D", "Vitamin B12"], tacan: 2 }
];
