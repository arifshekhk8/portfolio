/** Employment. Newest first. */
export const experience = [
  {
    id: 'real-capita',
    role: 'Full-Stack Developer',
    type: 'Full-time',
    org: 'Real Capita Group',
    unit: 'RC Property Development Ltd.',
    place: 'Gulshan-1, Dhaka',
    start: '2026-10-01',
    period: 'Oct 2026 — Present',
    summary:
      'I lead development of the group’s property website in Bangla and English: the public site, the staff panel behind it, and the checks that every change has to pass.',
    points: [
      {
        title: 'Public site',
        text: 'Land listings with photo galleries, video walkthroughs, 360° views, map directions, PDF brochures and an inquiry form. Every page exists in both languages.',
      },
      {
        title: 'Staff panel',
        text: 'Staff edit each page beside a live preview, in Bangla and English together. It has role-based permissions, authenticator sign-in for those who turn it on, and an activity log that can put a change back.',
      },
      {
        title: 'Engineering',
        text: 'Every pull request runs the full test suite on PostgreSQL, plus linting, security checks, a dependency audit and secret scanning.',
      },
    ],
    status: 'In company review ahead of public launch',
    metrics: [
      { key: 'Automated tests', val: '600+' },
      { key: 'Merged pull requests', val: '40+' },
      { key: 'Site languages', val: '2' },
    ],
    stack: ['Python', 'Django', 'PostgreSQL', 'JavaScript', 'HTML / CSS', 'GitHub Actions'],
  },
]

export default experience
