import React, { useState, useEffect, useMemo } from 'react';
import {
  LayoutDashboard, Tv, FileCheck2, CalendarClock, Stethoscope,
  Plus, CheckCircle2, Flame, Pause, Play, HeartPulse, Download, Upload,
  Check, Menu, X, Timer, Volume2, VolumeX, RotateCcw, Sparkles
} from 'lucide-react';

// ============================================================================
// OFFICIAL DATA — KANKAKEE COMMUNITY COLLEGE (SPRING 2027)
// ============================================================================
const INITIAL_EXAMS = [
  { id: 'e1', course: 'RNUR 1106', name: 'Theory Exam 1', date: '2027-01-26', time: '8:00 AM', maxPoints: 30, earned: null, topics: 'Communication, oxygenation, perioperative care & heart failure', source: 'Official Syllabus' },
  { id: 'e2', course: 'RNUR 1106', name: 'Theory Exam 2', date: '2027-02-09', time: '8:00 AM', maxPoints: 30, earned: null, topics: 'Older adults, loss, grief, chronic illness & culture', source: 'Official Syllabus' },
  { id: 'e3', course: 'RNUR 1106', name: 'Theory Exam 3', date: '2027-03-02', time: '8:00 AM', maxPoints: 30, earned: null, topics: 'Nursing process, patient education & managing care', source: 'Official Syllabus' },
  { id: 'e4', course: 'RNUR 1106', name: 'Theory Exam 4', date: '2027-03-16', time: '8:00 AM', maxPoints: 30, earned: null, topics: 'Immobility, exercise, skin integrity & nutrition', source: 'Official Syllabus' },
  { id: 'e5', course: 'RNUR 1106', name: 'Theory Exam 5', date: '2027-03-30', time: '8:00 AM', maxPoints: 30, earned: null, topics: 'COPD, fluids, electrolytes & diabetes', source: 'Official Syllabus' },
  { id: 'e6', course: 'RNUR 1106', name: 'Theory Exam 6', date: '2027-04-13', time: '8:00 AM', maxPoints: 30, earned: null, topics: 'Sleep, pain, growth, development & wellness', source: 'Official Syllabus' },
  { id: 'e7', course: 'RNUR 1106', name: 'Theory Exam 7', date: '2027-04-27', time: '8:00 AM', maxPoints: 30, earned: null, topics: 'Sensory alterations, hypertension, coping & family', source: 'Official Syllabus' },
  { id: 'e8', course: 'RNUR 1106', name: 'HESI Final Exam', date: '2027-05-04', time: '7:45 AM Login', maxPoints: 50, earned: null, topics: 'Cumulative RNUR 1106 & HESI preparation', source: 'Official Syllabus' },
  { id: 'e9', course: 'RNUR 1106', name: 'Lab Exam', date: '', time: 'TBA', maxPoints: 30, earned: null, topics: 'Date to be confirmed by instructor', source: 'Provisional' },
  { id: 'm1', course: 'MATH 1141', name: 'MATH 1141 Exam 1', date: '2027-01-25', time: 'TBA', maxPoints: 50, earned: null, topics: 'Systems of measurement, conversions, oral & parenteral dosages (Ch 3, 4, 10, 11)', source: 'Estimated (SP25 Syllabus)' },
  { id: 'm2', course: 'MATH 1141', name: 'MATH 1141 Exam 2', date: '2027-02-15', time: 'TBA', maxPoints: 50, earned: null, topics: 'Reconstitution, pediatric & adult dosages by weight (Ch 12, 13)', source: 'Estimated (SP25 Syllabus)' },
  { id: 'm3', course: 'MATH 1141', name: 'MATH 1141 Final Exam', date: '2027-03-01', time: 'TBA', maxPoints: 50, earned: null, topics: 'IV solution calculations & volume flow rate (Ch 15)', source: 'Estimated (SP25 Syllabus)' },
  { id: 'p1', course: 'RNUR 1152', name: 'RNUR 1152 Exams (Dates TBA)', date: '', time: 'TBA', maxPoints: 0, earned: null, topics: 'Awaiting RNUR 1152 syllabus', source: 'Provisional' },
];

const INITIAL_OTHER_GRADES = [
  { id: 'g1', category: 'Quizzes, homework & demos', maxPoints: 52, earned: null },
  { id: 'g2', category: 'Clinical assignments', maxPoints: 8, earned: null },
  { id: 'g3', category: 'HESI practice exam', maxPoints: 5, earned: null },
];

const INITIAL_SKILLS = [
  { id: 's1', set: 'Set 1', deadline: 'Feb 19, 2027 (provisional)', name: 'Head-to-toe physical assessment', status: 'Not started' },
  { id: 's2', set: 'Set 1', deadline: 'Feb 19, 2027 (provisional)', name: 'Oral medication administration', status: 'Not started' },
  { id: 's3', set: 'Set 1', deadline: 'Feb 19, 2027 (provisional)', name: 'Sterile gloving and sterile field', status: 'Not started' },
  { id: 's4', set: 'Set 1', deadline: 'Feb 19, 2027 (provisional)', name: 'Vital signs & transfer using gait belt', status: 'Not started' },
  { id: 's5', set: 'Set 1', deadline: 'Feb 19, 2027 (provisional)', name: 'First handwashing demonstration', status: 'Not started' },
];

const A_PLUS_PRINCIPLES = [
  { id: 'ap1', title: 'Active Recall (Test Yourself)', desc: 'Close the book and write or say everything you remember instead of re-reading.' },
  { id: 'ap2', title: 'Spaced Repetition', desc: 'Review topics over multiple short days (Day 1, Day 3, Day 7) rather than cramming.' },
  { id: 'ap3', title: 'Teach It Back (Feynman Method)', desc: 'Explain the concept out loud like you are teaching a 5th grader.' },
  { id: 'ap4', title: 'Practice Questions First', desc: 'Do NCLEX-style questions early to see what instructors actually test.' },
  { id: 'ap5', title: 'Preview Before Lecture', desc: 'Skim headings and objectives for 10 minutes before class starts.' },
  { id: 'ap6', title: 'Single-Task Focus Blocks', desc: 'Phone in another room during each 25-minute Pomodoro session.' },
  { id: 'ap7', title: 'Protect Sleep & Breaks', desc: 'Sleep locks memories into long-term storage—never sacrifice it all night.' },
];

const EXAM_BLUEPRINT_STEPS = [
  { key: 'preview', label: '1. Preview (10 min)', tip: 'Skim objectives & headings before lecture.' },
  { key: 'video', label: '2. Quick Visual Review', tip: 'Watch 1 short SimpleNursing / Picmonic video.' },
  { key: 'teach', label: '3. Teach It Back', tip: 'Explain the top 3 points out loud on your whiteboard.' },
  { key: 'questions', label: '4. Practice Questions', tip: 'Do 15–25 NCLEX-style questions & log misses.' },
  { key: 'polish', label: '5. Final Polish & Sleep', tip: 'Bring 2 questions to coaching & protect sleep.' },
];

const MISS_REASONS = ['Priority / Safety Rule', 'Read Too Fast', 'Content Gap', 'Math / Conversion'];

const PRIORITY_QUEUE = [
  {
    id: 'p01',
    priority: 'PRIORITY 01',
    title: 'MATH 1141 — Dosage Calculations E1',
    statusLabel: 'PROVISIONAL (Playlist: Jan 25 EST — NOT official)',
    isOfficial: false,
    nextAction: 'When rested: skim conversion rules, work dimensional analysis on whiteboard, then take the 10Q quiz & review misses. Confirm KCC method & date.',
    picmonic: { label: 'Picmonic: 01 | 1141 E1 | Conversions-Oral-IM (5 lessons, 8 min)', url: 'https://www.picmonic.com/myplaylists' },
    videos: [{ label: 'SimpleNursing: Intro to Metric Conversion', url: 'https://members.simplenursing.com/video-playlist/?category=metric-conversion-med-math&video=intro-to-metric-conversion' }],
    quizzes: [{ label: 'Resume 10Q Metric-Conversions Quiz (0 answered)', url: 'https://members.simplenursing.com/quiz-questions/?quiz_id=10540071' }],
  },
  {
    id: 'p02',
    priority: 'PRIORITY 02',
    title: 'RNUR 1106 — Theory Exam 1',
    statusLabel: 'PUBLISHED — Jan 26, 2027 (30 pts)',
    isOfficial: true,
    nextAction: 'Personal targets: Comm/O2 read Jan 7, video/teach-back Jan 9, practice Jan 11. Periop/HF read Jan 14, video Jan 16, practice Jan 18.',
    note: 'Wound care is only part of perioperative care—not a complete perioperative exam.',
    picmonic: { label: 'Picmonic: 1106 E1 Playlist (12 lessons, 16 min)', url: 'https://www.picmonic.com/myplaylists/2219062' },
    videos: [
      { label: 'Therapeutic Communication', url: 'https://members.simplenursing.com/video-playlist/?category=therapeutic-communication-fund&video=therapeutic-communication-fundamentals' },
      { label: 'Oxygen Delivery Devices', url: 'https://members.simplenursing.com/video-playlist/?category=oxygen-delivery-devices-hypoxemia&video=oxygen-delivery-devices' },
      { label: 'Perioperative Care', url: 'https://members.simplenursing.com/video-playlist/?category=perioperative-care&video=preoperative-care-intro' },
      { label: 'Heart Failure', url: 'https://members.simplenursing.com/video-playlist/?category=heart-failure&video=heart-failure-full-video' },
    ],
    quizzes: [
      { label: 'Therapeutic Comm 5Q (0 answered)', url: 'https://members.simplenursing.com/quiz-questions/?quiz_id=10540074' },
      { label: 'Oxygen Equipment 10Q (0 answered)', url: 'https://members.simplenursing.com/quiz-questions/?quiz_id=10540064' },
      { label: 'Heart Failure 9Q (0 answered)', url: 'https://members.simplenursing.com/quiz-questions/?quiz_id=10540066' },
      { label: 'SBAR Comm 5Q (0 answered)', url: 'https://members.simplenursing.com/quiz-questions/?quiz_id=10540068' },
      { label: 'Surgical Wound Care 5Q (0 answered)', url: 'https://members.simplenursing.com/quiz-questions/?quiz_id=10540069' },
    ],
  },
  {
    id: 'p03',
    priority: 'PROVISIONAL',
    title: 'RNUR 1152 — Pharmacology',
    statusLabel: 'NO VERIFIED EXAM DATE OR PLAYLIST YET',
    isOfficial: false,
    nextAction: 'Confirm syllabus before prioritizing above published exams. Saved quiz is paused at 0 answered.',
    picmonic: null,
    videos: [{ label: 'Safe Medication Administration', url: 'https://members.simplenursing.com/video-playlist/?category=safety-considerations-pharm-fund&video=safe-medication-admin' }],
    quizzes: [{ label: 'Med Safety / Rights 10Q (0 answered)', url: 'https://members.simplenursing.com/quiz-questions/?quiz_id=10540073' }],
  },
];

const LATER_1106_QUEUE = [
  { id: '03', label: '03 | E2 Feb 9', topics: 'Older adults / grief / chronic illness / cultural care', url: 'https://www.picmonic.com/myplaylists/2219070' },
  { id: '04', label: '04 | E3 Mar 2', topics: 'Critical thinking / EBP / nursing process / patient education', url: 'https://www.picmonic.com/myplaylists/2219071' },
  { id: '05', label: '05 | E4 Mar 16', topics: 'Mobility / activity; skin & nutrition timing to confirm', url: 'https://www.picmonic.com/myplaylists/2219072' },
  { id: '06', label: '06 | E5 Mar 30', topics: 'COPD / fluids / diabetes', url: 'https://www.picmonic.com/myplaylists/2219073' },
  { id: '07', label: '07 | E6 Apr 13', topics: 'Sleep / pain / alternative therapies / development', url: 'https://www.picmonic.com/myplaylists/2219074' },
  { id: '08', label: '08 | E7 Apr 27', topics: 'Sensory changes / hypertension / self-concept / sexuality / family / stress', url: 'https://www.picmonic.com/myplaylists/2219075' },
  { id: '09', label: '09 | HESI Final May 4', topics: 'Scope TBA', url: 'https://www.picmonic.com/myplaylists/2219076' },
];

const QUICK_REFERENCE_LINKS = [
  { label: 'RNUR 1106 Syllabus', url: 'https://syllabi.kcc.edu/node/2421' },
  { label: 'KCC Canvas (Sign-in)', url: 'https://kcc.instructure.com/' },
  { label: 'Evolve / Sherpath', url: 'https://evolve.elsevier.com/' },
  { label: 'SimpleNursing Quiz Builder', url: 'https://members.simplenursing.com/quiz-builder' },
  { label: 'Kenhub Dashboard', url: 'https://www.kenhub.com/en/dashboard' },
];

const SKILL_STATUSES = ['Not started', 'Learning', 'Practicing', 'Ready for demonstration', 'Successfully validated'];

const playChime = (type = 'focus') => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = type === 'break' ? [523.25, 659.25] : [659.25, 523.25, 783.99];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + i * 0.16 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.16);
      osc.stop(ctx.currentTime + i * 0.16 + 0.5);
    });
  } catch {
    // Ignore autoplay restrictions
  }
};

const getDaysRemaining = (dateStr) => {
  if (!dateStr) return null;
  const target = new Date(`${dateStr}T08:00:00`);
  return Math.ceil((target - new Date()) / (1000 * 60 * 60 * 24));
};

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLaterQueue, setShowLaterQueue] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [now, setNow] = useState(new Date());

  const [exams, setExams] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jcc_exams')) || INITIAL_EXAMS; }
    catch { return INITIAL_EXAMS; }
  });
  const [otherGrades, setOtherGrades] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jcc_other')) || INITIAL_OTHER_GRADES; }
    catch { return INITIAL_OTHER_GRADES; }
  });
  const [skills, setSkills] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jcc_skills')) || INITIAL_SKILLS; }
    catch { return INITIAL_SKILLS; }
  });
  const [coachingAttended, setCoachingAttended] = useState(() => {
    try { return Number(localStorage.getItem('jcc_coaching')) || 0; }
    catch { return 0; }
  });

  const [pomoMode, setPomoMode] = useState('focus');
  const [pomoSeconds, setPomoSeconds] = useState(25 * 60);
  const [pomoRunning, setPomoRunning] = useState(false);
  const [pomoSound, setPomoSound] = useState(true);
  const [pomoCount, setPomoCount] = useState(() => Number(localStorage.getItem('jcc_pomo_count')) || 0);
  const [pomoTopic, setPomoTopic] = useState(() => localStorage.getItem('jcc_pomo_topic') || 'RNUR 1106 — Communication & Oxygenation');
  const [pomoByTopic, setPomoByTopic] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jcc_pomo_by_topic')) || {}; }
    catch { return {}; }
  });
  const [checkedHabits, setCheckedHabits] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jcc_checked_habits')) || {}; }
    catch { return {}; }
  });
  const [examProgress, setExamProgress] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jcc_exam_blueprint')) || {}; }
    catch { return {}; }
  });
  const [examMissReason, setExamMissReason] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jcc_miss_reason')) || {}; }
    catch { return {}; }
  });
  const [selectedBlueprintExamId, setSelectedBlueprintExamId] = useState('e1');
  const [examCourseFilter, setExamCourseFilter] = useState('ALL');
  const [newExamCourse, setNewExamCourse] = useState('RNUR 1152');
  const [newExamName, setNewExamName] = useState('');
  const [newExamDate, setNewExamDate] = useState('');
  const [newExamPts, setNewExamPts] = useState(30);

  useEffect(() => { localStorage.setItem('jcc_exams', JSON.stringify(exams)); }, [exams]);
  useEffect(() => { localStorage.setItem('jcc_other', JSON.stringify(otherGrades)); }, [otherGrades]);
  useEffect(() => { localStorage.setItem('jcc_skills', JSON.stringify(skills)); }, [skills]);
  useEffect(() => { localStorage.setItem('jcc_coaching', String(coachingAttended)); }, [coachingAttended]);
  useEffect(() => { localStorage.setItem('jcc_pomo_count', String(pomoCount)); }, [pomoCount]);
  useEffect(() => { localStorage.setItem('jcc_pomo_topic', pomoTopic); }, [pomoTopic]);
  useEffect(() => { localStorage.setItem('jcc_pomo_by_topic', JSON.stringify(pomoByTopic)); }, [pomoByTopic]);
  useEffect(() => { localStorage.setItem('jcc_checked_habits', JSON.stringify(checkedHabits)); }, [checkedHabits]);
  useEffect(() => { localStorage.setItem('jcc_exam_blueprint', JSON.stringify(examProgress)); }, [examProgress]);
  useEffect(() => { localStorage.setItem('jcc_miss_reason', JSON.stringify(examMissReason)); }, [examMissReason]);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!pomoRunning) return;
    const interval = setInterval(() => {
      setPomoSeconds(prev => {
        if (prev <= 1) {
          setPomoRunning(false);
          if (pomoSound) playChime(pomoMode === 'focus' ? 'focus' : 'break');
          if (pomoMode === 'focus') {
            setPomoCount(c => c + 1);
            setPomoByTopic(prevMap => ({ ...prevMap, [pomoTopic]: (prevMap[pomoTopic] || 0) + 1 }));
            setStatusMessage(`Focus session logged for ${pomoTopic}!`);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [pomoRunning, pomoMode, pomoSound, pomoTopic]);

  const stats = useMemo(() => {
    const rnurExams = exams.filter(e => e.course === 'RNUR 1106');
    const examEarned = rnurExams.filter(e => e.earned !== null && e.earned !== '').reduce((s, e) => s + Number(e.earned), 0);
    const otherEarned = otherGrades.filter(g => g.earned !== null && g.earned !== '').reduce((s, g) => s + Number(g.earned), 0);
    const earnedTotal = examEarned + otherEarned;
    const upcomingExams = exams.filter(e => e.date && getDaysRemaining(e.date) >= 0).sort((a, b) => new Date(a.date) - new Date(b.date));
    return { earnedTotal, upcomingExams };
  }, [exams, otherGrades]);

  const switchPomoMode = (mode) => {
    setPomoRunning(false);
    setPomoMode(mode);
    setPomoSeconds(mode === 'focus' ? 25 * 60 : mode === 'short' ? 5 * 60 : 15 * 60);
  };

  const formatTimer = (secs) => `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;

  const exportBackup = () => {
    const data = { schemaVersion: 2, exams, otherGrades, skills, coachingAttended, pomoCount, pomoByTopic, checkedHabits, examProgress, examMissReason, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `studyhubrn-planner-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportICS = () => {
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//StudyHub RN//studyhubrn.com//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
    exams.filter(ex => ex.date && /^\d{4}-\d{2}-\d{2}$/.test(ex.date)).forEach(ex => {
      lines.push('BEGIN:VEVENT', `UID:${ex.id}@studyhubrn.com`, `DTSTART;VALUE=DATE:${ex.date.replace(/-/g, '')}`, `SUMMARY:${ex.course} — ${ex.name}`, 'END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'studyhubrn-kcc-spring-2027.ics';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = JSON.parse(evt.target.result);
        if (data.exams) setExams(data.exams);
        if (data.otherGrades) setOtherGrades(data.otherGrades);
        if (data.skills) setSkills(data.skills);
        if (typeof data.coachingAttended === 'number') setCoachingAttended(data.coachingAttended);
        if (typeof data.pomoCount === 'number') setPomoCount(data.pomoCount);
        if (data.pomoByTopic) setPomoByTopic(data.pomoByTopic);
        if (data.checkedHabits) setCheckedHabits(data.checkedHabits);
        if (data.examProgress) setExamProgress(data.examProgress);
        if (data.examMissReason) setExamMissReason(data.examMissReason);
        setStatusMessage('Backup restored!');
      } catch {
        setStatusMessage('Invalid backup file.');
      }
    };
    reader.readAsText(file);
  };

  const addExam = (e) => {
    e.preventDefault();
    if (!newExamName.trim()) return;
    setExams(prev => [...prev, { id: `e_${Date.now()}`, course: newExamCourse, name: newExamName.trim(), date: newExamDate, time: 'TBA', maxPoints: Number(newExamPts) || 30, earned: null, topics: 'Added from syllabus update', source: 'Syllabus Update' }]);
    setNewExamName('');
    setNewExamDate('');
  };

  const navItems = [
    { id: 'dashboard', label: 'Today', icon: LayoutDashboard },
    { id: 'exams', label: 'Coming Up & Grades', icon: FileCheck2 },
    { id: 'focus', label: 'Study Timer', icon: Timer },
    { id: 'coaching', label: 'Weekly Schedule', icon: CalendarClock },
    { id: 'skills', label: 'Skills & Backup', icon: Stethoscope },
    { id: 'tv', label: 'Wall Display', icon: Tv, highlight: true },
  ];

  const filteredExams = examCourseFilter === 'ALL' ? exams : exams.filter(e => e.course === examCourseFilter);

  return (
    <div className="min-h-screen bg-[#111613] text-[#F5F2EB] flex flex-col lg:flex-row">
      {statusMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0F766E] text-[#F5F2EB] px-5 py-3 rounded-2xl shadow-xl font-bold flex items-center gap-2">
          <Check className="w-5 h-5" /> {statusMessage}
        </div>
      )}

      <header className="lg:hidden flex items-center justify-between p-4 bg-[#0D120F] border-b border-[#2A332D] sticky top-0 z-40">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0F766E] to-[#D97757] flex items-center justify-center">
            <HeartPulse className="w-5 h-5 text-[#F5F2EB]" />
          </div>
          <span className="font-black text-base">StudyHub RN</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setActiveTab('dashboard')} className="px-3 py-2 rounded-xl bg-red-600 text-white text-xs font-bold flex items-center gap-1">
            <Tv className="w-4 h-4" /> TV View
          </button>
          <button onClick={() => setMobileMenuOpen(o => !o)} className="p-2 rounded-xl bg-[#1A221D]">
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <aside className={`${mobileMenuOpen ? 'flex' : 'hidden'} lg:flex flex-col w-full lg:w-64 bg-[#0D120F] border-b lg:border-b-0 lg:border-r border-[#2A332D] p-4 shrink-0`}>
        <div className="hidden lg:flex items-center gap-3 mb-6 px-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0F766E] to-[#D97757] flex items-center justify-center shadow-lg">
            <HeartPulse className="w-6 h-6 text-[#F5F2EB]" />
          </div>
          <div>
            <div className="font-black text-sm leading-tight">StudyHub RN</div>
            <div className="text-xs text-[#E09F3E] font-semibold">studyhubrn.com</div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5 mb-4">
          <a href="/" className="text-center px-2 py-2 rounded-xl bg-[#1A221D] border border-[#2A332D] text-[11px] font-bold">Hub</a>
          <a href="/study-room" className="text-center px-2 py-2 rounded-xl bg-[#1A221D] border border-[#2A332D] text-[11px] font-bold text-[#D97757]">Study Room</a>
          <a href="/#calendar" className="text-center px-2 py-2 rounded-xl bg-[#1A221D] border border-[#2A332D] text-[11px] font-bold text-[#E09F3E]">Calendar</a>
        </div>
        <nav className="flex flex-col gap-1.5 flex-1">
          {navItems.map(item => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id === 'tv' ? 'dashboard' : item.id); setMobileMenuOpen(false); }}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-semibold text-sm transition ${
                  item.highlight
                    ? 'bg-gradient-to-r from-[#0F766E] to-[#D97757] text-[#F5F2EB] shadow-lg mt-1 mb-1'
                    : active
                      ? 'bg-[#1A221D] text-[#F5F2EB] border border-[#2F3B33]'
                      : 'text-[#B7B2A6] hover:text-[#F5F2EB] hover:bg-[#161D19]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-500 px-2">
          <div className="font-bold text-slate-300">{now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
          <div>Auto-saved locally on device</div>
        </div>
      </aside>

      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        {activeTab === 'dashboard' && (
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-black text-[#F5F2EB]">What to Study Next — Jerome</h1>
                <p className="text-[#B7B2A6] text-base mt-1">
                  Starts Jan 11, 2027 • 32" TV View • All 7 saved quizzes are currently <strong className="text-[#E09F3E]">0 answered</strong> (unattempted)
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a href="https://members.simplenursing.com/quiz-questions/?quiz_id=10540071" target="_blank" rel="noreferrer" className="px-5 py-3 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-black text-sm flex items-center gap-2 shadow-lg">
                  Next Action: 1141 Quiz ↗
                </a>
                <button type="button" onClick={() => setShowLaterQueue(s => !s)} className="px-4 py-3 rounded-2xl bg-[#1A221D] border border-[#2F3B33] text-[#F5F2EB] font-bold text-sm">
                  {showLaterQueue ? 'Hide Later Queue' : 'Later 1106 Queue (03–09)'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <div className="bg-red-950/50 border-2 border-red-500/60 rounded-2xl p-5">
                <div className="text-xs font-black uppercase tracking-wider text-red-300">Next Published Exam</div>
                <div className="text-2xl font-black text-white mt-1">RNUR 1106 E1</div>
                <div className="text-sm font-bold text-red-200 mt-1">Jan 26, 2027 • 30 pts • {getDaysRemaining('2027-01-26')}d left</div>
              </div>
              <div className="bg-[#1A221D] border border-[#2A332D] rounded-2xl p-5">
                <div className="text-xs font-black uppercase text-[#E09F3E]">Provisional First Focus</div>
                <div className="text-2xl font-black text-[#F5F2EB] mt-1">1141 E1</div>
                <div className="text-sm text-[#B7B2A6] mt-1">Est. Jan 25 (NOT official)</div>
              </div>
              <div className="bg-[#1A221D] border border-[#2A332D] rounded-2xl p-5">
                <div className="text-xs font-black uppercase text-[#2A9D8F]">1106 Passing Target</div>
                <div className="text-2xl font-black text-[#F5F2EB] mt-1">{stats.earnedTotal} / 355</div>
                <div className="text-sm text-[#B7B2A6] mt-1">≥80% overall & &gt;78% test avg</div>
              </div>
              <div className="bg-[#1A221D] border border-[#2A332D] rounded-2xl p-5">
                <div className="text-xs font-black uppercase text-[#D97757]">Coaching & Tutoring</div>
                <div className="text-2xl font-black text-[#F5F2EB] mt-1">{coachingAttended} / 48</div>
                <div className="text-sm text-[#B7B2A6] mt-1">Tue 7a • Thu 12:30p & 2p</div>
              </div>
            </div>

            <div className="space-y-4">
              {PRIORITY_QUEUE.map((item) => (
                <div key={item.id} className={`rounded-3xl p-5 sm:p-6 border-2 space-y-4 bg-[#1A221D] ${item.isOfficial ? 'border-red-500/70' : 'border-[#2A332D]'}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-black uppercase ${item.isOfficial ? 'bg-red-600 text-white' : 'bg-[#E09F3E]/20 text-[#E09F3E]'}`}>{item.priority}</span>
                    <span className="text-xs font-bold text-[#B7B2A6]">{item.statusLabel}</span>
                  </div>
                  <h2 className="text-2xl font-black text-[#F5F2EB]">{item.title}</h2>
                  <p className="text-base text-[#F5F2EB] bg-[#111613] border border-[#2A332D] rounded-2xl p-4">
                    <strong className="text-[#2A9D8F]">Next Action: </strong>{item.nextAction}
                  </p>
                  {item.note && <p className="text-xs text-[#E09F3E] font-semibold">Note: {item.note}</p>}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="bg-[#111613] border border-[#2A332D] rounded-2xl p-3.5 space-y-2">
                      <div className="text-xs font-black uppercase text-[#D97757]">Picmonic (Sign-in req.)</div>
                      {item.picmonic ? (
                        <a href={item.picmonic.url} target="_blank" rel="noreferrer" className="block text-sm font-bold text-[#F5F2EB] underline">{item.picmonic.label} ↗</a>
                      ) : <div className="text-xs text-[#B7B2A6]">No verified playlist yet.</div>}
                    </div>
                    <div className="bg-[#111613] border border-[#2A332D] rounded-2xl p-3.5 space-y-2">
                      <div className="text-xs font-black uppercase text-[#2A9D8F]">SimpleNursing Videos</div>
                      {item.videos.map(v => <a key={v.url} href={v.url} target="_blank" rel="noreferrer" className="block text-sm font-bold text-[#F5F2EB] underline">{v.label} ↗</a>)}
                    </div>
                    <div className="bg-[#111613] border border-red-500/40 rounded-2xl p-3.5 space-y-2">
                      <div className="text-xs font-black uppercase text-red-400">Saved Quizzes (0 Answered)</div>
                      {item.quizzes.map(q => <a key={q.url} href={q.url} target="_blank" rel="noreferrer" className="block text-sm font-bold text-red-200 underline">{q.label} ↗</a>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#1A221D] border border-[#2A332D] rounded-3xl overflow-hidden">
              <button type="button" onClick={() => setShowLaterQueue(s => !s)} className="w-full p-5 flex items-center justify-between text-left">
                <div>
                  <div className="text-xs font-black uppercase text-red-400">Later RNUR 1106 Queue (Collapsed by Default)</div>
                  <div className="text-lg font-black text-[#F5F2EB] mt-0.5">03 E2 (Feb 9) → 09 HESI Final (May 4)</div>
                </div>
                <span className="text-sm font-black text-[#E09F3E]">{showLaterQueue ? 'Hide ▲' : 'Show ▼'}</span>
              </button>
              {showLaterQueue && (
                <div className="p-5 pt-0 space-y-2.5 border-t border-[#2A332D]">
                  {LATER_1106_QUEUE.map(row => (
                    <div key={row.id} className="bg-[#111613] border border-[#2A332D] rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-2">
                      <div><span className="font-black text-red-300 text-sm mr-2">{row.label}</span><span className="text-sm text-[#B7B2A6]">{row.topics}</span></div>
                      <a href={row.url} target="_blank" rel="noreferrer" className="text-xs font-bold text-[#D97757] underline">Picmonic Playlist ↗</a>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-[#1A221D] border border-[#2A332D] rounded-2xl p-5 space-y-3">
              <div className="text-xs font-black uppercase text-[#2A9D8F]">Checked Resources</div>
              <div className="flex flex-wrap gap-2">
                {QUICK_REFERENCE_LINKS.map(link => (
                  <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="px-3 py-2 rounded-xl bg-[#111613] border border-[#2A332D] text-xs font-bold">{link.label} ↗</a>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'focus' && (
          <div className="max-w-5xl mx-auto space-y-6">
            <h1 className="text-2xl sm:text-3xl font-black text-white">Study Timer & A+ Habits</h1>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col items-center text-center">
                <select value={pomoTopic} onChange={e => setPomoTopic(e.target.value)} className="w-full mb-4 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-white">
                  <option value="RNUR 1106 — Communication & Oxygenation">RNUR 1106 — Communication & Oxygenation</option>
                  <option value="RNUR 1106 — Perioperative & Heart Failure">RNUR 1106 — Perioperative & Heart Failure</option>
                  <option value="MATH 1141 — Dosage Calculations">MATH 1141 — Dosage Calculations</option>
                  <option value="RNUR 1152 — Pharmacology">RNUR 1152 — Pharmacology</option>
                </select>
                <div className="flex gap-2 mb-6">
                  {[{ id: 'focus', label: 'Focus (25m)' }, { id: 'short', label: 'Short (5m)' }, { id: 'long', label: 'Long (15m)' }].map(m => (
                    <button key={m.id} onClick={() => switchPomoMode(m.id)} className={`px-3.5 py-2 rounded-xl text-xs font-bold border ${pomoMode === m.id ? 'bg-cyan-600 border-cyan-500' : 'bg-slate-950 border-slate-800 text-slate-400'}`}>{m.label}</button>
                  ))}
                </div>
                <div className="text-6xl font-mono font-black my-4">{formatTimer(pomoSeconds)}</div>
                <div className="flex gap-3">
                  <button onClick={() => setPomoRunning(r => !r)} className={`px-6 py-3 rounded-2xl font-bold flex items-center gap-2 ${pomoRunning ? 'bg-amber-600' : 'bg-emerald-600'}`}>{pomoRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}{pomoRunning ? 'Pause' : 'Start'}</button>
                  <button onClick={() => switchPomoMode(pomoMode)} className="p-3 rounded-2xl bg-slate-800"><RotateCcw className="w-5 h-5" /></button>
                  <button onClick={() => setPomoSound(s => !s)} className="px-4 py-3 rounded-2xl bg-slate-800 text-xs font-bold flex items-center gap-1.5">{pomoSound ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}</button>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800 w-full flex justify-between text-sm"><span>Completed Sessions</span><span className="font-black text-emerald-400">{pomoCount}</span></div>
              </div>
              <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-2.5">
                <div className="flex items-center gap-2 mb-2"><Sparkles className="w-5 h-5 text-amber-400" /><h2 className="text-lg font-black">“How to Get an A” Principles</h2></div>
                {A_PLUS_PRINCIPLES.map(p => {
                  const done = !!checkedHabits[p.id];
                  return (
                    <div key={p.id} onClick={() => setCheckedHabits(prev => ({ ...prev, [p.id]: !prev[p.id] }))} className={`cursor-pointer rounded-xl p-3 border flex items-start gap-3 ${done ? 'bg-emerald-500/10 border-emerald-500/40' : 'bg-slate-950 border-slate-800'}`}>
                      <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${done ? 'text-emerald-400' : 'text-slate-600'}`} />
                      <div><div className={`text-sm font-bold ${done ? 'line-through text-slate-400' : ''}`}>{p.title}</div><div className="text-xs text-slate-400">{p.desc}</div></div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'exams' && (
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-2xl font-black">Exams & Passing Guide</h1>
              <div className="flex gap-2">
                {['ALL', 'RNUR 1106', 'MATH 1141', 'RNUR 1152'].map(code => (
                  <button key={code} onClick={() => setExamCourseFilter(code)} className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${examCourseFilter === code ? 'bg-blue-600 border-blue-500' : 'bg-slate-900 border-slate-700'}`}>{code}</button>
                ))}
              </div>
            </div>
            {(() => {
              const activeExam = exams.find(e => e.id === selectedBlueprintExamId) || exams[0];
              const doneMap = examProgress[activeExam?.id] || {};
              return (
                <div className="bg-slate-900 border border-cyan-500/40 rounded-2xl p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-lg font-black">{activeExam?.course}: {activeExam?.name}</h2>
                    <select value={activeExam?.id || ''} onChange={e => setSelectedBlueprintExamId(e.target.value)} className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-bold">
                      {exams.map(ex => <option key={ex.id} value={ex.id}>{ex.course} — {ex.name}</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-2.5">
                    {EXAM_BLUEPRINT_STEPS.map(step => (
                      <button key={step.key} type="button" onClick={() => setExamProgress(prev => ({ ...prev, [activeExam.id]: { ...doneMap, [step.key]: !doneMap[step.key] } }))} className={`text-left rounded-xl p-3 border ${doneMap[step.key] ? 'bg-emerald-500/15 border-emerald-500/50' : 'bg-slate-950 border-slate-800'}`}>
                        <div className="text-xs font-black">{step.label}</div>
                        <p className="text-[11px] text-slate-400 mt-1">{step.tip}</p>
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800">
                    {MISS_REASONS.map(r => (
                      <button key={r} type="button" onClick={() => setExamMissReason(prev => ({ ...prev, [activeExam.id]: r }))} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${examMissReason[activeExam.id] === r ? 'bg-amber-500/20 border-amber-400 text-amber-200' : 'bg-slate-950 border-slate-800 text-slate-400'}`}>{r}</button>
                    ))}
                  </div>
                </div>
              );
            })()}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-x-auto">
              <table className="w-full text-left min-w-[600px]">
                <thead><tr className="border-b border-slate-800 text-xs uppercase text-slate-400"><th className="p-4">Course</th><th className="p-4">Exam</th><th className="p-4">Date</th><th className="p-4">Max</th><th className="p-4">Earned</th></tr></thead>
                <tbody className="divide-y divide-slate-800 text-sm">
                  {filteredExams.map(ex => (
                    <tr key={ex.id}>
                      <td className="p-4 font-bold text-cyan-400">{ex.course}</td>
                      <td className="p-4 font-bold">{ex.name}</td>
                      <td className="p-4 text-slate-300">{ex.date || 'TBA'}</td>
                      <td className="p-4">{ex.maxPoints}</td>
                      <td className="p-4"><input type="number" value={ex.earned ?? ''} onChange={e => setExams(prev => prev.map(item => item.id === ex.id ? { ...item, earned: e.target.value === '' ? null : Number(e.target.value) } : item))} className="w-20 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <form onSubmit={addExam} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-end gap-3">
              <select value={newExamCourse} onChange={e => setNewExamCourse(e.target.value)} className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm"><option value="RNUR 1152">RNUR 1152</option><option value="RNUR 1106">RNUR 1106</option><option value="MATH 1141">MATH 1141</option></select>
              <input value={newExamName} onChange={e => setNewExamName(e.target.value)} placeholder="Exam name" className="flex-1 min-w-[180px] bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm" />
              <input type="date" value={newExamDate} onChange={e => setNewExamDate(e.target.value)} className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm" />
              <input type="number" value={newExamPts} onChange={e => setNewExamPts(e.target.value)} className="w-24 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm" />
              <button type="submit" className="px-4 py-2 rounded-xl bg-blue-600 font-bold text-sm flex items-center gap-1"><Plus className="w-4 h-4" /> Add</button>
            </form>
          </div>
        )}

        {activeTab === 'coaching' && (
          <div className="max-w-5xl mx-auto space-y-6">
            <h1 className="text-2xl font-black">Weekly Schedule & Coaching</h1>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
              <div><div className="text-slate-400 text-sm">Sessions Attended</div><div className="text-4xl font-black">{coachingAttended} / 48</div></div>
              <div className="flex gap-2">
                <button onClick={() => setCoachingAttended(c => Math.max(0, c - 1))} className="px-4 py-2.5 rounded-xl bg-slate-800 font-bold">−1</button>
                <button onClick={() => setCoachingAttended(c => Math.min(48, c + 1))} className="px-5 py-2.5 rounded-xl bg-emerald-600 font-bold">+1 Attended</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="max-w-5xl mx-auto space-y-6">
            <h1 className="text-2xl font-black">Skills Tracker & Backup</h1>
            <div className="space-y-3">
              {skills.map(s => (
                <div key={s.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                  <div><span className="text-xs font-bold uppercase text-purple-400">{s.set} • {s.deadline}</span><div className="font-bold">{s.name}</div></div>
                  <select value={s.status} onChange={e => setSkills(prev => prev.map(item => item.id === s.id ? { ...item, status: e.target.value } : item))} className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm">
                    {SKILL_STATUSES.map(st => <option key={st} value={st}>{st}</option>)}
                  </select>
                </div>
              ))}
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-wrap gap-3">
              <button onClick={exportBackup} className="px-5 py-2.5 rounded-xl bg-emerald-600 font-bold text-sm flex items-center gap-2"><Download className="w-4 h-4" /> Download Backup (.json)</button>
              <button onClick={exportICS} className="px-5 py-2.5 rounded-xl bg-cyan-600 font-bold text-sm flex items-center gap-2"><CalendarClock className="w-4 h-4" /> Export Calendar (.ics)</button>
              <label className="px-5 py-2.5 rounded-xl bg-slate-800 font-bold text-sm flex items-center gap-2 cursor-pointer"><Upload className="w-4 h-4" /> Restore Backup<input type="file" accept=".json" onChange={importBackup} className="hidden" /></label>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}