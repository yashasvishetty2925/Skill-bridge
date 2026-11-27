import React, { useState, useEffect } from 'react';
import {
  Timer,
  Play,
  Pause,
  RotateCcw,
  BookMarked,
  CheckCircle2,
  Plus,
  Trash2,
  Bot,
  Sparkles,
  Code2,
  Terminal,
} from 'lucide-react';
import { CodingModal } from './CodingModal.jsx';

const TOPICS = ['DSA', 'Java', 'Python', 'C', 'C++', 'JavaScript'];

export function StudyHubView({
  currentStudent,
  studyResources,
  codingProblems = [],
  notes,
  onCreateNote,
  onToggleNoteStatus,
  onDeleteNote,
  onAskAiAboutNote,
  onFocusComplete,
  onRunProblem,
  onSubmitProblem,
  requireSignedIn,
}) {
  const [selectedTopic, setSelectedTopic] = useState('DSA');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [problemSearch, setProblemSearch] = useState('');
  const [activeProblemId, setActiveProblemId] = useState(null);

  // Pomodoro Focus Timer (25m Study / 5m Break)
  const [timerMode, setTimerMode] = useState('focus'); // 'focus' | 'break'
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  // Notes form
  const [noteForm, setNoteForm] = useState({ topic: 'DSA', title: '', content: '' });
  const [savingNote, setSavingNote] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (timerMode === 'focus' && currentStudent && onFocusComplete) {
            onFocusComplete(selectedTopic);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, timerMode, currentStudent, onFocusComplete, selectedTopic]);

  function switchTimerMode(mode) {
    setRunning(false);
    setTimerMode(mode);
    setSecondsLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
  }

  function formatClock(totalSec) {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  const cheatSheet = (studyResources?.cheatSheets || []).find((c) => c.topic === selectedTopic);

  async function handleSaveNote(e) {
    e.preventDefault();
    if (!requireSignedIn(() => {})) return;
    setSavingNote(true);
    try {
      await onCreateNote(noteForm);
      setNoteForm({ ...noteForm, title: '', content: '' });
    } finally {
      setSavingNote(false);
    }
  }

  const filteredNotes = notes.filter((n) => n.topic === selectedTopic);
  const topicProblems = codingProblems.filter((p) => p.topic === selectedTopic);
  const solvedInTopic = topicProblems.filter((p) => p.solved).length;
  const visibleProblems = topicProblems.filter((p) => {
    if (difficultyFilter !== 'All' && p.difficulty !== difficultyFilter) return false;
    if (
      problemSearch.trim() &&
      !`${p.title} ${p.description}`.toLowerCase().includes(problemSearch.trim().toLowerCase())
    ) {
      return false;
    }
    return true;
  });
  const activeProblem = codingProblems.find((p) => p.id === activeProblemId) || null;

  return (
    <div>
      <div className="section-bar">
        <div>
          <h2 className="section-title">Study Hub — Coding Practice, Cheat Sheets &amp; Notes</h2>
          <p className="section-subtitle">
            Solve hands-on coding problems in our live code runner, revise syntax cheat sheets,
            and capture personal study notes &amp; doubts.
          </p>
        </div>
      </div>

      {/* FOCUS TIMER */}
      <div className="focus-timer-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            className="badge badge-indigo"
            style={{ padding: '7px 11px', fontSize: '0.8rem' }}
          >
            <Timer size={15} /> {timerMode === 'focus' ? 'Study Focus Session' : 'Short Break'}
          </span>
          <span className="timer-clock">{formatClock(secondsLeft)}</span>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            className={`btn btn-sm ${timerMode === 'focus' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => switchTimerMode('focus')}
          >
            25m Focus
          </button>
          <button
            className={`btn btn-sm ${timerMode === 'break' ? 'btn-emerald' : 'btn-secondary'}`}
            onClick={() => switchTimerMode('break')}
          >
            5m Break
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => setRunning((r) => !r)}>
            {running ? <Pause size={14} /> : <Play size={14} />}{' '}
            {running ? 'Pause' : 'Start Timer'}
          </button>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => switchTimerMode(timerMode)}
            title="Reset timer"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* TOPIC SELECTOR */}
      <div className="category-chips">
        {TOPICS.map((t) => {
          const tProblems = codingProblems.filter((p) => p.topic === t);
          const tSolved = tProblems.filter((p) => p.solved).length;
          return (
            <button
              key={t}
              className={`chip ${selectedTopic === t ? 'active' : ''}`}
              onClick={() => {
                setSelectedTopic(t);
                setNoteForm((f) => ({ ...f, topic: t }));
              }}
            >
              {t}
              {tProblems.length > 0 && (
                <span style={{ opacity: 0.78, marginLeft: 5, fontSize: '0.74rem' }}>
                  ({tSolved}/{tProblems.length})
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* CODING PRACTICE PROBLEMS */}
      <section className="study-panel coding-problems-panel">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span className="badge badge-indigo">
                <Code2 size={13} /> {selectedTopic} Coding Practice
              </span>
              <span className="badge badge-emerald">
                {solvedInTopic}/{topicProblems.length} Solved
              </span>
            </div>
            <p className="section-subtitle" style={{ margin: 0 }}>
              {selectedTopic === 'DSA'
                ? 'Solve core Data Structures & Algorithms problems in Python, JavaScript, Java, C++, or C.'
                : `Write, compile, and run ${selectedTopic} programs against automated test cases right in the browser.`}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <input
              type="search"
              placeholder={`Search ${selectedTopic} problems...`}
              value={problemSearch}
              onChange={(e) => setProblemSearch(e.target.value)}
              style={{
                border: '1px solid var(--border)',
                borderRadius: 9,
                padding: '6px 10px',
                fontSize: '0.84rem',
                background: 'var(--bg)',
                minWidth: 190,
              }}
            />
            {['All', 'Easy', 'Medium', 'Hard'].map((diff) => (
              <button
                key={diff}
                type="button"
                className={`btn btn-sm ${difficultyFilter === diff ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setDifficultyFilter(diff)}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>

        <div className="coding-problem-grid">
          {visibleProblems.map((prob, idx) => (
            <div
              key={prob.id}
              className={`coding-problem-card ${prob.solved ? 'solved' : ''}`}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    marginBottom: 8,
                  }}
                >
                  <span
                    className={`badge ${
                      prob.difficulty === 'Easy'
                        ? 'badge-emerald'
                        : prob.difficulty === 'Hard'
                          ? 'badge-coral'
                          : 'badge-amber'
                    }`}
                  >
                    #{topicProblems.indexOf(prob) + 1} · {prob.difficulty}
                  </span>
                  {prob.solved ? (
                    <span className="badge badge-emerald">
                      <CheckCircle2 size={12} /> Solved
                    </span>
                  ) : (
                    <span className="badge" style={{ background: 'var(--bg-subtle)', color: 'var(--ink-muted)' }}>
                      {prob.testCount} Tests
                    </span>
                  )}
                </div>
                <h3 style={{ margin: '0 0 6px', fontSize: '1rem', fontWeight: 800 }}>
                  {prob.title}
                </h3>
                <p className="card-desc" style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.45 }}>
                  {prob.description.slice(0, 118)}
                  {prob.description.length > 118 ? '...' : ''}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingTop: 6 }}>
                <span style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                  {prob.languages.length > 1
                    ? `${prob.languages.length} Languages`
                    : prob.languages[0]}
                </span>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setActiveProblemId(prob.id)}
                >
                  <Terminal size={14} /> {prob.solved ? 'Review / Solve' : 'Solve Problem'}
                </button>
              </div>
            </div>
          ))}
        </div>
        {visibleProblems.length === 0 && (
          <div className="empty-state" style={{ padding: 20, marginTop: 12 }}>
            <p style={{ margin: '0 0 8px' }}>
              No {selectedTopic} problems match your filter.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setDifficultyFilter('All');
                setProblemSearch('');
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      <div className="study-grid">
        {/* LEFT COLUMN: TOPIC CHEAT SHEET */}
        <section className="study-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <span className="badge badge-indigo">
              <BookMarked size={13} /> {selectedTopic} Cheat Sheet
            </span>
          </div>
          {cheatSheet ? (
            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: '1.1rem', fontWeight: 800 }}>
                {cheatSheet.title}
              </h3>
              <p className="card-desc" style={{ marginBottom: 14 }}>
                {cheatSheet.summary}
              </p>
              {cheatSheet.items.map((item) => (
                <div key={item.label} className="cheat-row">
                  <strong>{item.label}</strong>
                  <span>{item.detail}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="card-desc">Select a topic to view its cheat sheet.</p>
          )}
        </section>

        {/* RIGHT COLUMN: PERSONAL STUDY NOTES & DOUBTS */}
        <section className="study-panel">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 12,
            }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 800 }}>
                My Study Notes & Doubts
              </h3>
              <p className="section-subtitle" style={{ marginTop: 2 }}>
                Save takeaways or doubts while learning {selectedTopic}.
              </p>
            </div>
            <span className="badge badge-indigo">
              <Sparkles size={12} /> {filteredNotes.length} notes
            </span>
          </div>

          <form onSubmit={handleSaveNote} style={{ marginBottom: 16 }}>
            <div className="form-grid">
              <div className="form-field">
                <label>Topic</label>
                <select
                  value={noteForm.topic}
                  onChange={(e) => setNoteForm({ ...noteForm, topic: e.target.value })}
                >
                  {TOPICS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label>Title / Concept *</label>
                <input
                  required
                  placeholder="e.g. Binary Search edge cases"
                  value={noteForm.title}
                  onChange={(e) => setNoteForm({ ...noteForm, title: e.target.value })}
                />
              </div>
            </div>
            <div className="form-field">
              <label>Key Takeaways or Doubt *</label>
              <textarea
                required
                rows={2}
                placeholder="Write a summary, formula, or question you want to review..."
                value={noteForm.content}
                onChange={(e) => setNoteForm({ ...noteForm, content: e.target.value })}
              />
            </div>
            <button type="submit" className="btn btn-primary btn-sm" disabled={savingNote}>
              <Plus size={14} /> {savingNote ? 'Saving...' : 'Save Study Note'}
            </button>
          </form>

          {!currentStudent ? (
            <div className="swap-callout">
              Log in or sign up to save your own study notes and track what you have mastered!
            </div>
          ) : filteredNotes.length === 0 ? (
            <div className="empty-state" style={{ padding: 24 }}>
              <p style={{ margin: 0 }}>
                No saved notes for <strong>{selectedTopic}</strong> yet — add one above!
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {filteredNotes.map((note) => (
                <div key={note.id} className="exchange-mini" style={{ margin: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <strong>{note.title}</strong>
                    <span
                      className={`badge ${
                        note.status === 'mastered' ? 'badge-emerald' : 'badge-amber'
                      }`}
                    >
                      {note.status === 'mastered' ? 'Mastered' : 'To Review'}
                    </span>
                  </div>
                  <p className="card-desc" style={{ margin: '6px 0 10px' }}>
                    {note.content}
                  </p>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() =>
                        onToggleNoteStatus(
                          note.id,
                          note.status === 'mastered' ? 'review' : 'mastered',
                        )
                      }
                    >
                      <CheckCircle2 size={13} />{' '}
                      {note.status === 'mastered' ? 'Mark To Review' : 'Mark Mastered'}
                    </button>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => onAskAiAboutNote(note)}
                    >
                      <Bot size={13} /> Ask AI Mentor
                    </button>
                    <button
                      className="btn btn-danger-soft btn-sm"
                      onClick={() => onDeleteNote(note.id)}
                      title="Delete note"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {activeProblem && (
        <CodingModal
          problem={activeProblem}
          currentStudent={currentStudent}
          requireSignedIn={requireSignedIn}
          onRun={onRunProblem}
          onSubmit={onSubmitProblem}
          onClose={() => setActiveProblemId(null)}
        />
      )}
    </div>
  );
}
