# DriveLine Auto — site demonstrativ (parc auto fictiv, Tecuci)

Site demonstrativ realizat de Manotek. **Firma, datele și mașinile sunt fictive.**

Next.js (App Router, export static) + TypeScript + Tailwind CSS 4 + Framer Motion, publicat pe GitHub Pages.

## Comenzi
```bash
npm run dev                              # dezvoltare
npm run lint && npm run typecheck        # verificări
npm run build                            # export static în out/
node scripts/serve.mjs 4455              # servește out/ local (cu gzip)
node scripts/check.mjs http://localhost:4455/   # test cap-coadă Playwright, 4 lățimi
```

## Adaugi sau scoți o mașină
Tot stocul e în `content/site.ts`, în lista `masini`.

1. **Adaugi:** copiezi un obiect existent și schimbi datele. `slug` trebuie să fie unic (litere mici, fără diacritice, cu cratime), ex. `"opel-astra-k-1-6-cdti-2018"`.
2. **Poza:** pui `foto: "nume"` dacă există `public/images/nume-1280.webp` (vezi `scripts/images.mjs` pentru prelucrare). Cu `foto: null` apare placeholder-ul desenat, cu silueta din `art` (`hatchback`, `break`, `suv`, `sedan`, `coupe`).
3. **Galerie:** `galerie` = poze suplimentare (interior, detalii), ex. `["int1", "bord", "cutie"]`.
4. **Scoți:** ștergi obiectul. La următorul build dispare din stoc, din filtre, din sitemap și pagina ei nu se mai generează.
5. Etichete: `etichete: ["Proaspăt adusă"]` sau `["Preț redus"]` (cu `pretVechi`).

Orice text între paranteze drepte (ex. `[de confirmat cu firma]`) apare pe site ca etichetă vizibilă.

## Formulare
`site.formspree` din `content/site.ts` e un placeholder. Cât timp conține `DE_COMPLETAT`, formularele afișează un mesaj demo; după ce pui endpoint-ul real Formspree, trimit cererile pe e-mail.

## Imagini
Surse și licențe în `CREDITS.md`.
