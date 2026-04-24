import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sigil from "./ornaments/Sigil.jsx";
import Crosshair from "./ornaments/Crosshair.jsx";
import Filigree from "./ornaments/Filigree.jsx";

const SIZES = [
  { key: "S", rune: "ᛋ", label: "Small" },
  { key: "M", rune: "ᛗ", label: "Medium" },
  { key: "L", rune: "ᛚ", label: "Large" },
  { key: "XL", rune: "ᛉ", label: "X-Large" },
];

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

export default ProductDetail;
