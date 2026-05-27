interface PlaceholderCardProps {
  title?: string;
  label?: string;
  color?: 'red' | 'yellow' | 'blue' | 'green';
}

const colorMap: Record<NonNullable<PlaceholderCardProps['color']>, string> = {
  red: 'bg-gradient-to-br from-red-500 to-red-600',
  yellow: 'bg-gradient-to-br from-amber-400 to-amber-500',
  blue: 'bg-gradient-to-br from-sky-500 to-blue-600',
  green: 'bg-gradient-to-br from-emerald-500 to-emerald-600',
};

export default function PlaceholderCard({
  title = 'UNO',
  label = 'Play',
  color = 'red',
}: PlaceholderCardProps) {
  return (
    <div
      className={`grid place-items-center rounded-[28px] border border-slate-700 p-8 shadow-soft ${colorMap[color]}`}
    >
      <div className="grid gap-4 text-center text-slate-100">
        <span className="text-sm uppercase tracking-[0.32em] text-slate-400">Card preview</span>
        <div className="text-5xl font-bold">{title}</div>
        <div className="text-3xl font-semibold text-slate-200">{label}</div>
      </div>
    </div>
  );
}
