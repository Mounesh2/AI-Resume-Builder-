import { Lightbulb } from 'lucide-react';

const ACTION_VERBS = [
  'built', 'developed', 'designed', 'implemented', 'led', 'improved',
  'created', 'optimized', 'automated', 'managed', 'launched', 'delivered',
  'architected', 'engineered', 'integrated', 'migrated', 'reduced',
  'increased', 'established', 'streamlined', 'deployed', 'maintained',
];

interface BulletGuidanceProps {
  text: string;
}

export function BulletGuidance({ text }: BulletGuidanceProps) {
  if (!text.trim()) return null;

  const suggestions: string[] = [];

  const firstWord = text.trim().split(/\s+/)[0]?.toLowerCase().replace(/[^a-z]/g, '');
  if (!ACTION_VERBS.includes(firstWord)) {
    suggestions.push('Start with a strong action verb.');
  }

  if (!/\d+%|\d+[kK]\b|\d+x\b|\d+\+|\d{2,}/.test(text)) {
    suggestions.push('Add measurable impact (numbers).');
  }

  if (suggestions.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-3 mt-1.5">
      {suggestions.map((s, i) => (
        <span key={i} className="flex items-center gap-1 text-[10px] text-amber-500/80">
          <Lightbulb className="w-3 h-3" />
          {s}
        </span>
      ))}
    </div>
  );
}
