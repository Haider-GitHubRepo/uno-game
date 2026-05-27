import type { ReactNode } from 'react';

interface TypographyProps {
  children: ReactNode;
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'label';
  className?: string;
}

const elementMap = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  body: 'p',
  label: 'span',
} as const;

const variantStyles: Record<keyof typeof elementMap, string> = {
  h1: 'text-4xl font-semibold text-slate-50',
  h2: 'text-3xl font-semibold text-slate-100',
  h3: 'text-2xl font-semibold text-slate-100',
  body: 'text-base text-slate-300 leading-8',
  label: 'text-xs uppercase tracking-[0.24em] text-brand',
};

export default function Typography({
  variant = 'body',
  className = '',
  children,
}: TypographyProps) {
  const Tag = elementMap[variant] as keyof JSX.IntrinsicElements;
  return <Tag className={`${variantStyles[variant]} ${className}`}>{children}</Tag>;
}
