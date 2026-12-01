/**
 * A slow strip of place names. One moving track holds two identical lists:
 * the first is real text for readers and search engines; the second is a copy
 * that only exists so the loop has no gap, so it is hidden from assistive tech
 * and inert. Moving the single track by half keeps both lists locked together.
 * A mouse hovering pauses it; reduced motion turns it into a still, wrapped
 * list.
 */
export function Marquee({ label, items }: { label: string; items: readonly string[] }) {
  const list = (hidden: boolean) => (
    <ul className="marquee-list" aria-hidden={hidden || undefined} inert={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="marquee-word">
          {item}
        </li>
      ))}
    </ul>
  );
  return (
    <div role="group" aria-label={label} className="marquee fade-edges">
      <div className="marquee-track">
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}
