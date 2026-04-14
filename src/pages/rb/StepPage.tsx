import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PremiumLayout } from '@/components/rb/PremiumLayout';
import { BuildPanel } from '@/components/rb/BuildPanel';
import { STEPS, getStepData, isStepAccessible } from '@/lib/rb-store';

interface StepPageProps {
  stepNum: number;
}

export function StepPage({ stepNum }: StepPageProps) {
  const navigate = useNavigate();
  const [, setTick] = useState(0);
  const refresh = () => setTick(t => t + 1);

  const step = STEPS[stepNum - 1];
  const data = getStepData(stepNum);

  useEffect(() => {
    if (!isStepAccessible(stepNum)) {
      navigate('/rb/01-problem');
    }
  }, [stepNum, navigate]);

  const handleArtifactSaved = () => {
    refresh();
    // Navigate to next step if available
    if (stepNum < 8) {
      const nextStep = STEPS[stepNum];
      navigate(`/rb/${nextStep.slug}`);
    }
  };

  return (
    <PremiumLayout>
      <div className="flex h-full">
        {/* Main Workspace 70% */}
        <div className="w-[70%] flex flex-col overflow-y-auto">
          <div className="px-8 py-6 border-b border-border">
            <div className="flex items-center gap-3 mb-1">
              <span className="font-mono text-xs text-muted-foreground">Step {step.num}</span>
              {data.status === 'complete' && (
                <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-step-complete/15 text-step-complete">
                  Complete
                </span>
              )}
            </div>
            <h1 className="text-2xl font-bold tracking-tight">{step.title}</h1>
            <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
          </div>

          <div className="flex-1 px-8 py-6">
            <div className="max-w-2xl">
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">Instructions</h2>
                <div className="space-y-3 text-sm text-foreground/80">
                  <p>Complete this step by pasting your artifact into the Build Panel on the right.</p>
                  <p className="text-muted-foreground">
                    Your artifact will be stored as <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">rb_step_{stepNum}_artifact</code>
                  </p>
                </div>
              </div>

              {data.artifact && (
                <div className="mt-4 bg-card border border-step-complete/30 rounded-lg p-6">
                  <h2 className="font-mono text-xs uppercase tracking-widest text-step-complete mb-3">Saved Artifact</h2>
                  <pre className="text-xs font-mono text-foreground/70 whitespace-pre-wrap max-h-48 overflow-y-auto">
                    {data.artifact}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Build Panel 30% */}
        <div className="w-[30%]">
          <BuildPanel stepNum={stepNum} onArtifactSaved={handleArtifactSaved} />
        </div>
      </div>
    </PremiumLayout>
  );
}
