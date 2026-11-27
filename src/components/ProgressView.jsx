import React from 'react';
import { Flame, Trophy, Clock, Calendar, CheckCircle2, Sparkles, Radio } from 'lucide-react';

function localToday() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatDayShort(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function formatDuration(totalSeconds) {
  const secs = Math.max(0, Number(totalSeconds) || 0);
  const hrs = Math.floor(secs / 3600);
  const mins = Math.floor((secs % 3600) / 60);
  const remSecs = secs % 60;
  if (hrs > 0) return `${hrs}h ${mins}m`;
  if (mins > 0) return `${mins}m ${remSecs}s`;
  return `${remSecs}s`;
}

function heatLevelClass(seconds, active) {
  if (!active && seconds === 0) return '';
  if (seconds >= 45 * 60) return 'lvl-3';
  if (seconds >= 20 * 60) return 'lvl-2';
  return 'lvl-1';
}

export function ProgressView({ currentStudent, progress, liveSessionSeconds = 0, onOpenAuth }) {
  if (!currentStudent) {
    return (
      <div className="empty-state">
        <Flame size={40} color="var(--coral)" style={{ marginBottom: 10 }} />
        <h3 style={{ margin: '0 0 8px' }}>Automatic Everyday Progress & Streak</h3>
        <p className="card-desc" style={{ maxWidth: '50ch', margin: '0 auto 16px' }}>
          Log in or create a student account and SkillBridge will automatically track your active
          study time, quizzes, notes, and consecutive daily learning streak.
        </p>
        <button className="btn btn-primary" onClick={onOpenAuth}>
          Log In / Sign Up to Track Streak
        </button>
      </div>
    );
  }

  const stats = progress || {
    today: localToday(),
    studiedToday: false,
    todaySeconds: 0,
    currentStreak: 0,
    longestStreak: 0,
    activeDays: 0,
    totalSeconds: 0,
    totalMinutes: 0,
    totalQuizzes: 0,
    totalNotes: 0,
    totalFocusSessions: 0,
    calendar: [],
    logs: [],
  };

  const todayDisplaySeconds = (stats.todaySeconds || 0) + liveSessionSeconds;
  const totalDisplaySeconds = (stats.totalSeconds || 0) + liveSessionSeconds;

  return (
    <div>
      <div className="section-bar">
        <div>
          <h2 className="section-title">Everyday Progress & Study Streak</h2>
          <p className="section-subtitle">
            Automatically tracks how much time you spend studying across Study Hub, YouTube Courses,
            and AI Mentor & Peer Collab.
          </p>
        </div>
        <span className="badge badge-emerald">
          <Radio size={13} /> Auto-Tracking Active · Today: {formatDuration(todayDisplaySeconds)}
        </span>
      </div>

      {/* STREAK STATS BANNER */}
      <div className="streak-banner">
        <div className="streak-stat">
          <div className="streak-stat-val">
            <Flame size={24} color="#EA580C" /> {stats.currentStreak} day
            {stats.currentStreak === 1 ? '' : 's'}
          </div>
          <div className="streak-stat-lbl">Current Streak</div>
        </div>
        <div className="streak-stat">
          <div className="streak-stat-val">
            <Trophy size={22} color="#D97706" /> {stats.longestStreak} day
            {stats.longestStreak === 1 ? '' : 's'}
          </div>
          <div className="streak-stat-lbl">Longest Streak</div>
        </div>
        <div className="streak-stat">
          <div className="streak-stat-val">
            <Clock size={22} color="#4338CA" /> {formatDuration(totalDisplaySeconds)}
          </div>
          <div className="streak-stat-lbl">Total Tracked Study Time</div>
        </div>
        <div className="streak-stat">
          <div className="streak-stat-val">
            <Calendar size={22} color="#059669" /> {stats.activeDays} day
            {stats.activeDays === 1 ? '' : 's'}
          </div>
          <div className="streak-stat-lbl">Active Study Days</div>
        </div>
      </div>

      <div className="study-grid">
        {/* LEFT: 28-DAY HEATMAP + AUTOMATIC TRACKING INFO */}
        <section className="study-panel">
          <h3 style={{ margin: '0 0 4px', fontSize: '1.08rem', fontWeight: 800 }}>
            Last 28 Days Activity
          </h3>
          <p className="section-subtitle">
            Every day lights up automatically as you spend time studying on the website.
          </p>

          <div className="heatmap-grid">
            {stats.calendar.map((day) => {
              const daySecs =
                day.date === stats.today
                  ? (day.study_seconds || 0) + liveSessionSeconds
                  : day.study_seconds || 0;
              const lvl = heatLevelClass(daySecs, day.active || daySecs > 0);
              const isToday = day.date === stats.today;
              return (
                <div
                  key={day.date}
                  className={`heatmap-cell ${lvl} ${isToday ? 'is-today' : ''}`}
                  title={`${day.date}: ${formatDuration(daySecs)}, ${day.quizzes_completed} quizzes, ${day.notes_added} notes${day.summary ? ` — ${day.summary}` : ''}`}
                >
                  <div>{formatDayShort(day.date)}</div>
                  <div style={{ fontSize: '0.7rem', marginTop: 2 }}>
                    {daySecs > 0 ? formatDuration(daySecs) : '—'}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="swap-callout" style={{ marginTop: 18 }}>
            <div style={{ fontWeight: 700, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
              <CheckCircle2 size={15} color="var(--emerald)" /> How Automatic Tracking Works
            </div>
            <div>
              Your active time on the site is synced every 15 seconds while this tab is open, and
              completing quizzes, saving study notes, or finishing focus timers automatically updates
              today&apos;s log and streak.
            </div>
          </div>
        </section>

        {/* RIGHT: EVERYDAY LOG HISTORY */}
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
                Everyday Progress Log
              </h3>
              <p className="section-subtitle" style={{ marginTop: 2 }}>
                Automatically recorded time, quizzes, notes, and focus sessions.
              </p>
            </div>
            <span className="badge badge-indigo">
              <Sparkles size={12} /> {stats.totalQuizzes} quizzes · {stats.totalNotes} notes
            </span>
          </div>

          {stats.logs.length === 0 && liveSessionSeconds === 0 ? (
            <div className="empty-state" style={{ padding: 28 }}>
              <p style={{ margin: 0 }}>
                Auto-tracking just started — your first 15-second checkpoint will appear here
                momentarily!
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {stats.logs.map((log) => {
                const secs =
                  log.activity_date === stats.today
                    ? (log.study_seconds || 0) + liveSessionSeconds
                    : log.study_seconds || 0;
                return (
                  <div key={log.id} className="exchange-mini" style={{ margin: 0 }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 8,
                      }}
                    >
                      <strong>
                        {formatDayShort(log.activity_date)} ({log.activity_date})
                      </strong>
                      <span className="badge badge-emerald">{formatDuration(secs)}</span>
                    </div>
                    <div className="meta-strip" style={{ marginTop: 6 }}>
                      <span className="meta-item">Quizzes: {log.quizzes_completed}</span>
                      <span className="meta-item">Notes: {log.notes_added}</span>
                      <span className="meta-item">Focus timers: {log.focus_sessions}</span>
                    </div>
                    {log.summary && (
                      <p className="card-desc" style={{ margin: '6px 0 0' }}>
                        {log.summary}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
