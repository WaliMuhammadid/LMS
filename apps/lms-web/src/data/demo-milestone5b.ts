import type {
  ChatThreadTypeValue,
  NotificationCategoryValue,
  NotificationChannelValue,
  NotificationDeliveryStatusValue,
} from '@lms/shared';

export interface DemoThread {
  id: string;
  type: ChatThreadTypeValue;
  title: string;
  titleUr: string;
  subtitle: string;
  unread: number;
  muted: boolean;
}

export interface DemoChatMessage {
  id: string;
  threadId: string;
  senderName: string;
  senderRole: string;
  body: string;
  bodyUr: string;
  timestamp: string;
  isOwn: boolean;
}

export const DEMO_THREADS: DemoThread[] = [
  { id: 'th-1', type: 'COURSE_FORUM', title: 'MATH-101 Course Forum', titleUr: 'ریاضی کورس فورم', subtitle: '35 Members', unread: 4, muted: false },
  { id: 'th-2', type: 'GROUP', title: 'Grade 10-A Parents Group', titleUr: 'جماعت دہم الف والدین گروپ', subtitle: '28 Parents', unread: 2, muted: false },
  { id: 'th-3', type: 'DIRECT', title: 'Prof. Sajid Ali', titleUr: 'پروفیسر ساجد علی', subtitle: 'Teacher • Mathematics', unread: 1, muted: false },
];

export const DEMO_MESSAGES: DemoChatMessage[] = [
  {
    id: 'msg-1',
    threadId: 'th-1',
    senderName: 'Prof. Sajid Ali',
    senderRole: 'Teacher',
    body: 'Good morning everyone. Please review the quadratic equations worksheet before tomorrow.',
    bodyUr: 'صبح بخیر۔ کل کے سیشن سے پہلے کواڈریٹک مساوات کی ورک شیٹ دیکھ لیں۔',
    timestamp: '10:18 AM',
    isOwn: false,
  },
  {
    id: 'msg-2',
    threadId: 'th-1',
    senderName: 'Zainab Hassan',
    senderRole: 'Student',
    body: 'Sir, for Question 4 should we use completing-the-square or quadratic formula?',
    bodyUr: 'سر، سوال 4 کے لیے کون سا طریقہ استعمال کریں؟',
    timestamp: '10:42 AM',
    isOwn: false,
  },
  {
    id: 'msg-3',
    threadId: 'th-3',
    senderName: 'Fatima Raza',
    senderRole: 'Parent',
    body: "Assalam-o-Alaikum Prof. Sajid, did Ali submit Lab Report 2 on time?",
    bodyUr: 'السلام علیکم پروفیسر ساجد، کیا علی نے لیب رپورٹ 2 وقت پر جمع کروا دی ہے؟',
    timestamp: '10:36 AM',
    isOwn: true,
  },
  {
    id: 'msg-4',
    threadId: 'th-3',
    senderName: 'Prof. Sajid Ali',
    senderRole: 'Teacher',
    body: 'Wa Alaikum Assalam Mrs. Raza. Yes, Ali submitted Lab Report 2 on time and scored 18/20.',
    bodyUr: 'وعلیکم السلام محترمہ رضا۔ جی ہاں، علی نے لیب رپورٹ 2 وقت پر جمع کروا دی اور 18/20 نمبر حاصل کیے۔',
    timestamp: '10:42 AM',
    isOwn: false,
  },
];

export const DEMO_ANNOUNCEMENTS = [
  {
    id: 'ann-1',
    title: 'Winter Timing Update: School hours shift to 8:15 AM from Nov 1',
    titleUr: 'موسم سرما کے اوقات: یکم نومبر سے صبح 8:15 بجے',
    author: 'Tariq Mahmood • Institution Admin',
    audience: 'All Audiences',
    body: 'Morning assembly begins at 8:15 AM. Transport routes adjusted accordingly.',
    channels: ['IN_APP', 'EMAIL', 'WHATSAPP'] as NotificationChannelValue[],
    isPinned: true,
    readCount: 1180,
    totalCount: 1240,
  },
  {
    id: 'ann-2',
    title: 'Parent-Teacher Conference Schedule & Slot Booking',
    titleUr: 'والدین اساتذہ ملاقات کا شیڈول',
    author: 'Tariq Mahmood • Institution Admin',
    audience: 'Parents & Guardians',
    body: 'Term 1 Parent-Teacher Conferences will be held on Saturday, Nov 8 from 9:00 AM to 2:00 PM.',
    channels: ['IN_APP', 'EMAIL', 'PUSH'] as NotificationChannelValue[],
    isPinned: false,
    readCount: 312,
    totalCount: 340,
  },
];

export interface DemoNotificationItem {
  id: string;
  category: NotificationCategoryValue;
  title: string;
  body: string;
  channel: NotificationChannelValue;
  status: NotificationDeliveryStatusValue;
  timeAgo: string;
}

export const DEMO_NOTIFICATIONS: DemoNotificationItem[] = [
  {
    id: 'n-1',
    category: 'ANNOUNCEMENT',
    title: 'Winter Timing Update: School hours shift to 8:15 AM',
    body: 'Morning assembly begins at 8:15 AM from Nov 1.',
    channel: 'WHATSAPP',
    status: 'UNREAD',
    timeAgo: '10 mins ago',
  },
  {
    id: 'n-2',
    category: 'FEE_BILLING',
    title: 'Fee Challan Verified: INV-2026-0412 (Ali Raza)',
    body: 'HBL payment of PKR 18,500 verified and receipt RCP-2026-00014 issued.',
    channel: 'EMAIL',
    status: 'SENT',
    timeAgo: '1 hour ago',
  },
  {
    id: 'n-3',
    category: 'ABSENCE_ALERT',
    title: 'Attendance Alert: Bilal Ahmed Marked Absent',
    body: 'Queued during quiet hours; scheduled for 07:00 AM.',
    channel: 'SMS',
    status: 'QUEUED',
    timeAgo: '3 hours ago',
  },
  {
    id: 'n-4',
    category: 'ASSIGNMENT_GRADE',
    title: 'Physics Lab Report 2 Graded',
    body: 'Prof. Sajid Ali released grades for Grade 10-A Lab Report 2.',
    channel: 'IN_APP',
    status: 'READ',
    timeAgo: 'Yesterday',
  },
];

export const PREFERENCE_CATEGORIES: Array<{
  key: NotificationCategoryValue;
  label: string;
  description: string;
  required: boolean;
}> = [
  { key: 'OTP_SECURITY', label: 'OTP & Account Security', description: 'Login codes, 2FA, password resets', required: true },
  { key: 'ABSENCE_ALERT', label: 'Absence & Attendance Alerts', description: 'Unexcused absence guardian alerts', required: true },
  { key: 'FEE_BILLING', label: 'Fee Invoices & Receipts', description: 'Challans, overdue reminders, receipts', required: true },
  { key: 'ASSIGNMENT_GRADE', label: 'Assignment & Quiz Grades', description: 'Published scores and deadlines', required: false },
  { key: 'DIRECT_MESSAGE', label: 'Direct Messages', description: 'Parent-teacher and faculty messages', required: false },
  { key: 'ANNOUNCEMENT', label: 'School Announcements', description: 'Circulars and event notices', required: false },
];
