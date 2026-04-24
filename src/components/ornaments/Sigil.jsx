const Sigil = ({ size = 14, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className={className} aria-hidden>
    <circle cx="12" cy="12" r="10.5" />
    <path d="M2 12 L22 12 M12 2 L12 22" />
    <path d="M5 5 L19 19 M19 5 L5 19" strokeOpacity="0.45" />
    <circle cx="12" cy="12" r="3.5" />
    <circle cx="12" cy="12" r="1" fill="currentColor" />
  </svg>
);

export default Sigil;
