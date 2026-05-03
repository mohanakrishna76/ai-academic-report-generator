import type { Report } from '~/types';

const report1Content = [
  '## Introduction',
  'The Annual Engineering Symposium brought together leading academics and students to explore cutting-edge research.',
  '',
  '## Methodology',
  'Presentations were structured as 30-minute talks followed by Q&A sessions, with poster sessions in the atrium.',
  '',
  '## Observations',
  'Significant interest was noted in AI-driven robotics applications. Three prototype demonstrations received standing ovations. Student participation exceeded expectations by 40%.',
  '',
  '## Conclusion',
  'The symposium successfully bridged theoretical research and practical application, setting a strong agenda for the 2025 cohort.',
].join('\n');

const report2Content = [
  '## Introduction',
  'The Science Fair aimed to inspire the next generation of researchers through hands-on experiments and faculty mentorship.',
  '',
  '## Methodology',
  'Students prepared projects over six weeks with bi-weekly faculty guidance sessions. Judging panels assessed creativity, methodology, and presentation.',
  '',
  '## Observations',
  'The renewable energy category attracted the highest engagement. Several projects demonstrated viable low-cost solar desalination methods. Faculty noted a 30% improvement in presentation quality year-over-year.',
  '',
  '## Conclusion',
  "The fair reinforced the institution's commitment to STEM outreach and identified five students for the advanced research internship programme.",
].join('\n');

export const MOCK_REPORTS: Report[] = [
  {
    id: 'r1',
    title: 'Annual Engineering Symposium 2024',
    date: '2024-11-15',
    participants: 'Prof. Alan Turing, Dr. Grace Hopper, 120 students',
    highlights: 'AI in robotics, quantum computing breakthroughs, sustainability in tech.',
    content: report1Content,
    createdAt: '2024-11-15T18:00:00Z',
    userId: 'u2',
    imageCount: 3,
  },
  {
    id: 'r2',
    title: 'Community Outreach Science Fair',
    date: '2024-12-03',
    participants: 'Dr. Maria Curie, 45 high school students, 12 faculty members',
    highlights: 'Interactive exhibits on climate change, renewable energy models, biology labs.',
    content: report2Content,
    createdAt: '2024-12-03T17:00:00Z',
    userId: 'u3',
    imageCount: 5,
  },
];
