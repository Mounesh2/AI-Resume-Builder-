import { useState, useMemo } from 'react';
import { ResumeNav } from '@/components/resume/ResumeNav';
import { ResumePreview } from '@/components/resume/ResumePreview';
import { TemplateTabs } from '@/components/resume/TemplateTabs';
import { getResumeData } from '@/lib/resume-store';
import { getTemplate, saveTemplate, getAccentColor, saveAccentColor, ResumeTemplate } from '@/lib/template-store';
import { resumeToPlainText, getExportWarnings } from '@/lib/resume-export';
import { computeATSScore } from '@/lib/ats-score';
import { Printer, Copy, AlertTriangle, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

function CircularScore({ score, tier, label }: { score: number; tier: 'red' | 'amber' | 'green'; label: string }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const strokeColor = tier === 'green'
    ? 'hsl(var(--step-complete))'
    : tier === 'amber'
      ? 'hsl(38, 92%, 50%)'
      : 'hsl(var(--destructive))';

  const textColor = tier === 'green'
    ? 'text-step-complete'
    : tier === 'amber'
      ? 'text-amber-400'
      : 'text-destructive';

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-32 h-32">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r={radius} fill="none" strokeWidth="8" className="stroke-muted" />
          <circle
            cx="60" cy="60" r={radius} fill="none" strokeWidth="8"
            stroke={strokeColor}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-700"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-3xl font-bold font-mono tabular-nums ${textColor}`}>{score}</span>
          <span className="text-[9px] text-muted-foreground font-mono uppercase tracking-wider">/100</span>
        </div>
      </div>
      <span className={`text-sm font-semibold ${textColor}`}>{label}</span>
    </div>
  );
}

export default function Preview() {
  const [data] = useState(getResumeData);
  const [template, setTemplate] = useState<ResumeTemplate>(getTemplate);
  const [accent, setAccent] = useState(getAccentColor);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const warnings = getExportWarnings(data);
  const atsResult = useMemo(() => computeATSScore(data), [data]);

  const changeTemplate = (t: ResumeTemplate) => {
    setTemplate(t);
    saveTemplate(t);
  };

  const handlePrint = () => window.print();

  const handleCopy = async () => {
    const text = resumeToPlainText(data);
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="print:hidden">
        <ResumeNav />
      </div>

      <div className="print:hidden flex items-center justify-between px-6 py-4 border-b border-border">
        <TemplateTabs value={template} onChange={changeTemplate} />
        <div className="flex items-center gap-3">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-step-complete" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied!' : 'Copy as Text'}
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-foreground text-background text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Printer className="w-4 h-4" />
            Print / Save as PDF
          </button>
        </div>
      </div>

      {warnings.length > 0 && (
        <div className="print:hidden mx-6 mt-4 flex items-start gap-2 px-4 py-3 rounded-lg bg-muted border border-border text-sm text-muted-foreground">
          <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>Your resume may look incomplete: {warnings.join(' ')}</span>
        </div>
      )}

      {/* ATS Score + Resume */}
      <div className="flex-1 overflow-y-auto pb-10 px-4 pt-6 print:p-0 print:overflow-visible">
        {/* Circular ATS Score */}
        <div className="print:hidden max-w-[850px] mx-auto mb-6 bg-card border border-border rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-8">
            <CircularScore score={atsResult.score} tier={atsResult.tier} label={atsResult.label} />
            <div className="flex-1 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground font-mono">
                Improvement Suggestions
              </h3>
              {atsResult.suggestions.length === 0 ? (
                <p className="text-xs text-step-complete">Your resume is fully optimized!</p>
              ) : (
                <div className="space-y-1.5">
                  {atsResult.suggestions.map((s, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <span className="text-amber-400 mt-0.5">•</span>
                      <span className="flex-1">{s.text}</span>
                      <span className="text-[10px] font-mono text-primary/50 shrink-0">+{s.points}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div
          id="resume-print-area"
          className="max-w-[850px] mx-auto bg-card border border-border rounded-xl shadow-lg overflow-hidden print:max-w-none print:border-none print:rounded-none print:shadow-none"
        >
          <ResumePreview data={data} template={template} accent={accent} />
        </div>
      </div>
    </div>
  );
}
