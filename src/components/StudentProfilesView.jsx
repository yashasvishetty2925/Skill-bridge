import React from 'react';
import {
  Search,
  UserPlus,
  Star,
  Award,
  Clock,
  MessageSquare,
  UserCheck,
  Linkedin,
} from 'lucide-react';
import { Avatar } from './Avatar.jsx';

export function StudentProfilesView({
  students,
  currentStudent,
  search,
  setSearch,
  onViewStudent,
  onStartChat,
  onOpenRegister,
}) {
  return (
    <div>
      <div className="section-bar">
        <div>
          <h2 className="section-title">Student Profiles</h2>
          <p className="section-subtitle">
            Discover peers across majors, inspect what they teach and want to learn, and connect.
          </p>
        </div>
        <button className="btn btn-primary" onClick={onOpenRegister}>
          <UserPlus size={16} /> {currentStudent ? 'Edit My Profile' : 'Sign Up / Join'}
        </button>
      </div>

      <div className="filter-toolbar">
        <div className="search-box">
          <Search size={16} color="#71717a" />
          <input
            placeholder="Search by name, major, skill taught, or learning goal..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <p style={{ margin: 0, fontWeight: 600 }}>No student profiles match "{search}".</p>
        </div>
      ) : (
        <div className="cards-grid">
          {students.map((student) => {
            const isMe = student.id === currentStudent?.id;
            return (
              <article key={student.id} className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Avatar name={student.name} color={student.avatar_color} size={48} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                      <h3 className="card-title" style={{ margin: 0 }}>
                        {student.name}
                      </h3>
                      {isMe && <span className="badge badge-indigo">You</span>}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                      {student.year} · {student.major}
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--ink-muted)' }}>
                      {student.university}
                    </div>
                  </div>
                </div>

                <p className="card-desc">{student.bio || 'Excited to collaborate and swap skills!'}</p>

                <div className="meta-strip">
                  <span className="meta-item">
                    <Star size={13} color="#D97706" /> {Number(student.rating).toFixed(1)}
                  </span>
                  <span className="meta-item">
                    <Award size={13} color="#059669" /> {student.completed_swaps} swaps
                  </span>
                  <span className="meta-item">
                    <Clock size={13} /> {student.availability}
                  </span>
                </div>

                <div>
                  <div className="collab-block-title" style={{ marginBottom: 5 }}>
                    Offers
                  </div>
                  <div className="tag-row">
                    {student.skills_offered_tags.slice(0, 4).map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="collab-block-title" style={{ marginBottom: 5 }}>
                    Learning
                  </div>
                  <div className="tag-row">
                    {student.skills_wanted_tags.slice(0, 4).map((t) => (
                      <span key={t} className="tag tag-wanted">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="author-row" style={{ flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => onViewStudent(student.id)}
                    >
                      <UserCheck size={14} /> {isMe ? 'Edit Profile' : 'Full Profile'}
                    </button>
                    {student.linkedin_url && (
                      <a
                        className="btn btn-secondary btn-sm"
                        href={student.linkedin_url}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: '#0A66C2', borderColor: '#BFDBFE', background: '#EFF6FF' }}
                      >
                        <Linkedin size={14} /> LinkedIn
                      </a>
                    )}
                  </div>
                  {!isMe && (
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => onStartChat(student)}
                    >
                      <MessageSquare size={14} /> Chat & Collab
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
