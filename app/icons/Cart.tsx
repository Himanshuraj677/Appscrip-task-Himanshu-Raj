export const Cart = ({ size = 20, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M5 6H19L17.5 19H6.5L5 6Z"
      stroke="#292D32"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <circle cx="10" cy="21" r="1" fill="#292D32" />
    <circle cx="16" cy="21" r="1" fill="#292D32" />
  </svg>
);
