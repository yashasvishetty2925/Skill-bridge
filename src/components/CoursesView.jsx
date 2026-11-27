import React, { useState, useEffect } from 'react';
import {
  Play,
  PlayCircle,
  ExternalLink,
  Search,
  Plus,
  Clock,
  Youtube,
  X,
  Bot,
} from 'lucide-react';
import { Modal } from './Modals.jsx';

const COURSE_TOPICS = ['All', 'DSA', 'Java', 'Python', 'C', 'C++', 'JavaScript'];

function buildEmbedSrc(rawEmbedUrl) {
  if (!rawEmbedUrl) return '';
  const sep = rawEmbedUrl.includes('?') ? '&' : '?';
  return `${rawEmbedUrl}${sep}autoplay=1&rel=0&playsinline=1`;
}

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

export function CoursesView({
  courses,
  filters,
  setFilters,
  onAddCourse,
  onAskAiAboutCourse,
  requireSignedIn,
}) {
  const [activeCourse, setActiveCourse] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [form, setForm] = useState({
    topic: 'Java',
    title: '',
    channel: '',
    level: 'Beginner to Intermediate',
    duration: 'Full Course',
    youtube_url: '',
    description: '',
    topics_covered: '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!activeCourse) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCourse(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCourse]);

  async function handleCreate(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await onAddCourse({
        ...form,
        topics_covered: form.topics_covered
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      });
      setShowAddModal(false);
      setForm({
        topic: 'Java',
        title: '',
        channel: '',
        level: 'Beginner to Intermediate',
        duration: 'Full Course',
        youtube_url: '',
        description: '',
        topics_covered: '',
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <div className="section-bar">
        <div>
          <h2 className="section-title">Free YouTube Courses</h2>
          <p className="section-subtitle">
            Curated full-length YouTube courses for DSA, Java, Python, C, C++, and JavaScript — watch
            directly here or practice concepts with peers & the AI Mentor.
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => requireSignedIn(() => setShowAddModal(true))}
        >
          <Plus size={16} /> Share YouTube Course
        </button>
      </div>

      {activeCourse && (
        <div className="modal-backdrop" onClick={() => setActiveCourse(null)}>
          <div className="video-modal-panel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: 12,
                marginBottom: 12,
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span className={`badge ${topicBadgeClass(activeCourse.topic)}`}>
                    {activeCourse.topic}
                  </span>
                  <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                    {activeCourse.channel} · {activeCourse.duration}
                  </span>
                </div>
                <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800 }}>
                  {activeCourse.title}
                </h3>
              </div>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => setActiveCourse(null)}
                aria-label="Close player"
              >
                <X size={18} />
              </button>
            </div>

            <div className="video-frame-wrap">
              <iframe
                key={activeCourse.id}
                src={buildEmbedSrc(activeCourse.embed_url)}
                title={activeCourse.title}
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <p className="card-desc" style={{ margin: 0, maxWidth: '58ch' }}>
                {activeCourse.description}
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    const c = activeCourse;
                    setActiveCourse(null);
                    onAskAiAboutCourse(c);
                  }}
                >
                  <Bot size={14} /> Ask AI Mentor for Study Plan
                </button>
                <a
                  className="btn btn-primary btn-sm"
                  href={activeCourse.youtube_url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={14} /> Open on YouTube
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="category-chips">
        {COURSE_TOPICS.map((topic) => (
          <button
            key={topic}
            className={`chip ${filters.topic === topic ? 'active' : ''}`}
            onClick={() => setFilters({ ...filters, topic })}
          >
            {topic}
          </button>
        ))}
      </div>

      <div className="filter-toolbar">
        <div className="search-box">
          <Search size={16} color="#71717a" />
          <input
            placeholder="Search courses (DSA, Java, Python, C, C++, JavaScript, channel)..."
            value={filters.q}
            onChange={(e) => setFilters({ ...filters, q: e.target.value })}
          />
        </div>
      </div>

      {courses.length === 0 ? (
        <div className="empty-state">
          <p style={{ margin: '0 0 10px', fontWeight: 600 }}>No matching courses found.</p>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setFilters({ topic: 'All', q: '' })}
          >
            Show All Courses
          </button>
        </div>
      ) : (
        <div className="cards-grid">
          {courses.map((course) => (
            <article key={course.id} className="card">
              <div
                className="course-thumb-wrap"
                onClick={() => setActiveCourse(course)}
                title="Watch course here"
              >
                {course.thumbnail_url ? (
                  <img src={course.thumbnail_url} alt={course.title} loading="lazy" />
                ) : (
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      display: 'grid',
                      placeItems: 'center',
                      color: '#fff',
                      fontWeight: 700,
                    }}
                  >
                    {course.topic} Playlist
                  </div>
                )}
                <div className="course-play-overlay">
                  <div className="course-play-btn">
                    <Play size={22} fill="#fff" />
                  </div>
                </div>
              </div>

              <div className="card-top">
                <span className={`badge ${topicBadgeClass(course.topic)}`}>{course.topic}</span>
                <span className="badge badge-neutral">
                  <Youtube size={12} /> {course.channel}
                </span>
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
                <span className="meta-item">{course.level}</span>
              </div>

              {course.topics_covered?.length > 0 && (
                <div className="tag-row">
                  {course.topics_covered.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              )}

              <div className="author-row">
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => setActiveCourse(course)}
                >
                  <PlayCircle size={14} /> Watch Here
                </button>
                <a
                  className="btn btn-secondary btn-sm"
                  href={course.youtube_url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={14} /> YouTube
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {showAddModal && (
        <Modal title="Share a YouTube Course" onClose={() => setShowAddModal(false)}>
          <form onSubmit={handleCreate}>
            <div className="form-grid">
              <div className="form-field">
                <label>Topic *</label>
                <select
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                >
                  {COURSE_TOPICS.filter((t) => t !== 'All').map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label>Channel Name</label>
                <input
                  placeholder="e.g. freeCodeCamp.org"
                  value={form.channel}
                  onChange={(e) => setForm({ ...form, channel: e.target.value })}
                />
              </div>
            </div>
            <div className="form-field">
              <label>Course Title *</label>
              <input
                required
                placeholder="e.g. Complete C++ STL Tutorial"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label>YouTube Video or Playlist URL *</label>
              <input
                required
                type="url"
                placeholder="https://www.youtube.com/watch?v=..."
                value={form.youtube_url}
                onChange={(e) => setForm({ ...form, youtube_url: e.target.value })}
              />
            </div>
            <div className="form-grid">
              <div className="form-field">
                <label>Level</label>
                <input
                  value={form.level}
                  onChange={(e) => setForm({ ...form, level: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label>Duration</label>
                <input
                  value={form.duration}
                  onChange={(e) => setForm({ ...form, duration: e.target.value })}
                />
              </div>
            </div>
            <div className="form-field">
              <label>Description</label>
              <textarea
                rows={2}
                placeholder="What does this course cover?"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label>Topics Covered (comma-separated)</label>
              <input
                placeholder="Pointers, OOP, STL"
                value={form.topics_covered}
                onChange={(e) => setForm({ ...form, topics_covered: e.target.value })}
              />
            </div>
            {error && <p style={{ color: 'var(--rose)', fontSize: '0.85rem' }}>{error}</p>}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowAddModal(false)}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Adding...' : 'Add Course'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
