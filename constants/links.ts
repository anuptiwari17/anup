export const GITHUB = {
  branch: "main",
  org: "anuptiwari17",
  repo: "anup",
  user: "anuptiwari17",
} as const;

const GITHUB_URL = `https://github.com/${GITHUB.user}`;

export const LINK = {
  EMAIL: "anuptiwari050@gmail.com",
  GITHUB: GITHUB_URL,
  GITHUB_REPO: `https://github.com/${GITHUB.user}/${GITHUB.repo}`,
  LICENSE: `${GITHUB_URL}/${GITHUB.repo}/blob/${GITHUB.branch}/LICENSE`,
  LINKEDIN: "https://linkedin.com/in/-anuptiwari",
  RESUME: "/resume",
  RESUME_FILE: "/resumes/resume%201/Anup_Tiwari_resume.pdf",
  TWITTER: "https://x.com/offsidetwt",
  X: "https://x.com/offsidetwt",
} as const;

