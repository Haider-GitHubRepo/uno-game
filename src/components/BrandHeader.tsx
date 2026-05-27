import { APP_NAME } from '@/constants/app';

export default function BrandHeader() {
  return (
    <header className="brand-header flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="eyebrow tracking-[0.24em] text-brand">UNO Design Foundation</p>
        <h1 className="text-4xl font-semibold text-slate-50">{APP_NAME}</h1>
      </div>
      <div className="brand-pill rounded-full border border-slate-700 bg-slate-950/70 px-4 py-2 text-sm text-slate-300">
        Phase 0 • Frontend First
      </div>
    </header>
  );
}
