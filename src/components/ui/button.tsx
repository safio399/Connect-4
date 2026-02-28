import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';

import { cn } from '@/lib/utils';

type ButtonVariant = 'default' | 'ghost' | 'outline' | 'secondary';
type ButtonSize = 'default' | 'sm' | 'lg' | 'icon';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variants: Record<ButtonVariant, string> = {
  default:
    'bg-gradient-to-r from-sky-500 via-cyan-400 to-indigo-500 text-slate-50 hover:brightness-110 shadow-glow',
  ghost:
    'bg-transparent hover:bg-white/5 text-slate-200 border border-white/5 shadow-none',
  outline:
    'border border-slate-700 bg-slate-900/40 hover:bg-slate-900/60 text-slate-100',
  secondary:
    'bg-slate-800/70 hover:bg-slate-800 text-slate-100 border border-white/5',
};

const sizes: Record<ButtonSize, string> = {
  default: 'h-11 px-5 text-sm font-medium rounded-full',
  sm: 'h-9 px-4 text-xs rounded-full',
  lg: 'h-12 px-7 text-base rounded-full',
  icon: 'h-10 w-10 rounded-full',
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'default',
      size = 'default',
      asChild = false,
      ...props
    },
    ref,
  ) => {
    const resolvedVariant = (variant ?? 'default') as ButtonVariant;
    const resolvedSize = (size ?? 'default') as ButtonSize;

    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(
          'inline-flex items-center justify-center transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 disabled:pointer-events-none disabled:opacity-50',
          variants[resolvedVariant],
          sizes[resolvedSize],
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';

export { Button };


