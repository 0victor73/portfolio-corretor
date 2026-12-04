import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "./icons";

type Variant = "solid" | "outline" | "ghost";

const variants: Record<Variant, string> = {
  solid: "bg-champagne text-ink hover:bg-champagne-soft",
  outline: "border border-line text-bone hover:border-champagne hover:text-champagne",
  ghost: "text-bone hover:text-champagne px-0!",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode | false;
  external?: boolean;
  className?: string;
} & Omit<ComponentProps<"a">, "href" | "children">;

/**
 * Botão-link com efeito de “rolagem” do texto no hover (só transform).
 * Sempre ≥ 44px de altura (área de toque).
 */
export function ButtonLink({ href, children, variant = "solid", icon, external, className = "", ...rest }: Props) {
  const cls = `group relative inline-flex min-h-11 items-center justify-center gap-3 overflow-hidden rounded-full px-6 py-3 text-[0.8125rem] font-medium uppercase tracking-[0.14em] transition-colors duration-500 ${variants[variant]} ${className}`;
  const content = (
    <>
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-full motion-reduce:group-hover:translate-y-0">{children}</span>
        <span aria-hidden className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0 motion-reduce:hidden">
          {children}
        </span>
      </span>
      {icon !== false && <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1">{icon ?? <ArrowRight width={18} height={18} />}</span>}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {content}
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {content}
    </Link>
  );
}
