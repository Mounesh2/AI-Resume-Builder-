export type ResumeTemplate = 'classic' | 'modern' | 'minimal';

export interface AccentColor {
  name: string;
  hsl: string; // e.g. "168 60% 40%"
}

export const ACCENT_COLORS: AccentColor[] = [
  { name: 'Teal', hsl: '168 60% 40%' },
  { name: 'Navy', hsl: '220 60% 35%' },
  { name: 'Burgundy', hsl: '345 60% 35%' },
  { name: 'Forest', hsl: '150 50% 30%' },
  { name: 'Charcoal', hsl: '0 0% 25%' },
];

const TEMPLATE_KEY = 'resume_template';
const ACCENT_KEY = 'resume_accent';

export function getTemplate(): ResumeTemplate {
  try {
    const stored = localStorage.getItem(TEMPLATE_KEY);
    if (stored === 'classic' || stored === 'modern' || stored === 'minimal') return stored;
  } catch {}
  return 'classic';
}

export function saveTemplate(template: ResumeTemplate) {
  localStorage.setItem(TEMPLATE_KEY, template);
}

export function getAccentColor(): string {
  try {
    const stored = localStorage.getItem(ACCENT_KEY);
    if (stored && ACCENT_COLORS.some(c => c.hsl === stored)) return stored;
  } catch {}
  return ACCENT_COLORS[0].hsl;
}

export function saveAccentColor(hsl: string) {
  localStorage.setItem(ACCENT_KEY, hsl);
}
