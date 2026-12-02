import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Building2, Compass, Wrench } from 'lucide-react';

const stops = [
  { name: 'Classroom', heading: 'Pick up where class left off.', description: 'Use the topic timeline to see what’s covered, what’s being taught, and what to review next.', href: '#academic', icon: BookOpen, x: 24, y: 31, path: 'M 49 92 C 49 69 24 63 24 31' },
  { name: 'Library', heading: 'Find your next study resource.', description: 'Open course materials published by your institution and practice with assessments from your subjects.', href: '#academic', icon: Building2, x: 73, y: 24, path: 'M 49 92 C 49 65 73 65 73 24' },
  { name: 'Campus desk', heading: 'Get an issue to the right team.', description: 'Report a campus problem and keep the ticket reference so you can check on its progress.', href: '#campus', icon: Wrench, x: 77, y: 65, path: 'M 49 92 C 49 69 68 78 77 65' },
];

export function PlatformShowcase() {
  const [selected, setSelected] = useState(0);
  const reduce = useReducedMotion();
  const stop = stops[selected];

  return (
    <div className="campus-atlas">
      <div className="atlas-map" role="group" aria-label="Campus map stops">
        <svg className="atlas-drawing" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path className="atlas-water" d="M 0 69 C 20 42 35 76 55 48 S 85 36 100 3 L 100 14 C 83 45 78 32 58 55 S 22 51 0 79 Z" />
          <path className="atlas-blocks" d="M 9 13 H 36 V 36 H 9 Z M 59 11 H 90 V 32 H 59 Z M 58 57 H 94 V 72 H 58 Z M 10 82 H 31 V 93 H 10 Z M 82 83 H 93 V 92 H 82 Z" />
          <path className="atlas-paths" d={stops.map((item) => item.path).join(' ')} />
          <motion.path className="atlas-active-path" d={stop.path} initial={false} animate={{ d: stop.path }} transition={{ duration: reduce ? 0 : 0.55, ease: 'easeInOut' }} />
          <circle cx="49" cy="92" r="1.4" className="atlas-origin" />
        </svg>
        {stops.map(({ name, icon: Icon, x, y }, index) => (
          <button className="atlas-stop" type="button" key={name} style={{ left: x + '%', top: y + '%' }}
            aria-pressed={selected === index} aria-controls="atlas-description" onClick={() => setSelected(index)}>
            <Icon size={17} aria-hidden="true" /> {name}
          </button>
        ))}
        <Compass className="atlas-compass" size={30} aria-hidden="true" />
      </div>
      <div className="atlas-detail" id="atlas-description" aria-live="polite">
        <span className="editorial-kicker">Sample view · {stop.name}</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={stop.name} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -5 }} transition={{ duration: reduce ? 0 : 0.18 }}>
            <h3>{stop.heading}</h3>
            <p>{stop.description}</p>
            <a href={stop.href} className="editorial-text-link">Explore {stop.href === '#academic' ? 'academic tools' : 'campus support'} <ArrowUpRight size={16} /></a>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
