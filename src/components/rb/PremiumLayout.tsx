import { ReactNode } from 'react';
import { TopBar } from './TopBar';
import { StepRail } from './StepRail';
import { Link, useLocation } from 'react-router-dom';
import { getCompletedCount } from '@/lib/rb-store';
import { FileCheck } from 'lucide-react';

interface PremiumLayoutProps {
  children: ReactNode;
}

export function PremiumLayout({ children }: PremiumLayoutProps) {
  const location = useLocation();
  const isProof = location.pathname.includes('/proof');
  const completed = getCompletedCount();

  return (
    <div className="flex flex-col h-screen bg-background">
      <TopBar />
      {!isProof && <StepRail />}
      <div className="flex-1 overflow-hidden">
        {children}
      </div>
      {/* Proof Footer */}
      <div className="h-11 bg-topbar text-topbar-foreground flex items-center justify-between px-6 border-t border-border shrink-0">
        <span className="text-xs font-mono opacity-60">{completed}/8 steps complete</span>
        <Link
          to="/rb/proof"
          className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-all ${
            completed === 8
              ? 'bg-step-complete text-primary-foreground hover:opacity-90'
              : 'bg-muted/20 text-topbar-foreground/50 cursor-not-allowed pointer-events-none'
          } ${isProof ? 'ring-2 ring-step-active/40' : ''}`}
        >
          <FileCheck className="w-3.5 h-3.5" />
          Proof of Build
        </Link>
      </div>
    </div>
  );
}
