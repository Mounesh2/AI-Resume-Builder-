import { useState } from 'react';
import { ResumeNav } from '@/components/resume/ResumeNav';
import {
  STEPS, CHECKLIST_ITEMS,
  getStepData, getCompletedCount,
  getFinalSubmission, saveFinalSubmission,
  isValidUrl, getShippedStatus,
  FinalSubmission,
} from '@/lib/rb-store';
import { Check, Lock, Copy, ExternalLink, AlertCircle, CheckCircle2, Rocket, Sparkles } from 'lucide-react';

export default function ResumeProof() {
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
    { key: 'lovableLink' as const, label: 'Project Link', placeholder: 'https://...' },
    { key: 'githubLink' as const, label: 'GitHub Repository', placeholder: 'https://github.com/...' },
    { key: 'deployLink' as const, label: 'Deployed URL', placeholder: 'https://...' },
  ];

  const handleCopySubmission = async () => {
    const text = `------------------------------------------
AI Resume Builder — Final Submission
Developer: Mounesh Pattar

Project: ${submission.lovableLink}
GitHub Repository: ${submission.githubLink}
Live Deployment: ${submission.deployLink}

Core Capabilities:
- AI-driven resume builder
- Real-time ATS scoring
- Premium template system
- Clean PDF export
- Full data persistence
------------------------------------------`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const canSubmit = shipped;

  return (
    <div className="flex flex-col min-h-screen bg-background mesh-gradient overflow-hidden">
      <ResumeNav />
      <div className="flex-1 overflow-y-auto pb-12">
        <div className="max-w-4xl mx-auto px-6 py-12 space-y-10 relative z-10 w-full">
          {/* Header */}
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-extrabold tracking-tight mb-2">Proof of Build</h1>
            <p className="text-sm font-medium text-muted-foreground flex items-center justify-center md:justify-start gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              AI Resume Builder • Project by <span className="text-foreground">Mounesh Pattar</span>
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-10">
              {/* Shipped Banner */}
              {shipped && (
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-step-complete to-primary rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
                  <div className="relative flex items-center gap-4 px-6 py-5 rounded-xl border border-step-complete/30 bg-card/80 backdrop-blur-sm">
                    <CheckCircle2 className="w-8 h-8 text-step-complete shrink-0" />
                    <div>
                      <p className="text-lg font-bold text-step-complete">Build Shipped Successfully!</p>
                      <p className="text-sm text-muted-foreground">All requirements have been met and verified.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Step Completion Overview */}
              <section className="glass rounded-3xl p-8 shadow-xl shadow-primary/5">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-bold text-lg">Step Completion</h2>
                  <span className="text-sm font-mono font-bold px-3 py-1 bg-primary/10 text-primary rounded-full">{completed}/8</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                  {STEPS.map((step) => {
                    const data = getStepData(step.num);
                    const complete = data.status === 'complete';
                    return (
                      <div
                        key={step.num}
                        className={`flex items-center gap-4 px-5 py-4 rounded-2xl border transition-all ${
                          complete
                            ? 'border-step-complete/30 bg-step-complete/5'
                            : 'border-border bg-muted/20 opacity-60'
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                          complete ? 'bg-step-complete/20 text-step-complete' : 'bg-muted text-muted-foreground'
                        }`}>
                          {complete ? <Check className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest leading-none mb-1.5">Step {step.num}</p>
                          <p className="text-sm font-bold leading-tight">{step.title}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Test Checklist */}
              <section className="glass rounded-3xl p-8 shadow-xl shadow-primary/5">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-bold text-lg">QA Checklist</h2>
                  <span className="text-sm font-mono font-bold px-3 py-1 bg-accent/10 text-accent rounded-full">{checkedCount}/10</span>
                </div>
                <div className="space-y-3">
                  {CHECKLIST_ITEMS.map((item, i) => (
                    <button
                      key={i}
                      onClick={() => toggleChecklist(i)}
                      className={`w-full flex items-center gap-4 px-5 py-3 rounded-2xl border text-left text-sm font-medium transition-all ${
                        submission.checklist[i]
                          ? 'border-step-complete/30 bg-step-complete/5 text-foreground'
                          : 'border-border bg-muted/10 text-muted-foreground hover:bg-muted/30'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center shrink-0 transition-all ${
                        submission.checklist[i]
                          ? 'border-step-complete bg-step-complete scale-110'
                          : 'border-muted-foreground/30'
                      }`}>
                        {submission.checklist[i] && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <span>{item}</span>
                    </button>
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-8">
              {/* Submission Links */}
              <section className="glass rounded-3xl p-8 shadow-xl shadow-primary/5 sticky top-28">
                <h2 className="font-bold text-lg mb-6">Ship Information</h2>
                <div className="space-y-6 text-left">
                  {linkFields.map(({ key, label, placeholder }) => {
                    const value = submission[key];
                    const valid = isValidUrl(value);
                    const showError = value.length > 0 && !valid;
                    return (
                      <div key={key}>
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2 block">{label}</label>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 relative">
                            <input
                              type="url"
                              value={value}
                              onChange={(e) => updateField(key, e.target.value)}
                              placeholder={placeholder}
                              className={`w-full bg-muted/30 border rounded-xl px-4 py-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring transition-all placeholder:text-muted-foreground/30 ${
                                showError ? 'border-destructive ring-destructive/20' : valid ? 'border-step-complete/50 ring-step-complete/10' : 'border-border'
                              }`}
                            />
                            {showError && (
                              <div className="flex items-center gap-1 mt-2 text-destructive text-[10px] font-bold">
                                <AlertCircle className="w-3 h-3" />
                                <span>Invalid URL</span>
                              </div>
                            )}
                          </div>
                          {valid && (
                            <a href={value} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors shrink-0">
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-10 pt-8 border-t border-border">
                  <button
                    onClick={handleCopySubmission}
                    disabled={!canSubmit}
                    className={`group w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl text-base font-bold transition-all active:scale-95 ${
                      canSubmit
                        ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-primary/30'
                        : 'bg-muted text-muted-foreground cursor-not-allowed'
                    }`}
                  >
                    {copied ? (
                      <>
                        <CheckCircle2 className="w-5 h-5" />
                        Copied Proof
                      </>
                    ) : canSubmit ? (
                      <>
                        <Copy className="w-5 h-5" />
                        Copy Submission
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    ) : (
                      <>
                        <Rocket className="w-5 h-5" />
                        Complete Build
                      </>
                    )}
                  </button>
                  
                  {!shipped && (
                    <div className="mt-6 p-4 rounded-2xl bg-muted/50 border border-border text-left">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-3">Requirements</p>
                      <div className="space-y-2">
                        <Requirement text="All 8 build steps" met={completed === 8} />
                        <Requirement text="All 10 checklist tests" met={checkedCount === 10} />
                        <Requirement text="All 3 proof links" met={linkFields.every(f => isValidUrl(submission[f.key]))} />
                      </div>
                    </div>
                  )}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Requirement({ text, met }: { text: string; met: boolean }) {
  return (
    <div className={`flex items-center gap-2 text-xs font-bold transition-colors ${met ? 'text-step-complete' : 'text-muted-foreground/40'}`}>
      {met ? <Check className="w-3 h-3" /> : <div className="w-3" />}
      <span>{text}</span>
    </div>
  );
}
