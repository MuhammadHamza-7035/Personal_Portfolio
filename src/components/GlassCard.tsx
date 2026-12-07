import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';
import { cn } from '../lib/utils';

export type GlassCardPadding = 'none' | 'md' | 'lg';

interface GlassCardOwnProps<E extends ElementType> {
  /** Element or component to render. Defaults to "div". */
  as?: E;
  /** Lifts 4px on hover. Pointer devices only, disabled for reduced motion. */
  hoverLift?: boolean;
  padding?: GlassCardPadding;
  className?: string;
  children?: ReactNode;
}

export type GlassCardProps<E extends ElementType> = GlassCardOwnProps<E> &
  Omit<ComponentPropsWithoutRef<E>, keyof GlassCardOwnProps<E>>;

const paddingClasses: Record<GlassCardPadding, string> = {
  none: '',
  md: 'p-6 sm:p-8',
  lg: 'p-8 sm:p-10',
};

export default function GlassCard<E extends ElementType = 'div'>({
  as,
  hoverLift = false,
  padding = 'md',
  className,
  children,
  ...rest
}: GlassCardProps<E>) {
  const Component: ElementType = as ?? 'div';

  return (
    <Component
      className={cn(
        'glass transition-[transform,border-color,background-color,box-shadow] duration-base ease-out-strong',
        paddingClasses[padding],
        hoverLift &&
          'motion-safe:[@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-white/20',
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}