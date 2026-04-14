import { ATSResult } from '@/lib/ats-score';
import { ArrowUpRight } from 'lucide-react';

interface ImprovementPanelProps {
  data?: any; // kept for backward compat
  result: ATSResult;
}

export function ImprovementPanel({ result }: ImprovementPanelProps) {
  const top3 = result.suggestions.slice(0, 3);
  if (top3.length === 0) return null;

  return (
    <div className="pt-3 border-t border-border">
      <h3 className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground mb-2 font-mono">
        Top {top3.length} Improvement{top3.length > 1 ? 's' : ''}
      </h3>
      <div className="space-y-1.5">
        {top3.map((item, i) => (
          <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
            <ArrowUpRight className="w-3 h-3 mt-0.5 shrink-0 text-primary/60" />
            <span className="flex-1">{item.text}</span>
            <span className="text-[10px] font-mono text-primary/50">+{item.points}pts</span>
          </div>
        ))}
      </div>
    </div>
  );
}
