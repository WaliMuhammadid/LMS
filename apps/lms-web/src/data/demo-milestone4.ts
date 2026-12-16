import type { AttendanceStatusValue, CalendarEventCategoryValue } from '@lms/shared';

export interface GradebookAssessmentDef {
  key: string;
  label: string;
  weightPercent: number;
  maxScore: number;
}

export interface DemoStudentGradeRow {
  studentId: string;
  rollNo: string;
  name: string;
  nameUr: string;
  parentCount: number;
  scores: Record<string, number>;
  initialAttendance: AttendanceStatusValue;
  initialNote: string;
}

export const DEMO_GRADEBOOK_ASSESSMENTS: GradebookAssessmentDef[] = [
  { key: 'quiz_1', label: 'Quiz 1', weightPercent: 15, maxScore: 100 },
  { key: 'lab_2', label: 'Lab Report 2', weightPercent: 20, maxScore: 100 },
  { key: 'midterm', label: 'Midterm Exam', weightPercent: 30, maxScore: 100 },
  { key: 'final', label: 'Final Exam', weightPercent: 35, maxScore: 100 },
];

export const DEMO_M4_STUDENTS: DemoStudentGradeRow[] = [
  {
    studentId: 'stu-ali',
    rollNo: '10A-018',
    name: 'Ali Raza',
    nameUr: 'علی رضا',
    parentCount: 2,
    scores: { quiz_1: 88, lab_2: 92, midterm: 85, final: 90 },
    initialAttendance: 'PRESENT',
    initialNote: '',
  },
  {
    studentId: 'stu-amina',
    rollNo: '10A-004',
    name: 'Amina Tariq',
    nameUr: 'آمنہ طارق',
    parentCount: 1,
    scores: { quiz_1: 96, lab_2: 94, midterm: 95, final: 97 },
    initialAttendance: 'PRESENT',
    initialNote: '',
  },
  {
    studentId: 'stu-bilal',
    rollNo: '10A-009',
    name: 'Bilal Ahmed',
    nameUr: 'بلال احمد',
    parentCount: 2,
    scores: { quiz_1: 76, lab_2: 82, midterm: 79, final: 84 },
    initialAttendance: 'ABSENT',
    initialNote: 'Unexcused absence',
  },
  {
    studentId: 'stu-fatima',
    rollNo: '10A-012',
    name: 'Fatima Noor',
    nameUr: 'فاطمہ نور',
    parentCount: 1,
    scores: { quiz_1: 91, lab_2: 89, midterm: 93, final: 92 },
    initialAttendance: 'LATE',
    initialNote: 'Arrived 10 mins late',
  },
  {
    studentId: 'stu-hamza',
    rollNo: '10A-015',
    name: 'Hamza Siddiqui',
    nameUr: 'حمزہ صدیقی',
    parentCount: 1,
    scores: { quiz_1: 54, lab_2: 58, midterm: 52, final: 56 },
    initialAttendance: 'EXCUSED',
    initialNote: 'Medical appointment (Pending)',
  },
  {
    studentId: 'stu-zainab',
    rollNo: '10A-021',
    name: 'Zainab Fatima',
    nameUr: 'زینب فاطمہ',
    parentCount: 2,
    scores: { quiz_1: 84, lab_2: 88, midterm: 86, final: 89 },
    initialAttendance: 'PRESENT',
    initialNote: '',
  },
];

export const DEMO_REPORT_SUBJECTS_K12 = [
  { subject: 'Mathematics', subjectUr: 'ریاضی', total: 100, obtained: 94, credits: 3, remark: 'Excellent analytical problem solving' },
  { subject: 'Physics', subjectUr: 'فزکس', total: 100, obtained: 88, credits: 3, remark: 'Strong grasp of mechanics & optics' },
  { subject: 'Chemistry', subjectUr: 'کیمیا', total: 100, obtained: 85, credits: 3, remark: 'Consistent lab & theory performance' },
  { subject: 'English Literature', subjectUr: 'انگریزی ادب', total: 100, obtained: 91, credits: 3, remark: 'Articulate essays and critical reading' },
  { subject: 'Computer Science', subjectUr: 'کمپیوٹر سائنس', total: 100, obtained: 96, credits: 3, remark: 'Outstanding algorithmic thinking' },
  { subject: 'Urdu', subjectUr: 'اردو', total: 100, obtained: 82, credits: 2, remark: 'Good comprehension and composition' },
];

export const DEMO_REPORT_SUBJECTS_COLLEGE = [
  { subject: 'CS-101 Programming Fundamentals', subjectUr: 'پروگرامنگ بنیادی اصول', total: 100, obtained: 93, credits: 4, remark: 'Clean modular C++/TS labs' },
  { subject: 'MT-104 Discrete Mathematics', subjectUr: 'ڈسکریٹ ریاضی', total: 100, obtained: 87, credits: 3, remark: 'Strong proof formulation' },
  { subject: 'CS-108 Digital Logic Design', subjectUr: 'ڈیجیٹل لاجک ڈیزائن', total: 100, obtained: 89, credits: 3, remark: 'Top lab circuit evaluation' },
  { subject: 'EN-102 Technical Writing', subjectUr: 'ٹیکنیکل رائٹنگ', total: 100, obtained: 84, credits: 3, remark: 'Clear documentation structure' },
];

export interface DemoCalendarEvent {
  id: string;
  dayOfMonth: number;
  dateLabel: string;
  timeLabel: string;
  title: string;
  titleUr: string;
  category: CalendarEventCategoryValue;
  location: string;
  audience: string;
  reminderEnabled: boolean;
}

export const DEMO_CALENDAR_EVENTS: DemoCalendarEvent[] = [
  {
    id: 'ev-1',
    dayOfMonth: 14,
    dateLabel: 'Wednesday, Oct 14, 2026',
    timeLabel: '09:00 AM - 10:30 AM',
    title: 'Midterm Quiz 2',
    titleUr: 'مڈٹرم کوئز 2',
    category: 'EXAM',
    location: 'Main Examination Hall / Room 204',
    audience: 'Grade 10 - Section A',
    reminderEnabled: true,
  },
  {
    id: 'ev-2',
    dayOfMonth: 18,
    dateLabel: 'Sunday, Oct 18, 2026',
    timeLabel: '10:00 AM - 02:00 PM',
    title: 'Parent-Teacher Meeting',
    titleUr: 'والدین اساتذہ ملاقات',
    category: 'PTM',
    location: 'Main Auditorium',
    audience: 'All Parents & Faculty',
    reminderEnabled: true,
  },
  {
    id: 'ev-3',
    dayOfMonth: 24,
    dateLabel: 'Saturday, Oct 24, 2026',
    timeLabel: '09:30 AM - 03:30 PM',
    title: 'Science Exhibition',
    titleUr: 'سائنس نمائش',
    category: 'SCHOOL_EVENT',
    location: 'Science Block',
    audience: 'Grades 6–12',
    reminderEnabled: false,
  },
  {
    id: 'ev-4',
    dayOfMonth: 29,
    dateLabel: 'Thursday, Oct 29, 2026',
    timeLabel: 'All Day',
    title: 'Iqbal Day Holiday',
    titleUr: 'یوم اقبال کی تعطیل',
    category: 'HOLIDAY',
    location: 'Campus Closed',
    audience: 'Entire Institution',
    reminderEnabled: false,
  },
];
