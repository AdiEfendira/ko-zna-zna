/* ============================================
   KO ZNA ZNA - app.js
   Logika igre. Podaci su u data.js, a pitanja
   se učitavaju preko supabase.js.

   1. Pomoćne funkcije   2. Pohrana (localStorage)
   3. Profil, rang, titule   4. Ekrani
   5. Izbor kategorije   6. Tok igre
   7. Pomoći   8. Kraj igre   9. Profil ekran   10. Pokretanje
   ============================================ */
"use strict";

/* ---------- 1. POMOĆNE FUNKCIJE ---------- */
// Skraćenica za document.getElementById
const $ = (id) => document.getElementById(id);

// Vraća nasumično promiješanu kopiju niza
function promijesaj(niz) {
  const kopija = [...niz];
  for (let i = kopija.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopija[i], kopija[j]] = [kopija[j], kopija[i]];
  }
  return kopija;
}

// 1500 postaje "1.500"
function formatBroj(n) {
  return n.toLocaleString("bs-BA");
}

// Pravi HTML element s tekstom i klasom
function napraviElement(tag, tekst, klasa) {
  const el = document.createElement(tag);
  if (tekst !== undefined) el.textContent = tekst;
  if (klasa) el.className = klasa;
  return el;
}

const SLOVA = ["A", "B", "C", "D"];

// Vraća današnji datum u formatu "YYYY-MM-DD"
function danasnjiDatum() {
  const sada = new Date();
  const g = sada.getFullYear();
  const m = String(sada.getMonth() + 1).padStart(2, "0");
  const d = String(sada.getDate()).padStart(2, "0");
  return g + "-" + m + "-" + d;
}

// Jednostavan deterministički generator brojeva na osnovu teksta (datuma)
function napraviGenerator(sjemeTekst) {
  let sjeme = 0;
  for (let i = 0; i < sjemeTekst.length; i++) {
    sjeme = (sjeme * 31 + sjemeTekst.charCodeAt(i)) >>> 0;
  }
  return function () {
    sjeme = (sjeme * 1664525 + 1013904223) >>> 0;
    return sjeme / 4294967296;
  };
}

// Miješa kopiju niza koristeći zadani generator (da svi dobiju isti redoslijed)
function promijesajSaGeneratorom(niz, sljedeciBroj) {
  const kopija = [...niz];
  for (let i = kopija.length - 1; i > 0; i--) {
    const j = Math.floor(sljedeciBroj() * (i + 1));
    [kopija[i], kopija[j]] = [kopija[j], kopija[i]];
  }
  return kopija;
}

/* ---------- 2. POHRANA ---------- */
const KLJUC_PROFILI = "kzz_profili";
const KLJUC_REZULTATI = "kzz_rezultati";
const KLJUC_ZADNJI = "kzz_zadnji";

// Čita vrijednost iz localStorage-a, ili vraća zadanu ako je nema
function ucitaj(kljuc, zadano) {
  try {
    const sirovo = localStorage.getItem(kljuc);
    return sirovo ? JSON.parse(sirovo) : zadano;
  } catch (e) {
    return zadano;
  }
}

// Sprema vrijednost u localStorage (kao JSON)
function spremi(kljuc, vrijednost) {
  try {
    localStorage.setItem(kljuc, JSON.stringify(vrijednost));
  } catch (e) {
    /* pohrana nedostupna, igra radi dalje bez spremanja */
  }
}

/* ---------- 3. PROFIL, RANG, TITULE ---------- */
// Nadimak malim slovima, pa su "Amar" i "amar" isti profil
function kljucNadimka(nadimak) {
  return nadimak.trim().toLowerCase();
}

// Prazan profil za novog igrača
function noviProfil(nadimak) {
  const kategorije = {};
  KATEGORIJE.forEach((k) => (kategorije[k.id] = { poeni: 0, nivo: 0 }));
  return { nadimak: nadimak, ukupniPoeni: 0, kategorije: kategorije, dostignuca: [], 
zadnjiDaily: "" };
}

// Vraća spremljeni profil ili null
function postojiProfil(nadimak) {
  const svi = ucitaj(KLJUC_PROFILI, {});
  return svi[kljucNadimka(nadimak)] || null;
}

// Postojeći ili novi profil, dopunjen novim kategorijama
function dohvatiProfil(nadimak) {
  const profil = postojiProfil(nadimak) || noviProfil(nadimak);
  // ako je dodana nova kategorija nakon kreiranja profila
  KATEGORIJE.forEach((k) => {
    if (!profil.kategorije[k.id]) profil.kategorije[k.id] = { poeni: 0, nivo: 0 };
  });
    if (profil.zadnjiDaily === undefined) profil.zadnjiDaily = "";
  return profil;
}

// Sprema profil i pamti nadimak kao zadnjeg igrača
function spremiProfil(profil) {
  const svi = ucitaj(KLJUC_PROFILI, {});
  svi[kljucNadimka(profil.nadimak)] = profil;
  spremi(KLJUC_PROFILI, svi);
  spremi(KLJUC_ZADNJI, profil.nadimak);
}

// Najviši rang čiji je prag dostignut
function dohvatiRang(poeni) {
  let rang = RANGOVI[0];
  RANGOVI.forEach((r) => {
    if (poeni >= r.prag) rang = r;
  });
  return rang;
}

// Kategorija po id-u
function dohvatiKategoriju(id) {
  return KATEGORIJE.find((k) => k.id === id);
}

// Broj dostignutih ljestvica u kategoriji (0 do 3)
function izracunajNivo(kategorija, poeni) {
  let nivo = 0;
  kategorija.ljestvice.forEach((l) => {
    if (poeni >= l.prag) nivo = l.nivo;
  });
  return nivo;
}

// Naziv titule za dati nivo
function titulaNivoa(kategorija, nivo) {
  return nivo === 0 ? "Bez titule" : kategorija.ljestvice[nivo - 1].titula;
}

// Poruka: koliko poena fali do sljedeće titule
function tekstSljedeceTitule(kategorija, poeni) {
  const nivo = izracunajNivo(kategorija, poeni);
  if (nivo >= kategorija.ljestvice.length) {
    return "Najviša titula dostignuta!";
  }
  const sljedeca = kategorija.ljestvice[nivo];
  return "Još " + formatBroj(sljedeca.prag - poeni) + " poena do titule " + sljedeca.titula;
}

/* ---------- 4. EKRANI ---------- */
const EKRANI = ["ekran-pocetni", "ekran-kategorije", "ekran-igra", "ekran-rezultat", "ekran-ranglista"];

// Prikazuje jedan ekran, a ostale sakriva
function prikaziEkran(id) {
  EKRANI.forEach((e) => ($(e).hidden = e !== id));
  window.scrollTo(0, 0);
}

let igrac = null; // trenutni profil

// Ispisuje rang i poene igrača čiji je nadimak upisan
function osvjeziPocetniRang() {
  const nadimak = $("unos-nadimka").value.trim();
  if (!nadimak) {
    $("pocetni-rang").textContent = "Rang: Početnik | Poeni: 0";
    return;
  }
  const profil = postojiProfil(nadimak);
  if (profil) {
    $("pocetni-rang").textContent =
      "Dobro došao nazad, " + profil.nadimak + "! Rang: " +
      dohvatiRang(profil.ukupniPoeni).naziv + " | Poeni: " + formatBroj(profil.ukupniPoeni);
  } else {
    $("pocetni-rang").textContent = "Novi igrač | Rang: Početnik | Poeni: 0";
  }
}

/* ---------- 5. IZBOR KATEGORIJE ---------- */
// Gradi kartice kategorija iz data.js i otvara ekran izbora
function prikaziKategorije() {
    const odigranoDanas = igrac.zadnjiDaily === danasnjiDatum();
  $("dugme-daily-izazov").disabled = odigranoDanas || aktivnaPitanja.length < BROJ_PITANJA_DAILY;
  $("daily-status").textContent = odigranoDanas
    ? "Odigrano danas — vrati se sutra za novi izazov!"
    : BROJ_PITANJA_DAILY + " pitanja — ista za sve igrače danas!";

  const lista = $("lista-kategorija");
  lista.replaceChildren();

  // nudi se samo kategorija koja ima dovoljno pitanja
  KATEGORIJE.filter((kat) => imaDovoljnoPitanja(kat.id)).forEach((kat) => {
    const poeni = igrac.kategorije[kat.id].poeni;
    const nivo = izracunajNivo(kat, poeni);

    const kartica = napraviElement("div", undefined, "kategorija-kartica");
    kartica.tabIndex = 0;
    kartica.setAttribute("role", "button");
    kartica.appendChild(napraviElement("h3", kat.ikona + " " + kat.naziv));
    kartica.appendChild(napraviElement("p", "Titula: " + titulaNivoa(kat, nivo)));
    kartica.appendChild(napraviElement("p", tekstSljedeceTitule(kat, poeni)));

    kartica.addEventListener("click", () => pokreniIgru(kat.id));
    kartica.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        pokreniIgru(kat.id);
      }
    });
    lista.appendChild(kartica);
  });

  prikaziEkran("ekran-kategorije");
}

/* ---------- 6. TOK IGRE ---------- */
// pitanja koja igra koristi: lokalna dok ne stignu ona sa Supabasea
let aktivnaPitanja = PITANJA;
let stanje = null;
let tajmerId = null;

// Provjerava ima li kategorija dovoljno pitanja u svakoj težini za cijelu rundu
function imaDovoljnoPitanja(katId) {
  return [1, 2, 3].every(
    (tezina) =>
      aktivnaPitanja.filter((p) => p.kategorija === katId && p.tezina === tezina).length >=
      PITANJA_PO_TEZINI
  );
}

// Po 5 nasumičnih pitanja za svaku težinu, ostala su rezerva za "Preskoči"
function odaberiPitanja(katId) {
  const glavna = [];
  const rezerva = {};
  [1, 2, 3].forEach((tezina) => {
    const mjesaviti = promijesaj(
      aktivnaPitanja.filter((p) => p.kategorija === katId && p.tezina === tezina)
    );
    glavna.push(...mjesaviti.slice(0, PITANJA_PO_TEZINI));
    rezerva[tezina] = mjesaviti.slice(PITANJA_PO_TEZINI);
  });
  return { glavna, rezerva };
}

// Priprema novu rundu i prikazuje prvo pitanje
function pokreniIgru(katId) {
  if (!imaDovoljnoPitanja(katId)) return;
  const kategorija = dohvatiKategoriju(katId);
  const { glavna, rezerva } = odaberiPitanja(katId);

  stanje = {
    kategorija: kategorija,
    pitanja: glavna,
    rezerva: rezerva,
    indeks: 0,
    poeni: 0,
    zivoti: BROJ_ZIVOTA,
    serija: 0,
    najduzaSerija: 0,
    tacnih: 0,
    pomoci: { petdeset: false, publika: false, prijatelj: false, preskoci: false },
    zakljucano: false,
    preostalo: VRIJEME_PO_PITANJU,
    opcije: [],
    zavrseno: false,
    krajRunde: false
  };

  prikaziEkran("ekran-igra");
  prikaziPitanje();
}

// Bira ista pitanja za sve igrače na osnovu današnjeg datuma
function odaberiDailyPitanja() {
  const generator = napraviGenerator("kzz-" + danasnjiDatum());
  const promijesana = promijesajSaGeneratorom(aktivnaPitanja, generator);
  const izabrana = promijesana.slice(0, BROJ_PITANJA_DAILY);
  return izabrana.sort((a, b) => a.tezina - b.tezina);
}

// Pokreće dnevni izazov (jednom dnevno po profilu)
function pokreniDailyIzazov() {
  if (!igrac || igrac.zadnjiDaily === danasnjiDatum()) return;
  if (aktivnaPitanja.length < BROJ_PITANJA_DAILY) return;

  stanje = {
    jeDaily: true,
    kategorija: { id: "daily", naziv: "Daily izazov", ikona: "📅", ljestvice: [] },
    pitanja: odaberiDailyPitanja(),
    rezerva: { 1: [], 2: [], 3: [] },
    indeks: 0,
    poeni: 0,
    zivoti: BROJ_ZIVOTA,
    serija: 0,
    najduzaSerija: 0,
    tacnih: 0,
    pomoci: { petdeset: false, publika: false, prijatelj: false, preskoci: true },
    zakljucano: false,
    preostalo: VRIJEME_PO_PITANJU,
    opcije: [],
    zavrseno: false,
    krajRunde: false
  };

  prikaziEkran("ekran-igra");
  prikaziPitanje();
}

// Množilac poena zavisno od broja tačnih zaredom
function mnozilacSerije(serija) {
  if (serija >= 8) return 2;
  if (serija >= 5) return 1.5;
  if (serija >= 3) return 1.2;
  return 1;
}

// Osvježava igrača, poene, živote, seriju i tajmer na ekranu
function osvjeziZaglavlje() {
  const kat = stanje.kategorija;
  $("igra-igrac").textContent =
    igrac.nadimak + " (" + dohvatiRang(igrac.ukupniPoeni).naziv + ")";
  if (stanje.jeDaily) {
    $("igra-kategorija").textContent = kat.ikona + " " + kat.naziv + " | " + danasnjiDatum();
  } else {
    const nivo = izracunajNivo(kat, igrac.kategorije[kat.id].poeni);
    $("igra-kategorija").textContent =
      kat.ikona + " " + kat.naziv + " | Titula: " + titulaNivoa(kat, nivo);
  }
  $("igra-napredak").textContent =
    "Pitanje " + (stanje.indeks + 1) + " / " + stanje.pitanja.length;
  $("igra-zivoti").textContent =
    "Životi: " + (stanje.zivoti > 0 ? "❤️".repeat(stanje.zivoti) : "0");
  $("igra-poeni").textContent = "Poeni: " + formatBroj(stanje.poeni);
  $("igra-serija").textContent =
    "Serija: " + stanje.serija + " (x" + mnozilacSerije(stanje.serija) + ")";
  $("igra-tajmer").textContent = "Vrijeme: " + stanje.preostalo;
}

// Uključuje ili isključuje dugmad pomoći
function osvjeziPomoci() {
  const p = stanje.pomoci;
  const zakljucano = stanje.zakljucano;
  const tezina = stanje.pitanja[stanje.indeks].tezina;
  $("pomoc-50-50").disabled = zakljucano || p.petdeset;
  $("pomoc-publika").disabled = zakljucano || p.publika;
  $("pomoc-prijatelj").disabled = zakljucano || p.prijatelj;
  $("pomoc-preskoci").disabled =
    zakljucano || p.preskoci || stanje.rezerva[tezina].length === 0;
}

// Ispisuje trenutno pitanje s promiješanim odgovorima
function prikaziPitanje() {
  const pitanje = stanje.pitanja[stanje.indeks];

  stanje.zakljucano = false;
  stanje.opcije = promijesaj(
    pitanje.odgovori.map((tekst, i) => ({ tekst: tekst, tacan: i === pitanje.tacan }))
  );

  $("tekst-pitanja").textContent = pitanje.pitanje;
  $("poruka-odgovora").textContent = "";
  $("pomoc-rezultat").textContent = "";
  $("dugme-sljedece-pitanje").hidden = true;

  for (let i = 0; i < 4; i++) {
    const dugme = $("odgovor-" + i);
    dugme.textContent = SLOVA[i] + ") " + stanje.opcije[i].tekst;
    dugme.className = "";
    dugme.disabled = false;
  }

  osvjeziZaglavlje();
  osvjeziPomoci();
  pokreniTajmer();
}

// Odbrojava sekunde za pitanje; kad istekne, računa se kao netačno
function pokreniTajmer() {
  zaustaviTajmer();
  stanje.preostalo = VRIJEME_PO_PITANJU;
  $("igra-tajmer").textContent = "Vrijeme: " + stanje.preostalo;
  tajmerId = setInterval(() => {
    stanje.preostalo--;
    $("igra-tajmer").textContent = "Vrijeme: " + stanje.preostalo;
    if (stanje.preostalo <= 0) {
      zaustaviTajmer();
      obradiOdgovor(-1); // isteklo vrijeme
    }
  }, 1000);
}

// Zaustavlja tajmer
function zaustaviTajmer() {
  if (tajmerId !== null) {
    clearInterval(tajmerId);
    tajmerId = null;
  }
}

// Zaključava odgovor, a rezultat otkriva nakon kratke pauze
function obradiOdgovor(index) {
  if (!stanje || stanje.zakljucano || stanje.zavrseno) return;
  stanje.zakljucano = true;
  zaustaviTajmer();
  osvjeziPomoci();

  const trenutnoStanje = stanje;
  for (let i = 0; i < 4; i++) $("odgovor-" + i).disabled = true;

  if (index >= 0) {
    $("odgovor-" + index).classList.add("odabrano");
    setTimeout(() => otkrijRezultat(trenutnoStanje, index), 800);
  } else {
    otkrijRezultat(trenutnoStanje, index);
  }
}

// Boji odgovore, dodjeljuje poene ili oduzima život
function otkrijRezultat(s, index) {
  if (s !== stanje || s.zavrseno) return;

  const pitanje = s.pitanja[s.indeks];
  const tacanIndex = s.opcije.findIndex((o) => o.tacan);
  const tacno = index === tacanIndex;

  for (let i = 0; i < 4; i++) $("odgovor-" + i).classList.remove("odabrano");
  $("odgovor-" + tacanIndex).classList.add("tacno");

  if (tacno) {
    s.serija++;
    s.tacnih++;
    if (s.serija > s.najduzaSerija) s.najduzaSerija = s.serija;

    const osnova = POENI_PO_TEZINI[pitanje.tezina];
    const mnozilac = mnozilacSerije(s.serija);
    const bonusBrzine = 1 + 0.5 * (s.preostalo / VRIJEME_PO_PITANJU);
    const osvojeno = Math.round(osnova * mnozilac * bonusBrzine);
    s.poeni += osvojeno;

    $("poruka-odgovora").textContent =
      "Tačno! +" + osvojeno + " poena (serija x" + mnozilac + ")";
  } else {
    if (index >= 0) $("odgovor-" + index).classList.add("netacno");
    s.zivoti--;
    s.serija = 0;
    $("poruka-odgovora").textContent =
      index < 0 ? "Vrijeme je isteklo! Gubiš život." : "Netačno! Gubiš život.";
  }

  osvjeziZaglavlje();

  const dugmeSljedece = $("dugme-sljedece-pitanje");
  const zadnje = s.indeks >= s.pitanja.length - 1;
  s.krajRunde = s.zivoti <= 0 || zadnje;
  dugmeSljedece.textContent = s.krajRunde ? "Pogledaj rezultat" : "Sljedeće pitanje";
  dugmeSljedece.hidden = false;
}

// Sljedeće pitanje ili kraj runde
function sljedeceIliKraj() {
  if (!stanje || stanje.zavrseno) return;
  if (stanje.krajRunde) {
    zavrsiIgru(stanje.zivoti <= 0 ? "zivoti" : "pobjeda");
  } else {
    stanje.indeks++;
    prikaziPitanje();
  }
}

/* ---------- 7. POMOĆI ---------- */
// Indeksi odgovora koje 50:50 nije uklonio
function preostaleOpcije() {
  // indeksi opcija koje nisu uklonjene pomoću 50:50
  const lista = [];
  for (let i = 0; i < 4; i++) {
    if (!$("odgovor-" + i).classList.contains("uklonjeno")) lista.push(i);
  }
  return lista;
}

// Uklanja dva netačna odgovora
function pomoc5050() {
  if (stanje.zakljucano || stanje.pomoci.petdeset) return;
  stanje.pomoci.petdeset = true;

  const pogresni = [];
  stanje.opcije.forEach((o, i) => {
    if (!o.tacan) pogresni.push(i);
  });
  promijesaj(pogresni).slice(0, 2).forEach((i) => {
    $("odgovor-" + i).classList.add("uklonjeno");
    $("odgovor-" + i).disabled = true;
  });

  $("pomoc-rezultat").textContent = "50:50: uklonjena su dva netačna odgovora.";
  osvjeziPomoci();
}

// Simulirani glasovi publike (tačan odgovor je u prednosti)
function pomocPublika() {
  if (stanje.zakljucano || stanje.pomoci.publika) return;
  stanje.pomoci.publika = true;

  const tezina = stanje.pitanja[stanje.indeks].tezina;
  const bazaTacnog = { 1: 60, 2: 45, 3: 30 }[tezina];
  const preostale = preostaleOpcije();

  const tezine = preostale.map((i) =>
    stanje.opcije[i].tacan
      ? bazaTacnog + Math.random() * 15
      : 5 + Math.random() * 20
  );
  const zbir = tezine.reduce((a, b) => a + b, 0);
  const postoci = tezine.map((t) => Math.round((t / zbir) * 100));

  // ispravka zaokruživanja da zbir bude tačno 100
  const razlika = 100 - postoci.reduce((a, b) => a + b, 0);
  postoci[postoci.indexOf(Math.max(...postoci))] += razlika;

  $("pomoc-rezultat").textContent =
    "Publika: " + preostale.map((i, k) => SLOVA[i] + " " + postoci[k] + "%").join(" | ");
  osvjeziPomoci();
}

// Savjet prijatelja; što je pitanje teže, to je manje pouzdan
function pomocPrijatelj() {
  if (stanje.zakljucano || stanje.pomoci.prijatelj) return;
  stanje.pomoci.prijatelj = true;

  const tezina = stanje.pitanja[stanje.indeks].tezina;
  const sansa = { 1: 0.9, 2: 0.7, 3: 0.5 }[tezina];
  const preostale = preostaleOpcije();
  const tacanIndex = stanje.opcije.findIndex((o) => o.tacan);

  let prijedlog;
  if (Math.random() < sansa) {
    prijedlog = tacanIndex;
  } else {
    const pogresne = preostale.filter((i) => i !== tacanIndex);
    prijedlog = promijesaj(pogresne)[0];
  }

  $("pomoc-rezultat").textContent =
    "Prijatelj: „Mislim da je odgovor " + SLOVA[prijedlog] + ", ali nisam 100% siguran.“";
  osvjeziPomoci();
}

// Mijenja pitanje rezervnim, bez gubitka poena
function pomocPreskoci() {
  if (stanje.zakljucano || stanje.pomoci.preskoci) return;
  const tezina = stanje.pitanja[stanje.indeks].tezina;
  if (stanje.rezerva[tezina].length === 0) return;

  stanje.pomoci.preskoci = true;
  zaustaviTajmer();
  stanje.pitanja[stanje.indeks] = stanje.rezerva[tezina].pop();
  prikaziPitanje();
  $("pomoc-rezultat").textContent = "Pitanje je preskočeno, bez gubitka poena.";
}

/* ---------- 8. KRAJ IGRE ---------- */
// Upisuje poene u profil i prikazuje ekran rezultata
function zavrsiIgru(razlog) {
  if (!stanje || stanje.zavrseno) return;
  zaustaviTajmer();
  stanje.zavrseno = true;

  const kat = stanje.kategorija;
  const rangPrije = dohvatiRang(igrac.ukupniPoeni);
  let nivoPrije = 0;
  let nivoPoslije = 0;
  let tekstKategorije = "";

  if (stanje.jeDaily) {
    igrac.ukupniPoeni += stanje.poeni;
    igrac.zadnjiDaily = danasnjiDatum();
    tekstKategorije =
      "+" + formatBroj(stanje.poeni) + " poena u ukupnom zbiru (Daily izazov završen za danas).";
  } else {
    const podaciKat = igrac.kategorije[kat.id];
    nivoPrije = izracunajNivo(kat, podaciKat.poeni);
    podaciKat.poeni += stanje.poeni;
    igrac.ukupniPoeni += stanje.poeni;
    nivoPoslije = izracunajNivo(kat, podaciKat.poeni);
    podaciKat.nivo = nivoPoslije;
    tekstKategorije =
      "+" + formatBroj(stanje.poeni) + " poena u kategoriji " + kat.naziv + ". " +
      tekstSljedeceTitule(kat, podaciKat.poeni);
  }

  const rangPoslije = dohvatiRang(igrac.ukupniPoeni);
  spremiProfil(igrac);
  dodajRezultat(igrac.nadimak, stanje.poeni, kat.naziv);

  // prikaz
  const naslovi = {
    pobjeda: "Ko zna, zna! Čestitamo!",
    zivoti: "Kraj igre: ostao si bez života",
    odustao: "Igra završena"
  };
  $("rezultat-naslov").textContent = naslovi[razlog];
  $("rezultat-poeni").textContent = "Poeni u igri: " + formatBroj(stanje.poeni);
  $("rezultat-tacnih").textContent =
    "Tačnih odgovora: " + stanje.tacnih + " / " + stanje.pitanja.length;
  $("rezultat-serija").textContent = "Najduža serija: " + stanje.najduzaSerija;
  $("rezultat-kategorija").textContent = tekstKategorije;

  const novaTitula = $("rezultat-nova-titula");
  if (!stanje.jeDaily && nivoPoslije > nivoPrije) {
    novaTitula.textContent = "Nova titula: postao si " + titulaNivoa(kat, nivoPoslije) + "!";
    novaTitula.hidden = false;
  } else {
    novaTitula.hidden = true;
  }

  const noviRang = $("rezultat-novi-rang");
  if (rangPoslije.naziv !== rangPrije.naziv) {
    noviRang.textContent = "Napredovao si u rang: " + rangPoslije.naziv + "!";
    noviRang.hidden = false;
  } else {
    noviRang.hidden = true;
  }

  prikaziEkran("ekran-rezultat");
}

// Dodaje rezultat na rang listu (čuva se najboljih 10)
function dodajRezultat(nadimak, poeni, kategorija) {
  const rezultati = ucitaj(KLJUC_REZULTATI, []);
  rezultati.push({
    nadimak: nadimak,
    poeni: poeni,
    kategorija: kategorija,
    datum: new Date().toLocaleDateString("bs-BA")
  });
  rezultati.sort((a, b) => b.poeni - a.poeni);
  spremi(KLJUC_REZULTATI, rezultati.slice(0, 10));
}

/* ---------- 9. PROFIL I RANG LISTA ---------- */
// Prikazuje profil igrača i top 10 rezultata
function prikaziProfil() {
  let profil = igrac;
  if (!profil) {
    const zadnji = ucitaj(KLJUC_ZADNJI, "");
    if (zadnji) profil = dohvatiProfil(zadnji);
  }

  const kontejner = $("profil-kategorije");
  kontejner.replaceChildren();

  if (profil) {
    $("profil-nadimak").textContent = "Nadimak: " + profil.nadimak;
    $("profil-rang").textContent = "Rang: " + dohvatiRang(profil.ukupniPoeni).naziv;
    $("profil-ukupni-poeni").textContent = "Ukupni poeni: " + formatBroj(profil.ukupniPoeni);

    KATEGORIJE.forEach((kat) => {
      const poeni = profil.kategorije[kat.id].poeni;
      const nivo = izracunajNivo(kat, poeni);
      kontejner.appendChild(
        napraviElement(
          "p",
          kat.ikona + " " + kat.naziv + ": " + titulaNivoa(kat, nivo) +
            " (" + formatBroj(poeni) + " poena)"
        )
      );
    });
  } else {
    $("profil-nadimak").textContent = "Još nema profila. Počni igrati!";
    $("profil-rang").textContent = "Rang: Početnik";
    $("profil-ukupni-poeni").textContent = "Ukupni poeni: 0";
  }

  const lista = $("lista-rezultata");
  lista.replaceChildren();
  const rezultati = ucitaj(KLJUC_REZULTATI, []);
  if (rezultati.length === 0) {
    lista.appendChild(napraviElement("li", "Još nema rezultata."));
  } else {
    rezultati.forEach((r) => {
      lista.appendChild(
        napraviElement(
          "li",
          r.nadimak + " - " + formatBroj(r.poeni) + " poena (" + r.kategorija + ", " + r.datum + ")"
        )
      );
    });
  }

  prikaziEkran("ekran-ranglista");
}

/* ---------- 10. POKRETANJE ---------- */
// Povezuje dugmad s funkcijama i učitava pitanja
function pokreni() {
  // pitanja sa Supabasea (ako ne uspije, ostaju lokalna)
  ucitajPitanja().then((pitanja) => {
    aktivnaPitanja = pitanja;
    // ako je igrač već na izboru kategorije, osvježi ponudu
    if (!$("ekran-kategorije").hidden) prikaziKategorije();
  });

  // početni ekran
  $("unos-nadimka").value = ucitaj(KLJUC_ZADNJI, "");
  osvjeziPocetniRang();
  $("unos-nadimka").addEventListener("input", osvjeziPocetniRang);

  $("forma-igrac").addEventListener("submit", (e) => {
    e.preventDefault();
    const nadimak = $("unos-nadimka").value.trim();
    if (!nadimak) return;
    igrac = dohvatiProfil(nadimak);
    spremiProfil(igrac);
    prikaziKategorije();
  });

  $("dugme-pravila").addEventListener("click", () => {
    $("pravila").hidden = !$("pravila").hidden;
  });
  $("dugme-ranglista").addEventListener("click", prikaziProfil);

  // kategorije
  $("dugme-nazad-kategorije").addEventListener("click", () => {
    osvjeziPocetniRang();
    prikaziEkran("ekran-pocetni");
  });
  $("dugme-daily-izazov").addEventListener("click", pokreniDailyIzazov);

  // igra
  for (let i = 0; i < 4; i++) {
    $("odgovor-" + i).addEventListener("click", () => obradiOdgovor(i));
  }
  $("pomoc-50-50").addEventListener("click", pomoc5050);
  $("pomoc-publika").addEventListener("click", pomocPublika);
  $("pomoc-prijatelj").addEventListener("click", pomocPrijatelj);
  $("pomoc-preskoci").addEventListener("click", pomocPreskoci);
  $("dugme-sljedece-pitanje").addEventListener("click", sljedeceIliKraj);
  $("dugme-zavrsi").addEventListener("click", () => {
    if (confirm("Završiti igru i sačuvati osvojene poene?")) zavrsiIgru("odustao");
  });

  // rezultat
  $("dugme-igraj-ponovo").addEventListener("click", prikaziKategorije);
  $("dugme-na-pocetnu").addEventListener("click", () => {
    osvjeziPocetniRang();
    prikaziEkran("ekran-pocetni");
  });

  // profil
  $("dugme-nazad-ranglista").addEventListener("click", () => {
    osvjeziPocetniRang();
    prikaziEkran("ekran-pocetni");
  });

  // na početku vidljiv samo početni ekran
  prikaziEkran("ekran-pocetni");
}

pokreni();
