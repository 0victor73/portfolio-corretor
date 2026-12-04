import type { ReactNode } from "react";
import { RevealText } from "./RevealText";

type Props = {
  index: string;
  eyebrow: string;
  title: string[];
  id?: string;
  aside?: ReactNode;
  className?: string;
};

/** Cabeçalho editorial: linha fina, numeração, rótulo e título em escala muito grande. */
export function SectionHeading({ index, eyebrow, title, id, aside, className = "" }: Props) {
  return (
    <header className={className}>
      <div className="flex items-center gap-4 border-t border-line pt-5 text-[0.75rem] uppercase tracking-[0.22em] text-mute">
        <span className="font-display text-base italic tracking-normal text-champagne">{index}</span>
        <span aria-hidden className="h-px w-8 bg-line" />
        <span>{eyebrow}</span>
      </div>
      <div className="mt-8 flex flex-col gap-8 md:mt-12 lg:flex-row lg:items-end lg:justify-between">
        <RevealText
          id={id}
          lines={title}
          className="font-display text-[clamp(2.9rem,9vw,8.5rem)] font-light leading-[0.92] tracking-[-0.02em]"
        />
        {aside && <div className="max-w-sm text-pretty text-mute lg:pb-4">{aside}</div>}
      </div>
    </header>
  );
}
