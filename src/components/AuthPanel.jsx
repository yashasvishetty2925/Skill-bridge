import React, { useState } from 'react';
import { LogIn, UserPlus, Sparkles, ShieldCheck } from 'lucide-react';
import { AVATAR_COLORS } from './Avatar.jsx';

const DEMO_ACCOUNTS = [
  { name: 'George Shao', email: 'george.shao@devpost-directory.local', role: 'Waterloo · C++ & Algorithms' },
  { name: 'Nareh Avagyan', email: 'nareh.avagyan@devpost-directory.local', role: 'UMBC CS · TypeScript & Node.js' },
  { name: 'Ashveth Pawar', email: 'ashveth.pawar@devpost-directory.local', role: 'Python & AI Prototyping' },
];

export function AuthPanel({
  initialMode = 'login',
  onLogin,
  onSignup,
  onResetPassword,
  compact = false,
}) {
  const [mode, setMode] = useState(initialMode);
  const [showOptionalSignup, setShowOptionalSignup] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [resetForm, setResetForm] = useState({ email: '', name: '', newPassword: '' });
  const [signupForm, setSignupForm] = useState({
    name: '',
    email: '',
    password: '',
    university: 'Northbridge University',
    major: '',
    year: 'Sophomore',
    bio: '',
    availability: 'Weeknights & Weekends',
    location: 'Campus & Online',
    skills_offered_tags: '',
    skills_wanted_tags: '',
    linkedin_url: '',
    avatar_color: AVATAR_COLORS[0],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleLoginSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await onLogin({
        email: loginForm.email.trim(),
        password: loginForm.password,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDemoLogin(email) {
    setLoading(true);
    setError('');
    try {
      await onLogin({ email, password: 'demo1234' });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleSignupSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await onSignup({
        ...signupForm,
        email: signupForm.email.trim(),
        name: signupForm.name.trim(),
        major: signupForm.major.trim(),
        skills_offered_tags: signupForm.skills_offered_tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        skills_wanted_tags: signupForm.skills_wanted_tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleResetSubmit(e) {
    e.preventDefault();
    if (!onResetPassword) return;
    setLoading(true);
    setError('');
    try {
      await onResetPassword({
        email: resetForm.email.trim(),
        name: resetForm.name.trim(),
        newPassword: resetForm.newPassword,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const formContent = (
    <div>
      <div className="auth-tabs">
        <button
          type="button"
          className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
          onClick={() => {
            setMode('login');
            setError('');
          }}
        >
          <LogIn size={14} style={{ verticalAlign: -2, marginRight: 5 }} />
          Student Login
        </button>
        <button
          type="button"
          className={`auth-tab ${mode === 'signup' ? 'active' : ''}`}
          onClick={() => {
            setMode('signup');
            setError('');
          }}
        >
          <UserPlus size={14} style={{ verticalAlign: -2, marginRight: 5 }} />
          Create Account
        </button>
      </div>

      {mode === 'login' ? (
        <form onSubmit={handleLoginSubmit} method="post">
          <div className="form-field">
            <label>Campus Email</label>
            <input
              required
              name="email"
              type="email"
              autoComplete="username"
              placeholder="you@campus.edu"
              value={loginForm.email}
              onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
            />
          </div>
          <div className="form-field">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ marginBottom: 0 }}>Password</label>
              {onResetPassword && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ padding: '2px 6px', fontSize: '0.76rem' }}
                  onClick={() => {
                    setResetForm((r) => ({ ...r, email: loginForm.email }));
                    setMode('reset');
                    setError('');
                  }}
                >
                  Forgot password?
                </button>
              )}
            </div>
            <input
              required
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={loginForm.password}
              onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
            />
          </div>
          {error && <div className="error-banner" style={{ marginBottom: 10 }}>{error}</div>}
          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: 4 }}
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Log In to SkillBridge'}
          </button>

          <div className="demo-box">
            <div style={{ fontWeight: 700, color: 'var(--accent)', marginBottom: 6 }}>
              Quick Demo Student Login (password: <code>demo1234</code>)
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ justifyContent: 'space-between' }}
                  disabled={loading}
                  onClick={() => handleDemoLogin(acc.email)}
                >
                  <span>
                    <strong>{acc.name}</strong> · {acc.role}
                  </span>
                  <span style={{ color: 'var(--accent)' }}>Use</span>
                </button>
              ))}
            </div>
          </div>
        </form>
      ) : mode === 'reset' ? (
        <form onSubmit={handleResetSubmit}>
          <p className="card-desc" style={{ marginTop: 0, marginBottom: 12, fontSize: '0.84rem' }}>
            Verify your registered email and full name to set a new password and sign straight in.
          </p>
          <div className="form-field">
            <label>Registered Email *</label>
            <input
              required
              type="email"
              autoComplete="email"
              placeholder="you@campus.edu"
              value={resetForm.email}
              onChange={(e) => setResetForm({ ...resetForm, email: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label>Registered Full Name *</label>
            <input
              required
              placeholder="Exact name you signed up with"
              value={resetForm.name}
              onChange={(e) => setResetForm({ ...resetForm, name: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label>New Password * (6+ chars)</label>
            <input
              required
              minLength={6}
              type="password"
              autoComplete="new-password"
              placeholder="Choose a new password"
              value={resetForm.newPassword}
              onChange={(e) => setResetForm({ ...resetForm, newPassword: e.target.value })}
            />
          </div>
          {error && <p style={{ color: 'var(--rose)', fontSize: '0.85rem' }}>{error}</p>}
          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: 4 }}
            disabled={loading}
          >
            {loading ? 'Updating Password...' : 'Reset Password & Log In'}
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            style={{ width: '100%', marginTop: 6 }}
            onClick={() => {
              setMode('login');
              setError('');
            }}
          >
            Back to Login
          </button>
        </form>
      ) : (
        <form onSubmit={handleSignupSubmit} method="post">
          <div className="form-grid">
            <div className="form-field">
              <label>Full Name *</label>
              <input
                required
                name="name"
                autoComplete="name"
                placeholder="e.g. Jordan Kim"
                value={signupForm.name}
                onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label>Campus Email *</label>
              <input
                required
                name="email"
                type="email"
                autoComplete="username"
                placeholder="jordan.kim@campus.edu"
                value={signupForm.email}
                onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label>Password * (6+ chars)</label>
              <input
                required
                minLength={6}
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="Create a password"
                value={signupForm.password}
                onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label>Major (Optional)</label>
              <input
                placeholder="e.g. Computer Science"
                value={signupForm.major}
                onChange={(e) => setSignupForm({ ...signupForm, major: e.target.value })}
              />
            </div>
          </div>

          <button
            type="button"
            className="btn btn-ghost btn-sm"
            style={{ padding: '4px 0', marginBottom: 8, fontSize: '0.8rem' }}
            onClick={() => setShowOptionalSignup((v) => !v)}
          >
            {showOptionalSignup ? 'Hide optional profile fields' : '+ Add university, skills & LinkedIn (optional)'}
          </button>

          {showOptionalSignup && (
            <div>
              <div className="form-grid">
                <div className="form-field">
                  <label>University</label>
                  <input
                    value={signupForm.university}
                    onChange={(e) => setSignupForm({ ...signupForm, university: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label>Year</label>
                  <select
                    value={signupForm.year}
                    onChange={(e) => setSignupForm({ ...signupForm, year: e.target.value })}
                  >
                    <option>Freshman</option>
                    <option>Sophomore</option>
                    <option>Junior</option>
                    <option>Senior</option>
                    <option>Graduate</option>
                  </select>
                </div>
              </div>
              <div className="form-field">
                <label>Skills You Can Teach (comma-separated)</label>
                <input
                  placeholder="Python, Figma, Spanish"
                  value={signupForm.skills_offered_tags}
                  onChange={(e) =>
                    setSignupForm({ ...signupForm, skills_offered_tags: e.target.value })
                  }
                />
              </div>
              <div className="form-field">
                <label>Skills You Want to Learn (comma-separated)</label>
                <input
                  placeholder="React, Public Speaking, Guitar"
                  value={signupForm.skills_wanted_tags}
                  onChange={(e) =>
                    setSignupForm({ ...signupForm, skills_wanted_tags: e.target.value })
                  }
                />
              </div>
              <div className="form-field">
                <label>LinkedIn Profile URL (Optional)</label>
                <input
                  type="text"
                  placeholder="https://www.linkedin.com/in/your-handle"
                  value={signupForm.linkedin_url}
                  onChange={(e) => setSignupForm({ ...signupForm, linkedin_url: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label>Short Bio</label>
                <textarea
                  rows={2}
                  placeholder="Tell peers what you'd like to collaborate on..."
                  value={signupForm.bio}
                  onChange={(e) => setSignupForm({ ...signupForm, bio: e.target.value })}
                />
              </div>
            </div>
          )}

          {error && <div className="error-banner" style={{ marginBottom: 10 }}>{error}</div>}
          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: 4 }}
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Sign Up & Enter SkillBridge'}
          </button>
        </form>
      )}
    </div>
  );

  if (compact) return formContent;

  return (
    <div className="auth-card-grid">
      <div className="auth-panel">
        <div className="badge badge-indigo" style={{ marginBottom: 12 }}>
          <Sparkles size={13} /> Your Student Account
        </div>
        <h2 style={{ margin: '0 0 10px', fontSize: '1.65rem', fontWeight: 800 }}>
          Sign in or create your SkillBridge account
        </h2>
        <p className="card-desc" style={{ marginBottom: 18 }}>
          With your own student account you can publish skill listings, post learning requests,
          propose 1-on-1 swaps, and collaborate with both peers and the built-in **SkillBridge AI
          Mentor**.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="swap-callout">
            <ShieldCheck size={15} style={{ verticalAlign: -3, marginRight: 6, color: 'var(--emerald)' }} />
            <strong>Personal Profile & Portfolio:</strong> Showcase what you teach, what you want to
            learn, and track completed swaps.
          </div>
          <div className="swap-callout">
            <Sparkles size={15} style={{ verticalAlign: -3, marginRight: 6, color: 'var(--accent)' }} />
            <strong>AI Mentor + Peer Chat Rooms:</strong> Every account automatically gets an
            AI Study & Matching room plus live collaboration checklists and shared notes.
          </div>
        </div>
      </div>
      <div className="auth-panel">{formContent}</div>
    </div>
  );
}
