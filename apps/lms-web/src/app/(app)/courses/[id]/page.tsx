'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { CheckCircle2, ChevronDown, ChevronRight, ExternalLink, FileText, GripVertical, PlayCircle } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { DEMO_COURSES, DEMO_MODULES } from '@/data/demo-milestone3';
import { useI18n } from '@/lib/i18n-context';

export default function CourseWorkspacePage() {
  const { id } = useParams<{ id: string }>();
  const { dict, locale } = useI18n();
  const [modules, setModules] = useState(DEMO_MODULES);
  const [expandedId, setExpandedId] = useState<string>('mod-1');
  const [activeTab, setActiveTab] = useState<'modules' | 'assignments' | 'quizzes' | 'syllabus'>('modules');

  const course = DEMO_COURSES.find((c) => c.id === id) ?? DEMO_COURSES[0];
  const courseTitle = locale === 'ur' ? course.titleUr : course.title;

  const togglePublish = (modId: string) => {
    setModules((prev) => prev.map((m) => (m.id === modId ? { ...m, published: !m.published } : m)));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.courses} / {course.code}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">{courseTitle}</h1>
          <p className="text-sm text-muted">
            {dict.lms.instructorLabel}: {course.instructor} • {dict.lms.progressLabel}: {course.progress}%
          </p>
        </div>

        <Button
          type="button"
          onClick={() =>
            setModules((prev) => [
              ...prev,
              { id: `mod-${prev.length + 1}`, title: `Module ${prev.length + 1}: New Unit`, published: false, lessons: [] },
            ])
          }
        >
          {dict.lms.addModule}
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-1">
        <button
          type="button"
          onClick={() => setActiveTab('modules')}
          className={`px-3 py-2.5 text-sm font-medium border-b-2 ${
            activeTab === 'modules' ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-ink'
          }`}
        >
          {dict.lms.tabModules}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('assignments')}
          className={`px-3 py-2.5 text-sm font-medium border-b-2 ${
            activeTab === 'assignments' ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-ink'
          }`}
        >
          {dict.lms.tabAssignments}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('quizzes')}
          className={`px-3 py-2.5 text-sm font-medium border-b-2 ${
            activeTab === 'quizzes' ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-ink'
          }`}
        >
          {dict.lms.tabQuizzes}
        </button>
        <Link href={`/courses/${course.id}/live`} className="px-3 py-2.5 text-sm font-medium text-muted hover:text-ink">
          {dict.lms.tabLiveClasses}
        </Link>
        <button
          type="button"
          onClick={() => setActiveTab('syllabus')}
          className={`px-3 py-2.5 text-sm font-medium border-b-2 ${
            activeTab === 'syllabus' ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-ink'
          }`}
        >
          {dict.lms.tabSyllabus}
        </button>
      </div>

      {activeTab === 'modules' ? (
        <div className="space-y-4">
          {modules.map((mod) => {
            const expanded = expandedId === mod.id;
            return (
              <div key={mod.id} className="rounded-xl border border-border bg-surface overflow-hidden">
                <div className="px-4 py-3.5 flex items-center justify-between gap-3 bg-canvas/40 border-b border-border">
                  <button
                    type="button"
                    onClick={() => setExpandedId(expanded ? '' : mod.id)}
                    className="flex items-center gap-2.5 text-start font-semibold text-sm text-ink min-h-[40px]"
                  >
                    <GripVertical className="h-4 w-4 text-muted" />
                    {expanded ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                    )}
                    <span>{mod.title}</span>
                    <Badge tone={mod.published ? 'success' : 'neutral'}>
                      {mod.published ? dict.lms.published : dict.lms.draft}
                    </Badge>
                  </button>

                  <button
                    type="button"
                    onClick={() => togglePublish(mod.id)}
                    className="text-xs font-medium text-primary hover:underline px-2 py-1"
                  >
                    {mod.published ? dict.lms.unpublish : dict.lms.publish}
                  </button>
                </div>

                {expanded ? (
                  <div className="divide-y divide-border">
                    {mod.lessons.map((lesson) => (
                      <div key={lesson.id} className="px-5 py-3.5 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 text-sm">
                          <GripVertical className="h-4 w-4 text-muted" />
                          {lesson.type === 'VIDEO' ? (
                            <PlayCircle className="h-4 w-4 text-primary" />
                          ) : lesson.type === 'LINK' ? (
                            <ExternalLink className="h-4 w-4 text-primary" />
                          ) : (
                            <FileText className="h-4 w-4 text-muted" />
                          )}
                          <div>
                            <p className="font-medium text-ink">{lesson.title}</p>
                            <p className="text-xs text-muted">{lesson.meta}</p>
                          </div>
                        </div>
                        {lesson.completed ? (
                          <Badge tone="success">
                            <CheckCircle2 className="h-3 w-3 me-1" /> {dict.lms.completed}
                          </Badge>
                        ) : (
                          <Badge tone="neutral">{lesson.type}</Badge>
                        )}
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      ) : activeTab === 'assignments' ? (
        <div className="rounded-xl border border-border bg-surface p-5 flex items-center justify-between">
          <div>
            <p className="font-semibold text-ink">Lab Report 2 — Simple Pendulum</p>
            <p className="text-xs text-muted">50 Marks • 12 Submissions Pending Review</p>
          </div>
          <Link href={`/courses/${course.id}/assignments/lab-2/grade`} className="text-sm font-medium text-primary hover:underline">
            {dict.lms.openGrader}
          </Link>
        </div>
      ) : activeTab === 'quizzes' ? (
        <div className="rounded-xl border border-border bg-surface p-5 flex items-center justify-between">
          <div>
            <p className="font-semibold text-ink">Midterm Quiz 2 (20 Questions • 30 Min)</p>
            <p className="text-xs text-muted">MCQ Single/Multi &amp; Short Answer • Auto-save Enabled</p>
          </div>
          <Link href="/quizzes/midterm-2/attempt" className="text-sm font-medium text-primary hover:underline">
            {dict.lms.launchQuizRunner}
          </Link>
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-surface p-6 text-sm text-muted">
          {courseTitle}
        </div>
      )}
    </div>
  );
}
