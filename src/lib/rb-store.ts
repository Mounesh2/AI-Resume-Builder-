export interface StepData {
  artifact: string | null;
  status: 'locked' | 'active' | 'complete';
  screenshotUrl?: string;
  buildResult?: 'worked' | 'error' | null;
}

export interface ProofData {
  lovableLink: string;
  githubLink: string;
  deployLink: string;
}

export interface FinalSubmission {
  lovableLink: string;
  githubLink: string;
  deployLink: string;
  checklist: boolean[];
}

export const STEPS = [
  { num: 1, slug: '01-problem', title: 'Problem Statement', description: 'Define the core problem your AI Resume Builder solves.' },
  { num: 2, slug: '02-market', title: 'Market Research', description: 'Analyze the competitive landscape and target users.' },
  { num: 3, slug: '03-architecture', title: 'Architecture', description: 'Design the system architecture and tech stack.' },
  { num: 4, slug: '04-hld', title: 'High Level Design', description: 'Create the high-level design document.' },
  { num: 5, slug: '05-lld', title: 'Low Level Design', description: 'Detail the low-level design and data models.' },
  { num: 6, slug: '06-build', title: 'Build', description: 'Implement the core features of the application.' },
  { num: 7, slug: '07-test', title: 'Test', description: 'Write and run tests to validate functionality.' },
  { num: 8, slug: '08-ship', title: 'Ship', description: 'Deploy and launch the application.' },
] as const;

export const CHECKLIST_ITEMS = [
  'All form sections save to localStorage',
  'Live preview updates in real-time',
  'Template switching preserves data',
  'Color theme persists after refresh',
  'ATS score calculates correctly',
  'Score updates live on edit',
  'Export buttons work (copy/download)',
  'Empty states handled gracefully',
  'Mobile responsive layout works',
  'No console errors on any page',
] as const;

const STORAGE_KEY = 'rb_artifacts';
const PROOF_KEY = 'rb_proof';
const FINAL_KEY = 'rb_final_submission';

function getStore(): Record<string, StepData> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveStore(store: Record<string, StepData>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function getStepData(stepNum: number): StepData {
  const store = getStore();
  const key = `rb_step_${stepNum}_artifact`;
  if (store[key]) return store[key];
  if (stepNum === 1) return { artifact: null, status: 'active' };
  return { artifact: null, status: 'locked' };
}

export function saveArtifact(stepNum: number, artifact: string) {
  const store = getStore();
  const key = `rb_step_${stepNum}_artifact`;
  store[key] = { ...store[key], artifact, status: 'complete' };
  if (stepNum < 8) {
    const nextKey = `rb_step_${stepNum + 1}_artifact`;
    if (!store[nextKey] || store[nextKey].status === 'locked') {
      store[nextKey] = { artifact: null, status: 'active' };
    }
  }
  saveStore(store);
}

export function saveBuildResult(stepNum: number, result: 'worked' | 'error') {
  const store = getStore();
  const key = `rb_step_${stepNum}_artifact`;
  store[key] = { ...store[key], buildResult: result };
  saveStore(store);
}

export function saveScreenshot(stepNum: number, url: string) {
  const store = getStore();
  const key = `rb_step_${stepNum}_artifact`;
  store[key] = { ...store[key], screenshotUrl: url };
  saveStore(store);
}

export function isStepAccessible(stepNum: number): boolean {
  if (stepNum === 1) return true;
  const prevData = getStepData(stepNum - 1);
  return prevData.status === 'complete';
}

export function getCompletedCount(): number {
  return STEPS.filter(s => getStepData(s.num).status === 'complete').length;
}

export function getProofData(): ProofData {
  try {
    const raw = localStorage.getItem(PROOF_KEY);
    return raw ? JSON.parse(raw) : { lovableLink: '', githubLink: '', deployLink: '' };
  } catch {
    return { lovableLink: '', githubLink: '', deployLink: '' };
  }
}

export function saveProofData(data: ProofData) {
  localStorage.setItem(PROOF_KEY, JSON.stringify(data));
}

const EMPTY_SUBMISSION: FinalSubmission = {
  lovableLink: '',
  githubLink: '',
  deployLink: '',
  checklist: new Array(10).fill(false),
};

export function getFinalSubmission(): FinalSubmission {
  try {
    const raw = localStorage.getItem(FINAL_KEY);
    if (!raw) return { ...EMPTY_SUBMISSION, checklist: [...EMPTY_SUBMISSION.checklist] };
    const parsed = JSON.parse(raw);
    // Ensure checklist array length matches
    if (!Array.isArray(parsed.checklist) || parsed.checklist.length !== 10) {
      parsed.checklist = new Array(10).fill(false);
    }
    return parsed;
  } catch {
    return { ...EMPTY_SUBMISSION, checklist: [...EMPTY_SUBMISSION.checklist] };
  }
}

export function saveFinalSubmission(data: FinalSubmission) {
  localStorage.setItem(FINAL_KEY, JSON.stringify(data));
}

export function isValidUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

export function getShippedStatus(submission: FinalSubmission): boolean {
  const allSteps = getCompletedCount() === 8;
  const allChecklist = submission.checklist.every(Boolean);
  const allLinks =
    isValidUrl(submission.lovableLink) &&
    isValidUrl(submission.githubLink) &&
    isValidUrl(submission.deployLink);
  return allSteps && allChecklist && allLinks;
}
