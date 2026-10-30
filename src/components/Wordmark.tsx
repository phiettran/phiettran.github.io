/**
 * The name, set in the display face. The cream-to-red break is a hard stop
 * — two gradient stops at the same offset — so it cuts straight through a
 * letter rather than fading. Hero drives --mark-break as you scroll, so the
 * red advances and retreats across the name.
 */
export default function Wordmark({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <span
      aria-label={text}
      className={`mark ${className}`}
      style={{
        backgroundImage: `linear-gradient(100deg,
          var(--color-chalk) 0 var(--mark-break, 52%),
          var(--color-red) var(--mark-break, 52%) 100%)`,
      }}
    >
      {text}
    </span>
  );
}
