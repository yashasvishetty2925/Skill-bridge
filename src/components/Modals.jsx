import React, { useState, useEffect } from 'react';
import {
  X,
  ExternalLink,
  MessageSquare,
  Star,
  Award,
  MapPin,
  Clock,
  Sparkles,
  Linkedin,
} from 'lucide-react';
import { Avatar, AVATAR_COLORS, CATEGORIES, categoryBadgeClass } from './Avatar.jsx';
import { AuthPanel } from './AuthPanel.jsx';

export function Modal({ title, onClose, children }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">{title}</h3>
          <button className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function NewSkillModal({ currentStudent, onClose, onSubmit }) {
  const [form, setForm] = useState({
    title: '',
    category: 'Coding',
    level: 'Intermediate',
    format: 'Hybrid',
    duration: '45 min',
    description: '',
    tags: '',
    seeking_in_return: '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await onSubmit({
        student_id: currentStudent.id,
        title: form.title,
        category: form.category,
        level: form.level,
        format: form.format,
        duration: form.duration,
        description: form.description,
        tags: form.tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        seeking_in_return: form.seeking_in_return,
      });
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal title="Post a Skill Listing" onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label>Skill Title *</label>
          <input
            required
            placeholder="e.g. Intro to Python & Data Visualization"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>
        <div className="form-grid">
          <div className="form-field">
            <label>Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label>Proficiency Level</label>
            <select
              value={form.level}
              onChange={(e) => setForm({ ...form, level: e.target.value })}
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>
          <div className="form-field">
            <label>Session Format</label>
            <select
              value={form.format}
              onChange={(e) => setForm({ ...form, format: e.target.value })}
            >
              <option>Hybrid</option>
              <option>Online</option>
              <option>In-Person</option>
            </select>
          </div>
          <div className="form-field">
            <label>Typical Duration</label>
            <input
              placeholder="e.g. 45 min"
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
            />
          </div>
        </div>
        <div className="form-field">
          <label>What will you teach or pair on? *</label>
          <textarea
            required
            rows={3}
            placeholder="Describe what students will learn in a session with you..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
        <div className="form-field">
          <label>Tags (comma-separated)</label>
          <input
            placeholder="Python, Matplotlib, Beginner-friendly"
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
          />
        </div>
        <div className="form-field">
          <label>What would you love to learn in return? (Optional)</label>
          <input
            placeholder="e.g. Conversational French or Figma basics"
            value={form.seeking_in_return}
            onChange={(e) => setForm({ ...form, seeking_in_return: e.target.value })}
          />
        </div>
        {error && <p style={{ color: 'var(--rose)', fontSize: '0.85rem' }}>{error}</p>}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 12 }}>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Publishing...' : 'Publish Skill Listing'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export function NewRequestModal({ currentStudent, onClose, onSubmit }) {
  const [form, setForm] = useState({
    title: '',
    category: 'Coding',
    current_level: 'Complete Beginner',
    preferred_format: 'Hybrid',
    timeframe: 'Next 2 weeks',
    description: '',
    can_offer: '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await onSubmit({
        student_id: currentStudent.id,
        ...form,
      });
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal title="Post a Learning Request" onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label>What do you want to learn? *</label>
          <input
            required
            placeholder="e.g. Help preparing for my Calculus II midterm"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>
        <div className="form-grid">
          <div className="form-field">
            <label>Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label>Your Current Level</label>
            <select
              value={form.current_level}
              onChange={(e) => setForm({ ...form, current_level: e.target.value })}
            >
              <option>Complete Beginner</option>
              <option>Some Basics</option>
              <option>Intermediate</option>
            </select>
          </div>
          <div className="form-field">
            <label>Preferred Format</label>
            <select
              value={form.preferred_format}
              onChange={(e) => setForm({ ...form, preferred_format: e.target.value })}
            >
              <option>Hybrid</option>
              <option>Online</option>
              <option>In-Person</option>
            </select>
          </div>
          <div className="form-field">
            <label>Timeframe</label>
            <input
              placeholder="e.g. Before finals, Ongoing"
              value={form.timeframe}
              onChange={(e) => setForm({ ...form, timeframe: e.target.value })}
            />
          </div>
        </div>
        <div className="form-field">
          <label>Details & Goals *</label>
          <textarea
            required
            rows={3}
            placeholder="Share your goal, timeline, and where you feel stuck..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
        <div className="form-field">
          <label>What can you offer in exchange?</label>
          <input
            placeholder="e.g. Essay proofreading, Python basics, or coffee!"
            value={form.can_offer}
            onChange={(e) => setForm({ ...form, can_offer: e.target.value })}
          />
        </div>
        {error && <p style={{ color: 'var(--rose)', fontSize: '0.85rem' }}>{error}</p>}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 12 }}>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Posting...' : 'Post Learning Request'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export function ProposeExchangeModal({ context, currentStudent, onClose, onSubmit }) {
  const isRequestOffer = context.type === 'request';
  const [offerSummary, setOfferSummary] = useState(
    currentStudent.skills_offered_tags?.length
      ? `I can teach ${currentStudent.skills_offered_tags.slice(0, 2).join(' or ')} in exchange.`
      : '',
  );
  const [message, setMessage] = useState(
    isRequestOffer
      ? `Hi ${context.targetName}! I saw your request for "${context.title}" and would love to help you out.`
      : `Hi ${context.targetName}! I'd love to learn "${context.title}" from you and swap skills.`,
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await onSubmit({
        proposer_id: currentStudent.id,
        recipient_id: context.targetStudentId,
        skill_id: context.skillId || null,
        request_id: context.requestId || null,
        title: context.title,
        offer_summary: offerSummary,
        initial_message: message,
      });
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      title={isRequestOffer ? 'Offer to Teach & Start Swap' : 'Request Skill Exchange'}
      onClose={onClose}
    >
      <div className="swap-callout" style={{ marginBottom: 14 }}>
        <strong>{context.title}</strong>
        <div style={{ marginTop: 4, fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
          Connecting with {context.targetName} — this creates a shared chat & collaboration room.
        </div>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label>Your Exchange Offer</label>
          <input
            required
            placeholder="What can you teach or share in return?"
            value={offerSummary}
            onChange={(e) => setOfferSummary(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label>Intro Message</label>
          <textarea
            required
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
        {error && <p style={{ color: 'var(--rose)', fontSize: '0.85rem' }}>{error}</p>}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 12 }}>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Sending...' : 'Send Proposal & Open Chat'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export function StudentProfileModal({
  studentId,
  currentStudent,
  onClose,
  onStartChat,
  onProposeFromSkill,
  onSaveProfile,
  fetchStudent,
}) {
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    fetchStudent(studentId).then((data) => {
      if (!active) return;
      setProfile(data);
      setForm({
        name: data.name,
        university: data.university,
        major: data.major,
        year: data.year,
        bio: data.bio,
        availability: data.availability,
        location: data.location,
        portfolio_url: data.portfolio_url,
        linkedin_url: data.linkedin_url || '',
        avatar_color: data.avatar_color,
        skills_offered_tags: data.skills_offered_tags.join(', '),
        skills_wanted_tags: data.skills_wanted_tags.join(', '),
      });
    });
    return () => {
      active = false;
    };
  }, [studentId, fetchStudent]);

  if (!profile) {
    return (
      <Modal title="Student Profile" onClose={onClose}>
        <p style={{ color: 'var(--ink-muted)' }}>Loading student profile...</p>
      </Modal>
    );
  }

  const isMe = Boolean(currentStudent?.id && profile.id === currentStudent.id);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await onSaveProfile(profile.id, {
        ...form,
        skills_offered_tags: form.skills_offered_tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        skills_wanted_tags: form.skills_wanted_tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      });
      setProfile({ ...profile, ...updated });
      setEditing(false);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal title={editing ? 'Edit Your Student Profile' : 'Student Profile'} onClose={onClose}>
      {editing ? (
        <form onSubmit={handleSave}>
          <div className="form-grid">
            <div className="form-field">
              <label>Full Name</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label>University</label>
              <input
                required
                value={form.university}
                onChange={(e) => setForm({ ...form, university: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label>Major</label>
              <input
                required
                value={form.major}
                onChange={(e) => setForm({ ...form, major: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label>Year</label>
              <select value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })}>
                <option>Freshman</option>
                <option>Sophomore</option>
                <option>Junior</option>
                <option>Senior</option>
                <option>Graduate</option>
              </select>
            </div>
            <div className="form-field">
              <label>Availability</label>
              <input
                value={form.availability}
                onChange={(e) => setForm({ ...form, availability: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label>Preferred Location</label>
              <input
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
            </div>
          </div>
          <div className="form-field">
            <label>Bio</label>
            <textarea
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label>Skills You Can Teach (comma-separated)</label>
            <input
              value={form.skills_offered_tags}
              onChange={(e) => setForm({ ...form, skills_offered_tags: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label>Skills You Want to Learn (comma-separated)</label>
            <input
              value={form.skills_wanted_tags}
              onChange={(e) => setForm({ ...form, skills_wanted_tags: e.target.value })}
            />
          </div>
          <div className="form-grid">
            <div className="form-field">
              <label>LinkedIn Profile URL</label>
              <input
                placeholder="https://www.linkedin.com/in/..."
                value={form.linkedin_url}
                onChange={(e) => setForm({ ...form, linkedin_url: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label>Portfolio / Devpost / GitHub URL</label>
              <input
                value={form.portfolio_url}
                onChange={(e) => setForm({ ...form, portfolio_url: e.target.value })}
              />
            </div>
          </div>
          <div className="form-field">
            <label>Badge Color</label>
            <div style={{ display: 'flex', gap: 8, paddingTop: 6 }}>
              {AVATAR_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setForm({ ...form, avatar_color: c })}
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: '999px',
                    background: c,
                    border: form.avatar_color === c ? '3px solid #18181b' : '2px solid transparent',
                    cursor: 'pointer',
                  }}
                />
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={() => setEditing(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </form>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Avatar name={profile.name} color={profile.avatar_color} size={58} />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <h4 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800 }}>{profile.name}</h4>
                <span className="badge badge-indigo">
                  {profile.year} · {profile.major}
                </span>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--ink-muted)', marginTop: 3 }}>
                {profile.university}
              </div>
              <div className="meta-strip" style={{ marginTop: 6 }}>
                <span className="meta-item">
                  <Star size={14} color="#D97706" /> {Number(profile.rating).toFixed(1)} rating
                </span>
                <span className="meta-item">
                  <Award size={14} color="#059669" /> {profile.completed_swaps} swaps completed
                </span>
              </div>
            </div>
          </div>

          <p className="card-desc">{profile.bio || 'No bio added yet.'}</p>

          <div className="meta-strip">
            <span className="meta-item">
              <Clock size={14} /> {profile.availability}
            </span>
            <span className="meta-item">
              <MapPin size={14} /> {profile.location}
            </span>
            {profile.linkedin_url && (
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noreferrer"
                className="meta-item"
                style={{ fontWeight: 700, color: '#0A66C2' }}
              >
                <Linkedin size={14} /> LinkedIn Profile
              </a>
            )}
            {profile.portfolio_url && (
              <a
                href={profile.portfolio_url}
                target="_blank"
                rel="noreferrer"
                className="meta-item"
                style={{ fontWeight: 600 }}
              >
                <ExternalLink size={14} /> Portfolio
              </a>
            )}
          </div>

          <div>
            <div className="collab-block-title">Can Teach</div>
            <div className="tag-row">
              {profile.skills_offered_tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="collab-block-title">Wants to Learn</div>
            <div className="tag-row">
              {profile.skills_wanted_tags.map((t) => (
                <span key={t} className="tag tag-wanted">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, paddingTop: 6 }}>
            {isMe ? (
              <button className="btn btn-primary" onClick={() => setEditing(true)}>
                Edit My Profile
              </button>
            ) : (
              <button
                className="btn btn-primary"
                onClick={() => {
                  onClose();
                  onStartChat(profile);
                }}
              >
                <MessageSquare size={15} /> Message {profile.name.split(' ')[0]}
              </button>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}

export function AuthModal({ initialMode = 'login', onClose, onLogin, onSignup, onResetPassword }) {
  return (
    <Modal title={initialMode === 'signup' ? 'Join SkillBridge' : 'Welcome Back'} onClose={onClose}>
      <AuthPanel
        compact
        initialMode={initialMode}
        onLogin={async (payload) => {
          await onLogin(payload);
          onClose();
        }}
        onSignup={async (payload) => {
          await onSignup(payload);
          onClose();
        }}
        onResetPassword={
          onResetPassword
            ? async (payload) => {
                await onResetPassword(payload);
                onClose();
              }
            : undefined
        }
      />
    </Modal>
  );
}
