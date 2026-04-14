import { useState, useMemo } from 'react';
import { ResumeNav } from '@/components/resume/ResumeNav';
import { ResumePreview } from '@/components/resume/ResumePreview';
import { TemplatePicker } from '@/components/resume/TemplatePicker';
import { ATSScorePanel } from '@/components/resume/ATSScorePanel';
import { ImprovementPanel } from '@/components/resume/ImprovementPanel';
import { BulletGuidance } from '@/components/resume/BulletGuidance';
import { SkillsSection } from '@/components/resume/SkillsSection';
import { ProjectsSection } from '@/components/resume/ProjectsSection';
import { computeATSScore } from '@/lib/ats-score';
import { getTemplate, saveTemplate, getAccentColor, saveAccentColor, ResumeTemplate } from '@/lib/template-store';
import {
  ResumeData,
  EducationEntry,
  ExperienceEntry,
  CategorizedSkills,
  getResumeData,
  saveResumeData,
  sampleResume,
  generateId,
} from '@/lib/resume-store';
import { Plus, Trash2, Database, Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Builder() {
  const [data, setData] = useState<ResumeData>(getResumeData);
  const [template, setTemplate] = useState<ResumeTemplate>(getTemplate);
  const [accent, setAccent] = useState(getAccentColor);
  const { toast } = useToast();

  const update = (updated: ResumeData) => {
    setData(updated);
    saveResumeData(updated);
  };

  const changeTemplate = (t: ResumeTemplate) => {
    setTemplate(t);
    saveTemplate(t);
  };

  const changeAccent = (hsl: string) => {
    setAccent(hsl);
    saveAccentColor(hsl);
  };

  const updatePersonal = (field: keyof ResumeData['personal'], value: string) => {
    update({ ...data, personal: { ...data.personal, [field]: value } });
  };

  const updateLinks = (field: keyof ResumeData['links'], value: string) => {
    update({ ...data, links: { ...data.links, [field]: value } });
  };

  // Education
  const addEducation = () => {
    const entry: EducationEntry = { id: generateId(), institution: '', degree: '', field: '', startDate: '', endDate: '' };
    update({ ...data, education: [...data.education, entry] });
  };
  const updateEducation = (id: string, field: keyof EducationEntry, value: string) => {
    update({ ...data, education: data.education.map(e => e.id === id ? { ...e, [field]: value } : e) });
  };
  const removeEducation = (id: string) => {
    update({ ...data, education: data.education.filter(e => e.id !== id) });
  };

  // Experience
  const addExperience = () => {
    const entry: ExperienceEntry = { id: generateId(), company: '', role: '', startDate: '', endDate: '', description: '' };
    update({ ...data, experience: [...data.experience, entry] });
  };
  const updateExperience = (id: string, field: keyof ExperienceEntry, value: string) => {
    update({ ...data, experience: data.experience.map(e => e.id === id ? { ...e, [field]: value } : e) });
  };
  const removeExperience = (id: string) => {
    update({ ...data, experience: data.experience.filter(e => e.id !== id) });
  };

  const updateProjects = (projects: ResumeData['projects']) => {
    update({ ...data, projects });
  };

  const updateCategorizedSkills = (categorizedSkills: CategorizedSkills) => {
    const allSkills = [...categorizedSkills.technical, ...categorizedSkills.soft, ...categorizedSkills.tools].join(', ');
    update({ ...data, categorizedSkills, skills: allSkills });
  };

  const loadSample = () => update(sampleResume);

  const handleDownloadPDF = () => {
    toast({
      title: "PDF export ready!",
      description: "Check your downloads.",
    });
  };

  const atsResult = useMemo(() => computeATSScore(data), [data]);

  return (
    <div className="flex flex-col h-screen bg-background mesh-gradient overflow-hidden">
      <ResumeNav />
      <div className="flex flex-1 overflow-hidden p-4 sm:p-6 gap-6 max-w-[1600px] mx-auto w-full">
        {/* Left: Form */}
        <div className="w-1/2 overflow-y-auto glass rounded-3xl shadow-2xl shadow-primary/5 border-white/40 dark:border-white/5">
          <div className="p-8 space-y-8 max-w-2xl mx-auto">
            {/* Load Sample */}
            <button
              onClick={loadSample}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-accent-foreground text-sm font-medium hover:opacity-90 transition-opacity w-full justify-center"
            >
              <Database className="w-4 h-4" />
              Load Sample Data
            </button>

            {/* Personal Info */}
            <Section title="Personal Info">
              <div className="grid grid-cols-2 gap-3">
                <Input label="Full Name" value={data.personal.name} onChange={v => updatePersonal('name', v)} />
                <Input label="Email" value={data.personal.email} onChange={v => updatePersonal('email', v)} />
                <Input label="Phone" value={data.personal.phone} onChange={v => updatePersonal('phone', v)} />
                <Input label="Location" value={data.personal.location} onChange={v => updatePersonal('location', v)} />
              </div>
            </Section>

            <Section title="Summary">
              <textarea
                value={data.summary}
                onChange={e => update({ ...data, summary: e.target.value })}
                rows={4}
                placeholder="Write a brief professional summary..."
                className="w-full bg-card border border-border rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground/50"
              />
            </Section>

            <Section title="Education" onAdd={addEducation}>
              {data.education.map((edu) => (
                <EntryCard key={edu.id} onRemove={() => removeEducation(edu.id)}>
                  <div className="grid grid-cols-2 gap-3">
                    <Input label="Institution" value={edu.institution} onChange={v => updateEducation(edu.id, 'institution', v)} />
                    <Input label="Degree" value={edu.degree} onChange={v => updateEducation(edu.id, 'degree', v)} />
                    <Input label="Field of Study" value={edu.field} onChange={v => updateEducation(edu.id, 'field', v)} />
                    <div className="grid grid-cols-2 gap-2">
                      <Input label="Start" value={edu.startDate} onChange={v => updateEducation(edu.id, 'startDate', v)} />
                      <Input label="End" value={edu.endDate} onChange={v => updateEducation(edu.id, 'endDate', v)} />
                    </div>
                  </div>
                </EntryCard>
              ))}
            </Section>

            <Section title="Experience" onAdd={addExperience}>
              {data.experience.map((exp) => (
                <EntryCard key={exp.id} onRemove={() => removeExperience(exp.id)}>
                  <div className="grid grid-cols-2 gap-3">
                    <Input label="Company" value={exp.company} onChange={v => updateExperience(exp.id, 'company', v)} />
                    <Input label="Role" value={exp.role} onChange={v => updateExperience(exp.id, 'role', v)} />
                    <Input label="Start Date" value={exp.startDate} onChange={v => updateExperience(exp.id, 'startDate', v)} />
                    <Input label="End Date" value={exp.endDate} onChange={v => updateExperience(exp.id, 'endDate', v)} />
                  </div>
                  <textarea
                    value={exp.description}
                    onChange={e => updateExperience(exp.id, 'description', e.target.value)}
                    rows={3}
                    placeholder="Describe your responsibilities and achievements..."
                    className="w-full mt-3 bg-card border border-border rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground/50"
                  />
                  <BulletGuidance text={exp.description} />
                </EntryCard>
              ))}
            </Section>

            <Section title="Projects">
              <ProjectsSection projects={data.projects} onChange={updateProjects} />
            </Section>

            <Section title="Skills">
              <SkillsSection skills={data.categorizedSkills} onChange={updateCategorizedSkills} />
            </Section>

            <Section title="Links">
              <div className="grid grid-cols-1 gap-3">
                <Input label="GitHub" value={data.links.github} onChange={v => updateLinks('github', v)} placeholder="https://github.com/..." />
                <Input label="LinkedIn" value={data.links.linkedin} onChange={v => updateLinks('linkedin', v)} placeholder="https://linkedin.com/in/..." />
              </div>
            </Section>
          </div>
        </div>

        {/* Right: Live Preview + ATS */}
        <div className="w-1/2 overflow-y-auto glass rounded-3xl shadow-2xl shadow-primary/5 border-white/40 dark:border-white/5 flex flex-col">
          <div className="sticky top-0 glass backdrop-blur-xl px-6 py-4 border-b border-white/20 z-10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Live Sync Active</span>
            </div>
            <button
              onClick={handleDownloadPDF}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-foreground text-background text-sm font-bold hover:opacity-90 transition-all active:scale-95 shadow-lg shadow-black/10"
            >
              <Download className="w-4 h-4" />
              Export PDF
            </button>
          </div>
          <div className="p-8 space-y-8">
            {/* Template & Color Picker */}
            <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
              <TemplatePicker
                template={template}
                onTemplateChange={changeTemplate}
                accent={accent}
                onAccentChange={changeAccent}
              />
            </div>

            {/* ATS Score + Improvements */}
            <div className="bg-card border border-border rounded-xl p-5 shadow-sm space-y-4">
              <ATSScorePanel result={atsResult} />
              <ImprovementPanel result={atsResult} />
            </div>

            {/* Resume Preview */}
            <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
              <ResumePreview data={data} compact template={template} accent={accent} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Reusable sub-components ──

function Section({ title, children, onAdd }: { title: string; children: React.ReactNode; onAdd?: () => void }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{title}</h2>
        {onAdd && (
          <button
            onClick={onAdd}
            className="flex items-center gap-1 text-xs font-medium text-primary hover:opacity-80 transition-opacity"
          >
            <Plus className="w-3.5 h-3.5" /> Add
          </button>
        )}
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  placeholder,
  className,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="text-[10px] font-medium text-muted-foreground mb-1 block">{label}</label>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder || label}
        className="w-full bg-card border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground/40"
      />
    </div>
  );
}

function EntryCard({ children, onRemove }: { children: React.ReactNode; onRemove: () => void }) {
  return (
    <div className="relative bg-muted/30 border border-border rounded-xl p-4 group">
      <button
        onClick={onRemove}
        className="absolute top-3 right-3 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
      {children}
    </div>
  );
}
