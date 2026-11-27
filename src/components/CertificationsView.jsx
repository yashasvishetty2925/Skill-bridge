import React, { useState } from 'react';
import {
  Award,
  CheckSquare,
  Square,
  Search,
  Clock,
  ShieldCheck,
  Printer,
  Download,
  ExternalLink,
  PlayCircle,
  Lock,
  Sparkles,
  X,
} from 'lucide-react';
import { Modal } from './Modals.jsx';

const CERT_TOPICS = ['All', 'DSA', 'Java', 'Python', 'C', 'C++', 'JavaScript', 'Earned'];

function topicBadgeClass(topic) {
  switch (topic) {
    case 'DSA':
      return 'badge-indigo';
    case 'Java':
      return 'badge-coral';
    case 'Python':
      return 'badge-emerald';
    case 'JavaScript':
      return 'badge-amber';
    default:
      return 'badge-neutral';
  }
}

function downloadCertificatePng(cert) {
  const canvas = document.createElement('canvas');
  canvas.width = 1400;
  canvas.height = 960;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background
  ctx.fillStyle = '#fffdf8';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Double border
  ctx.strokeStyle = '#4338ca';
  ctx.lineWidth = 14;
  ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 3;
  ctx.strokeRect(56, 56, canvas.width - 112, canvas.height - 112);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#4338ca';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('SKILLBRIDGE ACADEMY · CERTIFICATE OF COMPLETION', 700, 145);

  ctx.fillStyle = '#52525b';
  ctx.font = '24px sans-serif';
  ctx.fillText('THIS CERTIFIES THAT', 700, 230);

  ctx.fillStyle = '#18181b';
  ctx.font = 'bold 64px Georgia, serif';
  ctx.fillText(cert.studentName, 700, 320);

  ctx.fillStyle = '#52525b';
  ctx.font = '24px sans-serif';
  ctx.fillText('has successfully completed all modules and passed the final assessment for', 700, 395);

  ctx.fillStyle = '#312e81';
  ctx.font = 'bold 42px sans-serif';
  ctx.fillText(cert.courseTitle, 700, 475);

  ctx.fillStyle = '#059669';
  ctx.font = 'bold 26px sans-serif';
  const scoreText =
    cert.score !== null && cert.total
      ? `Topic: ${cert.topic}  ·  Final Score: ${cert.score}/${cert.total} (${Math.round(
          (cert.score / cert.total) * 100,
        )}%)`
      : `Topic: ${cert.topic}`;
  ctx.fillText(scoreText, 700, 545);

  ctx.strokeStyle = '#e5e0d5';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(180, 670);
  ctx.lineTo(1220, 670);
  ctx.stroke();

  ctx.fillStyle = '#3f3f46';
  ctx.font = '22px sans-serif';
  const issuedStr = cert.completedAt
    ? new Date(cert.completedAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';
  ctx.fillText(`Issued: ${issuedStr}`, 360, 740);
  ctx.fillText(`Certificate ID: ${cert.certificateCode}`, 1010, 740);

  ctx.fillStyle = '#71717a';
  ctx.font = '18px sans-serif';
  ctx.fillText('Verified on SkillBridge Certification Portal', 700, 835);

  const link = document.createElement('a');
  link.download = `${cert.certificateCode}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export function CertificationsView({
  courses,
  currentStudent,
  filters,
  setFilters,
  onToggleModule,
  onSubmitExam,
  onVerifyCode,
  requireSignedIn,
}) {
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [examAnswers, setExamAnswers] = useState({});
  const [examResult, setExamResult] = useState(null);
  const [submittingExam, setSubmittingExam] = useState(false);

  const [viewingCert, setViewingCert] = useState(null);
  const [verifyInput, setVerifyInput] = useState('');
  const [verifyResult, setVerifyResult] = useState(null);
  const [verifyError, setVerifyError] = useState('');

  const activeCourse = courses.find((c) => c.id === selectedCourseId) || null;

  const visibleCourses = courses.filter((c) => {
    if (filters.topic === 'Earned') return c.certified;
    if (filters.topic && filters.topic !== 'All') {
      return c.topic.toLowerCase() === filters.topic.toLowerCase();
    }
    return true;
  });

  async function handleOpenCourse(course) {
    setSelectedCourseId(course.id);
    setExamAnswers({});
    setExamResult(null);
  }

  async function handleExamSubmit(e) {
    e.preventDefault();
    if (!activeCourse) return;
    if (!requireSignedIn(() => {})) return;
    setSubmittingExam(true);
    try {
      const res = await onSubmitExam(activeCourse.id, examAnswers);
      setExamResult(res);
      if (res.passed && res.course?.certificate_code) {
        setViewingCert({
          studentName: currentStudent.name,
          university: currentStudent.university,
          major: currentStudent.major,
          courseTitle: res.course.title,
          topic: res.course.topic,
          score: res.score,
          total: res.total,
          completedAt: res.course.completed_at,
          certificateCode: res.course.certificate_code,
        });
      }
    } finally {
      setSubmittingExam(false);
    }
  }

  async function handleVerify(e) {
    e.preventDefault();
    if (!verifyInput.trim()) return;
    setVerifyError('');
    setVerifyResult(null);
    try {
      const data = await onVerifyCode(verifyInput.trim());
      setVerifyResult(data);
    } catch (err) {
      setVerifyError(err.message);
    }
  }

  const earnedCount = courses.filter((c) => c.certified).length;

  return (
    <div>
      <div className="section-bar">
        <div>
          <h2 className="section-title">Certification Courses & Verified Certificates</h2>
          <p className="section-subtitle">
            Complete all modules in a track and pass the final assessment (75%+) to earn an
            official, downloadable Certificate of Completion.
          </p>
        </div>
        <span className="badge badge-indigo" style={{ padding: '7px 12px', fontSize: '0.82rem' }}>
          <Award size={15} /> {earnedCount} / {courses.length} Certificates Earned
        </span>
      </div>

      {/* VERIFY CERTIFICATE LOOKUP */}
      <form className="filter-toolbar" onSubmit={handleVerify}>
        <div className="search-box">
          <ShieldCheck size={16} color="var(--emerald)" />
          <input
            placeholder="Verify a Certificate ID (e.g. SB-JAVA-2026-...)"
            value={verifyInput}
            onChange={(e) => setVerifyInput(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-secondary btn-sm">
          Verify Certificate
        </button>
      </form>

      {verifyError && (
        <div className="swap-callout" style={{ marginBottom: 16, color: 'var(--rose)' }}>
          {verifyError}
        </div>
      )}
      {verifyResult && (
        <div
          className="swap-callout"
          style={{
            marginBottom: 16,
            background: 'var(--emerald-soft)',
            borderColor: 'var(--emerald)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong style={{ color: '#065f46' }}>
                Verified Certificate: {verifyResult.certificate_code}
              </strong>
              <div style={{ marginTop: 4 }}>
                Awarded to <strong>{verifyResult.student_name}</strong> ({verifyResult.major}) for{' '}
                <strong>{verifyResult.course_title}</strong> · Score:{' '}
                {verifyResult.assessment_score}/{verifyResult.assessment_total}
              </div>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => setVerifyResult(null)}>
              <X size={15} />
            </button>
          </div>
        </div>
      )}

      <div className="category-chips">
        {CERT_TOPICS.map((t) => (
          <button
            key={t}
            className={`chip ${filters.topic === t ? 'active' : ''}`}
            onClick={() => setFilters({ ...filters, topic: t })}
          >
            {t === 'Earned' ? `My Certificates (${earnedCount})` : t}
          </button>
        ))}
      </div>

      <div className="filter-toolbar">
        <div className="search-box">
          <Search size={16} color="#71717a" />
          <input
            placeholder="Search certification courses (DSA, Java, Python, C, C++, JavaScript)..."
            value={filters.q}
            onChange={(e) => setFilters({ ...filters, q: e.target.value })}
          />
        </div>
      </div>

      {visibleCourses.length === 0 ? (
        <div className="empty-state">
          <p style={{ margin: '0 0 10px', fontWeight: 600 }}>
            {filters.topic === 'Earned'
              ? 'You have not earned a certificate yet — complete a course track to earn your first!'
              : 'No matching certification courses found.'}
          </p>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setFilters({ topic: 'All', q: '' })}
          >
            Show All Tracks
          </button>
        </div>
      ) : (
        <div className="cards-grid">
          {visibleCourses.map((course) => (
            <article key={course.id} className="card">
              <div className="card-top">
                <span className={`badge ${topicBadgeClass(course.topic)}`}>{course.topic}</span>
                {course.certified ? (
                  <span className="badge badge-emerald">
                    <Award size={13} /> Certified
                  </span>
                ) : course.progress_percent > 0 ? (
                  <span className="badge badge-amber">{course.progress_percent}% Complete</span>
                ) : (
                  <span className="badge badge-neutral">{course.level}</span>
                )}
              </div>

              <div>
                <h3 className="card-title">{course.title}</h3>
                <p className="card-desc" style={{ marginTop: 6 }}>
                  {course.description}
                </p>
              </div>

              <div className="meta-strip">
                <span className="meta-item">
                  <Clock size={13} /> {course.duration}
                </span>
                <span className="meta-item">Pass: {course.passing_score}%</span>
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    color: 'var(--ink-muted)',
                    marginBottom: 5,
                  }}
                >
                  <span>Module Progress</span>
                  <span>
                    {course.completed_modules.length}/{course.modules.length} done
                  </span>
                </div>
                <div className="cert-progress-track">
                  <div
                    className="cert-progress-fill"
                    style={{ width: `${course.progress_percent}%` }}
                  />
                </div>
              </div>

              <div className="author-row" style={{ flexWrap: 'wrap' }}>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleOpenCourse(course)}
                >
                  <Sparkles size={14} />{' '}
                  {course.certified
                    ? 'Review Course'
                    : course.progress_percent > 0
                      ? 'Continue Track'
                      : 'Start Certification'}
                </button>
                {course.certified && (
                  <button
                    className="btn btn-emerald btn-sm"
                    onClick={() =>
                      setViewingCert({
                        studentName: currentStudent.name,
                        university: currentStudent.university,
                        major: currentStudent.major,
                        courseTitle: course.title,
                        topic: course.topic,
                        score: course.assessment_score,
                        total: course.assessment_total,
                        completedAt: course.completed_at,
                        certificateCode: course.certificate_code,
                      })
                    }
                  >
                    <Award size={14} /> View Certificate
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* COURSE MODULES + FINAL EXAM MODAL */}
      {activeCourse && (
        <Modal title={activeCourse.title} onClose={() => setSelectedCourseId(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className={`badge ${topicBadgeClass(activeCourse.topic)}`}>
                {activeCourse.topic} · {activeCourse.duration}
              </span>
              {activeCourse.youtube_url && (
                <a
                  href={activeCourse.youtube_url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <PlayCircle size={14} /> Video Course <ExternalLink size={12} />
                </a>
              )}
            </div>

            <div>
              <div className="collab-block-title">
                <span>1. Complete Course Modules</span>
                <span>
                  {activeCourse.completed_modules.length}/{activeCourse.modules.length}
                </span>
              </div>
              {activeCourse.modules.map((mod) => {
                const done = activeCourse.completed_modules.includes(mod.id);
                return (
                  <div key={mod.id} className={`task-item ${done ? 'done' : ''}`}>
                    <button
                      type="button"
                      onClick={() => {
                        if (!requireSignedIn(() => {})) return;
                        onToggleModule(activeCourse.id, mod.id, !done);
                      }}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        padding: 0,
                        cursor: 'pointer',
                        color: done ? 'var(--emerald)' : 'var(--ink-muted)',
                        marginTop: 2,
                      }}
                    >
                      {done ? <CheckSquare size={17} /> : <Square size={17} />}
                    </button>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700 }}>{mod.title}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: 2 }}>
                        {mod.duration} · {mod.summary}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ paddingTop: 8, borderTop: '1px solid var(--border)' }}>
              <div className="collab-block-title">
                <span>
                  2. Final Certification Exam ({activeCourse.exam_questions.length} Questions · Pass:{' '}
                  {activeCourse.passing_score}%)
                </span>
                {activeCourse.all_modules_done && (
                  <span>
                    Answered: {Object.keys(examAnswers).length}/{activeCourse.exam_questions.length}
                  </span>
                )}
              </div>

              {!activeCourse.all_modules_done ? (
                <div className="swap-callout" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Lock size={15} color="var(--ink-muted)" />
                  Check off all {activeCourse.modules.length} modules above to unlock the{' '}
                  {activeCourse.exam_questions.length}-question final exam and earn your certificate.
                </div>
              ) : (
                <form onSubmit={handleExamSubmit}>
                  <div style={{ maxHeight: 380, overflowY: 'auto', paddingRight: 6, marginBottom: 12 }}>
                    {activeCourse.exam_questions.map((q, qIdx) => (
                    <div key={q.id} style={{ marginBottom: 14 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 6 }}>
                        {qIdx + 1}. {q.question}
                      </div>
                      {q.options.map((opt, oIdx) => (
                        <label
                          key={oIdx}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            padding: '6px 10px',
                            borderRadius: 8,
                            border: '1px solid var(--border)',
                            background:
                              examAnswers[q.id] === oIdx ? 'var(--accent-soft)' : 'var(--bg)',
                            marginBottom: 5,
                            fontSize: '0.84rem',
                            cursor: 'pointer',
                          }}
                        >
                          <input
                            type="radio"
                            name={q.id}
                            required
                            checked={examAnswers[q.id] === oIdx}
                            onChange={() => setExamAnswers({ ...examAnswers, [q.id]: oIdx })}
                          />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>
                  ))}
                  </div>

                  {examResult && !examResult.passed && (
                    <div
                      className="swap-callout"
                      style={{ background: 'var(--rose-soft)', color: 'var(--rose)', marginBottom: 10 }}
                    >
                      Score: {examResult.score}/{examResult.total} ({examResult.percent}%). You need{' '}
                      {examResult.passing_score}% to earn the certificate — review and try again!
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                    {activeCourse.certified && (
                      <button
                        type="button"
                        className="btn btn-emerald"
                        onClick={() => {
                          setSelectedCourseId(null);
                          setViewingCert({
                            studentName: currentStudent.name,
                            university: currentStudent.university,
                            major: currentStudent.major,
                            courseTitle: activeCourse.title,
                            topic: activeCourse.topic,
                            score: activeCourse.assessment_score,
                            total: activeCourse.assessment_total,
                            completedAt: activeCourse.completed_at,
                            certificateCode: activeCourse.certificate_code,
                          });
                        }}
                      >
                        <Award size={15} /> View My Certificate
                      </button>
                    )}
                    <button type="submit" className="btn btn-primary" disabled={submittingExam}>
                      {submittingExam
                        ? 'Grading Exam...'
                        : activeCourse.certified
                          ? 'Retake Exam'
                          : 'Submit Exam & Claim Certificate'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Modal>
      )}

      {/* PRINTABLE / DOWNLOADABLE CERTIFICATE MODAL */}
      {viewingCert && (
        <div className="modal-backdrop" onClick={() => setViewingCert(null)}>
          <div
            className="video-modal-panel cert-printable"
            style={{ maxWidth: 780 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cert-sheet">
              <div className="cert-seal">
                <Award size={32} />
              </div>
              <div
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--accent)',
                }}
              >
                SkillBridge Academy · Certificate of Completion
              </div>
              <p style={{ margin: '14px 0 2px', fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                This certifies that
              </p>
              <div className="cert-recipient">{viewingCert.studentName}</div>
              {viewingCert.major && (
                <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginBottom: 10 }}>
                  {viewingCert.major} · {viewingCert.university}
                </div>
              )}
              <p style={{ margin: '8px 0 6px', fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                has successfully completed all course modules and passed the final assessment for
              </p>
              <h3 style={{ margin: '4px 0 8px', fontSize: '1.35rem', color: '#312e81' }}>
                {viewingCert.courseTitle}
              </h3>
              {viewingCert.score !== null && viewingCert.total && (
                <span className="badge badge-emerald">
                  Topic: {viewingCert.topic} · Score: {viewingCert.score}/{viewingCert.total} (
                  {Math.round((viewingCert.score / viewingCert.total) * 100)}%)
                </span>
              )}

              <div className="cert-meta-row">
                <span>
                  <strong>Issued:</strong>{' '}
                  {viewingCert.completedAt
                    ? new Date(viewingCert.completedAt).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })
                    : 'Today'}
                </span>
                <span>
                  <strong>Certificate ID:</strong> <code>{viewingCert.certificateCode}</code>
                </span>
              </div>
            </div>

            <div
              className="no-print"
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: 10,
                marginTop: 16,
                flexWrap: 'wrap',
              }}
            >
              <button className="btn btn-secondary btn-sm" onClick={() => setViewingCert(null)}>
                Close
              </button>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => window.print()}
              >
                <Printer size={14} /> Print / Save PDF
              </button>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => downloadCertificatePng(viewingCert)}
              >
                <Download size={14} /> Download PNG Certificate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
