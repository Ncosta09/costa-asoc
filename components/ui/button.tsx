import Link from "next/link";
import {
  forwardRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "navy" | "light" | "outline-light";
type Size = "default" | "lg" | "sm";

// Botones del rediseño (Figma 2026-11): píldora, Manrope semibold.
// - primary / navy: "Botón/Principal · fondo claro" (navy con texto #DBEBFF).
// - light: "Botón/Principal · fondo oscuro" (celeste #C5D5EA con texto navy).
// - secondary: "Botón/Secundario" (borde navy 2px).
// - outline-light: secundario sobre fondo oscuro (borde blanco).
const variants: Record<Variant, string> = {
  primary: "bg-navy-900 text-sky-100 hover:bg-navy-700 active:translate-y-px",
  navy: "bg-navy-900 text-sky-100 hover:bg-navy-700 active:translate-y-px",
  light: "bg-navy-200 text-navy-900 hover:bg-white active:translate-y-px",
  secondary:
    "border-2 border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-sky-100 active:translate-y-px",
  "outline-light":
    "border-2 border-white text-white hover:bg-white hover:text-navy-900 active:translate-y-px",
  ghost: "text-navy-900 hover:bg-navy-100/60 active:translate-y-px",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-[15px]",
  default: "h-12 px-6 text-[16px]",
  lg: "h-14 px-7 text-[17px]",
};

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-[background-color,color,transform,box-shadow] duration-200 ease-[var(--ease-out-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface,var(--color-cream-50))] focus-visible:ring-[var(--ring,var(--color-navy-900))] disabled:opacity-60 disabled:pointer-events-none whitespace-nowrap";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(props, ref) {
    const { variant = "primary", size = "default", className, children, ...rest } = props;
    const classes = cn(base, variants[variant], sizes[size], className);

    if ("href" in rest && rest.href !== undefined) {
      const { href, external, ...anchorProps } = rest;
      const isExternal = external ?? /^https?:\/\//.test(href);
      // tel:/mailto: van en un <a> plano: ni pestaña nueva ni navegación de Next.
      if (/^(tel|mailto):/.test(href)) {
        return (
          <a ref={ref as React.Ref<HTMLAnchorElement>} href={href} className={classes} {...anchorProps}>
            {children}
          </a>
        );
      }
      if (isExternal) {
        return (
          <a
            ref={ref as React.Ref<HTMLAnchorElement>}
            href={href}
            className={classes}
            target="_blank"
            rel="noopener noreferrer"
            {...anchorProps}
          >
            {children}
          </a>
        );
      }
      return (
        <Link
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          {...anchorProps}
        >
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref as React.Ref<HTMLButtonElement>} className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
        {children}
      </button>
    );
  },
);
