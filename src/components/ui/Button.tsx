import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'lg';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconEnd?: ReactNode;
  /** Link que abre em outra aba: adiciona rel seguro e aviso para leitores de tela. */
  external?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonProps = BaseProps & { href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>;
type LinkProps = BaseProps & { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>;

const base =
  'relative inline-flex min-h-11 select-none items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[transform,box-shadow,background-color,border-color,color] duration-250 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-[1.1em] [&_svg]:shrink-0';

const variants: Record<Variant, string> = {
  primary:
    'btn-sheen overflow-hidden bg-[image:var(--gradient-brand)] text-canvas font-semibold shadow-e1 hover:shadow-glow hover:-translate-y-0.5',
  secondary:
    'border border-line-strong bg-white/[0.04] text-fg hover:border-violet/60 hover:bg-white/[0.08] hover:-translate-y-0.5',
  ghost: 'text-fg-2 hover:text-fg hover:bg-white/[0.06]',
};

const sizes: Record<Size, string> = {
  md: 'px-5 text-small',
  lg: 'px-6 text-body min-h-12',
};

export function Button(props: ButtonProps | LinkProps) {
  const {
    variant = 'secondary',
    size = 'md',
    icon,
    iconEnd,
    external,
    className,
    children,
  } = props;
  const classes = cn(base, variants[variant], sizes[size], className);
  const content = (
    <>
      {icon}
      <span>{children}</span>
      {iconEnd}
      {external && <span className="sr-only"> (abre em nova aba)</span>}
    </>
  );

  if (props.href !== undefined) {
    const {
      variant: _v,
      size: _s,
      icon: _i,
      iconEnd: _ie,
      external: _e,
      className: _c,
      children: _ch,
      ...anchor
    } = props;
    return (
      <a
        {...anchor}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }

  const {
    variant: _v,
    size: _s,
    icon: _i,
    iconEnd: _ie,
    external: _e,
    className: _c,
    children: _ch,
    type = 'button',
    ...button
  } = props;
  return (
    <button {...button} type={type} className={classes}>
      {content}
    </button>
  );
}
