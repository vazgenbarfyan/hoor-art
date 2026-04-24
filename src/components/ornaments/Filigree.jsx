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

export default Filigree;
