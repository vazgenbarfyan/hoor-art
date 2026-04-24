import { useState, useEffect } from "react";
import sketch01 from "../../assets/sketch-01.jpg";
import Filigree from "./ornaments/Filigree.jsx";
import Sigil from "./ornaments/Sigil.jsx";
import Crosshair from "./ornaments/Crosshair.jsx";
import OrnateDivider from "./ornaments/OrnateDivider.jsx";
import HandMark from "./ornaments/HandMark.jsx";
import CursorSigil from "./ornaments/CursorSigil.jsx";

const Hero = ({ onEnter, brandCaps }) => {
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
        <img src={sketch01} alt="" aria-hidden className="h-[120%] w-auto object-contain opacity-[0.10]" style={{ filter: "grayscale(1) contrast(1.1)" }} />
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
        <span className="font-mono">{brandCaps}</span>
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

export default Hero;
