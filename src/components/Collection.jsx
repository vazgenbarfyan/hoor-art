import { useState } from "react";
import { PRODUCTS } from "../data/products.js";
import Sigil from "./ornaments/Sigil.jsx";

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

export default Collection;
