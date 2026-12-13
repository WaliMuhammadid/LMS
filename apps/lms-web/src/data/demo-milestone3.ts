export const DEMO_COURSES = [
  {
    id: 'math-101',
    code: 'MATH-101',
    title: 'Mathematics — Grade 10 Section A',
    titleUr: 'ریاضی — جماعت دہم سیکشن الف',
    instructor: 'Prof. Sajid Ali',
    progress: 72,
    studentsCount: 35,
  },
  {
    id: 'phy-102',
    code: 'PHY-102',
    title: 'Physics — Grade 10 Section A',
    titleUr: 'فزکس — جماعت دہم سیکشن الف',
    instructor: 'Ms. Ayesha Siddiqui',
    progress: 65,
    studentsCount: 35,
  },
  {
    id: 'eng-103',
    code: 'ENG-103',
    title: 'English Literature — Grade 10 Section A',
    titleUr: 'انگریزی ادب — جماعت دہم سیکشن الف',
    instructor: 'Ms. Sadia Tariq',
    progress: 80,
    studentsCount: 35,
  },
];

export const DEMO_MODULES = [
  {
    id: 'mod-1',
    title: 'Module 1: Quadratic Equations',
    published: true,
    lessons: [
      { id: 'l1', title: '1.1 Standard Form Lecture', meta: '18m video', type: 'VIDEO' as const, completed: true },
      { id: 'l2', title: '1.2 Worked Examples', meta: 'Reading', type: 'TEXT' as const, completed: true },
      { id: 'l3', title: '1.3 Practice Worksheet.pdf', meta: '1.2 MB', type: 'FILE' as const, completed: false },
      { id: 'l4', title: '1.4 Interactive Graph Tool', meta: 'External link', type: 'LINK' as const, completed: false },
    ],
  },
  {
    id: 'mod-2',
    title: 'Module 2: Trigonometry Basics',
    published: false,
    lessons: [
      { id: 'l5', title: '2.1 Trigonometric Ratios', meta: '12m video', type: 'VIDEO' as const, completed: false },
    ],
  },
];

export const DEMO_QUIZ_QUESTIONS = Array.from({ length: 20 }, (_, i) => ({
  id: `q-${i + 1}`,
  number: i + 1,
  marks: 2,
  prompt:
    i === 3
      ? 'Find the roots of the quadratic equation 2x² - 7x + 3 = 0.'
      : `Question ${i + 1}: Solve the algebraic expression and select the accurate root.`,
  options: [
    { id: 'A', text: 'x = 1/2, x = -3' },
    { id: 'B', text: 'x = 1/2, x = 3' },
    { id: 'C', text: 'x = -1/2, x = 3' },
    { id: 'D', text: 'x = 2, x = 3' },
  ],
}));
