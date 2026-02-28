import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatScore = (value: number) => {
  if (Math.abs(value) < 10) {
    return value.toFixed(1);
  }

  return value.toFixed(0);
};



