import { useState } from 'react';
import { PremiumLayout } from '@/components/rb/PremiumLayout';
import {
  STEPS, CHECKLIST_ITEMS,
  getStepData, getCompletedCount,
  getFinalSubmission, saveFinalSubmission,
  isValidUrl, getShippedStatus,
  FinalSubmission,
} from '@/lib/rb-store';
import { Check, Lock, Copy, ExternalLink, AlertCircle, CheckCircle2, Rocket } from 'lucide-react';

export default function Proof() {
  const [submission, setSubmission] = useState<FinalSubmission>(getFinalSubmission);
  const [copied, setCopied] = useState(false);
  const completed = getCompletedCount();
  const shipped = getShippedStatus(submission);

  const updateField = (field: 'lovableLink' | 'githubLink' | 'deployLink', value: string) => {
    const updated = { ...submission, [field]: value };
    setSubmission(updated);
    saveFinalSubmission(updated);
  };

  const toggleChecklist = (index: number) => {
    const updated = { ...submission, checklist: [...submission.checklist] };
    updated.checklist[index] = !updated.checklist[index];
    setSubmission(updated);
    saveFinalSubmission(updated);
  };

  const checkedCount = submission.checklist.filter(Boolean).length;

  const linkFields = [
    { key: 'lovableLink' as const, label: 'Lovable Project Link', placeholder: 'https://lovable.dev/projects/...' },
    { key: 'githubLink' as const, label: 'GitHub Repository', placeholder: 'https://github.com/...' },
    { key: 'deployLink' as const, label: 'Deployed URL', placeholder: 'https://your-app.lovable.app' },
  ];

  const handleCopySubmission = async () => {
    const text = `------------------------------------------
AI Resume Builder — Final Submission

Lovable Project: ${submission.lovableLink}
GitHub Repository: ${submission.githubLink}
Live Deployment: ${submission.deployLink}

Core Capabilities:
- Structured resume builder
- Deterministic ATS scoring
- Template switching
- PDF export with clean formatting
- Persistence + validation checklist
------------------------------------------`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const canSubmit = shipped;

  return (
    <PremiumLayout>
      <div className="max-w-3xl mx-auto px-8 py-8 overflow-y-auto h-full space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight mb-1">Proof of Build</h1>
          <p className="text-sm text-muted-foreground">AI Resume Builder — Project 3</p>
        </div>

        {/* Shipped Banner */}
        {shipped && (
          <div className="flex items-center gap-3 px-5 py-4 rounded-xl border border-step-complete/30 bg-step-complete/5">
            <CheckCircle2 className="w-5 h-5 text-step-complete shrink-0" />
            <div>
              <p className="text-sm font-semibold text-step-complete">Project 3 Shipped Successfully.</p>
              <p className="text-xs text-muted-foreground mt-0.5">All steps, checklist items, and proof links verified.</p>
            </div>
          </div>
        )}

        {/* Status Badge */}
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-bold font-mono uppercase tracking-[0.2em] text-muted-foreground">Status</span>
          <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
            shipped
              ? 'bg-step-complete/15 text-step-complete'
              : 'bg-accent/10 text-accent'
          }`}>
            {shipped ? 'Shipped' : 'In Progress'}
          </span>
        </div>

        {/* A) Step Completion Overview */}
        <section>
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">
            Step Completion ({completed}/8)
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {STEPS.map((step) => {
              const data = getStepData(step.num);
              const complete = data.status === 'complete';
              return (
                <div
                  key={step.num}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-all ${
                    complete
                      ? 'border-step-complete/30 bg-step-complete/5'
                      : 'border-border bg-card'
                  }`}
                >
                  {complete ? (
                    <Check className="w-4 h-4 text-step-complete shrink-0" />
                  ) : (
                    <Lock className="w-4 h-4 text-step-locked shrink-0" />
                  )}
                  <div>
                    <span className="font-mono text-[10px] text-muted-foreground">Step {step.num}</span>
                    <p className="text-sm font-medium">{step.title}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Test Checklist */}
        <section>
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">
            Test Checklist ({checkedCount}/10)
          </h2>
          <div className="space-y-2">
            {CHECKLIST_ITEMS.map((item, i) => (
              <button
                key={i}
                onClick={() => toggleChecklist(i)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg border text-left text-sm transition-all ${
                  submission.checklist[i]
                    ? 'border-step-complete/30 bg-step-complete/5 text-foreground'
                    : 'border-border bg-card text-muted-foreground hover:bg-muted/50'
                }`}
              >
                <div className={`w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${
                  submission.checklist[i]
                    ? 'border-step-complete bg-step-complete'
                    : 'border-muted-foreground/40'
                }`}>
                  {submission.checklist[i] && <Check className="w-2.5 h-2.5 text-primary-foreground" />}
                </div>
                <span>{item}</span>
              </button>
            ))}
          </div>
        </section>

        {/* B) Artifact Collection */}
        <section>
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">
            Submission Links (Required)
          </h2>
          <div className="space-y-4">
            {linkFields.map(({ key, label, placeholder }) => {
              const value = submission[key];
              const valid = isValidUrl(value);
              const showError = value.length > 0 && !valid;
              return (
                <div key={key}>
                  <label className="text-xs font-medium text-muted-foreground mb-1 block">{label}</label>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 relative">
                      <input
                        type="url"
                        value={value}
                        onChange={(e) => updateField(key, e.target.value)}
                        placeholder={placeholder}
                        className={`w-full bg-card border rounded-md px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground/50 ${
                          showError ? 'border-destructive' : valid ? 'border-step-complete/50' : 'border-border'
                        }`}
                      />
                      {showError && (
                        <div className="flex items-center gap-1 mt-1 text-destructive text-[10px]">
                          <AlertCircle className="w-3 h-3" />
                          <span>Enter a valid URL (https://...)</span>
                        </div>
                      )}
                    </div>
                    {valid && (
                      <a href={value} target="_blank" rel="noopener noreferrer" className="text-accent hover:opacity-80">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Copy Final Submission */}
        <button
          onClick={handleCopySubmission}
          disabled={!canSubmit}
          className={`w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold transition-all ${
            canSubmit
              ? 'bg-foreground text-background hover:opacity-90'
              : 'bg-muted text-muted-foreground cursor-not-allowed'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              Copied to Clipboard
            </>
          ) : canSubmit ? (
            <>
              <Copy className="w-4 h-4" />
              Copy Final Submission
            </>
          ) : (
            <>
              <Rocket className="w-4 h-4" />
              Complete all requirements to submit
            </>
          )}
        </button>

        {/* Requirements summary */}
        {!shipped && (
          <div className="text-xs text-muted-foreground/60 space-y-0.5 pb-4">
            <p>To ship, you need:</p>
            <p className={completed === 8 ? 'text-step-complete' : ''}>• All 8 steps completed ({completed}/8)</p>
            <p className={checkedCount === 10 ? 'text-step-complete' : ''}>• All 10 checklist tests passed ({checkedCount}/10)</p>
            <p className={linkFields.every(f => isValidUrl(submission[f.key])) ? 'text-step-complete' : ''}>
              • All 3 proof links provided ({linkFields.filter(f => isValidUrl(submission[f.key])).length}/3)
            </p>
          </div>
        )}
      </div>
    </PremiumLayout>
  );
}
