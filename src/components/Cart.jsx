import { motion, AnimatePresence } from "framer-motion";
import Sigil from "./ornaments/Sigil.jsx";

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

export { CartBadge, CartDrawer };
