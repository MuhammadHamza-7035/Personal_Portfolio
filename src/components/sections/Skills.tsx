import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import {
  BrainCircuit,
  Code2,
  GitBranch,
  LineChart,
  Server,
  Smartphone,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';
import type { Transition } from 'motion/react';
import GlassCard from '../GlassCard';
import Pill from '../Pill';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';
import { content } from '../../data/content';
import {
  DURATION,
  EASE_IN_OUT,
  EASE_OUT,
  useReducedMotionSafe,
} from '../../lib/motion';
import { cn } from '../../lib/utils';

const categoryIcons: Record<string, LucideIcon> = {
  'skills-1': Code2,
  'skills-2': LineChart,
  'skills-3': BrainCircuit,
  'skills-4': Smartphone,
  'skills-5': Server,
  'skills-6': GitBranch,
};

/** Delay between each tag lighting up inside the newly active group. */
const TAG_STAGGER = 0.015;

export default function Skills() {
  const copy = content.sections.skills;
  const groups = content.skills;
  const [activeId, setActiveId] = useState(groups[0]?.id ?? '');
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const { reduced } = useReducedMotionSafe();

  const cardLayoutTransition: Transition = reduced
    ? { layout: { duration: 0 } }
    : {
        layout: { duration: DURATION.fast, ease: EASE_IN_OUT },
        scale: { duration: DURATION.micro, ease: EASE_OUT },
      };

  const descriptionTransition: Transition = reduced
    ? {
        height: { duration: 0 },
        opacity: { duration: DURATION.reduced, ease: EASE_OUT },
      }
    : {
        height: { duration: DURATION.base, ease: EASE_OUT },
        opacity: { duration: DURATION.fast, ease: EASE_OUT },
      };

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
      return;
    }

    event.preventDefault();
    const direction = event.key === 'ArrowDown' ? 1 : -1;
    const nextIndex = (index + direction + groups.length) % groups.length;
    buttonRefs.current[nextIndex]?.focus();
  }

  return (
    <section
      aria-labelledby="skills-heading"
      className="container-page pb-section"
    >
      <Reveal>
        <SectionHeading
          id="skills-heading"
          label={copy.label}
          heading={copy.heading}
          subtext={copy.subtext}
        />
      </Reveal>

      <div className="mt-10 grid gap-4 sm:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6">
        <div
          role="group"
          aria-label="Skill categories"
          className="flex flex-col gap-3"
        >
          {groups.map((group, index) => {
            const isActive = group.id === activeId;
            const Icon = categoryIcons[group.id] ?? Code2;

            return (
              <motion.button
                key={group.id}
                layout="position"
                transition={cardLayoutTransition}
                whileTap={reduced ? undefined : { scale: 0.97 }}
                ref={(node) => {
                  buttonRefs.current[index] = node;
                }}
                type="button"
                aria-expanded={isActive}
                aria-controls="skills-panel"
                onClick={() => setActiveId(group.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={cn(
                  'glass flex w-full items-start gap-3.5 p-3.5 text-left transition-[border-color,background-color,box-shadow] duration-micro ease-out-strong sm:p-4',
                  isActive
                    ? 'border-accent/70 bg-white/[0.055] shadow-[0_0_24px_-8px_var(--accent-glow)]'
                    : '[@media(hover:hover)]:hover:border-white/25',
                )}
              >
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control border border-accent/50 bg-bg text-text"
                >
                  <Icon className="h-5 w-5" />
                </span>

                <span className="min-w-0 pt-0.5">
                  <span className="block text-base font-medium leading-snug text-text">
                    {group.label}
                  </span>

                  <motion.span
                    initial={false}
                    animate={{
                      height: isActive ? 'auto' : 0,
                      opacity: isActive ? 1 : 0,
                    }}
                    transition={descriptionTransition}
                    aria-hidden={!isActive}
                    className="block overflow-hidden"
                  >
                    <span className="mt-1.5 block text-sm leading-relaxed text-muted">
                      {group.description}
                    </span>
                  </motion.span>
                </span>
              </motion.button>
            );
          })}
        </div>

        <GlassCard
          id="skills-panel"
          role="region"
          aria-label="Skills by category"
          className="flex flex-col"
        >
          <div className="flex flex-wrap gap-3">
            {groups.map((group) => {
              const isActive = group.id === activeId;

              return (
                <div
                  key={group.id}
                  role="group"
                  aria-labelledby={`skills-group-${group.id}`}
                  className="contents"
                >
                  <span
                    id={`skills-group-${group.id}`}
                    className="sr-only"
                  >
                    {group.label}
                  </span>

                  {group.tags.map((tag, index) => (
                    <Pill
                      key={`${group.id}-t${index}`}
                      style={{
                        transitionDelay: isActive
                          ? `${index * TAG_STAGGER}s`
                          : '0s',
                      }}
                      className={cn(
                        '!whitespace-normal px-4 py-2 text-sm transition-[color,background-color,border-color,opacity] duration-fast ease-out-strong',
                        isActive
                          ? 'border-accent/60 bg-accent/10 text-text'
                          : 'border-white/10 text-muted/80 opacity-70',
                      )}
                    >
                      {tag}
                    </Pill>
                  ))}
                </div>
              );
            })}
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
