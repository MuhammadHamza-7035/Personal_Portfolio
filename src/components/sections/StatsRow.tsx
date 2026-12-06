import GlassCard from '../GlassCard';
import Reveal from '../Reveal';
import CountUp from '../CountUp';
import { content } from '../../data/content';
import { useReducedMotionSafe } from '../../lib/motion';

interface StatItem {
  id: string;
  label: string;
  value: string;
}

const stats: StatItem[] = [
  { id: 'age', label: content.statLabels.age, value: content.age },
  { id: 'years-exp', label: content.statLabels.yearsExp, value: content.yearsExp },
  { id: 'projects-done', label: content.statLabels.projectsDone, value: content.projectsDone },
];

export default function StatsRow() {
  const { reduced } = useReducedMotionSafe();

  return (
    <div className="container-page pb-section">
      <Reveal
        as="ul"
        stagger
        role="list"
        className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4"
      >
        {stats.map((stat) => (
          <Reveal as="li" key={stat.id} className="h-full">
            <GlassCard padding="none" className="h-full p-5 sm:p-7 lg:p-8">
              <div className="flex h-full flex-col-reverse justify-end gap-3">
                <p className="font-mono text-label uppercase text-muted">
                  {stat.label}
                </p>
                <p
                  className="font-mono text-headline font-medium leading-none tracking-tight text-accent tabular-nums"
                >
                  <CountUp value={stat.value} reduced={reduced} />
                </p>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </Reveal>
    </div>
  );
}