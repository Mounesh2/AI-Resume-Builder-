import { useNavigate } from 'react-router-dom';
import { getCompletedCount } from '@/lib/rb-store';
import { ArrowRight, Layers } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();
  const completed = getCompletedCount();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center max-w-md">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
          <Layers className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">KodNest Premium Build</h1>
        <p className="text-muted-foreground mb-6">Project 3 — AI Resume Builder</p>
        {completed > 0 && (
          <p className="text-xs font-mono text-muted-foreground mb-4">{completed}/8 steps complete</p>
        )}
        <button
          onClick={() => navigate('/rb/01-problem')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
        >
          {completed > 0 ? 'Continue Build' : 'Start Build Track'}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Index;
