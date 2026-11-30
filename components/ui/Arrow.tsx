type ArrowProps = { dir?: "right" | "left"; size?: number; className?: string };

export function Arrow({ dir = "right", size = 12, className = "" }: ArrowProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className={className}
      style={dir === "left" ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d="M9.7 6.6H0V5.4h9.7L5.14.84 6 0l6 6-6 6-.86-.84L9.7 6.6Z" fill="currentColor" />
    </svg>
  );
}
