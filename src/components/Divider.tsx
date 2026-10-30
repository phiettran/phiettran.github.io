/** Filigree rule for the header. Draws in currentColor. */
export default function Divider({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 40"
      className={`block w-full ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <g
        stroke="currentColor"
        fill="none"
        strokeWidth="1.3"
        strokeLinecap="round"
      >
        <path d="M 128,20 L 262,20" />
        <path d="M 378,20 L 512,20" />
        <path d="M 128,20 C 118,12 102,13 98,20 C 102,27 118,28 128,20" />
        <path d="M 512,20 C 522,12 538,13 542,20 C 538,27 522,28 512,20" />
        <path d="M 300,20 C 288,10 268,14 270,23 C 272,31 288,30 294,22" />
        <path d="M 340,20 C 352,10 372,14 370,23 C 368,31 352,30 346,22" />
        <path d="M 300,20 C 308,14 312,10 320,4" />
        <path d="M 340,20 C 332,14 328,10 320,4" />
        <path d="M 300,20 C 308,26 312,30 320,36" />
        <path d="M 340,20 C 332,26 328,30 320,36" />
      </g>
      <g fill="currentColor">
        <path d="M 320,8 L 326,20 L 320,32 L 314,20 Z" />
        <path d="M 90,20 L 96,16 L 102,20 L 96,24 Z" />
        <path d="M 538,20 L 544,16 L 550,20 L 544,24 Z" />
      </g>
    </svg>
  );
}
