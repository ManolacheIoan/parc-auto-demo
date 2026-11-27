/**
 * TOT conținutul site-ului DriveLine Auto (firmă FICTIVĂ — site demonstrativ Manotek).
 *
 * Orice text între paranteze drepte, ex. „[exemplu]” sau „[de confirmat cu firma]”, apare pe site
 * ca etichetă vizibilă, ca să nu poată fi confundat cu o informație reală.
 *
 * ADAUGI O MAȘINĂ: copiezi un obiect din `masini`, schimbi `slug` (unic, fără diacritice) și datele.
 *   `foto` = numele unei poze din public/images (fără „-1280.webp”), sau null → placeholder desenat.
 *   `art`  = silueta placeholder-ului: "hatchback" | "break" | "suv" | "sedan" | "coupe".
 * SCOȚI O MAȘINĂ: ștergi obiectul. Pagina ei, sitemap-ul și filtrele se actualizează la build.
 */

export type Combustibil = "Benzină" | "Diesel" | "Hibrid" | "Electric";
export type Cutie = "Manuală" | "Automată";
export type Caroserie = "Hatchback" | "Break" | "SUV" | "Sedan" | "Coupé";
export type Eticheta = "Proaspăt adusă" | "Preț redus";
export type Art = "hatchback" | "break" | "suv" | "sedan" | "coupe";

export type Masina = {
  slug: string;
  marca: string;
  model: string;
  versiune: string;
  an: number;
  km: number;
  combustibil: Combustibil;
  cutie: Cutie;
  cp: number;
  capacitate?: number; // cm³ (lipsește la electrice)
  caroserie: Caroserie;
  culoare: string;
  tractiune: "Față" | "Spate" | "Integrală";
  norma: string;
  pret: number; // euro, orientativ
  pretVechi?: number;
  etichete: Eticheta[];
  adaugata: string; // AAAA-LL-ZZ, pentru sortarea „cele mai noi”
  foto: string | null;
  art: Art;
  galerie: string[]; // poze suplimentare (stock comun: interior, detalii)
  descriere: string;
  dotari: { confort: string[]; siguranta: string[]; multimedia: string[] };
};

export const site = {
  nume: "DriveLine Auto",
  descriere: "Parc auto cu mașini rulate verificate în Tecuci, pentru clienți din tot județul Galați.",
  oras: "Tecuci",
  adresa: { strada: "DN25", localitate: "Tecuci", judet: "Galați", tara: "RO", afisat: "DN25, Tecuci, jud. Galați" },
  telefon: { afisat: "07XX XXX XXX", href: "tel:+40700000000" },
  email: "vanzari@exemplu.ro",
  program: [
    { zile: "Luni – Vineri", ore: "9:00 – 18:00" },
    { zile: "Sâmbătă", ore: "9:00 – 14:00" },
    { zile: "Duminică", ore: "Închis" },
  ],
  programNota: "[exemplu]",
  // Punct generic pe DN25, la intrarea în Tecuci dinspre Galați (adresa firmei e fictivă).
  harta: { embed: "https://www.google.com/maps?q=45.8530,27.4380&z=14&output=embed", lat: 45.853, lng: 27.438 },
  formspree: "https://formspree.io/f/DE_COMPLETAT", // înlocuiește cu endpoint-ul real
  google: { nota: "4,8", recenzii: "[exemplu]", link: "https://www.google.com/maps/search/?api=1&query=DriveLine+Auto+Tecuci" },
  legal: { cui: "[de completat]", regCom: "[de completat]", denumire: "[denumirea firmei — de completat]" },
};

/** Mesaj WhatsApp precompletat (fără număr: deschide alegerea contactului). */
export const wa = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;

const INT = ["int1", "bord", "volan", "consola", "cutie", "int2", "far"];
const g = (...i: number[]) => i.map((k) => INT[k]);

export const masini: Masina[] = [
  {
    slug: "volkswagen-golf-7-1-6-tdi-2017", marca: "Volkswagen", model: "Golf 7", versiune: "1.6 TDI Comfortline",
    an: 2017, km: 168000, combustibil: "Diesel", cutie: "Manuală", cp: 115, capacitate: 1598, caroserie: "Hatchback",
    culoare: "Gri închis", tractiune: "Față", norma: "Euro 6", pret: 11900, etichete: ["Proaspăt adusă"], adaugata: "2026-11-24",
    foto: "golf7", art: "hatchback", galerie: g(0, 2, 6),
    descriere: "Golf 7 cu motorul 1.6 TDI, consum mic și întreținere ieftină. Potrivit pentru navetă și drumuri lungi.",
    dotari: {
      confort: ["Climatronic", "Senzori parcare față-spate", "Tempomat", "Scaune față încălzite"],
      siguranta: ["7 airbaguri", "ESP", "Asistent pornire în rampă", "ISOFIX"],
      multimedia: ["Ecran tactil", "Bluetooth", "Android Auto / Apple CarPlay"],
    },
  },
  {
    slug: "volkswagen-golf-8-1-5-etsi-2021", marca: "Volkswagen", model: "Golf 8", versiune: "1.5 eTSI Life DSG",
    an: 2021, km: 62000, combustibil: "Benzină", cutie: "Automată", cp: 150, capacitate: 1498, caroserie: "Hatchback",
    culoare: "Negru", tractiune: "Față", norma: "Euro 6d", pret: 21500, etichete: [], adaugata: "2026-11-10",
    foto: "golf8", art: "hatchback", galerie: g(0, 4, 6, 3),
    descriere: "Golf 8 cu motor mild-hybrid și cutie DSG, kilometraj mic, interior digital.",
    dotari: {
      confort: ["Climatronic 3 zone", "Pornire fără cheie", "Volan încălzit", "Lumini ambientale"],
      siguranta: ["Front Assist", "Lane Assist", "Faruri LED", "Cameră marșarier"],
      multimedia: ["Digital Cockpit", "Navigație", "Încărcare wireless", "App-Connect"],
    },
  },
  {
    slug: "audi-a4-avant-40-tdi-2020", marca: "Audi", model: "A4 Avant", versiune: "40 TDI S tronic",
    an: 2020, km: 118000, combustibil: "Diesel", cutie: "Automată", cp: 204, capacitate: 1968, caroserie: "Break",
    culoare: "Albastru", tractiune: "Față", norma: "Euro 6d", pret: 27900, pretVechi: 29400, etichete: ["Preț redus"], adaugata: "2026-10-28",
    foto: "a4", art: "break", galerie: g(0, 3, 5, 6),
    descriere: "A4 Avant facelift, break spațios cu motor 2.0 TDI de 204 CP și cutie automată S tronic.",
    dotari: {
      confort: ["Climatronic 3 zone", "Haion electric", "Scaune sport", "Senzori parcare"],
      siguranta: ["Faruri LED", "Pre sense city", "Avertizare unghi mort", "Cameră marșarier"],
      multimedia: ["Virtual Cockpit", "MMI Navigație", "Apple CarPlay"],
    },
  },
  {
    slug: "skoda-octavia-combi-2-0-tdi-2018", marca: "Škoda", model: "Octavia Combi", versiune: "2.0 TDI Style",
    an: 2018, km: 189000, combustibil: "Diesel", cutie: "Manuală", cp: 150, capacitate: 1968, caroserie: "Break",
    culoare: "Argintiu", tractiune: "Față", norma: "Euro 6", pret: 12800, etichete: [], adaugata: "2026-10-15",
    foto: "octavia", art: "break", galerie: g(0, 2, 5),
    descriere: "Break de familie cu portbagaj mare și motor 2.0 TDI de 150 CP. Distribuția schimbată [de confirmat cu firma].",
    dotari: {
      confort: ["Climatronic 2 zone", "Tempomat", "Senzori parcare", "Bare longitudinale"],
      siguranta: ["Front Assist", "Faruri bi-xenon", "9 airbaguri", "ISOFIX"],
      multimedia: ["Navigație", "SmartLink", "Bluetooth"],
    },
  },
  {
    slug: "seat-leon-1-5-tsi-2019", marca: "Seat", model: "Leon", versiune: "1.5 TSI FR",
    an: 2019, km: 94000, combustibil: "Benzină", cutie: "Manuală", cp: 130, capacitate: 1498, caroserie: "Hatchback",
    culoare: "Alb", tractiune: "Față", norma: "Euro 6", pret: 13900, etichete: ["Proaspăt adusă"], adaugata: "2026-11-21",
    foto: "leon", art: "hatchback", galerie: g(0, 2, 6),
    descriere: "Leon FR cu motor pe benzină 1.5 TSI și dezactivare de cilindri. Ușor de condus, dinamic.",
    dotari: {
      confort: ["Climatronic", "Scaune sport FR", "Senzori parcare spate", "Oglinzi rabatabile electric"],
      siguranta: ["Faruri full LED", "Front Assist", "ESP", "Detector oboseală"],
      multimedia: ["Ecran 8\"", "Full Link", "Bluetooth"],
    },
  },
  {
    slug: "toyota-rav4-2-5-hybrid-2018", marca: "Toyota", model: "RAV4", versiune: "2.5 Hybrid Executive",
    an: 2018, km: 121000, combustibil: "Hibrid", cutie: "Automată", cp: 197, capacitate: 2494, caroserie: "SUV",
    culoare: "Alb", tractiune: "Față", norma: "Euro 6", pret: 22900, etichete: [], adaugata: "2026-11-03",
    foto: "rav4", art: "suv", galerie: g(0, 1, 5, 4),
    descriere: "SUV hibrid cu consum redus în oraș și cutie automată e-CVT. Fiabil și spațios.",
    dotari: {
      confort: ["Climatronic 2 zone", "Scaune piele încălzite", "Haion electric", "Pornire fără cheie"],
      siguranta: ["Toyota Safety Sense", "Cruise control adaptiv", "Cameră 360°", "Faruri LED"],
      multimedia: ["Navigație", "Sistem audio JBL", "Bluetooth"],
    },
  },
  {
    slug: "lexus-nx-300h-2019", marca: "Lexus", model: "NX 300h", versiune: "Business Edition",
    an: 2019, km: 98000, combustibil: "Hibrid", cutie: "Automată", cp: 197, capacitate: 2494, caroserie: "SUV",
    culoare: "Argintiu", tractiune: "Integrală", norma: "Euro 6", pret: 29500, etichete: [], adaugata: "2026-09-30",
    foto: "nx", art: "suv", galerie: g(5, 1, 3, 6),
    descriere: "SUV premium hibrid cu tracțiune integrală, interior silențios și finisaje de calitate.",
    dotari: {
      confort: ["Scaune piele ventilate", "Climatronic 2 zone", "Volan încălzit", "Haion electric"],
      siguranta: ["Lexus Safety System+", "Faruri LED", "Avertizare unghi mort", "Cameră marșarier"],
      multimedia: ["Navigație", "Head-up display", "Încărcare wireless"],
    },
  },
  {
    slug: "toyota-corolla-sedan-1-8-hybrid-2020", marca: "Toyota", model: "Corolla Sedan", versiune: "1.8 Hybrid Comfort",
    an: 2020, km: 76000, combustibil: "Hibrid", cutie: "Automată", cp: 122, capacitate: 1798, caroserie: "Sedan",
    culoare: "Alb", tractiune: "Față", norma: "Euro 6d", pret: 17900, etichete: ["Proaspăt adusă"], adaugata: "2026-11-26",
    foto: "corolla", art: "sedan", galerie: g(0, 4, 2),
    descriere: "Sedan hibrid economic, ideal pentru oraș și navetă. Cutie automată, întreținere simplă.",
    dotari: {
      confort: ["Climatronic 2 zone", "Pornire fără cheie", "Scaune încălzite", "Senzori ploaie și lumină"],
      siguranta: ["Toyota Safety Sense", "Cruise control adaptiv", "Faruri LED", "Cameră marșarier"],
      multimedia: ["Ecran tactil 8\"", "Apple CarPlay / Android Auto", "Bluetooth"],
    },
  },
  {
    slug: "tesla-model-3-long-range-2021", marca: "Tesla", model: "Model 3", versiune: "Long Range AWD",
    an: 2021, km: 84000, combustibil: "Electric", cutie: "Automată", cp: 440, caroserie: "Sedan",
    culoare: "Alb", tractiune: "Integrală", norma: "Zero emisii", pret: 27900, pretVechi: 29900, etichete: ["Preț redus"], adaugata: "2026-10-20",
    foto: "model3", art: "sedan", galerie: g(5, 6, 3),
    descriere: "Electric cu autonomie mare și tracțiune integrală. Starea bateriei verificată la predare [de confirmat cu firma].",
    dotari: {
      confort: ["Climatizare cu pompă de căldură", "Scaune față și spate încălzite", "Plafon panoramic", "Acces cu telefonul"],
      siguranta: ["Autopilot (funcții de bază)", "8 camere", "Frânare automată de urgență", "Avertizare unghi mort"],
      multimedia: ["Ecran central 15\"", "Sistem audio premium", "Încărcare wireless"],
    },
  },
  {
    slug: "audi-q5-2-0-tdi-quattro-2016", marca: "Audi", model: "Q5", versiune: "2.0 TDI quattro S tronic",
    an: 2016, km: 198000, combustibil: "Diesel", cutie: "Automată", cp: 190, capacitate: 1968, caroserie: "SUV",
    culoare: "Alb", tractiune: "Integrală", norma: "Euro 6", pret: 19900, etichete: [], adaugata: "2026-09-12",
    foto: "q5", art: "suv", galerie: g(0, 3, 5),
    descriere: "SUV quattro cu tracțiune integrală, confortabil pe drum lung și sigur iarna.",
    dotari: {
      confort: ["Climatronic 3 zone", "Scaune piele încălzite", "Haion electric", "Cârlig remorcare"],
      siguranta: ["Faruri xenon cu LED", "Senzori parcare", "Cameră marșarier", "Asistent coborâre pantă"],
      multimedia: ["MMI Navigație Plus", "Bluetooth", "Sistem audio Audi"],
    },
  },
  {
    slug: "audi-a4-avant-2-0-tdi-2014", marca: "Audi", model: "A4 Avant", versiune: "2.0 TDI",
    an: 2014, km: 231000, combustibil: "Diesel", cutie: "Manuală", cp: 150, capacitate: 1968, caroserie: "Break",
    culoare: "Albastru închis", tractiune: "Față", norma: "Euro 5", pret: 9400, etichete: [], adaugata: "2026-08-29",
    foto: "a4b8", art: "break", galerie: g(0, 2, 5),
    descriere: "Break premium la preț accesibil. Kilometraj mare, dar cu istoric de service [de confirmat cu firma].",
    dotari: {
      confort: ["Climatronic", "Tempomat", "Senzori parcare spate", "Scaune față încălzite"],
      siguranta: ["Faruri xenon", "ESP", "6 airbaguri", "ISOFIX"],
      multimedia: ["MMI", "Bluetooth", "Intrare AUX/USB"],
    },
  },
  {
    slug: "volkswagen-scirocco-2-0-tsi-2015", marca: "Volkswagen", model: "Scirocco", versiune: "2.0 TSI",
    an: 2015, km: 132000, combustibil: "Benzină", cutie: "Manuală", cp: 180, capacitate: 1984, caroserie: "Coupé",
    culoare: "Verde", tractiune: "Față", norma: "Euro 6", pret: 11500, etichete: [], adaugata: "2026-10-05",
    foto: "scirocco", art: "coupe", galerie: g(2, 4, 6),
    descriere: "Coupé compact cu motor 2.0 TSI de 180 CP, culoare rară și jante negre.",
    dotari: {
      confort: ["Climatronic", "Scaune sport", "Senzori parcare", "Pachet iluminare"],
      siguranta: ["Faruri bi-xenon", "ESP", "Diferențial electronic XDS", "6 airbaguri"],
      multimedia: ["RCD 510", "Bluetooth", "USB"],
    },
  },
  {
    slug: "dacia-duster-1-5-dci-4x4-2020", marca: "Dacia", model: "Duster", versiune: "1.5 Blue dCi 4x4 Prestige",
    an: 2020, km: 87000, combustibil: "Diesel", cutie: "Manuală", cp: 115, capacitate: 1461, caroserie: "SUV",
    culoare: "Gri", tractiune: "Integrală", norma: "Euro 6d", pret: 13500, etichete: ["Proaspăt adusă"], adaugata: "2026-11-25",
    foto: null, art: "suv", galerie: g(1, 2),
    descriere: "SUV robust cu 4x4, bun pentru drumuri de țară și iarnă. Piese ieftine, service peste tot.",
    dotari: {
      confort: ["Climatronic", "Pornire fără cheie", "Scaune față încălzite", "Bare longitudinale"],
      siguranta: ["Cameră 360°", "Avertizare unghi mort", "Asistent coborâre pantă", "ESP"],
      multimedia: ["Media Nav 8\"", "Apple CarPlay / Android Auto", "Bluetooth"],
    },
  },
  {
    slug: "ford-focus-break-1-5-ecoblue-2019", marca: "Ford", model: "Focus Break", versiune: "1.5 EcoBlue Titanium",
    an: 2019, km: 142000, combustibil: "Diesel", cutie: "Automată", cp: 120, capacitate: 1499, caroserie: "Break",
    culoare: "Alb", tractiune: "Față", norma: "Euro 6d", pret: 11900, etichete: [], adaugata: "2026-10-09",
    foto: null, art: "break", galerie: g(0, 4),
    descriere: "Break economic cu cutie automată cu 8 trepte și portbagaj mare. Potrivit pentru familie.",
    dotari: {
      confort: ["Climatronic 2 zone", "Volan încălzit", "Parbriz încălzit", "Pornire fără cheie"],
      siguranta: ["Pre-Collision Assist", "Lane Keeping", "Recunoaștere indicatoare", "Senzori parcare"],
      multimedia: ["SYNC 3 cu navigație", "Apple CarPlay / Android Auto", "Bluetooth"],
    },
  },
];

export const servicii = [
  { id: "finantare", icon: "Landmark", titlu: "Finanțare și leasing", text: "Te ajutăm cu dosarul pentru credit sau leasing auto. Partenerii de finanțare și condițiile: [de confirmat cu firma]." },
  { id: "buy-back", icon: "Repeat", titlu: "Buy-back", text: "Preluăm mașina ta la schimb, ca parte din plată. Valoarea o stabilim după o evaluare la fața locului." },
  { id: "verificare", icon: "ClipboardCheck", titlu: "Verificare tehnică", text: "Fiecare mașină trece printr-o verificare tehnică înainte să intre la vânzare: motor, cutie, frâne, suspensie, diagnoză." },
  { id: "acte", icon: "FileText", titlu: "Acte și înmatriculare", text: "Pregătim contractul și te ajutăm cu pașii pentru înmatriculare. Taxele și durata depind de situația fiecărei mașini." },
  { id: "garantie", icon: "ShieldCheck", titlu: "Garanție", text: "Condițiile de garanție pentru mașinile rulate: [de completat]." },
];

export const deCe = [
  { icon: "History", titlu: "Istoric verificat", text: "Căutăm istoricul de service și daune al fiecărei mașini și îți arătăm ce am găsit." },
  { icon: "Gauge", titlu: "Kilometri reali", text: "Verificăm kilometrajul cu istoricul și cu uzura mașinii. Dacă ceva nu se leagă, nu o vindem." },
  { icon: "Wrench", titlu: "Verificate tehnic", text: "Diagnoză, test pe drum și verificare pe elevator înainte de vânzare. Poți veni cu mecanicul tău." },
  { icon: "FileCheck", titlu: "Acte în regulă", text: "Mașina pleacă cu acte clare: proveniență, contract, dosar pentru înmatriculare." },
];

export const pasi = [
  { titlu: "Alegi", text: "Te uiți în stoc, filtrezi după buget și ne suni sau ne scrii pentru detalii." },
  { titlu: "Test drive", text: "Programezi o vizită, vezi mașina pe viu și o conduci. O poți duce și la un service ales de tine." },
  { titlu: "Finanțare sau plată", text: "Plătești integral sau în rate. Te ajutăm cu dosarul de leasing [de confirmat cu firma]." },
  { titlu: "Pleci cu mașina", text: "Semnăm actele, primești cheile și pleci acasă cu mașina." },
];

export const faq = [
  { q: "Se poate cumpăra în rate?", a: "Da, prin credit sau leasing, cu aprobarea firmei de finanțare. Avansul, perioada și dobânda depind de ofertă și de profilul tău. Partenerii de finanțare: [de confirmat cu firma]." },
  { q: "Preluați mașina mea la schimb?", a: "Da. O evaluăm la fața locului și îți spunem cât o putem prelua. Suma se scade din prețul mașinii pe care o cumperi." },
  { q: "Ce garanție am?", a: "Condițiile de garanție pentru mașinile rulate le găsești în contract: [de completat]. Întreabă-ne înainte de cumpărare." },
  { q: "Pot verifica mașina la un service ales de mine?", a: "Da. Programează o vizită și mergem împreună cu mașina la service-ul tău, din Tecuci sau din apropiere." },
  { q: "Cât durează actele și înmatricularea?", a: "Contractul îl semnăm pe loc. Înmatricularea depinde de programările de la serviciul de înmatriculare și de situația mașinii, de obicei câteva zile lucrătoare." },
  { q: "Kilometrajul este real?", a: "Îl comparăm cu istoricul de service și cu uzura mașinii. Îți arătăm documentele pe care le avem pentru fiecare mașină." },
  { q: "Pot rezerva o mașină?", a: "Da, cu un avans de rezervare. Suma și perioada de rezervare: [de confirmat cu firma]." },
  { q: "Livrați mașina în alt oraș?", a: "Clienții din județul Galați vin de obicei direct la noi, în Tecuci. Pentru livrare la domiciliu, întreabă-ne: [de confirmat cu firma]." },
];

export const calculator = { dobanda: 9.5, avansProcent: 20, luni: 48, perioade: [12, 24, 36, 48, 60] };

export const legal = { actualizat: "[exemplu: noiembrie 2026]", operator: "[denumirea firmei — de completat]" };
