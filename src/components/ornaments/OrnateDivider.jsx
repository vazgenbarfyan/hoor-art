// ornate divider — blood-red
const OrnateDivider = ({ className = "" }) => (
  <div className={`flex items-center justify-center gap-4 ${className}`}>
    <svg width="180" height="12" viewBox="0 0 180 12" aria-hidden>
      <defs>
        <linearGradient id="divG" x1="0" y1="0" x2="180" y2="0">
          <stop offset="0" stopColor="#6B0F0F" stopOpacity="0" />
          <stop offset="0.5" stopColor="#C73030" />
          <stop offset="1" stopColor="#6B0F0F" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 6 L170 6" stroke="url(#divG)" strokeWidth="0.9" />
      <path d="M170 6 L175 3 L175 9 Z" fill="#C73030" />
    </svg>
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
      <circle cx="11" cy="11" r="4" fill="none" stroke="#C73030" strokeWidth="0.9" />
      <circle cx="11" cy="11" r="1.6" fill="#C73030" />
      <path d="M11 1 L11 5 M11 17 L11 21 M1 11 L5 11 M17 11 L21 11" stroke="#C73030" strokeWidth="0.9" />
    </svg>
    <svg width="180" height="12" viewBox="0 0 180 12" aria-hidden>
      <path d="M10 6 L180 6" stroke="url(#divG)" strokeWidth="0.9" />
      <path d="M10 6 L5 3 L5 9 Z" fill="#C73030" />
    </svg>
  </div>
);

export default OrnateDivider;
