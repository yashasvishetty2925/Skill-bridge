import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Sparkles,
  BookOpen,
  Award,
  Users,
  MessageSquare,
  UserPlus,
  LogIn,
  LogOut,
  CheckCircle2,
  ArrowRight,
  Bot,
  PlayCircle,
  Flame,
} from 'lucide-react';
import { api, getAuthToken, setAuthToken } from './api.js';
import { Avatar } from './components/Avatar.jsx';
import { AuthPanel } from './components/AuthPanel.jsx';
import { StudyHubView } from './components/StudyHubView.jsx';
import { ProgressView } from './components/ProgressView.jsx';
import { CertificationsView } from './components/CertificationsView.jsx';
import { StudentProfilesView } from './components/StudentProfilesView.jsx';
import { ChatCollabView } from './components/ChatCollabView.jsx';
import { CoursesView } from './components/CoursesView.jsx';
import {
  StudentProfileModal,
  AuthModal,
} from './components/Modals.jsx';

export default function App() {
  const [tab, setTab] = useState('study');
  const [students, setStudents] = useState([]);
  const [currentStudent, setCurrentStudent] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  const [studyResources, setStudyResources] = useState({ cheatSheets: [], quizzes: {} });
  const [codingProblems, setCodingProblems] = useState([]);
  const [studyNotes, setStudyNotes] = useState([]);
  const [quizAttempts, setQuizAttempts] = useState([]);
  const [dailyProgress, setDailyProgress] = useState(null);
  const [liveSessionSeconds, setLiveSessionSeconds] = useState(0);

  // Study Hub Focus Timer (lifted here so 1s heartbeat re-renders & tab switches never reset it)
  const [selectedStudyTopic, setSelectedStudyTopic] = useState('DSA');
  const [timerMode, setTimerMode] = useState('focus'); // 'focus' | 'break'
  const [timerSecondsLeft, setTimerSecondsLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const timerEndAtRef = useRef(0);
  const timerMetaRef = useRef({ timerMode: 'focus', selectedStudyTopic: 'DSA', studentId: null });
  timerMetaRef.current = {
    timerMode,
    selectedStudyTopic,
    studentId: currentStudent?.id || null,
  };

  const [certCourses, setCertCourses] = useState([]);
  const [certFilters, setCertFilters] = useState({ topic: 'All', q: '' });

  const [courses, setCourses] = useState([]);
  const [courseFilters, setCourseFilters] = useState({
    topic: 'All',
    q: '',
  });

  const [profileSearch, setProfileSearch] = useState('');
  const [threads, setThreads] = useState([]);
  const [activeThreadId, setActiveThreadId] = useState(null);
  const [activeThread, setActiveThread] = useState(null);
  const [exchanges, setExchanges] = useState([]);

  const [authModalMode, setAuthModalMode] = useState(null); // 'login' | 'signup' | null
  const [viewingStudentId, setViewingStudentId] = useState(null);
  const [toast, setToast] = useState('');

  function localTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  const notify = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? '' : cur)), 3400);
  }, []);

  const loadStudents = useCallback(async () => {
    const data = await api.getStudents(profileSearch);
    setStudents(data);
  }, [profileSearch]);

  const loadStudyResources = useCallback(async () => {
    const data = await api.getStudyResources();
    setStudyResources(data);
  }, []);

  const loadCodingProblems = useCallback(async () => {
    const data = await api.getCodingProblems();
    setCodingProblems(data);
  }, [currentStudent?.id]);

  const loadCertifications = useCallback(async () => {
    const data = await api.getCertifications({
      topic: certFilters.topic === 'Earned' ? 'All' : certFilters.topic,
      q: certFilters.q,
    });
    setCertCourses(data);
  }, [certFilters, currentStudent?.id]);

  const loadUserStudyData = useCallback(async () => {
    if (!currentStudent?.id) {
      setStudyNotes([]);
      setQuizAttempts([]);
      setDailyProgress(null);
      return;
    }
    const [notesData, attemptsData, progressData] = await Promise.all([
      api.getStudyNotes(),
      api.getQuizAttempts(),
      api.getDailyProgress(localTodayKey()),
    ]);
    setStudyNotes(notesData);
    setQuizAttempts(attemptsData);
    setDailyProgress(progressData);
  }, [currentStudent?.id]);

  const loadCourses = useCallback(async () => {
    const data = await api.getCourses(courseFilters);
    setCourses(data);
  }, [courseFilters]);

  const loadCollabData = useCallback(async () => {
    if (!currentStudent?.id) {
      setThreads([]);
      setExchanges([]);
      setActiveThreadId(null);
      setActiveThread(null);
      return;
    }
    const [threadList, exchangeList] = await Promise.all([
      api.getThreads(),
      api.getExchanges(),
    ]);
    setThreads(threadList);
    setExchanges(exchangeList);
    setActiveThreadId((prev) => {
      if (prev && threadList.some((t) => t.id === prev)) return prev;
      return threadList[0]?.id || null;
    });
  }, [currentStudent?.id]);

  const loadActiveThread = useCallback(async () => {
    if (!activeThreadId || !currentStudent?.id) {
      setActiveThread(null);
      return;
    }
    const detail = await api.getThread(activeThreadId);
    setActiveThread(detail);
  }, [activeThreadId, currentStudent?.id]);

  useEffect(() => {
    let active = true;
    async function restoreSession() {
      const token = getAuthToken();
      if (!token) {
        if (active) setAuthChecked(true);
        return;
      }
      try {
        const { student } = await api.me();
        if (active) setCurrentStudent(student);
      } catch {
        setAuthToken('');
      } finally {
        if (active) setAuthChecked(true);
      }
    }
    restoreSession();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  useEffect(() => {
    loadStudyResources();
  }, [loadStudyResources]);

  useEffect(() => {
    loadCodingProblems();
  }, [loadCodingProblems]);

  useEffect(() => {
    loadCertifications();
  }, [loadCertifications]);

  useEffect(() => {
    loadUserStudyData();
  }, [loadUserStudyData]);

  // Automatic study-time tracker: ticks every 1s while visible & syncs every 15s
  useEffect(() => {
    if (!currentStudent?.id) {
      setLiveSessionSeconds(0);
      return undefined;
    }
    const activityLabel =
      tab === 'study'
        ? 'Study Hub'
        : tab === 'courses'
          ? 'YouTube Courses'
          : tab === 'certifications'
            ? 'Certification Course'
            : tab === 'collab'
              ? 'AI Mentor & Collab'
              : 'SkillBridge Study';

    let unsynced = 0;
    const tickId = setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      unsynced += 1;
      setLiveSessionSeconds((s) => s + 1);
      if (unsynced >= 15) {
        const chunk = unsynced;
        unsynced = 0;
        api
          .sendStudyHeartbeat({
            date: localTodayKey(),
            seconds: chunk,
            activity: activityLabel,
          })
          .then((updated) => {
            setDailyProgress(updated);
            setLiveSessionSeconds((s) => Math.max(0, s - chunk));
          })
          .catch(() => {});
      }
    }, 1000);

    return () => {
      clearInterval(tickId);
      if (unsynced >= 3) {
        api
          .sendStudyHeartbeat({
            date: localTodayKey(),
            seconds: unsynced,
            activity: activityLabel,
          })
          .then((updated) => setDailyProgress(updated))
          .catch(() => {});
        setLiveSessionSeconds(0);
      }
    };
  }, [currentStudent?.id, tab]);

  // Pomodoro wall-clock countdown (resilient to tab switching & parent re-renders)
  useEffect(() => {
    if (!timerRunning) return undefined;
    const syncRemaining = () => {
      const rem = Math.max(0, Math.ceil((timerEndAtRef.current - Date.now()) / 1000));
      setTimerSecondsLeft(rem);
      if (rem <= 0) {
        setTimerRunning(false);
        const { timerMode: mode, selectedStudyTopic: topic, studentId } = timerMetaRef.current;
        if (mode === 'focus' && studentId) {
          api
            .logDailyProgress({
              date: localTodayKey(),
              study_minutes: 0,
              focus_sessions: 1,
              summary: `25m Focus session (${topic})`,
            })
            .then((updated) => {
              setDailyProgress(updated);
              notify('Focus session complete — recorded in your daily progress!');
            })
            .catch(() => {});
        } else if (mode === 'focus') {
          notify('25m focus session complete! Great work.');
        } else {
          notify('5m break complete — ready to resume studying!');
        }
      }
    };
    syncRemaining();
    const id = setInterval(syncRemaining, 250);
    return () => clearInterval(id);
  }, [timerRunning, notify]);

  const handleToggleTimer = useCallback(() => {
    if (timerRunning) {
      const rem = Math.max(0, Math.ceil((timerEndAtRef.current - Date.now()) / 1000));
      setTimerSecondsLeft(rem);
      setTimerRunning(false);
    } else {
      const startSecs =
        timerSecondsLeft > 0 ? timerSecondsLeft : timerMode === 'focus' ? 25 * 60 : 5 * 60;
      setTimerSecondsLeft(startSecs);
      timerEndAtRef.current = Date.now() + startSecs * 1000;
      setTimerRunning(true);
    }
  }, [timerRunning, timerSecondsLeft, timerMode]);

  const handleSwitchTimerMode = useCallback((mode) => {
    setTimerRunning(false);
    setTimerMode(mode);
    const full = mode === 'focus' ? 25 * 60 : 5 * 60;
    timerEndAtRef.current = Date.now() + full * 1000;
    setTimerSecondsLeft(full);
  }, []);

  useEffect(() => {
    if (tab === 'progress' && currentStudent?.id) {
      api
        .getDailyProgress(localTodayKey())
        .then((data) => setDailyProgress(data))
        .catch(() => {});
    }
  }, [tab, currentStudent?.id]);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  useEffect(() => {
    loadCollabData();
  }, [loadCollabData]);

  useEffect(() => {
    loadActiveThread();
  }, [loadActiveThread]);

  useEffect(() => {
    const es = new EventSource('/api/events');
    es.addEventListener('students:updated', () => loadStudents());
    es.addEventListener('courses:updated', () => loadCourses());
    es.addEventListener('exchanges:updated', () => loadCollabData());
    es.addEventListener('threads:updated', (evt) => {
      loadCollabData();
      try {
        const parsed = JSON.parse(evt.data);
        if (!parsed.threadId || parsed.threadId === activeThreadId) {
          loadActiveThread();
        }
      } catch {
        loadActiveThread();
      }
    });
    return () => es.close();
  }, [loadStudents, loadCourses, loadCollabData, loadActiveThread, activeThreadId]);

  function requireSignedIn(action) {
    if (!currentStudent) {
      setAuthModalMode('login');
      notify('Please log in or sign up to continue.');
      return false;
    }
    action();
    return true;
  }

  async function handleLogin(payload) {
    const { token, student } = await api.login(payload);
    setAuthToken(token);
    setCurrentStudent(student);
    await loadStudents();
    notify(`Welcome back, ${student.name}!`);
    if (tab === 'account') setTab('study');
  }

  async function handleSignup(payload) {
    const { token, student } = await api.signup(payload);
    setAuthToken(token);
    setCurrentStudent(student);
    await loadStudents();
    notify(`Account created — welcome to SkillBridge, ${student.name}!`);
    if (tab === 'account') setTab('study');
  }

  async function handleResetPassword(payload) {
    const { token, student } = await api.resetPassword(payload);
    setAuthToken(token);
    setCurrentStudent(student);
    await loadStudents();
    notify(`Password updated — welcome back, ${student.name}!`);
    if (tab === 'account') setTab('study');
  }

  async function handleLogout() {
    try {
      await api.logout();
    } catch {
      // ignore
    }
    setAuthToken('');
    setCurrentStudent(null);
    setThreads([]);
    setActiveThreadId(null);
    setActiveThread(null);
    setExchanges([]);
    setStudyNotes([]);
    setQuizAttempts([]);
    setDailyProgress(null);
    notify('You have logged out.');
  }

  async function handleStartChat(targetStudent) {
    if (!currentStudent) {
      setAuthModalMode('login');
      return;
    }
    const thread = await api.createThread({
      student_b_id: targetStudent.id,
      topic: `Collaboration with ${targetStudent.name}`,
    });
    await loadCollabData();
    setActiveThreadId(thread.id);
    setTab('collab');
  }

  async function handleOpenAiMentor() {
    if (!currentStudent) {
      setAuthModalMode('login');
      notify('Log in or sign up to chat with the AI Mentor.');
      return;
    }
    const aiThread = threads.find((t) => t.partner?.is_ai);
    if (aiThread) setActiveThreadId(aiThread.id);
    setTab('collab');
  }

  async function handleAskAiPrompt(promptText, toastText) {
    if (!currentStudent) {
      setAuthModalMode('login');
      notify('Log in or sign up to ask the AI Mentor.');
      return;
    }
    const aiThread = threads.find((t) => t.partner?.is_ai);
    if (aiThread) {
      await api.sendMessage(aiThread.id, { body: promptText });
      await loadCollabData();
      setActiveThreadId(aiThread.id);
      await loadActiveThread();
      setTab('collab');
      if (toastText) notify(toastText);
    } else {
      setTab('collab');
    }
  }

  const pendingIncomingCount = currentStudent
    ? exchanges.filter((e) => e.recipient_id === currentStudent.id && e.status === 'pending').length
    : 0;

  const earnedCertificatesCount = certCourses.filter((c) => c.certified).length;

  return (
    <div>
      <header className="topbar">
        <div className="topbar-inner">
          <button className="brand" onClick={() => setTab('study')}>
            <span className="brand-mark">
              <Sparkles size={19} />
            </span>
            <span>
              <div className="brand-title">SkillBridge</div>
              <div className="brand-sub">Student Learning & Certification Hub</div>
            </span>
          </button>

          <nav className="nav-pills">
            <button
              className={`nav-pill ${tab === 'study' ? 'active' : ''}`}
              onClick={() => setTab('study')}
            >
              <BookOpen size={15} /> Study Hub
            </button>
            <button
              className={`nav-pill ${tab === 'courses' ? 'active' : ''}`}
              onClick={() => setTab('courses')}
            >
              <PlayCircle size={15} /> Courses
            </button>
            <button
              className={`nav-pill ${tab === 'certifications' ? 'active' : ''}`}
              onClick={() => setTab('certifications')}
            >
              <Award size={15} /> Certifications
            </button>
            <button
              className={`nav-pill ${tab === 'progress' ? 'active' : ''}`}
              onClick={() => setTab('progress')}
            >
              <Flame size={15} /> Progress
            </button>
            <button
              className={`nav-pill ${tab === 'profiles' ? 'active' : ''}`}
              onClick={() => setTab('profiles')}
            >
              <Users size={15} /> Student Profiles
            </button>
            <button
              className={`nav-pill ${tab === 'collab' ? 'active' : ''}`}
              onClick={() => setTab('collab')}
            >
              <MessageSquare size={15} /> Chat &amp; Collab
              {pendingIncomingCount > 0 && (
                <span className="nav-badge">{pendingIncomingCount}</span>
              )}
            </button>
          </nav>

          <div className="topbar-actions">
            {currentStudent ? (
              <>
                <button
                  className="streak-pill"
                  onClick={() => setTab('progress')}
                  title="View everyday progress & study streak"
                >
                  <Flame size={14} /> {dailyProgress?.currentStreak || 0}d streak
                </button>
                <button
                  className="student-switcher"
                  style={{ cursor: 'pointer' }}
                  onClick={() => setViewingStudentId(currentStudent.id)}
                  title="View or edit your profile"
                >
                  <Avatar name={currentStudent.name} color={currentStudent.avatar_color} size={26} />
                  <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--ink)' }}>
                    {currentStudent.name}
                  </span>
                </button>
                <button className="btn btn-secondary btn-sm" onClick={handleOpenAiMentor}>
                  <Bot size={14} /> AI Mentor
                </button>
                <button className="btn btn-ghost btn-sm" onClick={handleLogout} title="Log out">
                  <LogOut size={14} /> Log Out
                </button>
              </>
            ) : (
              <>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setAuthModalMode('login')}
                >
                  <LogIn size={14} /> Log In
                </button>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => setAuthModalMode('signup')}
                >
                  <UserPlus size={14} /> Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="page-shell">
        {tab !== 'collab' && tab !== 'account' && (
          <section className="hero-banner">
            <div>
              <div className="hero-kicker">
                <Sparkles size={13} /> Built For Active Student Learning
              </div>
              <h1 className="hero-heading">
                Learn, practice, track your streak, and earn certificates.
              </h1>
              <p className="hero-copy">
                Stay sharp with Study Hub cheat sheets, Pomodoro timer, and doubt notes, watch free
                YouTube programming courses, pass Certification exams for verifiable certificates, and
                collaborate live with peers & the AI Mentor.
              </p>
              <div className="hero-cta-row">
                <button className="btn btn-secondary" onClick={() => setTab('courses')}>
                  <PlayCircle size={15} /> Watch Courses
                </button>
                <button
                  className="btn"
                  style={{ background: '#EA580C', color: '#fff' }}
                  onClick={() => setTab('certifications')}
                >
                  Earn Certificates <ArrowRight size={15} />
                </button>
                {!currentStudent && authChecked && (
                  <button
                    className="btn"
                    style={{
                      background: 'rgba(255,255,255,0.16)',
                      color: '#fff',
                      borderColor: 'rgba(255,255,255,0.3)',
                    }}
                    onClick={() => setTab('account')}
                  >
                    <LogIn size={15} /> Login / Sign Up
                  </button>
                )}
              </div>
            </div>

            <div className="hero-stats">
              <div className="stat-tile">
                <div className="stat-value">{courses.length}</div>
                <div className="stat-label">Free Video Courses</div>
              </div>
              <div className="stat-tile">
                <div className="stat-value">{certCourses.length}</div>
                <div className="stat-label">Certification Tracks</div>
              </div>
              <div className="stat-tile">
                <div className="stat-value">{students.length}</div>
                <div className="stat-label">Student Profiles</div>
              </div>
              <div className="stat-tile">
                <div className="stat-value">{earnedCertificatesCount}</div>
                <div className="stat-label">Your Earned Certificates</div>
              </div>
            </div>
          </section>
        )}

        {tab === 'account' && (
          <AuthPanel
            initialMode="login"
            onLogin={handleLogin}
            onSignup={handleSignup}
            onResetPassword={handleResetPassword}
          />
        )}

        {tab === 'study' && (
          <StudyHubView
            currentStudent={currentStudent}
            studyResources={studyResources}
            codingProblems={codingProblems}
            notes={studyNotes}
            selectedTopic={selectedStudyTopic}
            onSelectTopic={setSelectedStudyTopic}
            timerState={{
              mode: timerMode,
              secondsLeft: timerSecondsLeft,
              running: timerRunning,
            }}
            onToggleTimer={handleToggleTimer}
            onSwitchTimerMode={handleSwitchTimerMode}
            requireSignedIn={requireSignedIn}
            onRunProblem={(problemId, payload) => api.runCodingProblem(problemId, payload)}
            onSubmitProblem={async (problemId, payload) => {
              const res = await api.submitCodingProblem(problemId, {
                ...payload,
                date: localTodayKey(),
              });
              await Promise.all([loadCodingProblems(), loadUserStudyData()]);
              if (res.allPassed) {
                notify(`All ${res.totalCount} test cases passed! Solution saved.`);
              } else {
                notify(`Submission saved (${res.passedCount}/${res.totalCount} tests passed).`);
              }
              return res;
            }}
            onCreateNote={async (payload) => {
              await api.createStudyNote({ ...payload, date: localTodayKey() });
              await loadUserStudyData();
              notify('Study note saved!');
            }}
            onToggleNoteStatus={async (id, status) => {
              await api.updateStudyNote(id, { status });
              await loadUserStudyData();
              notify(`Marked as ${status === 'mastered' ? 'Mastered' : 'To Review'}`);
            }}
            onDeleteNote={async (id) => {
              await api.deleteStudyNote(id);
              await loadUserStudyData();
              notify('Study note deleted');
            }}
            onAskAiAboutNote={(note) =>
              handleAskAiPrompt(
                `Explain ${note.topic}: ${note.title} — ${note.content}`,
                'Sent your study doubt to the AI Mentor!',
              )
            }
          />
        )}

        {tab === 'certifications' && (
          <CertificationsView
            courses={certCourses}
            currentStudent={currentStudent}
            filters={certFilters}
            setFilters={setCertFilters}
            requireSignedIn={requireSignedIn}
            onToggleModule={async (courseId, module_id, completed) => {
              await api.toggleCertModule(courseId, {
                module_id,
                completed,
                date: localTodayKey(),
              });
              await loadCertifications();
              await loadUserStudyData();
            }}
            onSubmitExam={async (courseId, answers) => {
              const res = await api.submitCertExam(courseId, {
                answers,
                date: localTodayKey(),
              });
              await loadCertifications();
              await loadUserStudyData();
              if (res.passed) {
                notify(`Congratulations! Earned certificate ${res.course.certificate_code}!`);
              } else {
                notify(`Exam score: ${res.score}/${res.total} (${res.percent}%).`);
              }
              return res;
            }}
            onVerifyCode={(code) => api.verifyCertificate(code)}
          />
        )}

        {tab === 'progress' && (
          <ProgressView
            currentStudent={currentStudent}
            progress={dailyProgress}
            liveSessionSeconds={liveSessionSeconds}
            onOpenAuth={() => setAuthModalMode('login')}
          />
        )}

        {tab === 'courses' && (
          <CoursesView
            courses={courses}
            filters={courseFilters}
            setFilters={setCourseFilters}
            requireSignedIn={requireSignedIn}
            onAskAiAboutCourse={(course) =>
              handleAskAiPrompt(
                `Build me a study plan for ${course.topic}`,
                `Created a ${course.topic} study plan in your AI Mentor room!`,
              )
            }
            onAddCourse={async (payload) => {
              await api.createCourse(payload);
              await loadCourses();
              notify('YouTube course added to catalog!');
            }}
          />
        )}

        {tab === 'profiles' && (
          <StudentProfilesView
            students={students}
            currentStudent={currentStudent}
            search={profileSearch}
            setSearch={setProfileSearch}
            onViewStudent={(id) => setViewingStudentId(id)}
            onStartChat={handleStartChat}
            onOpenRegister={() =>
              currentStudent ? setViewingStudentId(currentStudent.id) : setAuthModalMode('signup')
            }
          />
        )}

        {tab === 'collab' &&
          (currentStudent ? (
            <ChatCollabView
              currentStudent={currentStudent}
              students={students}
              threads={threads}
              activeThreadId={activeThreadId}
              setActiveThreadId={setActiveThreadId}
              activeThread={activeThread}
              exchanges={exchanges}
              onSendMessage={async (threadId, body, opts = {}) => {
                const res = await api.sendMessage(threadId, { body, ...opts });
                await loadActiveThread();
                await loadCollabData();
                if (res.addedTasks?.length > 0) {
                  notify(`Added ${res.addedTasks.length} study task(s) to your checklist!`);
                }
              }}
              onScheduleSession={async (threadId, when, mode) => {
                await api.sendMessage(threadId, {
                  body: `Proposed study session`,
                  kind: 'session_invite',
                  meta: { when, mode },
                });
                await loadActiveThread();
                await loadCollabData();
                notify('Session scheduled!');
              }}
              onUpdateNotes={async (threadId, shared_notes) => {
                await api.updateThread(threadId, { shared_notes });
                await loadActiveThread();
                notify('Shared notes saved');
              }}
              onAddTask={async (threadId, title) => {
                await api.addTask(threadId, { title });
                await loadActiveThread();
                await loadCollabData();
              }}
              onToggleTask={async (threadId, taskId, completed) => {
                await api.updateTask(threadId, taskId, { completed });
                await loadActiveThread();
                await loadCollabData();
              }}
              onDeleteTask={async (threadId, taskId) => {
                await api.deleteTask(threadId, taskId);
                await loadActiveThread();
                await loadCollabData();
              }}
              onAddResource={async (threadId, title, url) => {
                await api.addResource(threadId, { title, url });
                await loadActiveThread();
              }}
              onDeleteResource={async (threadId, resourceId) => {
                await api.deleteResource(threadId, resourceId);
                await loadActiveThread();
              }}
              onUpdateExchange={async (exchangeId, status) => {
                await api.updateExchange(exchangeId, { status });
                await loadCollabData();
                await loadActiveThread();
                await loadStudents();
                notify(`Exchange ${status}!`);
              }}
              onStartChat={handleStartChat}
              onViewStudent={(id) => setViewingStudentId(id)}
            />
          ) : (
            <AuthPanel
              initialMode="login"
              onLogin={handleLogin}
              onSignup={handleSignup}
              onResetPassword={handleResetPassword}
            />
          ))}
      </main>

      {viewingStudentId && (
        <StudentProfileModal
          studentId={viewingStudentId}
          currentStudent={currentStudent}
          fetchStudent={api.getStudent}
          onClose={() => setViewingStudentId(null)}
          onStartChat={handleStartChat}
          onProposeFromSkill={() => {}}
          onSaveProfile={async (id, payload) => {
            const updated = await api.updateStudent(id, payload);
            setCurrentStudent(updated);
            await loadStudents();
            notify('Profile updated!');
            return updated;
          }}
        />
      )}

      {authModalMode && (
        <AuthModal
          initialMode={authModalMode}
          onClose={() => setAuthModalMode(null)}
          onLogin={handleLogin}
          onSignup={handleSignup}
          onResetPassword={handleResetPassword}
        />
      )}

      {toast && (
        <div className="toast">
          <CheckCircle2 size={16} color="#34D399" /> {toast}
        </div>
      )}
    </div>
  );
}
