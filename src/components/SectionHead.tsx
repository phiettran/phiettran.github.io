/** Section header, written as the command that would print the section. */
export default function SectionHead({
  index,
  title,
  command,
  note,
}: {
  index: number;
  title: string;
  command?: string;
  note?: string;
}) {
  return (
    <header>
      {command && (
        <p className="chrome text-xs text-dim">
          <span className="text-accent">~</span>
          <span className="text-ash"> $ </span>
          {command}
        </p>
      )}
      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-[clamp(1.9rem,5vw,2.75rem)] leading-none">
          <span className="chrome mr-3 align-middle text-[0.4em] text-accent">
            {String(index).padStart(2, "0")}
          </span>
          {title}
        </h2>
        {note && <span className="chrome text-xs text-ash">{note}</span>}
      </div>
      <div className="mt-5 h-px bg-gradient-to-r from-accent/40 via-hair to-transparent" />
    </header>
  );
}
