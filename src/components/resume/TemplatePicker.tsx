import { ResumeTemplate, AccentColor, ACCENT_COLORS } from '@/lib/template-store';
import { Check } from 'lucide-react';

interface TemplatePickerProps {
  template: ResumeTemplate;
  onTemplateChange: (t: ResumeTemplate) => void;
  accent: string;
  onAccentChange: (hsl: string) => void;
}

const templates: { id: ResumeTemplate; label: string; desc: string }[] = [
  { id: 'classic', label: 'Classic', desc: 'Serif headings, horizontal rules' },
  { id: 'modern', label: 'Modern', desc: 'Two-column with colored sidebar' },
  { id: 'minimal', label: 'Minimal', desc: 'Clean, generous whitespace' },
];

function TemplateThumbnail({ id, active, accent }: { id: ResumeTemplate; active: boolean; accent: string }) {
  const accentStyle = { backgroundColor: `hsl(${accent})` };
  const accentBorderStyle = { borderColor: `hsl(${accent} / 0.3)` };

  if (id === 'modern') {
    return (
      <div className="w-full h-full flex rounded overflow-hidden bg-card">
        <div className="w-[35%] p-1.5 flex flex-col gap-1" style={accentStyle}>
          <div className="h-1.5 w-full rounded-sm bg-white/80" />
          <div className="h-1 w-3/4 rounded-sm bg-white/50" />
          <div className="h-1 w-2/3 rounded-sm bg-white/50" />
          <div className="mt-auto space-y-0.5">
            <div className="h-1 w-full rounded-sm bg-white/40" />
            <div className="h-1 w-full rounded-sm bg-white/40" />
          </div>
        </div>
        <div className="flex-1 p-1.5 flex flex-col gap-1">
          <div className="h-1.5 w-3/4 rounded-sm" style={accentBorderStyle} />
          <div className="h-1 w-full rounded-sm bg-muted" />
          <div className="h-1 w-full rounded-sm bg-muted" />
          <div className="h-1 w-5/6 rounded-sm bg-muted" />
          <div className="h-0.5 w-full mt-1" style={{ ...accentBorderStyle, borderBottomWidth: 1 }} />
          <div className="h-1 w-2/3 rounded-sm bg-muted" />
          <div className="h-1 w-full rounded-sm bg-muted" />
        </div>
      </div>
    );
  }

  if (id === 'minimal') {
    return (
      <div className="w-full h-full flex flex-col p-2 gap-1.5 bg-card rounded">
        <div className="h-2 w-1/2 mx-auto rounded-sm bg-foreground/70" />
        <div className="h-1 w-1/3 mx-auto rounded-sm bg-muted-foreground/30" />
        <div className="mt-1 space-y-1">
          <div className="h-1 w-full rounded-sm bg-muted" />
          <div className="h-1 w-full rounded-sm bg-muted" />
          <div className="h-1 w-4/5 rounded-sm bg-muted" />
        </div>
        <div className="mt-1 space-y-1">
          <div className="h-1 w-full rounded-sm bg-muted" />
          <div className="h-1 w-3/4 rounded-sm bg-muted" />
        </div>
      </div>
    );
  }

  // Classic
  return (
    <div className="w-full h-full flex flex-col p-2 gap-1 bg-card rounded">
      <div className="h-2 w-2/3 mx-auto rounded-sm bg-foreground/70" />
      <div className="h-1 w-1/2 mx-auto rounded-sm bg-muted-foreground/30" />
      <div className="h-px w-full mt-0.5" style={{ backgroundColor: `hsl(${accent})` }} />
      <div className="space-y-0.5 mt-0.5">
        <div className="h-1 w-1/3 rounded-sm" style={{ backgroundColor: `hsl(${accent} / 0.6)` }} />
        <div className="h-1 w-full rounded-sm bg-muted" />
        <div className="h-1 w-full rounded-sm bg-muted" />
      </div>
      <div className="h-px w-full" style={{ backgroundColor: `hsl(${accent} / 0.3)` }} />
      <div className="space-y-0.5">
        <div className="h-1 w-1/3 rounded-sm" style={{ backgroundColor: `hsl(${accent} / 0.6)` }} />
        <div className="h-1 w-full rounded-sm bg-muted" />
        <div className="h-1 w-5/6 rounded-sm bg-muted" />
      </div>
    </div>
  );
}

export function TemplatePicker({ template, onTemplateChange, accent, onAccentChange }: TemplatePickerProps) {
  return (
    <div className="space-y-4">
      {/* Template thumbnails */}
      <div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Template</span>
        <div className="flex gap-3">
          {templates.map(t => {
            const active = template === t.id;
            return (
              <button
                key={t.id}
                onClick={() => onTemplateChange(t.id)}
                className={`relative w-[120px] rounded-lg border-2 overflow-hidden transition-all ${
                  active ? 'border-accent shadow-md' : 'border-border hover:border-muted-foreground/30'
                }`}
              >
                <div className="h-[80px]">
                  <TemplateThumbnail id={t.id} active={active} accent={accent} />
                </div>
                <div className="px-2 py-1.5 bg-muted/50 text-center">
                  <span className="text-[10px] font-semibold">{t.label}</span>
                </div>
                {active && (
                  <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-accent flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 text-accent-foreground" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color circles */}
      <div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Accent Color</span>
        <div className="flex gap-2">
          {ACCENT_COLORS.map(c => {
            const active = accent === c.hsl;
            return (
              <button
                key={c.hsl}
                onClick={() => onAccentChange(c.hsl)}
                title={c.name}
                className={`w-7 h-7 rounded-full border-2 transition-all flex items-center justify-center ${
                  active ? 'border-foreground scale-110' : 'border-transparent hover:scale-105'
                }`}
                style={{ backgroundColor: `hsl(${c.hsl})` }}
              >
                {active && <Check className="w-3 h-3 text-white" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
