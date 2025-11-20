export const CloseIcon = ({ size = 20, className }: { size?: number; className?: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    className={className}
    fill="none"
  >
    <path
      d="M6 6L18 18M18 6L6 18"
      stroke="#292D32"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);
