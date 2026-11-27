import type { Art } from "@/content/site";

// Siluete laterale line-art (fața mașinii spre dreapta). Desen propriu, fără mărci.
const body: Record<Art, string> = {
  hatchback: "M78 292 V254 Q80 230 112 222 L196 210 L258 156 Q272 146 296 146 H398 Q418 146 430 158 L470 206 L506 214 Q530 222 532 250 V292",
  break: "M66 292 V250 Q68 228 98 220 L182 208 L242 156 Q256 146 280 146 H452 Q470 146 478 162 L494 206 L516 214 Q536 224 538 252 V292",
  suv: "M72 292 V238 Q74 214 104 206 L176 196 L224 136 Q236 124 262 124 H436 Q456 124 466 140 L494 196 L516 204 Q538 214 540 242 V292",
  sedan: "M60 292 V256 Q62 236 92 228 L190 214 L256 162 Q270 152 296 152 H384 Q404 152 418 164 L470 210 L522 218 Q544 226 546 252 V292",
  coupe: "M74 292 V258 Q76 236 108 228 L206 212 L276 162 Q292 152 318 152 H384 Q402 152 414 166 L462 212 L512 220 Q536 228 538 254 V292",
};
const windows: Record<Art, string> = {
  hatchback: "M214 208 L264 164 Q274 158 290 158 H330 V208 Z M344 158 H396 Q410 158 418 168 L450 208 H344 Z",
  break: "M200 206 L248 164 Q258 158 276 158 H330 V206 Z M344 158 H446 Q458 158 462 168 L474 206 H344 Z",
  suv: "M194 194 L232 146 Q240 138 260 138 H328 V194 Z M342 138 H430 Q446 138 452 150 L474 194 H342 Z",
  sedan: "M212 212 L262 172 Q272 166 292 166 H334 V212 Z M348 166 H382 Q396 166 406 174 L444 212 H348 Z",
  coupe: "M228 210 L282 172 Q292 166 314 166 H350 V210 Z M364 166 H382 Q396 166 404 176 L438 210 H364 Z",
};

/** Placeholder premium când nu există fotografie: gradient grafit + siluetă line-art. */
export function CarArt({ art, label, className = "" }: { art: Art; label: string; className?: string }) {
  return (
    <div role="img" aria-label={label} className={`relative overflow-hidden bg-[radial-gradient(120%_90%_at_70%_20%,#353b44_0%,#1a1d21_60%,#121417_100%)] ${className}`}>
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <svg viewBox="0 0 600 400" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
        <path d="M0 336 H600" stroke="#3a4049" strokeWidth="1.5" />
        <path d="M40 352 H560" stroke="#2b59ff" strokeWidth="2" strokeDasharray="22 16" opacity=".55" />
        <ellipse cx="300" cy="336" rx="250" ry="10" fill="#000" opacity=".35" />
        <path d={body[art]} stroke="#e8ebf0" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d={windows[art]} stroke="#8ea7ff" strokeWidth="2" strokeLinejoin="round" opacity=".8" />
        {[166, 440].map((x) => (
          <g key={x}>
            <circle cx={x} cy="292" r="44" fill="#16181b" stroke="#e8ebf0" strokeWidth="3" />
            <circle cx={x} cy="292" r="22" stroke="#8ea7ff" strokeWidth="2" opacity=".7" />
          </g>
        ))}
        <path d="M78 292 H122 M210 292 H396 M484 292 H532" stroke="#e8ebf0" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className="photo-badge">Fotografie în curând · exemplu</span>
    </div>
  );
}
