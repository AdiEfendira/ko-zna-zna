# Ko zna zna

Interaktivni web kviz općeg znanja inspirisan klasičnim TV kvizovima, napravljen kao školski projekat.

## Funkcionalnosti
- **6 kategorija** (*Geografija, Historija, Nauka, Bosna i Hercegovina, Sport, Kultura i umjetnost*) — po 60 pitanja u bazi (ukupno **360 pitanja**).
- **Daily izazov** — 10 pitanja dnevno, ista za sve igrače na taj datum (jednom dnevno po profilu).
- **Rastuća težina** — 15 pitanja po rundi (laka, srednja, teška), 3 života i tajmer od 30 sekundi po pitanju.
- **Sistem bodovanja i serija** — brži odgovor i niz tačnih odgovora donose veći množilac poena.
- **4 pomoći (džokera)** — *50:50*, *Pitaj publiku*, *Nazovi prijatelja* i *Preskoči*.
- **Profil, titule i rangovi** — napredak se čuva lokalno u browseru (`localStorage`), uključujući Top 10 rezultata.
- **Moderan i responzivan dizajn** — tamna "kviz show" tema s animacijama, prilagođena za desktop i mobitel (poštuje `prefers-reduced-motion`).

## Tehnologije
- **HTML5, CSS3, JavaScript** (bez frameworka)
- **Supabase** za pohranu i učitavanje pitanja (uz lokalni fallback u `js/data.js` ako baza nije dostupna)
- **Vercel** za objavu stranice

## Struktura projekta
- `index.html` — struktura svih ekrana aplikacije
- `css/style.css` — dizajn, responzivnost i animacije
- `js/data.js` — postavke igre, rangovi, kategorije i lokalna rezervna pitanja
- `js/supabase.js` — veza sa Supabase bazom
- `js/app.js` — logika igre, tajmer, pomoći, profil i rang lista

## Pokretanje lokalno
Otvori `index.html` u browseru (ili preko **Live Server** ekstenzije u VS Code-u).

## Verzija
`v1.0`
