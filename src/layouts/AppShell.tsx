import type { ReactNode } from 'react';

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  return <div className="app-shell bg-slate-950/95 text-slate-100">{children}</div>;
}
