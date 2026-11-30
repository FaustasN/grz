import Link from 'next/link';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'dark' | 'outline' | 'light';
export type ButtonSize = 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-sans font-semibold whitespace-nowrap transition-[background-color,border-color,box-shadow,color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50 disabled:pointer-events-none';

const variants: Record<ButtonVariant, string> = {
  // Orange from the logo; navy text keeps contrast above 4.5:1.
  primary:
    'bg-accent text-ink shadow-[0_8px_20px_-8px_rgb(224_120_24/0.7)] hover:bg-accent-hover hover:shadow-[0_10px_24px_-8px_rgb(224_120_24/0.8)]',
  dark: 'bg-ink text-white hover:bg-brand',
  outline: 'border border-ink/15 bg-white text-ink hover:border-ink/40',
  // For dark backgrounds (hero, footer).
  light: 'border border-white/25 bg-white/5 text-white backdrop-blur-sm hover:bg-white/10',
};

const sizes: Record<ButtonSize, string> = {
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-13 px-7 text-base',
};

export function buttonClass(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  extra = ''
): string {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`.trim();
}

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<'button'>, 'className' | 'children'> & { href?: undefined };

type ButtonAsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<'a'>, 'className' | 'children' | 'href'> & { href: string };

/**
 * Shared call-to-action. Renders a <button>, or a link when `href` is given
 * (next/link for internal routes, a plain <a> for tel:, mailto: and external URLs).
 */
export default function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant = 'primary', size = 'md', className = '', children, ...rest } = props;
  const classes = buttonClass(variant, size, className);

  if (rest.href !== undefined) {
    const { href, ...anchorProps } = rest as Omit<ButtonAsLink, keyof CommonProps>;
    if (href.startsWith('/')) {
      return (
        <Link href={href} className={classes} {...anchorProps}>
          {children}
        </Link>
      );
    }
    const external = /^https?:/.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const { type = 'button', ...buttonProps } = rest as Omit<ButtonAsButton, keyof CommonProps>;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
