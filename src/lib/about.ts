export interface ExperienceEntry {
  role: string;
  org: string;
  dates: string;
  summary: string;
  bullets: string[];
}

export interface EducationEntry {
  degree: string;
  school: string;
  dates: string;
  details: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const experience: ExperienceEntry[] = [
  {
    role: 'Lead Software Engineer',
    org: 'OPEnS Lab, Oregon State University',
    dates: '2025 — 2026',
    summary: 'Led development of Ear2Earth, a web app that turns environmental sensor data into sound, and co-led Loom, an open-source IoT framework for environmental sensors.',
    bullets: [
      'Led a 4-person team that took Ear2Earth from an early prototype to a fully working web app',
      'Led the interface redesign, replacing a two-screen form layout with one control bar and a shared timeline',
      'Set up the team workflow for issues, branches, and pull requests, and wrote the contributor docs',
      'Co-led an 8-person team on Loom',
      'Presented Ear2Earth at the 2026 OSU Engineering Expo',
    ],
  },
  {
    role: 'Independent Spanish Tutor',
    org: 'Preply',
    dates: '2020 — 2026',
    summary: 'Taught Spanish online for almost six years, mostly one-on-one conversation lessons.',
    bullets: [
      'Earned Preply\'s Super Tutor badge three years in a row',
      'Taught students from beginner to upper-intermediate levels',
      'Planned lessons and materials around each student\'s goals',
    ],
  },
];

export const education: EducationEntry[] = [
  {
    degree: 'Honors B.S., Computer Science',
    school: 'Oregon State University',
    dates: '2022 — 2026',
    details: 'Magna cum laude. Honors thesis and coursework in HCI, deep learning, and database systems.',
  },
  {
    degree: 'Drucilla Shepard Smith Scholastic Award',
    school: 'Oregon State University',
    dates: '2022 — 2023',
    details: 'Awarded for maintaining a 4.0 GPA throughout an academic year — one of the most prestigious academic honors given university-wide at OSU.',
  },
];

export const skillGroups: SkillGroup[] = [
  { category: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Kotlin', 'C', 'SQL'] },
  { category: 'Frontend & Mobile', items: ['React', 'Next.js', 'CSS', 'Plotly.js', 'Tone.js', 'Jetpack Compose'] },
  { category: 'Backend & Data', items: ['Node.js', 'Express', 'Flask', 'MongoDB', 'MySQL', 'Google Cloud', 'TensorFlow'] },
  { category: 'Tools', items: ['Git', 'GitHub Actions', 'Figma', 'Postman', 'Vercel'] },
];
