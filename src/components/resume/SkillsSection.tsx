import { useState } from 'react';
import { CategorizedSkills } from '@/lib/resume-store';
import { TagInput } from './TagInput';
import { Sparkles, Loader2 } from 'lucide-react';

interface SkillsSectionProps {
  skills: CategorizedSkills;
  onChange: (skills: CategorizedSkills) => void;
}

const SUGGESTED = {
  technical: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'GraphQL'],
  soft: ['Team Leadership', 'Problem Solving'],
  tools: ['Git', 'Docker', 'AWS'],
};

export function SkillsSection({ skills, onChange }: SkillsSectionProps) {
  const [loading, setLoading] = useState(false);

  const updateCategory = (cat: keyof CategorizedSkills, tags: string[]) => {
    onChange({ ...skills, [cat]: tags });
  };

  const suggestSkills = () => {
    setLoading(true);
    setTimeout(() => {
      const merged: CategorizedSkills = {
        technical: [...new Set([...skills.technical, ...SUGGESTED.technical])],
        soft: [...new Set([...skills.soft, ...SUGGESTED.soft])],
        tools: [...new Set([...skills.tools, ...SUGGESTED.tools])],
      };
      onChange(merged);
      setLoading(false);
    }, 1000);
  };

  const categories: { key: keyof CategorizedSkills; label: string }[] = [
    { key: 'technical', label: 'Technical Skills' },
    { key: 'soft', label: 'Soft Skills' },
    { key: 'tools', label: 'Tools & Technologies' },
  ];

  return (
    <div className="space-y-4">
      {categories.map(({ key, label }) => (
        <div key={key}>
          <label className="text-[10px] font-medium text-muted-foreground mb-1 block">
            {label} ({skills[key].length})
          </label>
          <TagInput
            tags={skills[key]}
            onChange={tags => updateCategory(key, tags)}
            placeholder={`Add ${label.toLowerCase()}...`}
          />
        </div>
      ))}
      <button
        onClick={suggestSkills}
        disabled={loading}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors w-full justify-center disabled:opacity-50"
      >
        {loading ? (
          <><Loader2 className="w-4 h-4 animate-spin" /> Suggesting...</>
        ) : (
          <><Sparkles className="w-4 h-4" /> Suggest Skills</>
        )}
      </button>
    </div>
  );
}
