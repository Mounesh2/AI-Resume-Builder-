import { useLocation } from 'react-router-dom';
import { STEPS, getStepData } from '@/lib/rb-store';

export function TopBar() {
  const location = useLocation();
  const currentStep = STEPS.find(s => location.pathname.includes(s.slug));
  const isProof = location.pathname.includes('/proof');

  const getStatusLabel = () => {
    if (isProof) return 'Review';
    if (!currentStep) return '—';
    const data = getStepData(currentStep.num);
    if (data.status === 'complete') return 'Complete';
    if (data.status === 'active') return 'In Progress';
    return 'Locked';
  };

  const statusColor = () => {
    if (isProof) return 'bg-accent text-accent-foreground';
    if (!currentStep) return 'bg-muted text-muted-foreground';
    const data = getStepData(currentStep.num);
    if (data.status === 'complete') return 'bg-step-complete text-primary-foreground';
    if (data.status === 'active') return 'bg-step-active text-accent-foreground';
    return 'bg-muted text-muted-foreground';
  };

  return (
    <div className="h-12 bg-topbar text-topbar-foreground flex items-center justify-between px-6 border-b border-border shrink-0">
      <span className="font-semibold text-sm tracking-wide">AI Resume Builder</span>
      <span className="font-mono text-xs opacity-80">
        {isProof ? 'Project 3 — Proof of Build' : currentStep ? `Project 3 — Step ${currentStep.num} of 8` : 'Project 3'}
      </span>
      <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${statusColor()}`}>
        {getStatusLabel()}
      </span>
    </div>
  );
}
