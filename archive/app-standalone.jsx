/* global React, ReactDOM, Motion */
const { useState, useEffect, useRef } = React;
const { motion, AnimatePresence } = window.Motion;

const BRAND = "hoor-art";
const BRAND_CAPS = "HOOR·ART";

const PRODUCTS = [
  {
    id: "01",
    name: "Reliquary of the Unnamed Saint",
    price: "€120",
    edition: "Limited to 66 pieces",
    sketch: window.__resources.sketch01,
    spec: "skull in profile · biomechanical tendrils",
    incantation: "OSSA·LOQVVNTVR",
    city: "Antwerp",
  },
  {
    id: "02",
    name: "Vigil of the Standing Flame",
    price: "€120",
    edition: "Limited to 66 pieces",
    sketch: window.__resources.sketch02,
    spec: "tribal flame figure · staff",
    incantation: "IGNIS·ORATIO",
    city: "Antwerp",
  },
  {
    id: "03",
    name: "Florilegium for a Dead Garden",
    price: "€120",
    edition: "Limited to 66 pieces",
    sketch: window.__resources.sketch03,
    spec: "ornamental flame-flower",
    incantation: "HORTVS·CONCLVSVS",
    city: "Antwerp",
  },
  {
    id: "04",
    name: "Mask of the Burning Judge",
    price: "€120",
    edition: "Limited to 66 pieces",
    sketch: window.__resources.sketch04,
    spec: "demonic mask · skull with flame hair",
    incantation: "IVDEX·ARDENS",
    city: "Antwerp",
  },
];

const SIZES = [
  { key: "S", rune: "ᛋ", label: "Small" },
  { key: "M", rune: "ᛗ", label: "Medium" },
  { key: "L", rune: "ᛚ", label: "Large" },
  { key: "XL", rune: "ᛉ", label: "X-Large" },
];

// ---------- primitives ----------
const Sigil = ({ size = 14, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className={className} aria-hidden>
    <circle cx="12" cy="12" r="10.5" />
    <path d="M2 12 L22 12 M12 2 L12 22" />
    <path d="M5 5 L19 19 M19 5 L5 19" strokeOpacity="0.45" />
    <circle cx="12" cy="12" r="3.5" />
    <circle cx="12" cy="12" r="1" fill="currentColor" />
  </svg>
);

const Crosshair = ({ size = 10 }) => (
  <svg width={size} height={size} viewBox="0 0 10 10" className="shrink-0">
    <path d="M0 5 H10 M5 0 V10" stroke="currentColor" strokeWidth="0.5" />
  </svg>
);

// blood-red filigree corner ornament
const Filigree = ({ size = 64, flip = false, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    stroke="url(#bloodGrad)"
    strokeWidth="0.9"
    className={className}
    style={{ transform: flip ? "scaleX(-1)" : "none" }}
    aria-hidden
  >
    <defs>
      <linearGradient id="bloodGrad" x1="0" y1="0" x2="64" y2="64">
        <stop offset="0" stopColor="#6B0F0F" />
        <stop offset="0.5" stopColor="#E85858" />
        <stop offset="1" stopColor="#6B0F0F" />
      </linearGradient>
    </defs>
    <path d="M2 2 L30 2 M2 2 L2 30" />
    <path d="M8 8 C 18 8, 22 14, 22 22 C 22 18, 26 14, 32 14" />
    <path d="M8 8 C 8 18, 14 22, 22 22" />
    <circle cx="22" cy="22" r="1.6" fill="#C73030" stroke="none" />
    <path d="M2 14 C 8 14, 12 10, 14 2" strokeOpacity="0.6" />
    <path d="M14 14 L 18 18" strokeOpacity="0.4" />
  </svg>
);

// ornate divider — blood-red
const OrnateDivider = ({ className = "" }) => (
  <div className={`flex items-center justify-center gap-4 ${className}`}>
    <svg width="180" height="12" viewBox="0 0 180 12" aria-hidden>
      <defs>
        <linearGradient id="divG" x1="0" y1="0" x2="180" y2="0">
          <stop offset="0" stopColor="#6B0F0F" stopOpacity="0" />
          <stop offset="0.5" stopColor="#C73030" />
          <stop offset="1" stopColor="#6B0F0F" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 6 L170 6" stroke="url(#divG)" strokeWidth="0.9" />
      <path d="M170 6 L175 3 L175 9 Z" fill="#C73030" />
    </svg>
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
      <circle cx="11" cy="11" r="4" fill="none" stroke="#C73030" strokeWidth="0.9" />
      <circle cx="11" cy="11" r="1.6" fill="#C73030" />
      <path d="M11 1 L11 5 M11 17 L11 21 M1 11 L5 11 M17 11 L21 11" stroke="#C73030" strokeWidth="0.9" />
    </svg>
    <svg width="180" height="12" viewBox="0 0 180 12" aria-hidden>
      <path d="M10 6 L180 6" stroke="url(#divG)" strokeWidth="0.9" />
      <path d="M10 6 L5 3 L5 9 Z" fill="#C73030" />
    </svg>
  </div>
);

// handwritten hoor-art word-mark — legible Italianno, thick stroke + glow for contrast
const HandMark = ({ size = 220, animate = false }) => {
  const width = size * 3.4;
  const height = size;
  return (
    <svg width={width} height={height} viewBox="0 0 680 240" aria-label="hoor-art" className="block">
      <defs>
        <linearGradient id="markBlood" x1="0" y1="0" x2="680" y2="240">
          <stop offset="0" stopColor="#8A1616" />
          <stop offset="0.35" stopColor="#C73030" />
          <stop offset="0.55" stopColor="#E85858" />
          <stop offset="0.75" stopColor="#C73030" />
          <stop offset="1" stopColor="#8A1616" />
        </linearGradient>
        <filter id="bloodGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.8" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {/* long underflourish */}
      <path
        d="M 40 200 C 180 210, 340 208, 500 200 C 580 195, 640 190, 670 180"
        stroke="url(#markBlood)" strokeWidth="1.2" fill="none" opacity="0.7"
      />
      {/* dark halo for contrast */}
      <text
        x="50%" y="60%"
        textAnchor="middle"
        fontFamily='"Italianno", "Dancing Script", cursive'
        fontSize="190"
        fill="#0B0A08"
        stroke="#0B0A08"
        strokeWidth="7"
        paintOrder="stroke"
        style={{ letterSpacing: "0.01em" }}
      >
        hoor-art
      </text>
      {/* the word itself — red */}
      <text
        x="50%" y="60%"
        textAnchor="middle"
        fontFamily='"Italianno", "Dancing Script", cursive'
        fontSize="190"
        fill="url(#markBlood)"
        filter="url(#bloodGlow)"
        style={{ letterSpacing: "0.01em" }}
      >
        hoor-art
      </text>
      {/* flourish star above */}
      <g transform="translate(570,48)" stroke="#C73030" strokeWidth="1" fill="none">
        <path d="M 0 -14 L 0 14 M -14 0 L 14 0 M -10 -10 L 10 10 M -10 10 L 10 -10" opacity="0.85" />
        <circle r="2.4" fill="#C73030" stroke="none" />
      </g>
    </svg>
  );
};

// signature-scale mark for tiny placements
const HandMarkSmall = ({ height = 32 }) => (
  <svg height={height} viewBox="0 0 280 90" aria-label="hoor-art" className="block">
    <defs>
      <linearGradient id="smBlood" x1="0" y1="0" x2="280" y2="90">
        <stop offset="0" stopColor="#6B0F0F" />
        <stop offset="0.5" stopColor="#E85858" />
        <stop offset="1" stopColor="#6B0F0F" />
      </linearGradient>
    </defs>
    <text x="50%" y="68%" textAnchor="middle" fontFamily='"Italianno", cursive' fontSize="72" fill="#0B0A08" stroke="#0B0A08" strokeWidth="3" paintOrder="stroke">
      hoor-art
    </text>
    <text x="50%" y="68%" textAnchor="middle" fontFamily='"Italianno", cursive' fontSize="72" fill="url(#smBlood)">
      hoor-art
    </text>
    <path d="M 40 78 C 100 82, 180 80, 240 72" stroke="url(#smBlood)" strokeWidth="0.7" fill="none" opacity="0.7" />
  </svg>
);

const GrainLayer = () => (
  <div
    aria-hidden
    className="pointer-events-none fixed inset-0 z-[60] mix-blend-overlay opacity-[0.10]"
    style={{
      backgroundImage:
        "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.92  0 0 0 0 0.90  0 0 0 0 0.85  0 0 0 1 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
    }}
  />
);

const Vignette = () => (
  <div
    aria-hidden
    className="pointer-events-none fixed inset-0 z-[55]"
    style={{ background: "radial-gradient(ellipse at center, transparent 60%, rgba(11,10,8,0.6) 100%)" }}
  />
);

const CursorSigil = () => (
  <span aria-hidden className="inline-flex items-center justify-center text-blood" style={{ animation: "sigilFlicker 2.4s linear infinite" }}>
    <Sigil size={18} />
  </span>
);

// ---------- hero ----------
const Hero = ({ onEnter }) => {
  const [drift, setDrift] = useState(0);
  useEffect(() => {
    let raf;
    const tick = () => { setDrift((d) => d + 0.012); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* drifting background sketch */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          transform: `translate3d(${Math.sin(drift) * 40}px, ${Math.cos(drift * 0.6) * 24}px, 0) scale(1.15)`,
        }}
      >
        <img src={window.__resources.sketch01} alt="" aria-hidden className="h-[120%] w-auto object-contain opacity-[0.10]" style={{ filter: "grayscale(1) contrast(1.1)" }} />
      </div>

      {/* xerox streaks */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: "repeating-linear-gradient(180deg, transparent 0 3px, rgba(242,237,224,0.025) 3px 4px)" }} />

      {/* gold frame */}
      <div aria-hidden className="pointer-events-none absolute inset-6 md:inset-10">
        <Filigree className="absolute left-0 top-0" />
        <Filigree flip className="absolute right-0 top-0" />
        <Filigree className="absolute left-0 bottom-0 rotate-[270deg]" />
        <Filigree flip className="absolute right-0 bottom-0 rotate-180" />
        <div className="absolute inset-0" style={{
          border: "1px solid transparent",
          borderImage: "linear-gradient(135deg, rgba(107,15,15,0) 0%, rgba(199,48,48,0.35) 30%, rgba(232,88,88,0.55) 50%, rgba(199,48,48,0.35) 70%, rgba(107,15,15,0) 100%) 1",
        }} />
      </div>

      {/* brand cap top-left */}
      <div className="anim-down absolute left-8 top-8 z-10 flex items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-bone/80 md:left-12 md:top-12" style={{ animationDelay: "200ms" }}>
        <Sigil size={12} className="text-blood" />
        <span className="font-mono">{BRAND_CAPS}</span>
      </div>

      {/* top-right meta */}
      <div className="anim-fade absolute right-8 top-8 z-10 flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.3em] text-bone/60 md:right-12 md:top-12" style={{ animationDelay: "600ms" }}>
        <Crosshair />
        <span>MMXXVI</span>
        <span className="text-bone/30">/</span>
        <span>VOL·I</span>
      </div>

      {/* center stack */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <div className="anim-fade-long mb-4 font-grotesque uppercase tracking-[0.5em] text-blood/80" style={{ animationDelay: "400ms", fontSize: "11px" }}>
          · a vestment for the faithful ·
        </div>

        <OrnateDivider className="anim-fade mb-2 opacity-80" />

        <div className="anim-fade-long" style={{ animationDelay: "500ms" }}>
          <HandMark size={180} animate />
        </div>

        <OrnateDivider className="anim-fade mt-0 opacity-80" />

        <div className="anim-up mt-8 max-w-md font-grotesque text-[12px] uppercase tracking-[0.4em] text-bone/65" style={{ animationDelay: "1600ms" }}>
          Hand-inked garments, numbered & sealed.<br />
          <span className="text-blood/80">Four specimens. Sixty-six each. No restock.</span>
        </div>

        <button onClick={onEnter} className="anim-fade group mt-12 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.45em] text-bone/85 hover:text-blood" style={{ animationDelay: "2000ms" }}>
          <CursorSigil />
          <span className="border-b border-blood/40 pb-0.5 group-hover:border-blood">enter the vault</span>
        </button>
      </div>

      {/* bottom strip */}
      <div className="anim-fade absolute inset-x-0 bottom-0 flex items-end justify-between px-8 pb-6 font-mono text-[9px] uppercase tracking-[0.4em] text-bone/45 md:px-12" style={{ animationDelay: "1800ms" }}>
        <span>lat 51.2194 · lon 4.4025</span>
        <span className="hidden md:inline text-blood/60">— drawn by hand, pressed by hand —</span>
        <span>specimen 01 → 04 / of 04</span>
      </div>
    </section>
  );
};

// ---------- collection grid ----------
const CollectionTile = ({ product, index, onOpen }) => {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={() => onOpen(product)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="anim-up group relative flex h-[78vh] min-h-[520px] flex-col justify-between ink-card text-left md:h-[86vh]"
      style={{ animationDelay: `${index * 120}ms` }}
    >
      {/* gold inner frame */}
      <div aria-hidden className="pointer-events-none absolute inset-4" style={{
        border: "1px solid transparent",
        borderImage: `linear-gradient(135deg, rgba(107,15,15,${hover ? 0.6 : 0.2}) 0%, rgba(199,48,48,${hover ? 0.9 : 0.35}) 50%, rgba(107,15,15,${hover ? 0.6 : 0.2}) 100%) 1`,
        transition: "border-image 800ms",
      }} />

      <div className="relative z-10 flex items-start justify-between px-6 pt-6 font-mono text-[10px] uppercase tracking-[0.35em] text-bone/55">
        <span>Specimen·{product.id}</span>
        <span className="text-blood/70">n/66</span>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden">
        <img
          src={product.sketch}
          alt={product.name}
          className="max-h-[70%] max-w-[75%] object-contain"
          style={{
            mixBlendMode: "screen",
            transform: hover ? "scale(1.045)" : "scale(1)",
            filter: hover ? "grayscale(0.7) contrast(1.15) brightness(1.03)" : "grayscale(0.9) contrast(1.05)",
            transition: "transform 900ms cubic-bezier(0.2,0.7,0.2,1), filter 900ms",
          }}
        />
        {/* radiant halo on hover */}
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{
          background: "radial-gradient(circle at 50% 50%, rgba(199,48,48,0.18), transparent 55%)",
          opacity: hover ? 1 : 0,
          transition: "opacity 900ms",
        }} />
        <div
          className="absolute bottom-[20%] left-1/2 h-px"
          style={{
            width: hover ? "36%" : "0%",
            transform: "translateX(-50%)",
            background: "linear-gradient(90deg, transparent, #C73030, transparent)",
            transition: "width 800ms cubic-bezier(0.2,0.7,0.2,1)",
          }}
        />
      </div>

      <div className="relative z-10 flex items-end justify-between px-6 pb-6">
        <div className="max-w-[70%]" style={{ opacity: hover ? 1 : 0, transform: hover ? "translateY(0)" : "translateY(6px)", transition: "opacity 700ms, transform 700ms" }}>
          <div className="font-grotesque text-[15px] leading-tight tracking-[0.08em] text-bone md:text-[17px]" style={{ color: "#F2EDE0" }}>{product.name}</div>
          <div className="mt-2 font-mono text-[9px] uppercase tracking-[0.35em] text-blood/70">{product.spec}</div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className="font-mono text-[11px] tracking-[0.25em] blood-foil font-bold">{product.price}</span>
          <span className="text-blood" style={{ opacity: hover ? 1 : 0.4, transition: "opacity 600ms" }}>
            <Sigil size={14} />
          </span>
        </div>
      </div>
    </button>
  );
};

const Collection = ({ onOpen }) => (
  <section id="vault" className="relative border-y border-blood/15 stage-bg">
    <div className="flex items-baseline justify-between px-8 pb-10 pt-20 md:px-12">
      <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.4em] text-bone/70">
        <Sigil size={12} className="text-blood" />
        <span>I · The Collection</span>
      </div>
      <div className="hidden font-hand text-blood/80 md:block" style={{ fontSize: "22px" }}>
        four specimens
      </div>
    </div>

    <div className="grid grid-cols-1 gap-px bg-blood/10 md:grid-cols-2 xl:grid-cols-4">
      {PRODUCTS.map((p, i) => (
        <CollectionTile key={p.id} product={p} index={i} onOpen={onOpen} />
      ))}
    </div>
  </section>
);

// ---------- rune size picker ----------
const RuneCard = ({ size, active, onPick }) => (
  <button
    onClick={() => onPick(size.key)}
    className="group relative flex h-[120px] w-[78px] flex-col items-center justify-between py-3"
    style={{
      border: `1px solid ${active ? "rgba(199,48,48,0.9)" : "rgba(242,237,224,0.22)"}`,
      background: active ? "rgba(199,48,48,0.08)" : "transparent",
      transition: "border-color 500ms, background 500ms",
    }}
  >
    <span className="font-mono text-[9px] uppercase tracking-[0.3em]" style={{ color: active ? "#C73030" : "rgba(242,237,224,0.5)" }}>{size.key}</span>
    <span className="font-display text-[34px] leading-none" style={{ color: active ? "#C73030" : "#F2EDE0" }}>{size.rune}</span>
    <span className="font-mono text-[8px] uppercase tracking-[0.25em]" style={{ color: active ? "rgba(199,48,48,0.85)" : "rgba(242,237,224,0.35)" }}>{size.label}</span>
    <span className="absolute left-0 top-0 h-[6px] w-[6px] border-l border-t border-blood/60" />
    <span className="absolute right-0 top-0 h-[6px] w-[6px] border-r border-t border-blood/60" />
    <span className="absolute bottom-0 left-0 h-[6px] w-[6px] border-b border-l border-blood/60" />
    <span className="absolute bottom-0 right-0 h-[6px] w-[6px] border-b border-r border-blood/60" />
  </button>
);

const ProductDetail = ({ product, onClose, onAdd }) => {
  const [size, setSize] = useState("M");
  const [adding, setAdding] = useState(false);
  if (!product) return null;

  const handleAdd = () => {
    setAdding(true);
    setTimeout(() => { onAdd({ ...product, size }); setAdding(false); onClose(); }, 900);
  };

  return (
    <AnimatePresence>
      <motion.div
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.7 }}
        className="fixed inset-0 z-[80] backdrop-blur-sm"
        style={{ background: "rgba(11,10,8,0.96)" }}
        onClick={onClose}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="anim-up relative mx-auto grid h-full w-full max-w-[1480px] grid-cols-1 overflow-y-auto md:grid-cols-[1.25fr_1fr]"
        >
          <button onClick={onClose} className="absolute right-5 top-5 z-10 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.4em] text-bone/70 hover:text-blood">
            <span>close rite</span>
            <Sigil size={14} />
          </button>

          <div className="relative flex min-h-[60vh] items-center justify-center border-r border-blood/15 p-8 md:min-h-screen" style={{ background: "radial-gradient(ellipse at center, #0F0D0A, #0B0A08)" }}>
            <div aria-hidden className="pointer-events-none absolute inset-6">
              <Filigree className="absolute left-0 top-0" />
              <Filigree flip className="absolute right-0 top-0" />
              <Filigree className="absolute left-0 bottom-0 rotate-[270deg]" />
              <Filigree flip className="absolute right-0 bottom-0 rotate-180" />
            </div>
            <div aria-hidden className="pointer-events-none absolute left-10 top-10 font-mono text-[10px] uppercase tracking-[0.35em] text-blood/60">Plate · {product.id}</div>
            <div aria-hidden className="pointer-events-none absolute bottom-10 right-10 font-mono text-[10px] uppercase tracking-[0.35em] text-blood/60">{product.incantation}</div>
            <img src={product.sketch} alt={product.name} className="max-h-[80vh] max-w-[72%] object-contain" style={{ mixBlendMode: "screen", filter: "grayscale(0.6) contrast(1.08)" }} />
          </div>

          <div className="flex flex-col justify-between gap-10 ink-card px-8 py-14 md:px-12">
            <div>
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.4em] text-blood">
                <Crosshair />
                <span>Specimen · {product.id}</span>
              </div>
              <h2 className="mt-6 font-grotesque text-bone" style={{ fontSize: "clamp(28px, 3.6vw, 48px)", lineHeight: 1.15, letterSpacing: "0.04em" }}>{product.name}</h2>

              <div className="mt-8 space-y-4 font-mono text-[12px] uppercase tracking-[0.25em] text-bone/70">
                <div className="flex justify-between border-b border-blood/15 pb-3"><span className="text-bone/45">Edition</span><span>{product.edition}</span></div>
                <div className="flex justify-between border-b border-blood/15 pb-3"><span className="text-bone/45">Substrate</span><span>240gsm heavyweight cotton</span></div>
                <div className="flex justify-between border-b border-blood/15 pb-3"><span className="text-bone/45">Method</span><span>hand screen-printed · 2 layers</span></div>
                <div className="flex justify-between border-b border-blood/15 pb-3"><span className="text-bone/45">Pressed in</span><span>{product.city}, BE</span></div>
                <div className="flex justify-between border-b border-blood/15 pb-3"><span className="text-bone/45">Price</span><span className="blood-foil font-bold">{product.price}</span></div>
              </div>

              <p className="mt-8 max-w-[44ch] font-grotesque text-[13px] leading-[1.9] text-bone/75">
                An artifact, not an article of clothing. Worn nine nights before it is yours. Each piece arrives numbered in bone-ink and sealed with wax — the seal is to be broken only by its wearer.
              </p>
            </div>

            <div>
              <div className="mb-5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.4em] text-bone/55">
                <span>II · Choose Your Vessel</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {SIZES.map((s) => (<RuneCard key={s.key} size={s} active={size === s.key} onPick={setSize} />))}
              </div>
            </div>

            <div className="border-t border-blood/25 pt-6">
              <button onClick={handleAdd} disabled={adding} className="group flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-[0.45em] text-bone hover:text-blood">
                <span className="flex items-center gap-3">
                  <span className="text-blood" style={{ display: "inline-block", animation: adding ? "spin 1.2s linear infinite" : "none" }}>
                    <Sigil size={16} />
                  </span>
                  <span className="border-b border-blood/40 pb-0.5 group-hover:border-blood">
                    {adding ? "sealing…" : "commit to the vessel"}
                  </span>
                </span>
                <span className="blood-foil font-bold">{product.price}</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

// ---------- lore ----------
const Lore = () => (
  <section className="relative stage-bg px-6 py-32 md:py-48">
    <div aria-hidden className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent 0 2px, rgba(242,237,224,0.025) 2px 3px)" }} />
    <div className="mx-auto max-w-[640px]">
      <div className="mb-10 flex flex-col items-center gap-3 font-mono text-[10px] uppercase tracking-[0.5em] text-bone/55">
        <OrnateDivider className="opacity-80" />
        <span className="mt-2">II · The Doctrine</span>
      </div>

      <p className="font-grotesque text-bone/80" style={{ fontSize: "17px", lineHeight: 2.1, letterSpacing: "0.01em" }}>
        <span className="float-left mr-3 font-display blood-foil" style={{ fontSize: "96px", lineHeight: 0.8, marginTop: "8px" }}>H</span>
        oor-art was consecrated in a disused foundry on the eve of an unnamed feast. We make four garments a season; no more, no fewer. Every plate is drawn by one hand, pulled by one hand, and mailed in a wax-sealed parcel that is, by our reckoning, a small liturgy.
        <br /><br />
        We do not print on demand. We do not restock. We do not answer the question <em className="text-blood">when</em>. The cloth is heavy. The ink is bone. The edition closes when the edition closes.
      </p>

      <div className="mt-14 flex items-center justify-center gap-4 font-hand text-blood/80" style={{ fontSize: "24px" }}>
        — so it is drawn, so it is pressed —
      </div>

      <div className="mt-8 flex justify-center opacity-80">
        <HandMarkSmall height={36} />
      </div>
    </div>
  </section>
);

// ---------- footer ----------
const Footer = () => (
  <footer className="relative border-t border-blood/20 stage-bg px-6 py-14">
    <div className="mx-auto flex max-w-[1480px] flex-col items-center gap-6 md:flex-row md:justify-between">
      <div className="opacity-90"><HandMarkSmall height={30} /></div>
      <div className="font-mono text-[9px] uppercase tracking-[0.45em] text-bone/50 text-center">
        pressed in Antwerp · nothing returned · nothing restocked · MMXXVI
      </div>
      <div className="text-blood"><Sigil size={14} /></div>
    </div>
  </footer>
);

// ---------- cart ----------
const CartBadge = ({ items, onOpen }) => (
  <button
    onClick={onOpen}
    className="fixed right-6 top-6 z-[70] items-center gap-2 border border-blood/30 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.4em] text-bone/85 backdrop-blur hover:border-blood hover:text-blood"
    style={{ display: items.length ? "flex" : "none", background: "rgba(11,10,8,0.75)" }}
  >
    <Sigil size={12} className="text-blood" />
    <span>vessel · {items.length}</span>
  </button>
);

const CartDrawer = ({ items, open, onClose, onRemove }) => (
  <AnimatePresence>
    {open && (
      <motion.div
        key="cart-bg"
        className="fixed inset-0 z-[85]"
        style={{ background: "rgba(11,10,8,0.82)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
        onClick={onClose}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col border-l border-blood/25 ink-card p-8"
          style={{ animation: "slideInRight 800ms cubic-bezier(0.2,0.7,0.2,1) both" }}
        >
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.4em] text-bone/80">
              <Sigil size={14} className="text-blood" />
              <span>III · The Reliquary</span>
            </div>
            <button onClick={onClose} className="font-mono text-[10px] uppercase tracking-[0.4em] text-bone/60 hover:text-blood">seal</button>
          </div>

          <div className="flex-1 overflow-y-auto">
            {items.length === 0 ? (
              <div className="flex h-full items-center justify-center text-center font-hand text-blood/60" style={{ fontSize: "22px" }}>the vessel is empty</div>
            ) : (
              items.map((it, i) => (
                <div key={i} className="flex items-start justify-between gap-4 border-b border-blood/15 py-5">
                  <img src={it.sketch} alt="" className="h-20 w-16 object-contain" style={{ mixBlendMode: "screen", filter: "grayscale(0.7)" }} />
                  <div className="flex-1">
                    <div className="font-grotesque text-[14px] leading-tight tracking-[0.08em] text-bone">{it.name}</div>
                    <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.35em] text-blood/70">Specimen·{it.id} · size {it.size}</div>
                    <div className="mt-2 font-mono text-[10px] blood-foil font-bold">{it.price}</div>
                  </div>
                  <button onClick={() => onRemove(i)} className="font-mono text-[9px] uppercase tracking-[0.35em] text-bone/40 hover:text-blood">release</button>
                </div>
              ))
            )}
          </div>

          {items.length > 0 && (
            <div className="mt-6 border-t border-blood/25 pt-6">
              <div className="mb-4 flex justify-between font-mono text-[11px] uppercase tracking-[0.35em] text-bone/75">
                <span>sum</span>
                <span className="blood-foil font-bold">€{items.length * 120}</span>
              </div>
              <button className="group flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-[0.45em] text-bone hover:text-blood">
                <span className="flex items-center gap-3">
                  <Sigil size={14} className="text-blood" />
                  <span className="border-b border-blood/40 pb-0.5 group-hover:border-blood">consecrate order</span>
                </span>
              </button>
            </div>
          )}
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

// ---------- root ----------
function App() {
  const [active, setActive] = useState(null);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const scrollToVault = () => {
    const el = document.getElementById("vault");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="relative min-h-screen text-bone">
      <GrainLayer />
      <Vignette />
      <CartBadge items={cart} onOpen={() => setCartOpen(true)} />
      <Hero onEnter={scrollToVault} />
      <Collection onOpen={setActive} />
      <Lore />
      <Footer />
      {active && <ProductDetail product={active} onClose={() => setActive(null)} onAdd={(p) => setCart((c) => [...c, p])} />}
      <CartDrawer items={cart} open={cartOpen} onClose={() => setCartOpen(false)} onRemove={(i) => setCart((c) => c.filter((_, idx) => idx !== i))} />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
