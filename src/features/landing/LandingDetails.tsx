import { Card } from '@/components/ui';

const techStack = ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'GSAP', 'Storybook'];

const architectureHighlights = [
  {
    title: 'Component-driven UI',
    description:
      'A modular structure for cards, layouts, and visual systems that scale with features.',
  },
  {
    title: 'Storybook-first design',
    description: 'A living component library for fast iteration and polished demo delivery.',
  },
  {
    title: 'Animation utilities',
    description: 'Reusable GSAP motion helpers for hover, deal, flip, and stack interactions.',
  },
];

const roadmapItems = [
  {
    title: 'Design system expansion',
    detail: 'Add a unified token palette, menu patterns, and multiplayer lobby flows.',
  },
  {
    title: 'Playable prototype',
    detail: 'Move from showcase motion to lightweight UNO gameplay interaction states.',
  },
  {
    title: 'Deployment readiness',
    detail: 'Launch a production-ready frontend with build, test, and Storybook demos.',
  },
];

export default function LandingDetails() {
  return (
    <section className="landing-details grid gap-8">
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="eyebrow text-brand">Tech stack</p>
              <h3 className="mt-2 text-2xl font-semibold text-slate-50">
                Built with modern frontend tooling.
              </h3>
            </div>
            <div className="rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs uppercase tracking-[0.26em] text-brand">
              Solid foundation
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {techStack.map((item) => (
              <div
                key={item}
                className="rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-200 shadow-sm"
              >
                {item}
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-6">
          <div>
            <p className="eyebrow text-brand">Architecture highlights</p>
            <h3 className="mt-2 text-2xl font-semibold text-slate-50">
              A professional foundation for future UNO features.
            </h3>
          </div>
          <div className="space-y-4">
            {architectureHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5"
              >
                <h4 className="text-lg font-semibold text-slate-100">{item.title}</h4>
                <p className="mt-2 text-slate-300 leading-7">{item.description}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-6">
          <div>
            <p className="eyebrow text-brand">Future roadmap</p>
            <h3 className="mt-2 text-2xl font-semibold text-slate-50">
              Planned milestones for the next build phase.
            </h3>
          </div>
          <div className="space-y-4">
            {roadmapItems.map((item, index) => (
              <div key={item.title} className="flex gap-4">
                <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-brand/15 text-brand ring-1 ring-brand/20">
                  {index + 1}
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-slate-100">{item.title}</h4>
                  <p className="mt-1 text-slate-300 leading-7">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-6">
          <div>
            <p className="eyebrow text-brand">Storybook showcase</p>
            <h3 className="mt-2 text-2xl font-semibold text-slate-50">
              Component-driven craft with Storybook.
            </h3>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 text-slate-300">
            <p className="leading-7">
              The component library is organized for fast iteration and visual validation. Storybook
              brings the UNO card system and motion prototypes together in one place.
            </p>
            <a
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-brand px-5 py-3 text-sm font-semibold uppercase tracking-[0.24em] text-slate-950 transition hover:bg-brand/90"
              href="http://localhost:6006"
              target="_blank"
              rel="noreferrer"
            >
              Open Storybook
            </a>
          </div>
        </Card>
      </div>
    </section>
  );
}
