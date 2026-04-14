import { ResumeData } from '@/lib/resume-store';
import { ResumeTemplate } from '@/lib/template-store';
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink } from 'lucide-react';

interface ResumePreviewProps {
  data: ResumeData;
  compact?: boolean;
  template?: ResumeTemplate;
  accent?: string;
}

export function ResumePreview({ data, compact, template = 'classic', accent = '168 60% 40%' }: ResumePreviewProps) {
  const hasSkills = data.categorizedSkills &&
    (data.categorizedSkills.technical.length > 0 || data.categorizedSkills.soft.length > 0 || data.categorizedSkills.tools.length > 0);
  const hasContent =
    data.personal.name || data.summary || data.education.length || data.experience.length || data.projects.length || hasSkills || data.skills;

  if (!hasContent) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        <div className="text-center">
          <FileText className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p className="text-sm font-medium">Your resume preview will appear here</p>
          <p className="text-xs mt-1 opacity-60">Start filling in the form on the left</p>
        </div>
      </div>
    );
  }

  const accentHsl = `hsl(${accent})`;
  const accentLight = `hsl(${accent} / 0.1)`;
  const accentMid = `hsl(${accent} / 0.3)`;

  if (template === 'modern') {
    return <ModernLayout data={data} compact={compact} accent={accent} accentHsl={accentHsl} hasSkills={hasSkills} />;
  }

  // Classic & Minimal
  const isMinimal = template === 'minimal';
  const fontClass = isMinimal ? 'font-sans' : 'font-serif';
  const nameSize = compact ? (isMinimal ? 'text-lg' : 'text-xl') : (isMinimal ? 'text-2xl' : 'text-3xl');

  return (
    <div className={`bg-card text-foreground ${fontClass} ${compact ? 'p-6' : 'p-10'} max-w-[800px] mx-auto`}>
      {/* Header */}
      {data.personal.name && (
        <div className={`text-center ${isMinimal ? 'mb-8' : 'mb-6 pb-4'}`} style={!isMinimal ? { borderBottom: `2px solid ${accentHsl}` } : undefined}>
          <h1 className={`font-bold tracking-tight ${nameSize}`}>{data.personal.name}</h1>
          <div className="flex items-center justify-center gap-4 mt-2 text-muted-foreground text-xs flex-wrap">
            {data.personal.email && <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{data.personal.email}</span>}
            {data.personal.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{data.personal.phone}</span>}
            {data.personal.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{data.personal.location}</span>}
          </div>
          {(data.links.github || data.links.linkedin) && (
            <div className="flex items-center justify-center gap-4 mt-1.5 text-xs">
              {data.links.github && (
                <a href={data.links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors">
                  <Github className="w-3 h-3" />{data.links.github.replace('https://', '')}
                </a>
              )}
              {data.links.linkedin && (
                <a href={data.links.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors">
                  <Linkedin className="w-3 h-3" />{data.links.linkedin.replace('https://', '')}
                </a>
              )}
            </div>
          )}
        </div>
      )}

      {/* Summary */}
      {data.summary && (
        <section className="mb-5">
          <SectionTitle label="Summary" accent={accentHsl} minimal={isMinimal} />
          <p className="text-sm leading-relaxed">{data.summary}</p>
        </section>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <section className="mb-5">
          <SectionTitle label="Experience" accent={accentHsl} minimal={isMinimal} />
          <div className="space-y-3">
            {data.experience.map(exp => (
              <div key={exp.id}>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-sm font-semibold">{exp.role}</h3>
                  <span className="text-[10px] text-muted-foreground font-sans">{exp.startDate} — {exp.endDate}</span>
                </div>
                <p className="text-xs text-muted-foreground font-sans">{exp.company}</p>
                {exp.description && <p className="text-xs mt-1 leading-relaxed">{exp.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <section className="mb-5">
          <SectionTitle label="Education" accent={accentHsl} minimal={isMinimal} />
          <div className="space-y-2">
            {data.education.map(edu => (
              <div key={edu.id}>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-sm font-semibold">{edu.degree} in {edu.field}</h3>
                  <span className="text-[10px] text-muted-foreground font-sans">{edu.startDate} — {edu.endDate}</span>
                </div>
                <p className="text-xs text-muted-foreground font-sans">{edu.institution}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <section className="mb-5">
          <SectionTitle label="Projects" accent={accentHsl} minimal={isMinimal} />
          <div className="space-y-3">
            {data.projects.map(proj => (
              <ProjectCard key={proj.id} proj={proj} accent={accent} template={template} />
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      <SkillsBlock data={data} hasSkills={hasSkills} accent={accent} template={template} />
    </div>
  );
}

// ── Modern two-column layout ──

function ModernLayout({ data, compact, accent, accentHsl, hasSkills }: {
  data: ResumeData; compact?: boolean; accent: string; accentHsl: string; hasSkills: boolean | undefined;
}) {
  return (
    <div className={`flex bg-card text-foreground font-sans ${compact ? '' : ''} max-w-[800px] mx-auto overflow-hidden`}>
      {/* Sidebar */}
      <div className="w-[35%] text-white p-5 flex flex-col gap-4" style={{ backgroundColor: accentHsl }}>
        {data.personal.name && (
          <div>
            <h1 className="text-lg font-bold tracking-tight">{data.personal.name}</h1>
          </div>
        )}
        {/* Contact */}
        <div className="space-y-1.5 text-[11px] text-white/85">
          {data.personal.email && <div className="flex items-center gap-1.5"><Mail className="w-3 h-3" />{data.personal.email}</div>}
          {data.personal.phone && <div className="flex items-center gap-1.5"><Phone className="w-3 h-3" />{data.personal.phone}</div>}
          {data.personal.location && <div className="flex items-center gap-1.5"><MapPin className="w-3 h-3" />{data.personal.location}</div>}
          {data.links.github && (
            <a href={data.links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Github className="w-3 h-3" />{data.links.github.replace('https://', '')}
            </a>
          )}
          {data.links.linkedin && (
            <a href={data.links.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Linkedin className="w-3 h-3" />{data.links.linkedin.replace('https://', '')}
            </a>
          )}
        </div>

        {/* Skills in sidebar */}
        {hasSkills && (
          <div className="space-y-2">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-white/70">Skills</h2>
            {(['technical', 'soft', 'tools'] as const).map(cat => {
              const items = data.categorizedSkills[cat];
              if (items.length === 0) return null;
              const label = cat === 'technical' ? 'Technical' : cat === 'soft' ? 'Soft Skills' : 'Tools';
              return (
                <div key={cat}>
                  <span className="text-[9px] font-semibold uppercase tracking-widest text-white/50">{label}</span>
                  <div className="flex flex-wrap gap-1 mt-0.5">
                    {items.map((skill, i) => (
                      <span key={i} className="text-[10px] px-1.5 py-0.5 rounded bg-white/20 text-white/90">{skill}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!hasSkills && data.skills && (
          <div>
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-white/70 mb-1">Skills</h2>
            <div className="flex flex-wrap gap-1">
              {data.skills.split(',').map((s, i) => (
                <span key={i} className="text-[10px] px-1.5 py-0.5 rounded bg-white/20 text-white/90">{s.trim()}</span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main content */}
      <div className="flex-1 p-5 space-y-4">
        {data.summary && (
          <section>
            <SectionTitle label="Summary" accent={accentHsl} />
            <p className="text-sm leading-relaxed">{data.summary}</p>
          </section>
        )}

        {data.experience.length > 0 && (
          <section>
            <SectionTitle label="Experience" accent={accentHsl} />
            <div className="space-y-3">
              {data.experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-sm font-semibold">{exp.role}</h3>
                    <span className="text-[10px] text-muted-foreground">{exp.startDate} — {exp.endDate}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{exp.company}</p>
                  {exp.description && <p className="text-xs mt-1 leading-relaxed">{exp.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {data.education.length > 0 && (
          <section>
            <SectionTitle label="Education" accent={accentHsl} />
            <div className="space-y-2">
              {data.education.map(edu => (
                <div key={edu.id}>
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-sm font-semibold">{edu.degree} in {edu.field}</h3>
                    <span className="text-[10px] text-muted-foreground">{edu.startDate} — {edu.endDate}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{edu.institution}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {data.projects.length > 0 && (
          <section>
            <SectionTitle label="Projects" accent={accentHsl} />
            <div className="space-y-3">
              {data.projects.map(proj => (
                <ProjectCard key={proj.id} proj={proj} accent={accent} template="modern" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

// ── Shared sub-components ──

function SectionTitle({ label, accent, minimal }: { label: string; accent: string; minimal?: boolean }) {
  return (
    <h2
      className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-2 font-sans pb-1"
      style={!minimal ? { borderBottom: `1px solid ${accent}40` } : undefined}
    >
      <span style={{ color: accent }}>{label}</span>
    </h2>
  );
}

function ProjectCard({ proj, accent, template }: { proj: ResumeData['projects'][0]; accent: string; template: ResumeTemplate }) {
  const pillClass = template === 'minimal'
    ? 'text-[10px] font-sans text-muted-foreground'
    : 'text-[11px] font-sans px-2 py-0.5 rounded-full';

  return (
    <div className="border border-border/50 rounded-lg p-3">
      <div className="flex items-baseline gap-2">
        <h3 className="text-sm font-semibold">{proj.name}</h3>
        {proj.githubUrl && (
          <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
            <Github className="w-3 h-3" />
          </a>
        )}
        {proj.liveUrl && (
          <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
        {proj.link && !proj.githubUrl && !proj.liveUrl && (
          <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
      {proj.techStack.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-1">
          {proj.techStack.map((tech, i) => (
            <span
              key={i}
              className={pillClass}
              style={template !== 'minimal' ? { backgroundColor: `hsl(${accent} / 0.1)`, color: `hsl(${accent})` } : undefined}
            >
              {tech}
            </span>
          ))}
        </div>
      )}
      {proj.description && <p className="text-xs mt-1.5 leading-relaxed">{proj.description}</p>}
    </div>
  );
}

function SkillsBlock({ data, hasSkills, accent, template }: { data: ResumeData; hasSkills: boolean | undefined; accent: string; template: ResumeTemplate }) {
  const accentHsl = `hsl(${accent})`;
  const isMinimal = template === 'minimal';

  if (template === 'modern') return null; // Skills are in sidebar

  const pillClass = isMinimal
    ? 'text-[10px] font-sans text-muted-foreground'
    : 'text-[11px] font-sans px-2 py-0.5 rounded-full';

  return (
    <>
      {hasSkills && (
        <section>
          <SectionTitle label="Skills" accent={accentHsl} minimal={isMinimal} />
          {(['technical', 'soft', 'tools'] as const).map(cat => {
            const items = data.categorizedSkills[cat];
            if (items.length === 0) return null;
            const label = cat === 'technical' ? 'Technical' : cat === 'soft' ? 'Soft Skills' : 'Tools';
            return (
              <div key={cat} className="mb-2">
                <span className="text-[9px] font-semibold uppercase tracking-widest text-muted-foreground/70 font-sans">{label}</span>
                <div className={`flex flex-wrap ${isMinimal ? 'gap-x-3 gap-y-1' : 'gap-1.5'} mt-0.5`}>
                  {items.map((skill, i) => (
                    <span
                      key={i}
                      className={pillClass}
                      style={!isMinimal ? { backgroundColor: `hsl(${accent} / 0.1)`, color: `hsl(${accent})` } : undefined}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      )}
      {!hasSkills && data.skills && (
        <section>
          <SectionTitle label="Skills" accent={accentHsl} minimal={isMinimal} />
          <div className={`flex flex-wrap ${isMinimal ? 'gap-x-3 gap-y-1' : 'gap-1.5'}`}>
            {data.skills.split(',').map((skill, i) => (
              <span
                key={i}
                className={pillClass}
                style={!isMinimal ? { backgroundColor: `hsl(${accent} / 0.1)`, color: `hsl(${accent})` } : undefined}
              >
                {skill.trim()}{isMinimal && i < data.skills.split(',').length - 1 ? ' ·' : ''}
              </span>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

function FileText({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" />
    </svg>
  );
}
