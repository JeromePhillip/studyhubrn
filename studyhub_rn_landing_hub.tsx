import React, { useState, useMemo } from 'react';
import {
  CalendarClock,
  BookOpen,
  LayoutDashboard,
  RefreshCw,
  Download,
  HeartPulse,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

const APP_VERSION = 'v1.11.1';

const KEY_DATES = [
  { id: 'd1', course: 'RNUR 1106', title: 'Spring 2027 Classes Start', date: '2027-01-11', tag: 'Start' },
  { id: 'd2', course: 'MATH 1141', title: 'Dosage Exam 1 (Est.)', date: '2027-01-25', tag: 'Exam' },
  { id: 'd3', course: 'RNUR 1106', title: 'Theory Exam 1 & Tuition Due', date: '2027-01-26', tag: 'Exam / Due' },
  { id: 'd4', course: 'RNUR 1106', title: 'Skills Set 1 Demo (Provisional)', date: '2027-02-19', tag: 'Skills' },
  { id: 'd5', course: 'RNUR 1106', title: 'HESI Final Exam', date: '2027-05-04', tag: 'Final' },
];

export default function App() {
  const [statusNote, setStatusNote] = useState('');

  const backupAllLocalStorage = () => {
    try {
      const dump = {
        schemaVersion: 2,
        appVersion: APP_VERSION,
        exportedAt: new Date().toISOString(),
        keys: {},
      };
      for (let i = 0; i < localStorage.length; i += 1) {
        const k = localStorage.key(i);
        if (k && (k.startsWith('jcc_') || k.startsWith('jrn_'))) {
          dump.keys[k] = localStorage.getItem(k);
        }
      }
      const blob = new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `studyhubrn-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setStatusNote('Downloaded full hub backup (.json).');
    } catch {
      setStatusNote('Could not export backup on this device.');
    }
  };

  const reloadLatestBuild = () => {
    setStatusNote('Checking for latest build & reloading...');
    const url = new URL(window.location.href);
    url.searchParams.set('v', String(Date.now()));
    window.location.replace(url.toString());
  };

  const exportHubICS = () => {
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//StudyHub RN//studyhubrn.com//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
    ];
    KEY_DATES.forEach((item) => {
      const dt = item.date.replace(/-/g, '');
      lines.push(
        'BEGIN:VEVENT',
        `UID:${item.id}@studyhubrn.com`,
        `DTSTART;VALUE=DATE:${dt}`,
        `SUMMARY:${item.course} — ${item.title}`,
        'END:VEVENT'
      );
    });
    lines.push('END:VCALENDAR');
    const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'studyhubrn-spring-2027.ics';
    a.click();
    URL.revokeObjectURL(url);
    setStatusNote('Exported Calendar (.ics).');
  };

  const upcomingCount = useMemo(() => KEY_DATES.length, []);

  return (
    <div className="min-h-screen bg-[#111613] text-[#F5F2EB] p-4 sm:p-6 lg:p-10">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2A332D] pb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0F766E] to-[#D97757] flex items-center justify-center shadow-lg">
              <HeartPulse className="w-6 h-6 text-[#F5F2EB]" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#E09F3E]">
                <Sparkles className="w-3.5 h-3.5" /> studyhubrn.com • KCC Spring 2027 • {APP_VERSION}
              </div>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-[#F5F2EB]">
                Welcome to StudyHub RN
              </h1>
              <p className="text-sm text-[#B7B2A6] mt-1">
                Please click where you want to go: Planner, Study Room, or Calendar.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={backupAllLocalStorage}
              className="px-3.5 py-2 rounded-xl bg-[#1A221D] hover:bg-[#232E27] border border-[#2F3B33] text-xs font-bold text-[#F5F2EB] flex items-center gap-1.5"
            >
              <Download className="w-4 h-4 text-[#2A9D8F]" /> Backup JSON
            </button>
            <button
              type="button"
              onClick={reloadLatestBuild}
              className="px-3.5 py-2 rounded-xl bg-[#1A221D] hover:bg-[#232E27] border border-[#2F3B33] text-xs font-bold text-[#E09F3E] flex items-center gap-1.5"
            >
              <RefreshCw className="w-4 h-4" /> Check for Updates
            </button>
          </div>
        </header>

        {statusNote && (
          <div className="bg-[#0F766E]/20 border border-[#2A9D8F]/50 rounded-2xl px-4 py-3 text-sm font-bold text-[#A7F3D0] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" /> {statusNote}
          </div>
        )}

        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <a
            href="/planner"
            className="group bg-[#1A221D] hover:bg-[#1F2923] border border-[#2A332D] hover:border-[#2A9D8F] rounded-3xl p-6 flex flex-col justify-between transition shadow-xl"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#0F766E]/20 border border-[#2A9D8F]/40 flex items-center justify-center mb-4">
                <LayoutDashboard className="w-6 h-6 text-[#2A9D8F]" />
              </div>
              <h2 className="text-xl font-black text-[#F5F2EB]">Planner</h2>
              <p className="text-sm text-[#B7B2A6] mt-2">
                Exams, isolated grades, Wall Display, coaching notes, and skills tracker.
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#2A9D8F] group-hover:translate-x-1 transition">
              Open Planner <ArrowRight className="w-4 h-4" />
            </div>
          </a>

          <a
            href="/study-room"
            className="group bg-[#1A221D] hover:bg-[#1F2923] border border-[#2A332D] hover:border-[#D97757] rounded-3xl p-6 flex flex-col justify-between transition shadow-xl"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#D97757]/20 border border-[#D97757]/40 flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-[#D97757]" />
              </div>
              <h2 className="text-xl font-black text-[#F5F2EB]">Study Room</h2>
              <p className="text-sm text-[#B7B2A6] mt-2">
                Daily study checklist, pending rollover, 3-step/8-step flow, NCLEX quizzes, and miss reflections.
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#D97757] group-hover:translate-x-1 transition">
              Enter Study Room <ArrowRight className="w-4 h-4" />
            </div>
          </a>

          <a
            href="#calendar"
            className="group bg-[#1A221D] hover:bg-[#1F2923] border border-[#2A332D] hover:border-[#E09F3E] rounded-3xl p-6 flex flex-col justify-between transition shadow-xl"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#E09F3E]/20 border border-[#E09F3E]/40 flex items-center justify-center mb-4">
                <CalendarClock className="w-6 h-6 text-[#E09F3E]" />
              </div>
              <h2 className="text-xl font-black text-[#F5F2EB]">Calendar</h2>
              <p className="text-sm text-[#B7B2A6] mt-2">
                Key Spring 2027 dates ({upcomingCount} milestones) and one-click <code className="text-[#F5F2EB]">.ics</code> export.
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#E09F3E] group-hover:translate-x-1 transition">
              View Calendar <ArrowRight className="w-4 h-4" />
            </div>
          </a>
        </section>

        <section id="calendar" className="bg-[#1A221D] border border-[#2A332D] rounded-3xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-black text-[#F5F2EB]">Spring 2027 Key Dates</h2>
              <p className="text-xs text-[#B7B2A6]">
                Real code updates ({APP_VERSION} → v1.11.2) happen on GitHub; use Backup JSON before pushing.
              </p>
            </div>
            <button
              type="button"
              onClick={exportHubICS}
              className="px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-[#F5F2EB] text-xs font-bold flex items-center gap-1.5"
            >
              <CalendarClock className="w-4 h-4" /> Export .ics Calendar
            </button>
          </div>

          <div className="divide-y divide-[#2A332D]">
            {KEY_DATES.map((item) => (
              <div key={item.id} className="py-3 flex flex-wrap items-center justify-between gap-3 text-sm">
                <div>
                  <span className="text-xs font-black uppercase text-[#2A9D8F] mr-2">{item.course}</span>
                  <span className="font-bold text-[#F5F2EB]">{item.title}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2.5 py-0.5 rounded-lg bg-[#111613] border border-[#2A332D] text-[#D6D1C4] font-semibold">
                    {item.tag}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#E09F3E]">{item.date}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}