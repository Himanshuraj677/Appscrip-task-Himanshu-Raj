export const Heart = ({ size = 20, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M12 20.25S4.5 15 4.5 9.75C4.5 6.75 6.75 4.5 9.75 4.5C11.25 4.5 12 5.25 12 5.25C12 5.25 12.75 4.5 14.25 4.5C17.25 4.5 19.5 6.75 19.5 9.75C19.5 15 12 20.25 12 20.25Z"
      stroke="#292D32"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
