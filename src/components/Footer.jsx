import { HandMarkSmall } from "./ornaments/HandMark.jsx";
import Sigil from "./ornaments/Sigil.jsx";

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

export default Footer;
