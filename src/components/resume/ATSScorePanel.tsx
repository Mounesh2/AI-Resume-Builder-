import { ATSResult } from '@/lib/ats-score';
import { AlertTriangle, CheckCircle2, TrendingUp } from 'lucide-react';

interface ATSScorePanelProps {
  result: ATSResult;
}

export function ATSScorePanel({ result }: ATSScorePanelProps) {
  const { score, suggestions, label, tier } = result;

  const tierColor = tier === 'green'
    ? 'text-step-complete'
    : tier === 'amber'
      ? 'text-amber-400'
      : 'text-destructive';

  const progressColor = tier === 'green'
    ? '[&>div]:bg-step-complete'
    : tier === 'amber'
      ? '[&>div]:bg-amber-400'
      : '[&>div]:bg-destructive';

  return (
    <div className="space-y-4">
      {/* Score Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-muted-foreground" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground font-mono">
            ATS Readiness Score
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-medium ${tierColor}`}>{label}</span>
          <span className={`text-2xl font-bold font-mono tabular-nums ${tierColor}`}>
            {score}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className={`relative h-2 w-full overflow-hidden rounded-full bg-muted ${progressColor}`}>
        <div
          className="h-full transition-all duration-500 rounded-full bg-primary"
          style={{ width: `${score}%` }}
        />
      </div>

      {/* Suggestions with points */}
      {suggestions.length > 0 && (
        <div className="space-y-2 pt-1">
          {suggestions.map((s, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
              <AlertTriangle className="w-3 h-3 mt-0.5 shrink-0 text-amber-400" />
              <span className="flex-1">{s.text}</span>
              <span className="text-[10px] font-mono text-muted-foreground/60">+{s.points}</span>
            </div>
          ))}
        </div>
      )}

      {/* All good */}
      {suggestions.length === 0 && score >= 70 && (
        <div className="flex items-center gap-2 text-xs text-step-complete">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Your resume is well-optimized for ATS.</span>
        </div>
      )}
    </div>
  );
}
