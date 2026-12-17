import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "md" | "sm";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-on shadow-xs hover:bg-accent-hover active:bg-accent-hover disabled:bg-rule-strong disabled:text-ink-faint disabled:shadow-none",
  secondary:
    "bg-surface text-ink border border-rule-strong shadow-xs hover:bg-paper-sunk hover:border-ink-faint/60",
  ghost: "bg-transparent text-ink-soft hover:bg-paper-sunk hover:text-ink",
  danger:
    "bg-surface text-late border border-rule-strong shadow-xs hover:border-late/45 hover:bg-late/5",
};

const SIZES: Record<Size, string> = {
  md: "min-h-10 px-5 text-[14px]",
  sm: "min-h-9 px-4 text-[13px]",
};

const BASE =
  "press inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap";

/** The same styling for anchors, so a link that acts as a button looks like one. */
export function buttonClasses(variant: Variant = "primary", size: Size = "md") {
  return `${BASE} ${SIZES[size]} ${VARIANTS[variant]}`;
}

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  pending?: boolean;
};

export function Button({
  variant = "primary",
  size = "md",
  pending = false,
  className = "",
  children,
  disabled,
  ...rest
}: Props) {
  return (
    <button
      {...rest}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
      className={`${BASE} disabled:cursor-not-allowed disabled:active:scale-100 ${SIZES[size]} ${VARIANTS[variant]} ${className}`}
    >
      {pending && (
        <span
          aria-hidden
          className="size-3.5 animate-spin rounded-full border-[1.5px] border-current border-t-transparent opacity-70"
        />
      )}
      {children}
    </button>
  );
}
