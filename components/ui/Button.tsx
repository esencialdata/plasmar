import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "light" | "outline";
type Size = "sm" | "md" | "lg";

type BaseProps = {
  variant?: Variant;
  size?: Size;
  external?: boolean;
  className?: string;
  children: ReactNode;
};

type LinkButtonProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

type ActionButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | ActionButtonProps;

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-ink text-paper hover:bg-accent focus-visible:outline-ink",
  light:
    "bg-paper text-ink hover:bg-white focus-visible:outline-paper",
  outline:
    "border border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-paper focus-visible:outline-ink",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-4 py-2 text-xs sm:text-sm",
  md: "px-5 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-[0.95rem]",
  lg: "px-6 py-4 text-base sm:px-8 sm:py-4.5 sm:text-lg",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    external,
    className = "",
    children,
    ...rest
  } = props;

  const isExternalLink =
    external ??
    ("href" in props &&
      typeof props.href === "string" &&
      /^https?:\/\//.test(props.href));

  const classes = [
    "group inline-flex items-center justify-center gap-2.5 rounded-[2px] font-medium tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none",
    variantStyles[variant],
    sizeStyles[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{children}</span>
      {isExternalLink ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          fill="none"
          className="h-3 w-3 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
        >
          <path
            d="M2.5 9.5L9.5 2.5M9.5 2.5H3.75M9.5 2.5V8.25"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="square"
          />
        </svg>
      ) : null}
    </>
  );

  if ("href" in rest && typeof rest.href === "string") {
    const { href, ...anchorProps } = rest;
    return (
      <a
        href={href}
        target={isExternalLink ? "_blank" : anchorProps.target}
        rel={isExternalLink ? "noopener noreferrer" : anchorProps.rel}
        className={classes}
        {...anchorProps}
      >
        {content}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type={buttonProps.type ?? "button"}
      className={classes}
      {...buttonProps}
    >
      {content}
    </button>
  );
}
