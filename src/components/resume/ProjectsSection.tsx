import { ProjectEntry, generateId } from '@/lib/resume-store';
import { TagInput } from './TagInput';
import { Plus, Trash2, ChevronDown } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useState } from 'react';

interface ProjectsSectionProps {
  projects: ProjectEntry[];
  onChange: (projects: ProjectEntry[]) => void;
}

export function ProjectsSection({ projects, onChange }: ProjectsSectionProps) {
  const [openIds, setOpenIds] = useState<Set<string>>(new Set(projects.map(p => p.id)));

  const addProject = () => {
    const entry: ProjectEntry = {
      id: generateId(),
      name: '',
      techStack: [],
      description: '',
      link: '',
      githubUrl: '',
      liveUrl: '',
    };
    const updated = [...projects, entry];
    setOpenIds(prev => new Set([...prev, entry.id]));
    onChange(updated);
  };

  const updateProject = (id: string, field: keyof ProjectEntry, value: string | string[]) => {
    onChange(projects.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const removeProject = (id: string) => {
    onChange(projects.filter(p => p.id !== id));
  };

  const toggleOpen = (id: string) => {
    setOpenIds(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-3">
      {projects.map(proj => (
        <Collapsible key={proj.id} open={openIds.has(proj.id)} onOpenChange={() => toggleOpen(proj.id)}>
          <div className="bg-muted/30 border border-border rounded-xl overflow-hidden">
            <CollapsibleTrigger className="flex items-center justify-between w-full px-4 py-3 text-left group">
              <span className="text-sm font-medium truncate">
                {proj.name || 'Untitled Project'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={e => { e.stopPropagation(); removeProject(proj.id); }}
                  className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${openIds.has(proj.id) ? 'rotate-180' : ''}`} />
              </div>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="px-4 pb-4 space-y-3">
                <div>
                  <label className="text-[10px] font-medium text-muted-foreground mb-1 block">Project Title</label>
                  <input
                    type="text"
                    value={proj.name}
                    onChange={e => updateProject(proj.id, 'name', e.target.value)}
                    placeholder="Project Title"
                    className="w-full bg-card border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground/40"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[10px] font-medium text-muted-foreground">Description</label>
                    <span className={`text-[10px] ${proj.description.length > 200 ? 'text-destructive' : 'text-muted-foreground'}`}>
                      {proj.description.length}/200
                    </span>
                  </div>
                  <textarea
                    value={proj.description}
                    onChange={e => {
                      if (e.target.value.length <= 200) updateProject(proj.id, 'description', e.target.value);
                    }}
                    rows={2}
                    placeholder="What does this project do?"
                    className="w-full bg-card border border-border rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground/40"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-medium text-muted-foreground mb-1 block">Tech Stack</label>
                  <TagInput
                    tags={proj.techStack}
                    onChange={tags => updateProject(proj.id, 'techStack', tags)}
                    placeholder="Add technologies..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-medium text-muted-foreground mb-1 block">Live URL (optional)</label>
                    <input
                      type="text"
                      value={proj.liveUrl}
                      onChange={e => updateProject(proj.id, 'liveUrl', e.target.value)}
                      placeholder="https://..."
                      className="w-full bg-card border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground/40"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-medium text-muted-foreground mb-1 block">GitHub URL (optional)</label>
                    <input
                      type="text"
                      value={proj.githubUrl}
                      onChange={e => updateProject(proj.id, 'githubUrl', e.target.value)}
                      placeholder="https://github.com/..."
                      className="w-full bg-card border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground/40"
                    />
                  </div>
                </div>
              </div>
            </CollapsibleContent>
          </div>
        </Collapsible>
      ))}
      <button
        onClick={addProject}
        className="flex items-center gap-1 text-xs font-medium text-primary hover:opacity-80 transition-opacity"
      >
        <Plus className="w-3.5 h-3.5" /> Add Project
      </button>
    </div>
  );
}
