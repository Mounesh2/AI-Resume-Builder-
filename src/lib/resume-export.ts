import { ResumeData } from './resume-store';

export function resumeToPlainText(data: ResumeData): string {
  const lines: string[] = [];

  if (data.personal.name) lines.push(data.personal.name.toUpperCase(), '');

  const contact = [data.personal.email, data.personal.phone, data.personal.location].filter(Boolean).join(' | ');
  if (contact) lines.push(contact, '');

  if (data.summary) {
    lines.push('SUMMARY', '---', data.summary, '');
  }

  if (data.education.length > 0) {
    lines.push('EDUCATION', '---');
    data.education.forEach(e => {
      lines.push(`${e.degree} in ${e.field} — ${e.institution} (${e.startDate} – ${e.endDate})`);
    });
    lines.push('');
  }

  if (data.experience.length > 0) {
    lines.push('EXPERIENCE', '---');
    data.experience.forEach(e => {
      lines.push(`${e.role} at ${e.company} (${e.startDate} – ${e.endDate})`);
      if (e.description) lines.push(e.description);
      lines.push('');
    });
  }

  if (data.projects.length > 0) {
    lines.push('PROJECTS', '---');
    data.projects.forEach(p => {
      lines.push(`${p.name} — ${p.techStack}`);
      if (p.description) lines.push(p.description);
      if (p.link) lines.push(p.link);
      lines.push('');
    });
  }

  if (data.skills) {
    lines.push('SKILLS', '---', data.skills, '');
  }

  if (data.links.github || data.links.linkedin) {
    lines.push('LINKS', '---');
    if (data.links.github) lines.push(`GitHub: ${data.links.github}`);
    if (data.links.linkedin) lines.push(`LinkedIn: ${data.links.linkedin}`);
    lines.push('');
  }

  return lines.join('\n').trim();
}

export function getExportWarnings(data: ResumeData): string[] {
  const warnings: string[] = [];
  if (!data.personal.name.trim()) warnings.push('Name is missing.');
  if (data.experience.length === 0 && data.projects.length === 0) {
    warnings.push('No experience or projects added.');
  }
  return warnings;
}
