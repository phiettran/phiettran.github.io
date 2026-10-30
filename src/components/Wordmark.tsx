/**
 * The name, set in the display face. The cream-to-accent break is a hard stop
 * — two gradient stops at the same offset — so it cuts straight through a
 * letter rather than fading. Hero drives --mark-break as you scroll, so the
 * accent advances and retreats across the name.
 */
export default function Wordmark({
  text,
  className = "",
  ref,
}: {
  text: string;
  className?: string;
  ref?: React.Ref<HTMLSpanElement>;
}) {
  return (
    <span
      ref={ref}
      aria-label={text}
      className={`mark ${className}`}
      style={{
        backgroundImage: `linear-gradient(100deg,
          var(--color-chalk) 0 var(--mark-break, 52%),
          var(--color-accent) var(--mark-break, 52%) 100%)`,
      }}
    >
      {text}
    </span>
  );
}
