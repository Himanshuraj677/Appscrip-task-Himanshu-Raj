export const Search = ({ size = 20, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className}>
    <circle cx="9" cy="9" r="6" stroke="#292D32" strokeWidth="1.5"/>
    <path d="M13.5 13.5L17 17" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);
