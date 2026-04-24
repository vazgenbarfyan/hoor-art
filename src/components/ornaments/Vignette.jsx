const Vignette = () => (
  <div
    aria-hidden
    className="pointer-events-none fixed inset-0 z-[55]"
    style={{ background: "radial-gradient(ellipse at center, transparent 60%, rgba(11,10,8,0.6) 100%)" }}
  />
);

export default Vignette;
