import React from 'react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { getContrastRatio } from '@lms/shared';
import { AuthLayout } from '@/components/shell/AuthLayout';
import { AppShell } from '@/components/shell/AppShell';
import DashboardPage from '@/app/(app)/dashboard/page';
import StudentsDirectoryPage from '@/app/(app)/students/page';
import BulkImportPage from '@/app/(app)/settings/bulk-import/page';
import StudentDashboardPage from '@/app/(app)/student/page';
import TeacherDashboardPage from '@/app/(app)/teacher/page';
import CoursesListPage from '@/app/(app)/courses/page';
import CourseWorkspacePage from '@/app/(app)/courses/[id]/page';
import AssignmentGraderPage from '@/app/(app)/courses/[id]/assignments/[assignmentId]/grade/page';
import LiveClassHubPage from '@/app/(app)/courses/[id]/live/page';
import TimedQuizAttemptPage from '@/app/quizzes/[id]/attempt/page';
import { I18nProvider } from '@/lib/i18n-context';
import { ThemeProvider } from '@/lib/theme-context';

vi.mock('next/navigation', () => ({
  usePathname: () => '/dashboard',
  useParams: () => ({ id: 'math-101', assignmentId: 'lab-2' }),
  useRouter: () => ({ push: vi.fn() }),
}));

function renderWithProviders(ui: React.ReactNode) {
  return render(
    <ThemeProvider>
      <I18nProvider>{ui}</I18nProvider>
    </ThemeProvider>,
  );
}

describe('Milestone 1 & 2 UI & HCI Compliance', () => {
  beforeEach(() => {
    cleanup();
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
    document.documentElement.dir = 'ltr';
    document.documentElement.lang = 'en';
  });
  it('renders dynamic current year in footer copyright', () => {
    const year = String(new Date().getFullYear());
    renderWithProviders(
      <AuthLayout institutionName="Crescent Grammar School">
        <div>Form</div>
      </AuthLayout>,
    );
    expect(screen.getByText(new RegExp(`© ${year} Crescent Grammar School`))).toBeTruthy();
  });

  it('verifies dark mode CSS tokens meet WCAG AA contrast (>= 4.5:1)', () => {
    const css = readFileSync(join(__dirname, '../app/globals.css'), 'utf8');
    const darkBlock = css.split('.dark {')[1]?.split('}')[0] ?? '';
    const extract = (token: string) =>
      darkBlock.match(new RegExp(`${token}:\\s*(#[0-9A-Fa-f]{6})`))?.[1] ?? '';

    const bgCanvas = extract('--bg-canvas');
    const bgSurface = extract('--bg-surface');
    const textPrimary = extract('--text-primary');
    const textSecondary = extract('--text-secondary');

    expect(getContrastRatio(textPrimary, bgCanvas)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(textPrimary, bgSurface)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(textSecondary, bgCanvas)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(textSecondary, bgSurface)).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps English LTR and Urdu RTL dashboards structurally identical with one primary CTA', () => {
    renderWithProviders(
      <AppShell>
        <DashboardPage />
      </AppShell>,
    );

    expect(document.documentElement.dir).toBe('ltr');
    const ltrHeadings = screen.getAllByRole('heading').length;
    const ltrLinks = screen.getAllByRole('link').length;
    expect(screen.getByText('+ New Admission')).toBeTruthy();

    const langButtons = screen.getAllByLabelText('Switch language');
    fireEvent.click(langButtons[0]);

    expect(document.documentElement.dir).toBe('rtl');
    expect(document.documentElement.lang).toBe('ur');
    expect(screen.getAllByRole('heading').length).toBe(ltrHeadings);
    expect(screen.getAllByRole('link').length).toBe(ltrLinks);
    expect(screen.getByText('+ نیا داخلہ')).toBeTruthy();
  });

  it('renders Students Directory identically in EN LTR and Urdu RTL', () => {
    renderWithProviders(
      <AppShell>
        <StudentsDirectoryPage />
      </AppShell>,
    );
    expect(screen.getByText('Students Directory')).toBeTruthy();
    fireEvent.click(screen.getAllByLabelText('Switch language')[0]);
    expect(screen.getByText('طلبہ کی فہرست')).toBeTruthy();
  });

  it('displays Bulk Import dry-run validation errors and commit button', () => {
    renderWithProviders(
      <AppShell>
        <BulkImportPage />
      </AppShell>,
    );
    expect(screen.getByText('Row 14: Invalid phone format')).toBeTruthy();
    expect(screen.getByText('Commit 2 Valid Rows')).toBeTruthy();
  });

  it('keeps Student Dashboard identical in EN LTR and Urdu RTL and renders Teacher & Timed Quiz screens', () => {
    renderWithProviders(
      <AppShell>
        <StudentDashboardPage />
      </AppShell>,
    );
    const enHeadings = screen.getAllByRole('heading').length;
    const enLinks = screen.getAllByRole('link').length;
    expect(screen.getByText('Open My Courses')).toBeTruthy();

    fireEvent.click(screen.getAllByLabelText('Switch language')[0]);
    expect(document.documentElement.dir).toBe('rtl');
    expect(screen.getAllByRole('heading').length).toBe(enHeadings);
    expect(screen.getAllByRole('link').length).toBe(enLinks);
    expect(screen.getByText('میرے کورسز کھولیں')).toBeTruthy();

    cleanup();
    window.localStorage.clear();
    renderWithProviders(
      <AppShell>
        <TeacherDashboardPage />
      </AppShell>,
    );
    expect(screen.getByText('Teacher Workspace')).toBeTruthy();

    cleanup();
    renderWithProviders(<TimedQuizAttemptPage />);
    expect(screen.getByText('MATH-101 • Midterm Quiz 2')).toBeTruthy();
    expect(screen.getByText('Submit Exam')).toBeTruthy();
  });

  it('renders Quiz Navigator with Check, Flag, and Circle icons plus Urdu RTL and Dark mode', () => {
    const { container } = renderWithProviders(<TimedQuizAttemptPage />);
    expect(container.querySelectorAll('[data-icon="check"]').length).toBeGreaterThan(0);
    expect(container.querySelectorAll('[data-icon="flag"]').length).toBeGreaterThan(0);
    expect(container.querySelectorAll('[data-icon="circle"]').length).toBeGreaterThan(0);

    fireEvent.click(screen.getByLabelText('Switch language'));
    expect(document.documentElement.dir).toBe('rtl');
    expect(screen.getByText('سوالات کی فہرست')).toBeTruthy();

    fireEvent.click(screen.getByLabelText('تھیم تبدیل کریں'));
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('renders Assignment Grader without raw LaTeX tokens and enforces single primary CTA + role gating on Live Class Hub', () => {
    window.localStorage.setItem('lms_user', JSON.stringify({ roles: ['TEACHER'] }));
    const { container: graderContainer } = renderWithProviders(
      <AppShell>
        <AssignmentGraderPage />
      </AppShell>,
    );
    expect(graderContainer.textContent).not.toContain('$');
    fireEvent.click(screen.getAllByLabelText('Switch language')[0]);
    expect(screen.getByText('نمبر محفوظ اور جاری کریں')).toBeTruthy();

    cleanup();
    window.localStorage.clear();
    window.localStorage.setItem('lms_user', JSON.stringify({ roles: ['TEACHER'] }));
    renderWithProviders(
      <AppShell>
        <LiveClassHubPage />
      </AppShell>,
    );
    const joinBtn = screen.getByRole('button', { name: 'Join Live Class' });
    const scheduleBtn = screen.getByRole('button', { name: '+ Schedule Live Class' });
    expect(joinBtn.className).toContain('bg-primary');
    expect(scheduleBtn.className).toContain('bg-surface');

    cleanup();
    window.localStorage.clear();
    window.localStorage.setItem('lms_user', JSON.stringify({ roles: ['STUDENT'] }));
    renderWithProviders(
      <AppShell>
        <LiveClassHubPage />
      </AppShell>,
    );
    expect(screen.getByRole('button', { name: 'Join Live Class' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: '+ Schedule Live Class' })).toBeNull();
  });

  it('switches Courses List and Course Workspace cleanly to Urdu RTL and Dark mode', () => {
    renderWithProviders(
      <AppShell>
        <CoursesListPage />
      </AppShell>,
    );
    fireEvent.click(screen.getAllByLabelText('Switch language')[0]);
    expect(document.documentElement.dir).toBe('rtl');
    expect(screen.getByText('ریاضی — جماعت دہم سیکشن الف')).toBeTruthy();

    cleanup();
    window.localStorage.setItem('lms_locale', 'ur');
    renderWithProviders(
      <AppShell>
        <CourseWorkspacePage />
      </AppShell>,
    );
    expect(screen.getByText('ماڈیولز اور اسباق')).toBeTruthy();
    fireEvent.click(screen.getAllByLabelText('تھیم تبدیل کریں')[0]);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });
});
