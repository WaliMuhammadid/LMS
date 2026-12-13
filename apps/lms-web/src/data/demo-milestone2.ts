export interface DemoStudent {
  id: string;
  admissionNo: string;
  rollNo: string;
  fullName: string;
  fullNameUr: string;
  campus: string;
  classSection: string;
  guardianName: string;
  guardianPhone: string;
  relation: string;
  status: 'Active' | 'Promoted' | 'Withdrawn';
  dob: string;
  bform: string;
  bloodGroup: string;
}

export const DEMO_STUDENTS: DemoStudent[] = [
  {
    id: '1',
    admissionNo: 'CGS-2026-0412',
    rollNo: '10A-018',
    fullName: 'Ali Raza',
    fullNameUr: 'علی رضا',
    campus: 'Main Campus - Gulberg',
    classSection: 'Grade 10 - A',
    guardianName: 'Fatima Raza',
    guardianPhone: '+92 300 5550192',
    relation: 'Mother',
    status: 'Active',
    dob: '14 August 2010',
    bform: '35202-8471920-3',
    bloodGroup: 'O+',
  },
  {
    id: '2',
    admissionNo: 'CGS-2026-0411',
    rollNo: '07B-011',
    fullName: 'Amina Tariq',
    fullNameUr: 'آمنہ طارق',
    campus: 'Main Campus - Gulberg',
    classSection: 'Grade 7 - B',
    guardianName: 'Tariq Mahmood',
    guardianPhone: '+92 300 1234567',
    relation: 'Father',
    status: 'Active',
    dob: '03 March 2013',
    bform: '35202-1192834-2',
    bloodGroup: 'A+',
  },
  {
    id: '3',
    admissionNo: 'CGS-2026-0409',
    rollNo: '09C-004',
    fullName: 'Hamza Siddiqui',
    fullNameUr: 'حمزہ صدیقی',
    campus: 'Johar Town Campus',
    classSection: 'Grade 9 - C',
    guardianName: 'Nadia Siddiqui',
    guardianPhone: '+92 333 4567890',
    relation: 'Mother',
    status: 'Promoted',
    dob: '21 November 2011',
    bform: '35201-9988771-1',
    bloodGroup: 'B+',
  },
  {
    id: '4',
    admissionNo: 'CGS-2026-0405',
    rollNo: '10A-002',
    fullName: 'Ayesha Khan',
    fullNameUr: 'عائشہ خان',
    campus: 'Main Campus - Gulberg',
    classSection: 'Grade 10 - A',
    guardianName: 'Faisal Khan',
    guardianPhone: '+92 345 1122334',
    relation: 'Father',
    status: 'Withdrawn',
    dob: '09 January 2010',
    bform: '35202-4455667-8',
    bloodGroup: 'AB+',
  },
];

export const DEMO_TIMETABLE_SLOTS = [
  { day: 1, time: '08:00 - 08:45 AM', subject: 'Mathematics', teacher: 'Prof. Sajid', room: 'Room 204', conflict: false },
  { day: 2, time: '08:00 - 08:45 AM', subject: 'Physics', teacher: 'Dr. Kamran', room: 'Lab 102', conflict: false },
  { day: 3, time: '08:00 - 08:45 AM', subject: 'Mathematics', teacher: 'Prof. Sajid', room: 'Room 204', conflict: false },
  { day: 4, time: '08:00 - 08:45 AM', subject: 'English', teacher: 'Ms. Ayesha', room: 'Room 204', conflict: false },
  { day: 5, time: '08:00 - 08:45 AM', subject: 'Chemistry', teacher: 'Ms. Sana', room: 'Lab 104', conflict: false },
  { day: 6, time: '08:00 - 08:45 AM', subject: 'Mathematics', teacher: 'Prof. Sajid', room: 'Room 204', conflict: false },
  { day: 1, time: '08:50 - 09:35 AM', subject: 'English', teacher: 'Ms. Ayesha', room: 'Room 204', conflict: false },
  { day: 2, time: '08:50 - 09:35 AM', subject: 'Mathematics', teacher: 'Prof. Sajid', room: 'Room 204', conflict: false },
  { day: 3, time: '08:50 - 09:35 AM', subject: 'Chemistry', teacher: 'Ms. Sana', room: 'Lab 104', conflict: false },
  { day: 4, time: '08:50 - 09:35 AM', subject: 'Physics', teacher: 'Dr. Kamran', room: 'Lab 102', conflict: true },
  { day: 5, time: '08:50 - 09:35 AM', subject: 'Computer Science', teacher: 'Mr. Usman', room: 'CS Lab', conflict: false },
  { day: 6, time: '08:50 - 09:35 AM', subject: 'Urdu', teacher: 'Ms. Farah', room: 'Room 204', conflict: false },
];
