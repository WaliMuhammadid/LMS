export interface DemoLibraryLoanRow {
  id: string;
  isbn: string;
  title: string;
  author: string;
  copiesLabel: string;
  borrowerName: string | null;
  borrowerId: string | null;
  dueDate: string | null;
  finePaisa: number;
  status: 'AVAILABLE' | 'ISSUED' | 'OVERDUE';
}

export const DEMO_LIBRARY_ROWS: DemoLibraryLoanRow[] = [
  {
    id: 'lib-1',
    isbn: 'ISBN 978-1-119-46013-8',
    title: 'Fundamentals of Physics (11th Ed.)',
    author: 'Halliday & Resnick',
    copiesLabel: '4 / 6',
    borrowerName: 'Ali Raza • 10A-018',
    borrowerId: 'stu-ali',
    dueDate: '2026-11-28',
    finePaisa: 0,
    status: 'ISSUED',
  },
  {
    id: 'lib-2',
    isbn: 'ISBN 978-1-285-74155-0',
    title: 'Calculus: Early Transcendentals',
    author: 'James Stewart',
    copiesLabel: '2 / 5',
    borrowerName: 'Fatima Noor • 9B-012',
    borrowerId: 'stu-fatima',
    dueDate: '2026-11-10',
    finePaisa: 50000,
    status: 'OVERDUE',
  },
  {
    id: 'lib-3',
    isbn: 'ISBN 978-0-262-04630-5',
    title: 'Introduction to Algorithms (4th Ed.)',
    author: 'Thomas H. Cormen',
    copiesLabel: '6 / 6',
    borrowerName: null,
    borrowerId: null,
    dueDate: null,
    finePaisa: 0,
    status: 'AVAILABLE',
  },
];

export interface DemoTransportRoute {
  id: string;
  routeCode: string;
  name: string;
  vehicleLabel: string;
  driverName: string;
  stopsCount: number;
  occupiedSeats: number;
  totalSeats: number;
  monthlyFeePaisa: number;
  status: 'ACTIVE' | 'MAINTENANCE';
}

export const DEMO_TRANSPORT_ROUTES: DemoTransportRoute[] = [
  {
    id: 'rt-1',
    routeCode: 'R-01',
    name: 'Gulberg Express',
    vehicleLabel: 'Bus LHR-4012',
    driverName: 'Muhammad Tariq',
    stopsCount: 5,
    occupiedSeats: 38,
    totalSeats: 42,
    monthlyFeePaisa: 350000,
    status: 'ACTIVE',
  },
  {
    id: 'rt-2',
    routeCode: 'R-02',
    name: 'DHA Phase 5',
    vehicleLabel: 'Bus LHR-4018',
    driverName: 'Imran Akram',
    stopsCount: 7,
    occupiedSeats: 40,
    totalSeats: 42,
    monthlyFeePaisa: 350000,
    status: 'ACTIVE',
  },
  {
    id: 'rt-3',
    routeCode: 'R-04',
    name: 'Johar Town Express',
    vehicleLabel: 'Bus LHR-3844',
    driverName: 'Kamran Ali',
    stopsCount: 6,
    occupiedSeats: 32,
    totalSeats: 42,
    monthlyFeePaisa: 350000,
    status: 'MAINTENANCE',
  },
];

export interface DemoTransportAssignment {
  id: string;
  routeCode: string;
  routeName: string;
  riderName: string;
  riderId: string;
  riderRole: 'STUDENT' | 'STAFF';
  pickupStop: string;
}

export const DEMO_TRANSPORT_ASSIGNMENTS: DemoTransportAssignment[] = [
  {
    id: 'ta-1',
    routeCode: 'R-01',
    routeName: 'Gulberg Express',
    riderName: 'Ali Raza',
    riderId: 'stu-ali',
    riderRole: 'STUDENT',
    pickupStop: 'Liberty Market Stop',
  },
  {
    id: 'ta-2',
    routeCode: 'R-02',
    routeName: 'DHA Phase 5',
    riderName: 'Ayesha Khan',
    riderId: 'stf-1042',
    riderRole: 'STAFF',
    pickupStop: 'Phase 5 Sector K',
  },
];

export interface DemoGatePass {
  id: string;
  studentId: string;
  studentName: string;
  roomLabel: string;
  leaveWindow: string;
  reason: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  parentNotifiedAt: string | null;
  decidedByName: string | null;
  decidedAt: string | null;
}

export const DEMO_GATE_PASSES: DemoGatePass[] = [
  {
    id: 'gp-1',
    studentId: 'stu-ali',
    studentName: 'Ali Raza',
    roomLabel: 'Iqbal Hall Rm 204',
    leaveWindow: 'Fri 16:00 – Sun 19:00',
    reason: 'Weekend home visit',
    status: 'PENDING',
    parentNotifiedAt: null,
    decidedByName: null,
    decidedAt: null,
  },
  {
    id: 'gp-2',
    studentId: 'stu-bilal',
    studentName: 'Bilal Ahmed',
    roomLabel: 'Jinnah Hall Rm 108',
    leaveWindow: 'Sat 09:00 – Sat 18:00',
    reason: 'Family medical appointment',
    status: 'PENDING',
    parentNotifiedAt: null,
    decidedByName: null,
    decidedAt: null,
  },
  {
    id: 'gp-3',
    studentId: 'stu-hamza',
    studentName: 'Hamza Siddiqui',
    roomLabel: 'Iqbal Hall Rm 302',
    leaveWindow: 'Fri 14:30 – Sun 20:00',
    reason: 'Sibling wedding ceremony',
    status: 'APPROVED',
    parentNotifiedAt: '2026-11-24 09:15',
    decidedByName: 'Tariq Mahmood',
    decidedAt: '2026-11-24 09:15',
  },
];
