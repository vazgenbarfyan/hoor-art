const Crosshair = ({ size = 10 }) => (
  <svg width={size} height={size} viewBox="0 0 10 10" className="shrink-0">
    <path d="M0 5 H10 M5 0 V10" stroke="currentColor" strokeWidth="0.5" />
  </svg>
);

export default Crosshair;
