import { twMerge } from 'tailwind-merge';
import { ClassValue, clsx } from 'clsx';

const mergeClasses = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};

const transform = (value: boolean | string): boolean => {
  return typeof value === 'string' ? value === '' : value;
};

export { transform, mergeClasses };
