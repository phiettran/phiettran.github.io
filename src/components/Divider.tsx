/** Measuring-tape rule for the docked header: minor ticks every 8 units,
 *  major ticks every 64, and a centre marker. Draws in currentColor. */
export default function Divider({ className = "" }: { className?: string }) {
  const ticks = Array.from({ length: 81 }, (_, i) => i * 8);
  return (
    <svg
      viewBox="0 0 640 20"
      className={`block w-full ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="currentColor" strokeWidth="1" shapeRendering="crispEdges">
        <path d="M 0,10.5 L 640,10.5" opacity="0.6" />
        {ticks.map((x) => {
          const major = x % 64 === 0;
          return (
            <path
              key={x}
              d={`M ${x + 0.5},${major ? 3 : 7} L ${x + 0.5},10.5`}
              opacity={major ? 0.9 : 0.45}
            />
          );
        })}
      </g>
      <path d="M 314,16 L 320,10.5 L 326,16 Z" fill="var(--color-accent)" />
    </svg>
  );
}
