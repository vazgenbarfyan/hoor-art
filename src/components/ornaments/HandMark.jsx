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

export default HandMark;
export { HandMarkSmall };
