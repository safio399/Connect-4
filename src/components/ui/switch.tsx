import * as React from 'react';
import { cn } from '@/lib/utils';

interface SwitchProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  ({ className, checked = false, onCheckedChange, ...props }, ref) => (
    <button
      type="button"
      aria-pressed={checked}
      onClick={() => onCheckedChange?.(!checked)}
      ref={ref}
      className={cn(
        'relative inline-flex h-7 w-12 items-center rounded-full border border-white/10 transition-colors duration-200',
        checked ? 'bg-sky-500/80 shadow-glow' : 'bg-slate-800/70',
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          'inline-block h-5 w-5 transform rounded-full bg-white shadow-lg transition duration-200',
          checked ? 'translate-x-5' : 'translate-x-1',
        )}
      />
    </button>
  ),
);
Switch.displayName = 'Switch';


