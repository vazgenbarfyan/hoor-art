import Sigil from "./Sigil";

const CursorSigil = () => (
  <span aria-hidden className="inline-flex items-center justify-center text-blood" style={{ animation: "sigilFlicker 2.4s linear infinite" }}>
    <Sigil size={18} />
  </span>
);

export default CursorSigil;
