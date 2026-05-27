import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`rounded-[24px] border border-slate-700 bg-slate-950/90 p-6 shadow-soft ${className}`}
    >
      {children}
    </div>
  );
}
