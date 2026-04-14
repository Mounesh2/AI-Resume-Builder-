import { useNavigate, useLocation } from 'react-router-dom';
import { STEPS, getStepData, isStepAccessible } from '@/lib/rb-store';
import { Lock, Check, Circle } from 'lucide-react';

export function StepRail() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="flex items-center gap-1 px-6 py-2 bg-card border-b border-border overflow-x-auto">
      {STEPS.map((step) => {
        const data = getStepData(step.num);
        const active = location.pathname.includes(step.slug);
        const accessible = isStepAccessible(step.num);

        return (
          <button
            key={step.num}
            onClick={() => accessible && navigate(`/rb/${step.slug}`)}
            disabled={!accessible}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap transition-all ${
              active
                ? 'bg-step-active text-accent-foreground ring-2 ring-step-active/30'
                : data.status === 'complete'
                ? 'bg-step-complete/15 text-step-complete'
                : accessible
                ? 'bg-secondary text-secondary-foreground hover:opacity-80'
                : 'bg-muted text-step-locked cursor-not-allowed'
            }`}
          >
            {data.status === 'complete' ? (
              <Check className="w-3 h-3" />
            ) : !accessible ? (
              <Lock className="w-3 h-3" />
            ) : (
              <Circle className="w-3 h-3" />
            )}
            {step.num}. {step.title}
          </button>
        );
      })}
    </div>
  );
}
