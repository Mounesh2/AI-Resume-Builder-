import { ResumeData } from './resume-store';

export interface ATSSuggestion {
  text: string;
  points: number;
}

export interface ATSResult {
  score: number;
  suggestions: ATSSuggestion[];
  label: string;
  tier: 'red' | 'amber' | 'green';
}

const ACTION_VERBS = /\b(built|led|designed|improved|developed|created|managed|implemented|launched|optimized|delivered|achieved|increased|reduced|streamlined|architected|automated|mentored|coordinated|spearheaded)\b/i;

export function computeATSScore(data: ResumeData): ATSResult {
  let score = 0;
  const suggestions: ATSSuggestion[] = [];

  // +10 name
  if (data.personal.name.trim()) {
    score += 10;
  } else {
    suggestions.push({ text: 'Add your full name', points: 10 });
  }

  // +10 email
  if (data.personal.email.trim()) {
    score += 10;
  } else {
    suggestions.push({ text: 'Add your email address', points: 10 });
  }

  // +10 summary > 50 chars
  if (data.summary.trim().length > 50) {
    score += 10;
  } else {
    suggestions.push({ text: 'Add a professional summary (50+ characters)', points: 10 });
  }

  // +15 at least 1 experience with description
  const hasExpWithBullets = data.experience.some(e => e.description.trim().length > 0);
  if (hasExpWithBullets) {
    score += 15;
  } else {
    suggestions.push({ text: 'Add at least 1 experience entry with bullet points', points: 15 });
  }

  // +10 at least 1 education
  if (data.education.length >= 1) {
    score += 10;
  } else {
    suggestions.push({ text: 'Add at least 1 education entry', points: 10 });
  }

  // +10 at least 5 skills
  const allSkills = [
    ...data.categorizedSkills.technical,
    ...data.categorizedSkills.soft,
    ...data.categorizedSkills.tools,
  ];
  const skillCount = allSkills.length > 0
    ? allSkills.length
    : data.skills.split(',').map(s => s.trim()).filter(Boolean).length;
  if (skillCount >= 5) {
    score += 10;
  } else {
    suggestions.push({ text: `Add more skills (${skillCount}/5 minimum)`, points: 10 });
  }

  // +10 at least 1 project
  if (data.projects.length >= 1) {
    score += 10;
  } else {
    suggestions.push({ text: 'Add at least 1 project', points: 10 });
  }

  // +5 phone
  if (data.personal.phone.trim()) {
    score += 5;
  } else {
    suggestions.push({ text: 'Add your phone number', points: 5 });
  }

  // +5 LinkedIn
  if (data.links.linkedin.trim()) {
    score += 5;
  } else {
    suggestions.push({ text: 'Add your LinkedIn profile', points: 5 });
  }

  // +5 GitHub
  if (data.links.github.trim()) {
    score += 5;
  } else {
    suggestions.push({ text: 'Add your GitHub profile', points: 5 });
  }

  // +10 summary contains action verbs
  if (ACTION_VERBS.test(data.summary)) {
    score += 10;
  } else {
    suggestions.push({ text: 'Use action verbs in your summary (built, led, designed…)', points: 10 });
  }

  const tier = score <= 40 ? 'red' : score <= 70 ? 'amber' : 'green';
  const label = score <= 40 ? 'Needs Work' : score <= 70 ? 'Getting There' : 'Strong Resume';

  return { score: Math.min(score, 100), suggestions, label, tier };
}
