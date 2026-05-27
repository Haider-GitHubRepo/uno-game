import { APP_SUBTITLE } from '@/constants/app';

export default function LandingHero() {
  return (
    <section className="hero-panel grid rounded-[32px] border border-slate-700 bg-slate-950/90 p-8 shadow-glow md:grid-cols-[1.4fr_1fr]">
      <div className="hero-copy space-y-6">
        <span className="hero-badge inline-flex rounded-full bg-brand/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-brand">
          Playful. Modern. Ready.
        </span>
        <h2 className="max-w-3xl text-4xl font-semibold text-slate-50">
          Build a polished UNO experience with clarity and speed.
        </h2>
        <p className="max-w-xl text-base leading-8 text-slate-300">{APP_SUBTITLE}</p>
      </div>
      <div className="hero-card grid place-items-center">
        <div className="card-shelf bg-slate-900/90">
          <div className="card color-red">+2</div>
          <div className="card color-yellow">4</div>
          <div className="card color-blue">Reverse</div>
          <div className="card color-green">Skip</div>
        </div>
      </div>
    </section>
  );
}
