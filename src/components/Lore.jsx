import OrnateDivider from "./ornaments/OrnateDivider.jsx";
import { HandMarkSmall } from "./ornaments/HandMark.jsx";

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

export default Lore;
