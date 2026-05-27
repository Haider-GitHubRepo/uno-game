import { Card } from '@/components/ui';
import type { UnoFeature } from '@/types';

interface FeatureCardProps {
  feature: UnoFeature;
}

export default function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <Card className="transition hover:-translate-y-1 hover:border-brand/40 hover:bg-slate-900/95">
      <h3 className="text-xl font-semibold text-slate-100">{feature.title}</h3>
      <p className="mt-3 text-slate-300 leading-7">{feature.description}</p>
    </Card>
  );
}
