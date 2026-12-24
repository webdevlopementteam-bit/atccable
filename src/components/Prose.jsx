import { Check } from "@/components/Icons";

// Building blocks for long-form content pages (product write-ups, guides).

export const linkCls = "font-medium text-brand-600 underline-offset-2 hover:underline";

export function H2({ children, id }) {
  return (
    <h2 id={id} className="mt-16 scroll-mt-32 font-display text-2xl font-semibold tracking-tight text-ink first:mt-0 md:text-3xl">
      {children}
    </h2>
  );
}

export function P({ children }) {
  return <p className="mt-5 text-[17px] leading-relaxed text-ink/70">{children}</p>;
}

// items: strings, or [label, text] pairs rendered as "**label**: text".
// `numbered` shows 1, 2, 3… in the markers instead of ticks.
export function Bullets({ items, numbered = false }) {
  const List = numbered ? "ol" : "ul";
  return (
    <List className="mt-6 space-y-3">
      {items.map((item, i) => {
        const [label, text] = Array.isArray(item) ? item : [null, item];
        return (
          <li key={i} className="flex gap-3 text-[16px] leading-relaxed text-ink/75">
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-50 text-xs font-semibold text-brand-500">
              {numbered ? i + 1 : <Check className="h-3.5 w-3.5" />}
            </span>
            <span>
              {label && <strong className="font-semibold text-ink">{label}: </strong>}
              {text}
            </span>
          </li>
        );
      })}
    </List>
  );
}
