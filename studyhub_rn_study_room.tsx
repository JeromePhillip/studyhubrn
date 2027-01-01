import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen, PlayCircle, CheckCircle2, Flame, Clock,
  Brain, PenTool, HelpCircle, Calendar, Trophy, Plus, Timer,
  Pause, Play, RotateCcw, Download, Sparkles, ArrowRight,
  Upload, Lightbulb, ClipboardCheck, Loader2, Check, X
} from 'lucide-react';

// ============================================================================
// DEFAULT DATA — 2-WEEKS-AHEAD RN STUDY ENGINE (KCC SPRING 2027)
// ============================================================================
const MASTERY_STAGES = [
  { id: 'beginner', label: 'Beginner', color: 'bg-[#2A332D] text-[#D6D1C4]', score: 1 },
  { id: 'familiar', label: 'Familiar', color: 'bg-[#0F766E]/30 text-[#99F6E4]', score: 2 },
  { id: 'competent', label: 'Competent', color: 'bg-[#2A9D8F]/25 text-[#A7F3D0]', score: 3 },
  { id: 'proficient', label: 'Proficient', color: 'bg-[#E09F3E]/25 text-[#FDE68A]', score: 4 },
  { id: 'mastery', label: 'Mastery', color: 'bg-emerald-500/20 text-emerald-300', score: 5 },
];

const STUDY_STEPS = [
  { key: 'read', label: '1. Read Study Guide', sub: 'SimpleNursing guide', icon: BookOpen },
  { key: 'video', label: '2. SimpleNursing Video', sub: 'Watch topic video', icon: PlayCircle },
  { key: 'mnemonics', label: '3. Picmonic', sub: 'Video / assignment', icon: Lightbulb },
  { key: 'slides', label: '4. Slides & Notes', sub: 'PPT + transcript', icon: ClipboardCheck },
  { key: 'whiteboard', label: '5. Whiteboard Teach', sub: 'Teach it back loud', icon: PenTool },
  { key: 'recall', label: '6. Flashcards (3x)', sub: 'Day 1, Day 3, Day 7', icon: Brain },
  { key: 'questions', label: '7. Sherpath / Quiz', sub: '10–15 Qs below', icon: HelpCircle },
  { key: 'test', label: '8. Test Self (90%)', sub: 'Retake missed Qs', icon: Trophy },
];

const BARE_MINIMUM_STEP_KEYS = ['video', 'questions', 'whiteboard'];

const INITIAL_DAILY_PLAN = [
  {
    day: 'Monday',
    focus: 'RNUR 1106 + MATH 1141',
    tasks: [
      { id: 'mon1', subject: 'RNUR 1106', text: 'Read & Watch Video: Communication & Oxygenation', done: false },
      { id: 'mon2', subject: 'MATH 1141', text: '20 min Dimensional Analysis Conversions', done: false },
    ],
  },
  {
    day: 'Tuesday',
    focus: 'RNUR 1106 + RNUR 1152 + MATH 1141',
    tasks: [
      { id: 'tue1', subject: 'RNUR 1106', text: 'Active Recall + Whiteboard Teach-Back (After Coaching)', done: false },
      { id: 'tue2', subject: 'RNUR 1152', text: 'Review Drug Suffixes & Safety Mnemonics', done: false },
      { id: 'tue3', subject: 'MATH 1141', text: '5 Practice Dosage Problems', done: false },
    ],
  },
  {
    day: 'Wednesday',
    focus: 'RNUR 1106 (Deep Dive)',
    tasks: [
      { id: 'wed1', subject: 'RNUR 1106', text: 'Take 10–15 NCLEX Questions on Communication & Oxygenation', done: false },
      { id: 'wed2', subject: 'RNUR 1106', text: 'Review Rationales for Every Missed Question', done: false },
    ],
  },
  {
    day: 'Thursday',
    focus: 'RNUR 1152 + MATH 1141',
    tasks: [
      { id: 'thu1', subject: 'RNUR 1152', text: 'Active Recall after Pharm Lecture (8–10 AM)', done: false },
      { id: 'thu2', subject: 'MATH 1141', text: 'Complete Oral/Parenteral Dosage Set (After 11 AM Class)', done: false },
    ],
  },
  {
    day: 'Friday',
    focus: 'All 3 Subjects (Review)',
    tasks: [
      { id: 'fri1', subject: 'RNUR 1106', text: 'Quiz Yourself: Perioperative & Heart Failure', done: false },
      { id: 'fri2', subject: 'RNUR 1152', text: 'Teach Back 3 Drug Classes on Whiteboard', done: false },
      { id: 'fri3', subject: 'MATH 1141', text: 'Timed 10-Question Conversion Check', done: false },
    ],
  },
  {
    day: 'Saturday',
    focus: 'RNUR 1106 + Skills',
    tasks: [
      { id: 'sat1', subject: 'RNUR 1106', text: 'Full Practice Test & Update Mastery Stages', done: false },
    ],
  },
  {
    day: 'Sunday',
    focus: 'Rest & Light Preview',
    tasks: [
      { id: 'sun1', subject: 'RNUR 1106', text: '15-min Skim of Next Week Headings (Then Rest)', done: false },
    ],
  },
];

const INITIAL_EXAMS = [
  {
    id: 'ex1',
    course: 'RNUR 1106',
    name: 'Theory Exam 1',
    examDate: '2027-01-26',
    targetHours: 14,
    loggedMinutes: 0,
    topics: [
      {
        id: 't1',
        title: 'Communication & Therapeutic Responses',
        mastery: 'beginner',
        videoTitle: 'SimpleNursing: Therapeutic Communication Fundamentals',
        videoUrl: 'https://members.simplenursing.com/video-playlist/?category=therapeutic-communication-fund&video=therapeutic-communication-fundamentals',
        steps: { read: false, video: false, mnemonics: false, whiteboard: false, recall: false, questions: false, test: false },
        mcqs: [
          {
            id: 'q1',
            question: 'A patient says, "I am terrified I am going to die during surgery tomorrow." What is the nurse’s best therapeutic response?',
            options: [
              'Everything will be fine; your surgeon is very experienced.',
              'You sound really scared about your surgery. Would you like to talk about what worries you most?',
              'Why do you think you are going to die?',
              'I have to go check on another patient, but try to relax.',
            ],
            answerIndex: 1,
            rationale: 'Reflecting the patient’s feelings and asking an open-ended question encourages therapeutic communication.',
          },
        ],
      },
      {
        id: 't2',
        title: 'Oxygenation & Airway Priorities',
        mastery: 'beginner',
        videoTitle: 'SimpleNursing: Oxygen Delivery Devices',
        videoUrl: 'https://members.simplenursing.com/video-playlist/?category=oxygen-delivery-devices-hypoxemia&video=oxygen-delivery-devices',
        steps: { read: false, video: false, mnemonics: false, whiteboard: false, recall: false, questions: false, test: false },
        mcqs: [
          {
            id: 'q4',
            question: 'Which finding is an EARLY sign of hypoxia?',
            options: ['Cyanosis of the lips', 'Restlessness and anxiety', 'Bradycardia', 'Loss of consciousness'],
            answerIndex: 1,
            rationale: 'Early hypoxia causes restlessness, anxiety, and tachycardia. Cyanosis and bradycardia are LATE signs.',
          },
        ],
      },
      {
        id: 't3',
        title: 'Perioperative Care & Heart Failure',
        mastery: 'beginner',
        videoTitle: 'SimpleNursing: Heart Failure Full Video',
        videoUrl: 'https://members.simplenursing.com/video-playlist/?category=heart-failure&video=heart-failure-full-video',
        steps: { read: false, video: false, mnemonics: false, whiteboard: false, recall: false, questions: false, test: false },
        mcqs: [
          {
            id: 'q6',
            question: 'Left-sided heart failure primarily causes fluid to back up into which organ?',
            options: ['Liver and lower extremities', 'Lungs (pulmonary congestion/crackles)', 'Kidneys', 'Spleen'],
            answerIndex: 1,
            rationale: 'Left-sided heart failure backs up into the lungs (crackles, dyspnea, orthopnea).',
          },
        ],
      },
    ],
  },
  {
    id: 'ex2',
    course: 'MATH 1141',
    name: 'MATH 1141 Exam 1 (Dosage)',
    examDate: '2027-01-25',
    targetHours: 10,
    loggedMinutes: 0,
    topics: [
      {
        id: 'm1',
        title: 'Conversions & Dimensional Analysis',
        mastery: 'beginner',
        videoTitle: 'SimpleNursing: Intro to Metric Conversion',
        videoUrl: 'https://members.simplenursing.com/video-playlist/?category=metric-conversion-med-math&video=intro-to-metric-conversion',
        steps: { read: false, video: false, mnemonics: false, whiteboard: false, recall: false, questions: false, test: false },
        mcqs: [
          {
            id: 'mq1',
            question: 'Convert 2.5 grams (g) to milligrams (mg).',
            options: ['25 mg', '250 mg', '2,500 mg', '0.0025 mg'],
            answerIndex: 2,
            rationale: '1 g = 1,000 mg. Multiply 2.5 × 1,000 = 2,500 mg.',
          },
        ],
      },
    ],
  },
  {
    id: 'ex3',
    course: 'RNUR 1152',
    name: 'Pharmacology Exam 1 (Safety & Suffixes)',
    examDate: '2027-02-04',
    targetHours: 12,
    loggedMinutes: 0,
    topics: [
      {
        id: 'p1',
        title: 'Safe Medication Administration & Suffixes',
        mastery: 'beginner',
        videoTitle: 'SimpleNursing: Safe Medication Administration',
        videoUrl: 'https://members.simplenursing.com/video-playlist/?category=safety-considerations-pharm-fund&video=safe-medication-admin',
        steps: { read: false, video: false, mnemonics: false, whiteboard: false, recall: false, questions: false, test: false },
        mcqs: [
          {
            id: 'pq1',
            question: 'A patient is prescribed lisinopril. Which assessment finding should the nurse prioritize reporting?',
            options: ['Mild dry cough', 'Swelling of the lips and tongue (angioedema)', 'BP 118/76', 'HR 72'],
            answerIndex: 1,
            rationale: 'Angioedema threatens the airway and requires immediate intervention.',
          },
        ],
      },
    ],
  },
];

const INITIAL_ASSIGNMENTS = [
  { id: 'a1', course: 'RNUR 1106', title: 'Elsevier Login & Orientation', due: '2027-01-11', done: false },
  { id: 'a2', course: 'MATH 1141', title: 'Ch 3–4 Conversion Practice', due: '2027-01-18', done: false },
  { id: 'a3', course: 'RNUR 1106', title: 'Tuition / Payment Deadline', due: '2027-01-26', done: false },
];

const getDaysDiff = (dateStr) => {
  const target = new Date(`${dateStr}T08:00:00`);
  return Math.ceil((target - new Date()) / (1000 * 60 * 60 * 24));
};

const getTwoWeeksAheadDate = (dateStr) => {
  const d = new Date(`${dateStr}T08:00:00`);
  d.setDate(d.getDate() - 14);
  return d.toISOString().slice(0, 10);
};

export default function App() {
  const [exams, setExams] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jrn_exams_v2')) || INITIAL_EXAMS; }
    catch { return INITIAL_EXAMS; }
  });
  const [assignments, setAssignments] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jrn_assignments')) || INITIAL_ASSIGNMENTS; }
    catch { return INITIAL_ASSIGNMENTS; }
  });
  const [dailyPlan, setDailyPlan] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jrn_daily_plan')) || INITIAL_DAILY_PLAN; }
    catch { return INITIAL_DAILY_PLAN; }
  });
  const [dailyLog, setDailyLog] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jrn_daily_log')) || []; }
    catch { return []; }
  });
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [missNotes, setMissNotes] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jrn_miss_notes')) || {}; }
    catch { return {}; }
  });
  const [missFeedback, setMissFeedback] = useState({});
  const [topicMnemonics, setTopicMnemonics] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jrn_mnemonics')) || {}; }
    catch { return {}; }
  });
  const [topicLinks, setTopicLinks] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jrn_topic_links')) || {}; }
    catch { return {}; }
  });
  const [selectedExamId, setSelectedExamId] = useState(INITIAL_EXAMS[0].id);
  const [newAssignmentTitle, setNewAssignmentTitle] = useState('');
  const [newAssignmentDue, setNewAssignmentDue] = useState('');
  const [aiTopicId, setAiTopicId] = useState('t1');
  const [aiCount, setAiCount] = useState(10);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiStatus, setAiStatus] = useState('');
  const [uploadText, setUploadText] = useState('');
  const [resourceType, setResourceType] = useState('syllabus');
  const [resourceText, setResourceText] = useState('');
  const [showAllStepsByTopic, setShowAllStepsByTopic] = useState({});
  const [dailyGoalHours, setDailyGoalHours] = useState(() => {
    try { return Number(localStorage.getItem('jrn_daily_goal_hrs')) || 3; }
    catch { return 3; }
  });
  const [uploadedResources, setUploadedResources] = useState(() => {
    try { return JSON.parse(localStorage.getItem('jrn_uploaded_resources')) || []; }
    catch { return []; }
  });
  const [activeDay, setActiveDay] = useState(() => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[new Date().getDay()];
  });

  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => { localStorage.setItem('jrn_exams_v2', JSON.stringify(exams)); }, [exams]);
  useEffect(() => { localStorage.setItem('jrn_assignments', JSON.stringify(assignments)); }, [assignments]);
  useEffect(() => { localStorage.setItem('jrn_daily_plan', JSON.stringify(dailyPlan)); }, [dailyPlan]);
  useEffect(() => { localStorage.setItem('jrn_daily_log', JSON.stringify(dailyLog)); }, [dailyLog]);
  useEffect(() => { localStorage.setItem('jrn_mnemonics', JSON.stringify(topicMnemonics)); }, [topicMnemonics]);
  useEffect(() => { localStorage.setItem('jrn_topic_links', JSON.stringify(topicLinks)); }, [topicLinks]);
  useEffect(() => { localStorage.setItem('jrn_miss_notes', JSON.stringify(missNotes)); }, [missNotes]);
  useEffect(() => { localStorage.setItem('jrn_daily_goal_hrs', String(dailyGoalHours)); }, [dailyGoalHours]);
  useEffect(() => { localStorage.setItem('jrn_uploaded_resources', JSON.stringify(uploadedResources)); }, [uploadedResources]);

  const activeExam = useMemo(
    () => exams.find(e => e.id === selectedExamId) || exams[0],
    [exams, selectedExamId]
  );

  const logStudyMinutes = (minutes, label = 'Study Session') => {
    setExams(prev => prev.map(ex => ex.id === activeExam.id ? { ...ex, loggedMinutes: (ex.loggedMinutes || 0) + minutes } : ex));
    setDailyLog(prev => [{ id: `log_${Date.now()}`, exam: `${activeExam.course} — ${activeExam.name}`, label, minutes, date: new Date().toLocaleDateString() }, ...prev]);
  };

  useEffect(() => {
    if (!timerRunning) return;
    const t = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          setTimerRunning(false);
          logStudyMinutes(25, 'Completed 25m Pomodoro');
          return 25 * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [timerRunning, activeExam.id]);

  const toggleTopicStep = (topicId, stepKey) => {
    setExams(prev => prev.map(ex => ex.id !== activeExam.id ? ex : ({
      ...ex,
      topics: ex.topics.map(t => t.id === topicId ? { ...t, steps: { ...t.steps, [stepKey]: !t.steps[stepKey] } } : t),
    })));
  };

  const updateTopicLink = (topicId, key, value) => {
    setTopicLinks(prev => ({ ...prev, [topicId]: { ...(prev[topicId] || {}), [key]: value } }));
  };

  const cycleMastery = (topicId) => {
    setExams(prev => prev.map(ex => ex.id !== activeExam.id ? ex : ({
      ...ex,
      topics: ex.topics.map(t => {
        if (t.id !== topicId) return t;
        const idx = MASTERY_STAGES.findIndex(s => s.id === t.mastery);
        return { ...t, mastery: MASTERY_STAGES[(idx + 1) % MASTERY_STAGES.length].id };
      }),
    })));
  };

  const toggleDailyTask = (dayName, taskId) => {
    setDailyPlan(prev => prev.map(d => d.day !== dayName ? d : ({
      ...d,
      tasks: d.tasks.map(t => t.id === taskId ? { ...t, done: !t.done } : t),
    })));
  };

  const rolloverPendingToToday = () => {
    const moving = [];
    setDailyPlan(prev => {
      const remaining = prev.map(d => {
        if (d.day === activeDay) return d;
        const kept = [];
        d.tasks.forEach(t => {
          if (!t.done) moving.push({ ...t, id: `roll_${Date.now()}_${t.id}`, text: `[From ${d.day}] ${t.text.replace(/^\[From [^\]]+\]\s*/, '')}` });
          else kept.push(t);
        });
        return { ...d, tasks: kept };
      });
      return remaining.map(d => d.day === activeDay ? { ...d, tasks: [...moving, ...d.tasks] } : d);
    });
    setAiStatus(moving.length > 0 ? `Rolled ${moving.length} pending task(s) into ${activeDay}.` : 'No pending tasks to roll over.');
  };

  const addQuestionsToTopic = (topicId, newQs) => {
    setExams(prev => prev.map(ex => ({
      ...ex,
      topics: ex.topics.map(t => t.id === topicId ? { ...t, mcqs: [...(t.mcqs || []), ...newQs] } : t),
    })));
  };

  const handleUploadQuestions = (e) => {
    e.preventDefault();
    if (!uploadText.trim()) return;
    try {
      const parsed = JSON.parse(uploadText);
      const list = Array.isArray(parsed) ? parsed : [];
      const normalized = list.filter(q => q && typeof q.question === 'string' && Array.isArray(q.options)).map((q, i) => ({
        id: `up_${Date.now()}_${i}`,
        question: q.question,
        options: q.options.slice(0, 4),
        answerIndex: Number.isInteger(q.answerIndex) ? q.answerIndex : 0,
        rationale: q.rationale || 'Uploaded practice question.',
      }));
      const targetTopic = activeExam.topics.find(t => t.id === aiTopicId) || activeExam.topics[0];
      addQuestionsToTopic(targetTopic.id, normalized);
      setUploadText('');
      setAiStatus(`Uploaded ${normalized.length} questions to "${targetTopic.title}".`);
    } catch {
      setAiStatus('Invalid JSON format.');
    }
  };

  const generateWithAI = async (topic) => {
    setAiLoading(true);
    setAiStatus(`Generating ${aiCount} NCLEX questions for "${topic.title}"...`);
    try {
      const apiKey = '';
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
      const prompt = `Create ${aiCount} NCLEX-style multiple choice nursing questions for "${topic.title}" (${activeExam.course}). Return ONLY valid JSON array with question, options (4), answerIndex (0-3), rationale.`;
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json' } }),
      });
      const data = await res.json();
      const parsed = JSON.parse(data?.candidates?.[0]?.content?.parts?.[0]?.text || '[]').map((q, i) => ({ id: `ai_${Date.now()}_${i}`, ...q }));
      addQuestionsToTopic(topic.id, parsed);
      setAiStatus(`Added ${parsed.length} questions to "${topic.title}".`);
    } catch {
      setAiStatus('AI generation unavailable offline; paste JSON questions below.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleSaveResource = (e) => {
    e.preventDefault();
    if (!resourceText.trim()) return;
    setUploadedResources(prev => [{ id: `res_${Date.now()}`, type: resourceType, course: activeExam.course, topicId: aiTopicId, snippet: resourceText.trim().slice(0, 140), addedAt: new Date().toLocaleDateString() }, ...prev]);
    setResourceText('');
    setAiStatus(`Saved ${resourceType} to ${activeExam.course}.`);
  };

  const handleResourceFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => { if (typeof evt.target?.result === 'string') setResourceText(evt.target.result); };
    reader.readAsText(file);
  };

  const submitMissReflection = (q) => {
    const note = (missNotes[q.id] || '').trim().toLowerCase();
    if (!note) return;
    let tip = 'Re-read the rationale and retry.';
    if (note.includes('fast') || note.includes('not')) tip = 'Circle FIRST, BEST, EARLY, or NOT before picking.';
    else if (note.includes('abc') || note.includes('priority') || note.includes('safety')) tip = 'Run ABCs first and pick the least-invasive safe action.';
    else if (note.includes('math') || note.includes('convert')) tip = 'Write units out with dimensional analysis.';
    setMissFeedback(prev => ({ ...prev, [q.id]: tip }));
  };

  const retryMissedQuestions = (mcqs) => {
    setSelectedAnswers(prev => {
      const next = { ...prev };
      mcqs.forEach(q => { if (next[q.id] !== undefined && next[q.id] !== q.answerIndex) delete next[q.id]; });
      return next;
    });
  };

  const addAssignment = (e) => {
    e.preventDefault();
    if (!newAssignmentTitle.trim() || !newAssignmentDue) return;
    setAssignments(prev => [...prev, { id: `a_${Date.now()}`, course: activeExam.course, title: newAssignmentTitle.trim(), due: newAssignmentDue, done: false }]);
    setNewAssignmentTitle('');
    setNewAssignmentDue('');
  };

  const exportData = () => {
    const blob = new Blob([JSON.stringify({ exams, assignments, dailyPlan, dailyLog }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `studyhubrn-studyroom-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const daysUntilExam = getDaysDiff(activeExam.examDate);
  const startAheadDate = getTwoWeeksAheadDate(activeExam.examDate);
  const loggedHoursNum = Number((activeExam.loggedMinutes / 60).toFixed(1));
  const hoursRemaining = Math.max(0, activeExam.targetHours - activeExam.loggedMinutes / 60);
  const currentDayObj = dailyPlan.find(d => d.day === activeDay) || dailyPlan[0];
  const pendingCarryoverTasks = useMemo(() => {
    const items = [];
    dailyPlan.forEach(d => d.tasks.forEach(t => { if (!t.done && d.day !== activeDay) items.push({ ...t, day: d.day }); }));
    return items;
  }, [dailyPlan, activeDay]);

  return (
    <div className="min-h-screen bg-[#111613] text-[#F5F2EB] p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2A332D] pb-5">
          <div>
            <div className="flex items-center gap-2 text-[#E09F3E] text-xs font-black uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> studyhubrn.com
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#F5F2EB] mt-1">StudyHub RN — Study Room</h1>
            <p className="text-[#B7B2A6] text-sm mt-1">3-step bare minimum or 8-step flow • SimpleNursing & Picmonic links • NCLEX practice</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="/" className="px-4 py-2.5 rounded-xl bg-[#1A221D] border border-[#2F3B33] text-sm font-bold">Hub Home</a>
            <a href="/planner" className="px-4 py-2.5 rounded-xl bg-[#1A221D] border border-[#2F3B33] text-[#D97757] text-sm font-bold flex items-center gap-1.5">Planner <ArrowRight className="w-4 h-4" /></a>
            <a href="/#calendar" className="px-4 py-2.5 rounded-xl bg-[#1A221D] border border-[#2F3B33] text-[#E09F3E] text-sm font-bold">Calendar</a>
            <button onClick={exportData} className="px-4 py-2.5 rounded-xl bg-[#0F766E] text-sm font-bold flex items-center gap-2"><Download className="w-4 h-4" /> Backup (.json)</button>
          </div>
        </header>

        <section className="bg-[#1A221D] border border-[#2A332D] rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-black flex items-center gap-2"><Calendar className="w-5 h-5 text-[#2A9D8F]" /> What to Study Today ({activeDay})</h2>
              <p className="text-xs text-[#2A9D8F] font-bold mt-0.5">Focus: {currentDayObj.focus}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" onClick={rolloverPendingToToday} className="px-3 py-1 rounded-lg text-xs font-bold bg-[#E09F3E]/20 border border-[#E09F3E]/40 text-[#FDE68A]">
                Roll Over Pending ({pendingCarryoverTasks.length})
              </button>
              <div className="flex flex-wrap gap-1">
                {dailyPlan.map(d => (
                  <button key={d.day} onClick={() => setActiveDay(d.day)} className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${d.day === activeDay ? 'bg-[#0F766E] border-[#2A9D8F]' : 'bg-[#111613] border-[#2A332D] text-[#B7B2A6]'}`}>
                    {d.day.slice(0, 3)}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {currentDayObj.tasks.map(task => (
              <button key={task.id} onClick={() => toggleDailyTask(currentDayObj.day, task.id)} className={`p-3 rounded-xl border text-left flex items-start gap-2.5 ${task.done ? 'bg-emerald-500/15 border-emerald-500/50' : 'bg-[#111613] border-[#2A332D]'}`}>
                <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${task.done ? 'text-emerald-400' : 'text-[#E09F3E]'}`} />
                <div>
                  <div className="text-[11px] font-black uppercase text-[#2A9D8F]">{task.subject}</div>
                  <div className={`text-xs font-bold mt-0.5 ${task.done ? 'line-through text-[#B7B2A6]' : ''}`}>{task.text}</div>
                </div>
              </button>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap gap-2">
          {exams.map(ex => (
            <button key={ex.id} onClick={() => { setSelectedExamId(ex.id); if (ex.topics[0]) setAiTopicId(ex.topics[0].id); }} className={`px-4 py-2.5 rounded-xl font-bold text-sm border ${ex.id === activeExam.id ? 'bg-[#0F766E] border-[#2A9D8F]' : 'bg-[#1A221D] border-[#2A332D] text-[#B7B2A6]'}`}>
              {ex.course}: {ex.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#1A221D] border border-red-500/50 rounded-2xl p-4">
            <div className="text-xs font-bold uppercase text-red-400 flex items-center gap-1.5"><Flame className="w-4 h-4" /> Exam Countdown</div>
            <div className="text-2xl font-black mt-1">{Math.max(0, daysUntilExam)} days left</div>
            <div className="text-xs text-[#B7B2A6] mt-1">Exam: {activeExam.examDate}</div>
          </div>
          <div className="bg-[#1A221D] border border-[#2A332D] rounded-2xl p-4">
            <div className="text-xs font-bold uppercase text-[#2A9D8F] flex items-center gap-1.5"><Calendar className="w-4 h-4" /> 2-Weeks-Ahead Start</div>
            <div className="text-2xl font-black text-[#A7F3D0] mt-1">{startAheadDate}</div>
            <div className="text-xs text-[#B7B2A6] mt-1">Finish review 2 days before</div>
          </div>
          <div className="bg-[#1A221D] border border-[#2A332D] rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-[#E09F3E] flex items-center gap-1.5"><Clock className="w-4 h-4" /> Hours Logged</span>
              <select value={dailyGoalHours} onChange={e => setDailyGoalHours(Number(e.target.value))} className="bg-[#111613] border border-[#2A332D] rounded-lg px-2 py-0.5 text-[11px] font-bold">
                <option value={1}>1h/day</option><option value={2}>2h/day</option><option value={3}>3h/day</option><option value={4}>4h/day</option>
              </select>
            </div>
            <div className="text-2xl font-black mt-1">{loggedHoursNum}h / {activeExam.targetHours}h</div>
            <div className="text-xs text-emerald-400 mt-1">{hoursRemaining <= 0 ? 'Target met!' : `${hoursRemaining.toFixed(1)}h left`}</div>
          </div>
          <div className="bg-[#1A221D] border border-[#2A332D] rounded-2xl p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-[#D97757] flex items-center gap-1"><Timer className="w-4 h-4" /> Pomodoro</span>
              <span className="font-mono text-xl font-black">{String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:{String(secondsLeft % 60).padStart(2, '0')}</span>
            </div>
            <div className="flex gap-2 mt-3">
              <button onClick={() => setTimerRunning(r => !r)} className="flex-1 py-1.5 rounded-lg bg-[#0F766E] text-xs font-bold flex items-center justify-center gap-1">{timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}{timerRunning ? 'Pause' : 'Start'}</button>
              <button onClick={() => { setTimerRunning(false); setSecondsLeft(25 * 60); }} className="px-2.5 py-1.5 rounded-lg bg-[#111613] border border-[#2A332D]"><RotateCcw className="w-3.5 h-3.5" /></button>
              <button onClick={() => logStudyMinutes(25, 'Manual +25m')} className="px-2.5 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold">+25m</button>
            </div>
          </div>
        </div>

        <section className="bg-[#1A221D] border border-[#2A332D] rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-black flex items-center gap-2"><Upload className="w-5 h-5 text-[#D97757]" /> Upload Resources & Question Assigner</h2>
            {aiStatus && <span className="text-xs font-bold text-emerald-400">{aiStatus}</span>}
          </div>
          <form onSubmit={handleSaveResource} className="bg-[#111613] border border-[#2A332D] rounded-xl p-3.5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black uppercase text-[#2A9D8F]">Material:</span>
                <select value={resourceType} onChange={e => setResourceType(e.target.value)} className="bg-[#1A221D] border border-[#2A332D] rounded-lg px-2.5 py-1 text-xs font-bold">
                  <option value="syllabus">Syllabus</option><option value="powerpoint">PowerPoint Notes</option><option value="transcript">Lecture Transcript</option>
                </select>
              </div>
              <label className="px-2.5 py-1 rounded-lg bg-[#1A221D] border border-[#2A332D] text-[11px] font-bold cursor-pointer">
                Choose File <input type="file" accept=".txt,.md,.json,.csv" onChange={handleResourceFile} className="hidden" />
              </label>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <textarea value={resourceText} onChange={e => setResourceText(e.target.value)} placeholder="Paste syllabus dates, PowerPoint notes, or transcript..." className="flex-1 bg-[#1A221D] border border-[#2A332D] rounded-lg p-2 text-xs min-h-[48px]" />
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#0F766E] text-xs font-bold shrink-0">Save Resource</button>
            </div>
            {uploadedResources.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {uploadedResources.slice(0, 4).map(r => <span key={r.id} className="px-2.5 py-1 rounded-lg bg-[#1A221D] border border-[#2A332D] text-[11px]">{r.type} • {r.course}</span>)}
              </div>
            )}
          </form>
          <div className="flex flex-wrap items-center gap-3">
            <select value={aiTopicId} onChange={e => setAiTopicId(e.target.value)} className="bg-[#111613] border border-[#2A332D] rounded-xl px-3 py-2 text-xs font-bold">
              {activeExam.topics.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
            </select>
            <select value={aiCount} onChange={e => setAiCount(Number(e.target.value))} className="bg-[#111613] border border-[#2A332D] rounded-xl px-3 py-2 text-xs font-bold">
              <option value={10}>10 Qs</option><option value={15}>15 Qs</option><option value={20}>20 Qs</option>
            </select>
            <button disabled={aiLoading} onClick={() => generateWithAI(activeExam.topics.find(t => t.id === aiTopicId) || activeExam.topics[0])} className="px-4 py-2 rounded-xl bg-[#D97757] text-xs font-bold flex items-center gap-1.5">
              {aiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />} AI Generate
            </button>
          </div>
          <form onSubmit={handleUploadQuestions} className="flex flex-col sm:flex-row gap-2">
            <textarea value={uploadText} onChange={e => setUploadText(e.target.value)} placeholder='Paste JSON questions: [{"question":"...","options":["A","B","C","D"],"answerIndex":1,"rationale":"..."}]' className="flex-1 bg-[#111613] border border-[#2A332D] rounded-xl p-2.5 text-xs min-h-[54px]" />
            <button type="submit" className="px-4 py-2 rounded-xl bg-[#0F766E] text-xs font-bold shrink-0">Upload JSON</button>
          </form>
        </section>

        <div className="space-y-5">
          <h2 className="text-xl font-black flex items-center gap-2"><BookOpen className="w-5 h-5 text-[#2A9D8F]" /> Topics & NCLEX Quizzes: {activeExam.name}</h2>
          {activeExam.topics.map(topic => {
            const stage = MASTERY_STAGES.find(s => s.id === topic.mastery) || MASTERY_STAGES[0];
            const mcqs = topic.mcqs || [];
            const answeredCount = mcqs.filter(q => selectedAnswers[q.id] !== undefined).length;
            const correctCount = mcqs.filter(q => selectedAnswers[q.id] === q.answerIndex).length;
            const missedCount = answeredCount - correctCount;
            const showAllSteps = !!showAllStepsByTopic[topic.id];
            const visibleSteps = showAllSteps ? STUDY_STEPS : STUDY_STEPS.filter(s => BARE_MINIMUM_STEP_KEYS.includes(s.key));
            return (
              <div key={topic.id} className="bg-[#1A221D] border border-[#2A332D] rounded-2xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-black">{topic.title}</h3>
                    <a href={topic.videoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2A9D8F] hover:underline mt-1">
                      <PlayCircle className="w-4 h-4" /> {topic.videoTitle} ↗
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button type="button" onClick={() => setShowAllStepsByTopic(prev => ({ ...prev, [topic.id]: !prev[topic.id] }))} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#111613] border border-[#2A332D]">
                      {showAllSteps ? 'Bare Minimum (3)' : 'All 8 Steps'}
                    </button>
                    <button onClick={() => cycleMastery(topic.id)} className={`px-3.5 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 ${stage.color}`}>
                      <Trophy className="w-3.5 h-3.5" /> {stage.label}
                    </button>
                  </div>
                </div>

                <div className={`grid grid-cols-1 ${showAllSteps ? 'sm:grid-cols-4' : 'sm:grid-cols-3'} gap-2`}>
                  {visibleSteps.map(step => {
                    const Icon = step.icon;
                    const done = !!topic.steps?.[step.key];
                    return (
                      <button key={step.key} onClick={() => toggleTopicStep(topic.id, step.key)} className={`p-2.5 rounded-xl border text-left flex items-start gap-2 ${done ? 'bg-emerald-500/15 border-emerald-500/50' : 'bg-[#111613] border-[#2A332D]'}`}>
                        <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${done ? 'text-emerald-400' : 'text-[#B7B2A6]'}`} />
                        <div><div className="text-[11px] font-black">{step.label}</div><div className="text-[10px] text-[#B7B2A6]">{step.sub}</div></div>
                      </button>
                    );
                  })}
                </div>

                <div className="bg-[#111613] border border-[#2A332D] rounded-xl p-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-black uppercase text-[#2A9D8F]">SimpleNursing Video URL</label>
                      {topicLinks[topic.id]?.simplenursing && <a href={topicLinks[topic.id].simplenursing} target="_blank" rel="noreferrer" className="text-[11px] font-bold text-[#2A9D8F] underline">Open ↗</a>}
                    </div>
                    <input type="url" value={topicLinks[topic.id]?.simplenursing || ''} onChange={e => updateTopicLink(topic.id, 'simplenursing', e.target.value)} placeholder="https://members.simplenursing.com/..." className="w-full bg-[#1A221D] border border-[#2A332D] rounded-lg px-2.5 py-1.5 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-black uppercase text-[#D97757]">Picmonic URL</label>
                      {topicLinks[topic.id]?.picmonic && <a href={topicLinks[topic.id].picmonic} target="_blank" rel="noreferrer" className="text-[11px] font-bold text-[#D97757] underline">Open ↗</a>}
                    </div>
                    <input type="url" value={topicLinks[topic.id]?.picmonic || ''} onChange={e => updateTopicLink(topic.id, 'picmonic', e.target.value)} placeholder="https://www.picmonic.com/..." className="w-full bg-[#1A221D] border border-[#2A332D] rounded-lg px-2.5 py-1.5 text-xs" />
                  </div>
                </div>

                <div className="bg-[#111613] border border-[#2A332D] rounded-xl p-3">
                  <textarea value={topicMnemonics[topic.id] || ''} onChange={e => setTopicMnemonics(prev => ({ ...prev, [topic.id]: e.target.value }))} placeholder="Cheat sheet / memory hooks (auto-saved)..." className="w-full bg-[#1A221D] border border-[#2A332D] rounded-lg p-2.5 text-xs min-h-[48px]" />
                </div>

                <div className="bg-[#111613] border border-[#2A332D] rounded-xl p-4 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-black uppercase text-[#E09F3E]">NCLEX Practice ({correctCount}/{answeredCount} correct)</div>
                    {missedCount > 0 && (
                      <button type="button" onClick={() => retryMissedQuestions(mcqs)} className="px-2.5 py-1 rounded-lg bg-red-500/20 border border-red-500/40 text-red-200 text-[11px] font-bold flex items-center gap-1">
                        <RotateCcw className="w-3 h-3" /> Retry {missedCount} Missed
                      </button>
                    )}
                  </div>
                  {mcqs.map((q, qIdx) => {
                    const picked = selectedAnswers[q.id];
                    const answered = picked !== undefined;
                    const isCorrect = picked === q.answerIndex;
                    return (
                      <div key={q.id} className="bg-[#1A221D] border border-[#2A332D] rounded-xl p-4 space-y-2.5">
                        <div className="text-sm font-bold">{qIdx + 1}. {q.question}</div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, oIdx) => {
                            let cls = 'bg-[#111613] border-[#2A332D] text-[#D6D1C4]';
                            if (answered) {
                              if (oIdx === q.answerIndex) cls = 'bg-emerald-500/20 border-emerald-500 text-emerald-200';
                              else if (oIdx === picked) cls = 'bg-red-500/20 border-red-500 text-red-200';
                            }
                            return (
                              <button key={oIdx} onClick={() => setSelectedAnswers(prev => ({ ...prev, [q.id]: oIdx }))} className={`p-2.5 rounded-lg border text-left text-xs font-medium flex items-start gap-2 ${cls}`}>
                                <span className="font-black">{String.fromCharCode(65 + oIdx)}.</span><span>{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                        {answered && (
                          <div className={`p-3 rounded-lg text-xs border flex items-start gap-2 ${isCorrect ? 'bg-emerald-500/10 border-emerald-500/40' : 'bg-red-500/10 border-red-500/40'}`}>
                            {isCorrect ? <Check className="w-4 h-4 shrink-0" /> : <X className="w-4 h-4 shrink-0" />}
                            <div><strong>{isCorrect ? 'Correct! ' : 'Incorrect. '}</strong>{q.rationale}</div>
                          </div>
                        )}
                        {answered && !isCorrect && (
                          <div className="flex flex-col sm:flex-row gap-2">
                            <input value={missNotes[q.id] || ''} onChange={e => setMissNotes(prev => ({ ...prev, [q.id]: e.target.value }))} placeholder="Why did you miss it?" className="flex-1 bg-[#111613] border border-[#2A332D] rounded-lg px-3 py-1.5 text-xs" />
                            <button type="button" onClick={() => submitMissReflection(q)} className="px-3 py-1.5 rounded-lg bg-[#D97757] text-xs font-bold">Get Feedback</button>
                          </div>
                        )}
                        {missFeedback[q.id] && <div className="text-xs text-[#FDE68A]"><strong>Coach Tip:</strong> {missFeedback[q.id]}</div>}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-[#1A221D] border border-[#2A332D] rounded-2xl p-5 space-y-4">
            <h2 className="text-lg font-black">Assignments & Due Dates</h2>
            {assignments.map(a => (
              <button key={a.id} onClick={() => setAssignments(prev => prev.map(x => x.id === a.id ? { ...x, done: !x.done } : x))} className="w-full flex items-center gap-2.5 text-left bg-[#111613] border border-[#2A332D] rounded-xl p-3">
                <CheckCircle2 className={`w-5 h-5 shrink-0 ${a.done ? 'text-emerald-400' : 'text-[#2A332D]'}`} />
                <div><div className={`text-sm font-bold ${a.done ? 'line-through text-[#B7B2A6]' : ''}`}>{a.title}</div><div className="text-xs text-[#B7B2A6]">{a.course} • Due {a.due}</div></div>
              </button>
            ))}
            <form onSubmit={addAssignment} className="flex flex-wrap gap-2">
              <input value={newAssignmentTitle} onChange={e => setNewAssignmentTitle(e.target.value)} placeholder="New assignment..." className="flex-1 min-w-[150px] bg-[#111613] border border-[#2A332D] rounded-xl px-3 py-2 text-xs" />
              <input type="date" value={newAssignmentDue} onChange={e => setNewAssignmentDue(e.target.value)} className="bg-[#111613] border border-[#2A332D] rounded-xl px-3 py-2 text-xs" />
              <button type="submit" className="px-3 py-2 rounded-xl bg-[#0F766E] text-xs font-bold flex items-center gap-1"><Plus className="w-3.5 h-3.5" /> Add</button>
            </form>
          </div>

          <div className="bg-[#1A221D] border border-[#2A332D] rounded-2xl p-5 space-y-3">
            <h2 className="text-lg font-black">Study Log</h2>
            {dailyLog.length === 0 ? (
              <div className="text-sm text-[#B7B2A6] bg-[#111613] border border-[#2A332D] rounded-xl p-4">Tap <strong>+25m</strong> or run the timer to log your first session.</div>
            ) : (
              dailyLog.map(entry => (
                <div key={entry.id} className="flex items-center justify-between text-xs bg-[#111613] border border-[#2A332D] rounded-xl px-3 py-2.5">
                  <div><strong>{entry.exam}</strong> • {entry.date}</div>
                  <span className="font-black text-emerald-400">+{entry.minutes} min</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}