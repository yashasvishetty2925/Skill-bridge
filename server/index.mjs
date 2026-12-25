import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  db,
  createSessionToken,
  hashPassword,
  parseJsonArray,
  parseJsonObject,
  verifyPassword,
} from './db.mjs';
import { seedIfEmpty } from './seed.mjs';
import {
  ensureAiThreadForStudent,
  generateAiMentorReply,
  generateDemoPeerReply,
} from './aiMentor.mjs';
import { CHEAT_SHEETS, QUIZZES } from './studyData.mjs';
import { CODING_PROBLEMS } from './codingProblems.mjs';
import { runCodeAgainstTests } from './codeRunner.mjs';

seedIfEmpty();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json());

// --- Real-time SSE broadcast ---
const sseClients = new Set();

function broadcast(event, payload = {}) {
  const data = `event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`;
  for (const res of sseClients) {
    try {
      res.write(data);
    } catch {
      sseClients.delete(res);
    }
  }
}

function serializeStudent(row) {
  if (!row) return null;
  const { password_hash: _ignored, ...safe } = row;
  return {
    ...safe,
    skills_offered_tags: parseJsonArray(row.skills_offered_tags),
    skills_wanted_tags: parseJsonArray(row.skills_wanted_tags),
  };
}

function serializeSkill(row) {
  if (!row) return null;
  return {
    ...row,
    tags: parseJsonArray(row.tags),
  };
}

function serializeMessage(row) {
  if (!row) return null;
  return {
    ...row,
    meta: parseJsonObject(row.meta),
  };
}

function getBearerToken(req) {
  const header = req.headers.authorization || '';
  if (header.startsWith('Bearer ')) {
    return header.slice(7).trim();
  }
  return '';
}

function attachAuth(req, _res, next) {
  const token = getBearerToken(req);
  if (!token) {
    req.authStudent = null;
    return next();
  }
  const session = db
    .prepare(
      `SELECT st.* FROM sessions s
       JOIN students st ON st.id = s.student_id
       WHERE s.token = ?`,
    )
    .get(token);

  req.authStudent = session ? serializeStudent(session) : null;
  req.authToken = token;
  next();
}

function requireAuth(req, res, next) {
  if (!req.authStudent) {
    return res.status(401).json({ error: 'Please log in or sign up to continue.' });
  }
  next();
}

app.use(attachAuth);

function findOrCreateThread(studentAId, studentBId, topic = 'Skill Exchange') {
  const existing = db
    .prepare(
      `SELECT * FROM threads
       WHERE (student_a_id = ? AND student_b_id = ?)
          OR (student_a_id = ? AND student_b_id = ?)
       ORDER BY id ASC LIMIT 1`,
    )
    .get(studentAId, studentBId, studentBId, studentAId);

  if (existing) return existing;

  const now = new Date().toISOString();
  const info = db
    .prepare(
      `INSERT INTO threads (student_a_id, student_b_id, topic, shared_notes, next_session_at, next_session_mode, updated_at)
       VALUES (?, ?, ?, '', '', 'Video Call', ?)`,
    )
    .run(studentAId, studentBId, topic, now);

  return db.prepare('SELECT * FROM threads WHERE id = ?').get(info.lastInsertRowid);
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

app.get('/api/events', (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive',
  });
  res.write(`event: connected\ndata: ${JSON.stringify({ ok: true })}\n\n`);
  sseClients.add(res);
  const heartbeat = setInterval(() => {
    try {
      res.write(': ping\n\n');
    } catch {
      clearInterval(heartbeat);
    }
  }, 20000);
  req.on('close', () => {
    clearInterval(heartbeat);
    sseClients.delete(res);
  });
});

// --- AUTHENTICATION (SIGNUP / LOGIN / LOGOUT / ME) ---
app.get('/api/auth/me', (req, res) => {
  if (!req.authStudent) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  ensureAiThreadForStudent(req.authStudent.id);
  res.json({ student: req.authStudent });
});

app.post('/api/auth/signup', (req, res) => {
  const {
    name,
    email,
    password,
    university = 'Northbridge University',
    major = 'Computer Science',
    year = 'Sophomore',
    bio = '',
    avatar_color = '#4F46E5',
    availability = 'Flexible evenings',
    location = 'Campus & Online',
    skills_offered_tags = [],
    skills_wanted_tags = [],
    portfolio_url = '',
    linkedin_url = '',
  } = req.body || {};

  if (!name?.trim() || !email?.trim() || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required.' });
  }
  if (String(password).length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters.' });
  }

  try {
    const now = new Date().toISOString();
    const info = db
      .prepare(
        `INSERT INTO students (
          name, email, password_hash, university, major, year, bio, avatar_color,
          availability, location, skills_offered_tags, skills_wanted_tags,
          portfolio_url, linkedin_url, completed_swaps, rating, is_ai, is_demo, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 5.0, 0, 0, ?)`,
      )
      .run(
        name.trim(),
        email.trim().toLowerCase(),
        hashPassword(password),
        university.trim() || 'Northbridge University',
        (major || '').trim() || 'Computer Science',
        year.trim() || 'Sophomore',
        bio.trim(),
        avatar_color,
        availability.trim() || 'Flexible evenings',
        location.trim() || 'Campus & Online',
        JSON.stringify(Array.isArray(skills_offered_tags) ? skills_offered_tags : []),
        JSON.stringify(Array.isArray(skills_wanted_tags) ? skills_wanted_tags : []),
        portfolio_url.trim(),
        linkedin_url.trim(),
        now,
      );

    const studentId = Number(info.lastInsertRowid);
    const token = createSessionToken();
    db.prepare('INSERT INTO sessions (token, student_id, created_at) VALUES (?, ?, ?)').run(
      token,
      studentId,
      now,
    );

    ensureAiThreadForStudent(studentId);
    const student = serializeStudent(db.prepare('SELECT * FROM students WHERE id = ?').get(studentId));
    broadcast('students:updated', { id: student.id });
    res.status(201).json({ token, student });
  } catch (err) {
    if (String(err.message).includes('UNIQUE')) {
      return res.status(409).json({ error: 'An account with that email already exists.' });
    }
    res.status(500).json({ error: 'Failed to create account.' });
  }
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email?.trim() || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const row = db
    .prepare('SELECT * FROM students WHERE lower(trim(email)) = ? AND is_ai = 0')
    .get(email.trim().toLowerCase());

  if (!row) {
    return res.status(401).json({
      error: 'No account found for this email. Please click "Create Account" to sign up first.',
    });
  }
  if (!verifyPassword(password, row.password_hash)) {
    return res.status(401).json({
      error: 'Incorrect password. Double-check your password or use "Forgot password?" below.',
    });
  }

  const token = createSessionToken();
  const now = new Date().toISOString();
  db.prepare('INSERT INTO sessions (token, student_id, created_at) VALUES (?, ?, ?)').run(
    token,
    row.id,
    now,
  );

  ensureAiThreadForStudent(row.id);
  res.json({ token, student: serializeStudent(row) });
});

app.post('/api/auth/reset-password', (req, res) => {
  const { email, name, newPassword } = req.body || {};
  if (!email?.trim() || !name?.trim() || !newPassword) {
    return res
      .status(400)
      .json({ error: 'Campus email, registered full name, and a new password are required.' });
  }
  if (String(newPassword).length < 6) {
    return res.status(400).json({ error: 'New password must be at least 6 characters.' });
  }

  const row = db
    .prepare('SELECT * FROM students WHERE lower(trim(email)) = ? AND is_ai = 0 AND is_demo = 0')
    .get(email.trim().toLowerCase());

  if (!row) {
    return res.status(404).json({
      error: 'No registered student account found for that email. Please create an account.',
    });
  }

  if (row.name.trim().toLowerCase() !== name.trim().toLowerCase()) {
    return res.status(403).json({
      error: 'Full name does not match the registered account for this email.',
    });
  }

  db.prepare('UPDATE students SET password_hash = ? WHERE id = ?').run(
    hashPassword(newPassword),
    row.id,
  );

  const token = createSessionToken();
  const now = new Date().toISOString();
  db.prepare('INSERT INTO sessions (token, student_id, created_at) VALUES (?, ?, ?)').run(
    token,
    row.id,
    now,
  );

  ensureAiThreadForStudent(row.id);
  const updated = db.prepare('SELECT * FROM students WHERE id = ?').get(row.id);
  res.json({ token, student: serializeStudent(updated) });
});

app.post('/api/auth/logout', (req, res) => {
  const token = getBearerToken(req);
  if (token) {
    db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
  }
  res.json({ ok: true });
});

// --- STUDENTS / PROFILES ---
app.get('/api/students', (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  const rows = db
    .prepare('SELECT * FROM students WHERE is_ai = 0 ORDER BY completed_swaps DESC, id ASC')
    .all();
  let students = rows.map(serializeStudent);

  if (q) {
    students = students.filter((s) => {
      const hay = [
        s.name,
        s.university,
        s.major,
        s.year,
        s.bio,
        ...s.skills_offered_tags,
        ...s.skills_wanted_tags,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }
  res.json(students);
});

app.get('/api/students/:id', (req, res) => {
  const id = Number(req.params.id);
  const student = serializeStudent(db.prepare('SELECT * FROM students WHERE id = ?').get(id));
  if (!student) return res.status(404).json({ error: 'Student not found' });

  const skills = db
    .prepare('SELECT * FROM skills WHERE student_id = ? ORDER BY created_at DESC')
    .all(id)
    .map(serializeSkill);

  const requests = db
    .prepare('SELECT * FROM learning_requests WHERE student_id = ? ORDER BY created_at DESC')
    .all(id);

  res.json({ ...student, skills, requests });
});

app.patch('/api/students/:id', requireAuth, (req, res) => {
  const id = Number(req.params.id);
  if (req.authStudent.id !== id) {
    return res.status(403).json({ error: 'You can only edit your own profile.' });
  }
  const existing = db.prepare('SELECT * FROM students WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Student not found' });

  const body = req.body || {};
  const next = {
    name: body.name?.trim() || existing.name,
    university: body.university?.trim() || existing.university,
    major: body.major?.trim() || existing.major,
    year: body.year?.trim() || existing.year,
    bio: body.bio !== undefined ? String(body.bio).trim() : existing.bio,
    avatar_color: body.avatar_color || existing.avatar_color,
    availability: body.availability !== undefined ? String(body.availability).trim() : existing.availability,
    location: body.location !== undefined ? String(body.location).trim() : existing.location,
    portfolio_url: body.portfolio_url !== undefined ? String(body.portfolio_url).trim() : existing.portfolio_url,
    linkedin_url: body.linkedin_url !== undefined ? String(body.linkedin_url).trim() : existing.linkedin_url,
    skills_offered_tags: Array.isArray(body.skills_offered_tags)
      ? JSON.stringify(body.skills_offered_tags)
      : existing.skills_offered_tags,
    skills_wanted_tags: Array.isArray(body.skills_wanted_tags)
      ? JSON.stringify(body.skills_wanted_tags)
      : existing.skills_wanted_tags,
  };

  db.prepare(
    `UPDATE students
     SET name = ?, university = ?, major = ?, year = ?, bio = ?,
         avatar_color = ?, availability = ?, location = ?, portfolio_url = ?, linkedin_url = ?,
         skills_offered_tags = ?, skills_wanted_tags = ?
     WHERE id = ?`,
  ).run(
    next.name,
    next.university,
    next.major,
    next.year,
    next.bio,
    next.avatar_color,
    next.availability,
    next.location,
    next.portfolio_url,
    next.linkedin_url,
    next.skills_offered_tags,
    next.skills_wanted_tags,
    id,
  );

  const updated = serializeStudent(db.prepare('SELECT * FROM students WHERE id = ?').get(id));
  broadcast('students:updated', { id });
  res.json(updated);
});

// --- STUDY HUB (CHEAT SHEETS, QUIZZES, PERSONAL NOTES) ---
app.get('/api/study/resources', (_req, res) => {
  res.json({
    cheatSheets: CHEAT_SHEETS,
    quizzes: QUIZZES,
  });
});

app.get('/api/study/notes', requireAuth, (req, res) => {
  const topic = String(req.query.topic || '').trim();
  const rows = db
    .prepare('SELECT * FROM study_notes WHERE student_id = ? ORDER BY updated_at DESC')
    .all(req.authStudent.id);
  const filtered =
    topic && topic !== 'All'
      ? rows.filter((n) => n.topic.toLowerCase() === topic.toLowerCase())
      : rows;
  res.json(filtered);
});

function localDateKey(dateInput) {
  if (typeof dateInput === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateInput.trim())) {
    return dateInput.trim();
  }
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function shiftDateKey(dateKey, deltaDays) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return dt.toISOString().slice(0, 10);
}

function recordDailyActivity(
  studentId,
  {
    date,
    study_seconds = 0,
    study_minutes = 0,
    quizzes_completed = 0,
    notes_added = 0,
    focus_sessions = 0,
    summary = '',
  },
) {
  const activityDate = localDateKey(date);
  const now = new Date().toISOString();
  const existing = db
    .prepare('SELECT * FROM daily_progress WHERE student_id = ? AND activity_date = ?')
    .get(studentId, activityDate);

  const addedSeconds =
    (Number(study_seconds) || 0) + (Number(study_minutes) ? Number(study_minutes) * 60 : 0);
  const cleanSummary = String(summary || '').trim();

  if (existing) {
    const nextSeconds = (existing.study_seconds || existing.study_minutes * 60 || 0) + addedSeconds;
    const nextMinutes = Math.floor(nextSeconds / 60);
    const nextSummary = cleanSummary
      ? existing.summary
        ? existing.summary.includes(cleanSummary)
          ? existing.summary
          : `${existing.summary} · ${cleanSummary}`
        : cleanSummary
      : existing.summary;

    db.prepare(
      `UPDATE daily_progress
       SET study_seconds = ?,
           study_minutes = ?,
           quizzes_completed = quizzes_completed + ?,
           notes_added = notes_added + ?,
           focus_sessions = focus_sessions + ?,
           summary = ?,
           updated_at = ?
       WHERE id = ?`,
    ).run(
      nextSeconds,
      nextMinutes,
      Number(quizzes_completed) || 0,
      Number(notes_added) || 0,
      Number(focus_sessions) || 0,
      nextSummary,
      now,
      existing.id,
    );
  } else {
    const nextMinutes = Math.floor(addedSeconds / 60);
    db.prepare(
      `INSERT INTO daily_progress (
        student_id, activity_date, study_seconds, study_minutes, quizzes_completed,
        notes_added, focus_sessions, summary, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    ).run(
      studentId,
      activityDate,
      addedSeconds,
      nextMinutes,
      Number(quizzes_completed) || 0,
      Number(notes_added) || 0,
      Number(focus_sessions) || 0,
      cleanSummary,
      now,
    );
  }

  return db
    .prepare('SELECT * FROM daily_progress WHERE student_id = ? AND activity_date = ?')
    .get(studentId, activityDate);
}

function computeProgressSummary(studentId, todayInput) {
  const today = localDateKey(todayInput);
  const rows = db
    .prepare('SELECT * FROM daily_progress WHERE student_id = ? ORDER BY activity_date DESC')
    .all(studentId);

  const byDate = new Map(rows.map((r) => [r.activity_date, r]));
  const activeDates = new Set(
    rows
      .filter(
        (r) =>
          (r.study_seconds || 0) > 0 ||
          r.study_minutes > 0 ||
          r.quizzes_completed > 0 ||
          r.notes_added > 0 ||
          r.focus_sessions > 0,
      )
      .map((r) => r.activity_date),
  );

  // Current streak: start from today if active today, else yesterday
  let currentStreak = 0;
  let cursor = activeDates.has(today) ? today : shiftDateKey(today, -1);
  while (activeDates.has(cursor)) {
    currentStreak += 1;
    cursor = shiftDateKey(cursor, -1);
  }

  // Longest streak across all logged active days
  const sortedAsc = Array.from(activeDates).sort();
  let longestStreak = 0;
  let run = 0;
  let prev = null;
  for (const d of sortedAsc) {
    if (prev && shiftDateKey(prev, 1) === d) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > longestStreak) longestStreak = run;
    prev = d;
  }

  const totalSeconds = rows.reduce(
    (acc, r) => acc + (r.study_seconds || (r.study_minutes || 0) * 60),
    0,
  );
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalQuizzes = rows.reduce((acc, r) => acc + (r.quizzes_completed || 0), 0);
  const totalNotes = rows.reduce((acc, r) => acc + (r.notes_added || 0), 0);
  const totalFocusSessions = rows.reduce((acc, r) => acc + (r.focus_sessions || 0), 0);

  // Last 28 days calendar grid (oldest -> newest)
  const calendar = [];
  for (let i = 27; i >= 0; i--) {
    const dk = shiftDateKey(today, -i);
    const entry = byDate.get(dk);
    const secs = entry ? entry.study_seconds || (entry.study_minutes || 0) * 60 : 0;
    calendar.push({
      date: dk,
      study_seconds: secs,
      study_minutes: Math.floor(secs / 60),
      quizzes_completed: entry?.quizzes_completed || 0,
      notes_added: entry?.notes_added || 0,
      focus_sessions: entry?.focus_sessions || 0,
      summary: entry?.summary || '',
      active: activeDates.has(dk),
    });
  }

  return {
    today,
    studiedToday: activeDates.has(today),
    todaySeconds: byDate.get(today)?.study_seconds || 0,
    currentStreak,
    longestStreak,
    activeDays: activeDates.size,
    totalSeconds,
    totalMinutes,
    totalQuizzes,
    totalNotes,
    totalFocusSessions,
    calendar,
    logs: rows.map((r) => ({
      ...r,
      study_seconds: r.study_seconds || (r.study_minutes || 0) * 60,
      study_minutes: Math.floor((r.study_seconds || (r.study_minutes || 0) * 60) / 60),
    })),
  };
}

app.post('/api/study/notes', requireAuth, (req, res) => {
  const { topic = 'DSA', title, content, status = 'review', date } = req.body || {};
  if (!title?.trim() || !content?.trim()) {
    return res.status(400).json({ error: 'Title and note content are required.' });
  }
  const now = new Date().toISOString();
  const safeStatus = status === 'mastered' ? 'mastered' : 'review';
  const info = db
    .prepare(
      `INSERT INTO study_notes (student_id, topic, title, content, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(req.authStudent.id, topic.trim(), title.trim(), content.trim(), safeStatus, now, now);

  recordDailyActivity(req.authStudent.id, {
    date,
    notes_added: 1,
    summary: `Note: ${topic.trim()} — ${title.trim()}`,
  });

  const created = db.prepare('SELECT * FROM study_notes WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json(created);
});

app.patch('/api/study/notes/:id', requireAuth, (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM study_notes WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Note not found' });
  if (existing.student_id !== req.authStudent.id) {
    return res.status(403).json({ error: 'You can only edit your own notes.' });
  }

  const body = req.body || {};
  const now = new Date().toISOString();
  db.prepare(
    `UPDATE study_notes SET topic = ?, title = ?, content = ?, status = ?, updated_at = ? WHERE id = ?`,
  ).run(
    body.topic?.trim() || existing.topic,
    body.title?.trim() || existing.title,
    body.content?.trim() || existing.content,
    body.status === 'mastered' || body.status === 'review' ? body.status : existing.status,
    now,
    id,
  );
  res.json(db.prepare('SELECT * FROM study_notes WHERE id = ?').get(id));
});

app.delete('/api/study/notes/:id', requireAuth, (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM study_notes WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Note not found' });
  if (existing.student_id !== req.authStudent.id) {
    return res.status(403).json({ error: 'You can only delete your own notes.' });
  }
  db.prepare('DELETE FROM study_notes WHERE id = ?').run(id);
  res.json({ deleted: true });
});

app.get('/api/study/attempts', requireAuth, (req, res) => {
  const rows = db
    .prepare('SELECT * FROM quiz_attempts WHERE student_id = ? ORDER BY id DESC LIMIT 20')
    .all(req.authStudent.id);
  res.json(rows);
});

app.post('/api/study/attempts', requireAuth, (req, res) => {
  const { topic, score, total, date } = req.body || {};
  if (!topic?.trim() || score === undefined || !total) {
    return res.status(400).json({ error: 'Topic, score, and total are required.' });
  }
  const now = new Date().toISOString();
  const info = db
    .prepare(
      `INSERT INTO quiz_attempts (student_id, topic, score, total, created_at)
       VALUES (?, ?, ?, ?, ?)`,
    )
    .run(req.authStudent.id, topic.trim(), Number(score), Number(total), now);

  recordDailyActivity(req.authStudent.id, {
    date,
    quizzes_completed: 1,
    summary: `${topic.trim()} Quiz (${Number(score)}/${Number(total)})`,
  });

  res.status(201).json(db.prepare('SELECT * FROM quiz_attempts WHERE id = ?').get(info.lastInsertRowid));
});

app.get('/api/study/progress', requireAuth, (req, res) => {
  res.json(computeProgressSummary(req.authStudent.id, req.query.today));
});

app.post('/api/study/heartbeat', requireAuth, (req, res) => {
  const { date, seconds = 15, activity = '' } = req.body || {};
  const clampedSeconds = Math.min(120, Math.max(1, Number(seconds) || 15));
  recordDailyActivity(req.authStudent.id, {
    date,
    study_seconds: clampedSeconds,
    summary: activity,
  });
  res.json(computeProgressSummary(req.authStudent.id, date));
});

app.post('/api/study/progress', requireAuth, (req, res) => {
  const {
    date,
    study_seconds = 0,
    study_minutes = 0,
    focus_sessions = 0,
    summary = '',
  } = req.body || {};

  const secs = Math.max(0, Number(study_seconds) || 0);
  const mins = Math.max(0, Number(study_minutes) || 0);
  const focus = Math.max(0, Number(focus_sessions) || 0);
  if (secs === 0 && mins === 0 && focus === 0 && !String(summary || '').trim()) {
    return res.status(400).json({ error: 'Activity payload is empty.' });
  }

  recordDailyActivity(req.authStudent.id, {
    date,
    study_seconds: secs,
    study_minutes: mins,
    focus_sessions: focus,
    summary,
  });

  res.status(201).json(computeProgressSummary(req.authStudent.id, date));
});

// --- CODING PROBLEMS & CODE EXECUTION ---
app.get('/api/study/problems', (req, res) => {
  const solvedSet = new Set();
  const savedMap = new Map();

  if (req.authStudent) {
    const subs = db
      .prepare(
        `SELECT problem_id, language, code, passed, id
         FROM coding_submissions
         WHERE student_id = ?
         ORDER BY id DESC`,
      )
      .all(req.authStudent.id);

    for (const s of subs) {
      if (s.passed) solvedSet.add(s.problem_id);
      if (!savedMap.has(`${s.problem_id}:${s.language}`)) {
        savedMap.set(`${s.problem_id}:${s.language}`, s.code);
      }
    }
  }

  const list = CODING_PROBLEMS.map((p) => {
    const savedByLang = {};
    for (const lang of p.languages) {
      const saved = savedMap.get(`${p.id}:${lang}`);
      if (saved) savedByLang[lang] = saved;
    }
    return {
      id: p.id,
      topic: p.topic,
      title: p.title,
      difficulty: p.difficulty,
      description: p.description,
      constraints: p.constraints || '',
      hint: p.hint || '',
      defaultLanguage: p.defaultLanguage || p.languages[0],
      languages: p.languages,
      starterCode: p.starterCode,
      solutionCode: p.solutionCode || {},
      examples: p.testCases.slice(0, 2).map((tc) => ({
        input: tc.input.trim(),
        expected: tc.expected.trim(),
      })),
      testCount: p.testCases.length,
      solved: solvedSet.has(p.id),
      savedByLang,
    };
  });

  res.json(list);
});

app.post('/api/study/problems/:id/run', async (req, res) => {
  const problem = CODING_PROBLEMS.find((p) => p.id === req.params.id);
  if (!problem) return res.status(404).json({ error: 'Coding problem not found.' });

  const { language, code } = req.body || {};
  if (!language || !problem.languages.includes(language)) {
    return res.status(400).json({ error: `Invalid language. Supported: ${problem.languages.join(', ')}` });
  }
  if (!String(code || '').trim()) {
    return res.status(400).json({ error: 'Code cannot be empty.' });
  }

  const run = await runCodeAgainstTests({
    language,
    code: String(code),
    testCases: problem.testCases,
  });
  res.json(run);
});

app.post('/api/study/problems/:id/submit', requireAuth, async (req, res) => {
  const problem = CODING_PROBLEMS.find((p) => p.id === req.params.id);
  if (!problem) return res.status(404).json({ error: 'Coding problem not found.' });

  const { language, code, date } = req.body || {};
  if (!language || !problem.languages.includes(language)) {
    return res.status(400).json({ error: `Invalid language. Supported: ${problem.languages.join(', ')}` });
  }
  if (!String(code || '').trim()) {
    return res.status(400).json({ error: 'Code cannot be empty.' });
  }

  const run = await runCodeAgainstTests({
    language,
    code: String(code),
    testCases: problem.testCases,
  });

  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO coding_submissions
      (student_id, problem_id, topic, language, code, passed, passed_count, total_count, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    req.authStudent.id,
    problem.id,
    problem.topic,
    language,
    String(code),
    run.allPassed ? 1 : 0,
    run.passedCount,
    run.totalCount,
    now,
  );

  if (run.allPassed) {
    recordDailyActivity(req.authStudent.id, {
      date,
      summary: `Solved: ${problem.title} (${problem.topic} • ${language})`,
    });
  }

  res.status(201).json({ ...run, solved: run.allPassed });
});

// --- CERTIFICATION COURSES & CERTIFICATES ---
function serializeCertCourse(row, enrollment, ytCourse) {
  const modules = parseJsonArray(row.modules);
  const completedModules = enrollment ? parseJsonArray(enrollment.completed_modules) : [];
  const totalMods = modules.length || 1;
  const doneCount = modules.filter((m) => completedModules.includes(m.id)).length;
  const questions = (QUIZZES[row.topic] || []).map((q) => ({
    id: q.id,
    question: q.question,
    options: q.options,
  }));

  return {
    ...row,
    modules,
    completed_modules: completedModules,
    progress_percent: Math.round((doneCount / totalMods) * 100),
    all_modules_done: doneCount === modules.length,
    assessment_score: enrollment?.assessment_score ?? null,
    assessment_total: enrollment?.assessment_total ?? null,
    completed_at: enrollment?.completed_at || '',
    certificate_code: enrollment?.certificate_code || '',
    certified: Boolean(enrollment?.certificate_code),
    exam_questions: questions,
    youtube_url: ytCourse?.youtube_url || '',
    embed_url: ytCourse?.embed_url || '',
  };
}

app.get('/api/certifications', (req, res) => {
  const topic = String(req.query.topic || '').trim();
  const q = String(req.query.q || '').trim().toLowerCase();
  const rows = db.prepare('SELECT * FROM cert_courses ORDER BY id ASC').all();
  const ytRows = db.prepare('SELECT * FROM courses ORDER BY id ASC').all();

  const enrollmentMap = new Map();
  if (req.authStudent?.id) {
    const enrolls = db
      .prepare('SELECT * FROM course_enrollments WHERE student_id = ?')
      .all(req.authStudent.id);
    for (const e of enrolls) enrollmentMap.set(e.course_id, e);
  }

  let items = rows.map((r) => {
    const yt = ytRows.find((c) => c.topic.toLowerCase() === r.topic.toLowerCase());
    return serializeCertCourse(r, enrollmentMap.get(r.id), yt);
  });

  if (topic && topic !== 'All') {
    items = items.filter((i) => i.topic.toLowerCase() === topic.toLowerCase());
  }
  if (q) {
    items = items.filter((i) =>
      `${i.topic} ${i.title} ${i.description} ${i.modules.map((m) => m.title).join(' ')}`
        .toLowerCase()
        .includes(q),
    );
  }

  res.json(items);
});

app.post('/api/certifications/:id/modules', requireAuth, (req, res) => {
  const courseId = Number(req.params.id);
  const { module_id, completed, date } = req.body || {};
  const course = db.prepare('SELECT * FROM cert_courses WHERE id = ?').get(courseId);
  if (!course) return res.status(404).json({ error: 'Certification course not found.' });

  const modules = parseJsonArray(course.modules);
  if (!modules.some((m) => m.id === module_id)) {
    return res.status(400).json({ error: 'Invalid module ID.' });
  }

  const now = new Date().toISOString();
  const existing = db
    .prepare('SELECT * FROM course_enrollments WHERE student_id = ? AND course_id = ?')
    .get(req.authStudent.id, courseId);

  const currentSet = new Set(existing ? parseJsonArray(existing.completed_modules) : []);
  if (completed) {
    currentSet.add(module_id);
  } else {
    currentSet.delete(module_id);
  }
  const nextModules = JSON.stringify(Array.from(currentSet));

  if (existing) {
    db.prepare(
      'UPDATE course_enrollments SET completed_modules = ?, updated_at = ? WHERE id = ?',
    ).run(nextModules, now, existing.id);
  } else {
    db.prepare(
      `INSERT INTO course_enrollments (
        student_id, course_id, completed_modules, updated_at
      ) VALUES (?, ?, ?, ?)`,
    ).run(req.authStudent.id, courseId, nextModules, now);
  }

  if (completed) {
    const modTitle = modules.find((m) => m.id === module_id)?.title || module_id;
    recordDailyActivity(req.authStudent.id, {
      date,
      summary: `Module (${course.topic}): ${modTitle}`,
    });
  }

  const updatedEnroll = db
    .prepare('SELECT * FROM course_enrollments WHERE student_id = ? AND course_id = ?')
    .get(req.authStudent.id, courseId);
  const yt = db
    .prepare('SELECT * FROM courses WHERE LOWER(topic) = LOWER(?) LIMIT 1')
    .get(course.topic);

  res.json(serializeCertCourse(course, updatedEnroll, yt));
});

app.post('/api/certifications/:id/complete', requireAuth, (req, res) => {
  const courseId = Number(req.params.id);
  const { answers = {}, date } = req.body || {};
  const course = db.prepare('SELECT * FROM cert_courses WHERE id = ?').get(courseId);
  if (!course) return res.status(404).json({ error: 'Certification course not found.' });

  const modules = parseJsonArray(course.modules);
  const existing = db
    .prepare('SELECT * FROM course_enrollments WHERE student_id = ? AND course_id = ?')
    .get(req.authStudent.id, courseId);

  const doneModules = existing ? parseJsonArray(existing.completed_modules) : [];
  if (doneModules.length < modules.length) {
    return res
      .status(400)
      .json({ error: 'Please complete all course modules before taking the certification exam.' });
  }

  const quiz = QUIZZES[course.topic] || [];
  if (quiz.length === 0) {
    return res.status(400).json({ error: 'No assessment configured for this course.' });
  }

  let correct = 0;
  for (const q of quiz) {
    if (Number(answers[q.id]) === q.answerIndex) {
      correct += 1;
    }
  }

  const percent = Math.round((correct / quiz.length) * 100);
  const passed = percent >= (course.passing_score || 75);
  const now = new Date().toISOString();

  let certCode = existing?.certificate_code || '';
  let completedAt = existing?.completed_at || '';

  if (passed && !certCode) {
    const year = new Date().getFullYear();
    const tag = course.topic.replace(/[^A-Z0-9]/gi, '').toUpperCase() || 'CERT';
    const rand = createSessionToken().slice(0, 6).toUpperCase();
    certCode = `SB-${tag}-${year}-${rand}`;
    completedAt = now;
  }

  if (existing) {
    db.prepare(
      `UPDATE course_enrollments
       SET assessment_score = ?, assessment_total = ?, completed_at = ?, certificate_code = ?, updated_at = ?
       WHERE id = ?`,
    ).run(correct, quiz.length, completedAt, certCode, now, existing.id);
  } else {
    db.prepare(
      `INSERT INTO course_enrollments (
        student_id, course_id, completed_modules, assessment_score,
        assessment_total, completed_at, certificate_code, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    ).run(
      req.authStudent.id,
      courseId,
      JSON.stringify(doneModules),
      correct,
      quiz.length,
      completedAt,
      certCode,
      now,
    );
  }

  if (passed) {
    recordDailyActivity(req.authStudent.id, {
      date,
      quizzes_completed: 1,
      summary: `Earned Certificate: ${course.title} (${percent}%)`,
    });
  }

  const updatedEnroll = db
    .prepare('SELECT * FROM course_enrollments WHERE student_id = ? AND course_id = ?')
    .get(req.authStudent.id, courseId);
  const yt = db
    .prepare('SELECT * FROM courses WHERE LOWER(topic) = LOWER(?) LIMIT 1')
    .get(course.topic);

  res.json({
    passed,
    score: correct,
    total: quiz.length,
    percent,
    passing_score: course.passing_score || 75,
    course: serializeCertCourse(course, updatedEnroll, yt),
  });
});

app.get('/api/certifications/verify/:code', (req, res) => {
  const code = String(req.params.code || '').trim().toUpperCase();
  if (!code) return res.status(400).json({ error: 'Certificate ID is required.' });

  const row = db
    .prepare(
      `SELECT ce.certificate_code, ce.completed_at, ce.assessment_score, ce.assessment_total,
              cc.title AS course_title, cc.topic, cc.duration, cc.instructor,
              st.name AS student_name, st.university, st.major
       FROM course_enrollments ce
       JOIN cert_courses cc ON cc.id = ce.course_id
       JOIN students st ON st.id = ce.student_id
       WHERE UPPER(ce.certificate_code) = ?`,
    )
    .get(code);

  if (!row) {
    return res.status(404).json({ error: 'No certificate found with that ID.' });
  }
  res.json(row);
});

// --- EXCHANGES (PROPOSALS & OFFERS) ---
app.get('/api/exchanges', requireAuth, (req, res) => {
  const studentId = req.authStudent.id;
  const rows = db
    .prepare(
      `SELECT ex.*,
              p.name AS proposer_name, p.avatar_color AS proposer_color, p.major AS proposer_major,
              r.name AS recipient_name, r.avatar_color AS recipient_color, r.major AS recipient_major
       FROM exchanges ex
       JOIN students p ON p.id = ex.proposer_id
       JOIN students r ON r.id = ex.recipient_id
       WHERE ex.proposer_id = ? OR ex.recipient_id = ?
       ORDER BY ex.created_at DESC`,
    )
    .all(studentId, studentId);

  res.json(rows);
});

app.post('/api/exchanges', requireAuth, (req, res) => {
  const {
    recipient_id,
    skill_id = null,
    request_id = null,
    title,
    offer_summary = '',
    initial_message = '',
  } = req.body || {};

  const proposerId = req.authStudent.id;
  if (!recipient_id || !title?.trim()) {
    return res.status(400).json({ error: 'Recipient and title are required.' });
  }
  if (proposerId === Number(recipient_id)) {
    return res.status(400).json({ error: 'Cannot propose an exchange with yourself.' });
  }

  const thread = findOrCreateThread(proposerId, Number(recipient_id), title.trim());
  const now = new Date().toISOString();

  const info = db
    .prepare(
      `INSERT INTO exchanges (
        proposer_id, recipient_id, skill_id, request_id, thread_id,
        title, offer_summary, status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', ?)`,
    )
    .run(
      proposerId,
      Number(recipient_id),
      skill_id ? Number(skill_id) : null,
      request_id ? Number(request_id) : null,
      thread.id,
      title.trim(),
      offer_summary.trim(),
      now,
    );

  const msgBody =
    initial_message.trim() ||
    `Proposed a skill exchange: "${title.trim()}"${offer_summary.trim() ? ` — ${offer_summary.trim()}` : ''}`;

  db.prepare(
    `INSERT INTO messages (thread_id, sender_id, body, kind, meta, created_at)
     VALUES (?, ?, ?, 'text', '{}', ?)`,
  ).run(thread.id, proposerId, msgBody, now);

  db.prepare('UPDATE threads SET topic = ?, updated_at = ? WHERE id = ?').run(
    title.trim(),
    now,
    thread.id,
  );

  const created = db.prepare('SELECT * FROM exchanges WHERE id = ?').get(info.lastInsertRowid);
  broadcast('exchanges:updated', { id: created.id, threadId: thread.id });
  broadcast('threads:updated', { threadId: thread.id });
  res.status(201).json(created);
});

app.patch('/api/exchanges/:id', requireAuth, (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM exchanges WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Exchange not found' });
  if (
    existing.proposer_id !== req.authStudent.id &&
    existing.recipient_id !== req.authStudent.id
  ) {
    return res.status(403).json({ error: 'Not authorized for this exchange.' });
  }

  const { status } = req.body || {};
  if (!['pending', 'accepted', 'completed', 'declined'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  db.prepare('UPDATE exchanges SET status = ? WHERE id = ?').run(status, id);

  if (status === 'accepted' && existing.request_id) {
    db.prepare("UPDATE learning_requests SET status = 'matched' WHERE id = ?").run(existing.request_id);
    broadcast('requests:updated', { id: existing.request_id });
  }

  if (status === 'completed' && existing.status !== 'completed') {
    db.prepare('UPDATE students SET completed_swaps = completed_swaps + 1 WHERE id IN (?, ?)').run(
      existing.proposer_id,
      existing.recipient_id,
    );
    broadcast('students:updated', {});
  }

  if (existing.thread_id) {
    const now = new Date().toISOString();
    const label =
      status === 'accepted'
        ? `Accepted exchange proposal: "${existing.title}"`
        : status === 'completed'
          ? `Marked exchange "${existing.title}" as completed!`
          : status === 'declined'
            ? `Declined exchange proposal: "${existing.title}"`
            : `Updated exchange status to ${status}`;

    db.prepare(
      `INSERT INTO messages (thread_id, sender_id, body, kind, meta, created_at)
       VALUES (?, ?, ?, 'system', '{}', ?)`,
    ).run(existing.thread_id, req.authStudent.id, label, now);

    db.prepare('UPDATE threads SET updated_at = ? WHERE id = ?').run(now, existing.thread_id);
    broadcast('threads:updated', { threadId: existing.thread_id });
  }

  const updated = db.prepare('SELECT * FROM exchanges WHERE id = ?').get(id);
  broadcast('exchanges:updated', { id });
  res.json(updated);
});

// --- CHAT & COLLABORATION THREADS ---
app.get('/api/threads', requireAuth, (req, res) => {
  const studentId = req.authStudent.id;
  ensureAiThreadForStudent(studentId);

  const threads = db
    .prepare(
      `SELECT * FROM threads
       WHERE student_a_id = ? OR student_b_id = ?
       ORDER BY updated_at DESC`,
    )
    .all(studentId, studentId);

  const enriched = threads.map((t) => {
    const partnerId = t.student_a_id === studentId ? t.student_b_id : t.student_a_id;
    const partner = serializeStudent(db.prepare('SELECT * FROM students WHERE id = ?').get(partnerId));
    const lastMessage = serializeMessage(
      db.prepare('SELECT * FROM messages WHERE thread_id = ? ORDER BY id DESC LIMIT 1').get(t.id),
    );
    const taskStats = db
      .prepare(
        `SELECT COUNT(*) AS total, COALESCE(SUM(completed), 0) AS done
         FROM collab_tasks WHERE thread_id = ?`,
      )
      .get(t.id);
    return {
      ...t,
      partner,
      lastMessage,
      taskStats,
    };
  });

  // Put AI Mentor thread first if no human messages are newer, or always keep it easy to find
  enriched.sort((a, b) => {
    if (a.partner?.is_ai && !b.partner?.is_ai) return -1;
    if (!a.partner?.is_ai && b.partner?.is_ai) return 1;
    return String(b.updated_at).localeCompare(String(a.updated_at));
  });

  res.json(enriched);
});

app.post('/api/threads', requireAuth, (req, res) => {
  const { student_b_id, topic = 'Direct Collaboration' } = req.body || {};
  const studentAId = req.authStudent.id;
  if (!student_b_id || Number(student_b_id) === studentAId) {
    return res.status(400).json({ error: 'Valid peer student ID is required.' });
  }
  const thread = findOrCreateThread(studentAId, Number(student_b_id), topic.trim());
  broadcast('threads:updated', { threadId: thread.id });
  res.status(201).json(thread);
});

app.get('/api/threads/:id', requireAuth, (req, res) => {
  const id = Number(req.params.id);
  const viewerId = req.authStudent.id;
  const thread = db.prepare('SELECT * FROM threads WHERE id = ?').get(id);
  if (!thread) return res.status(404).json({ error: 'Thread not found' });
  if (thread.student_a_id !== viewerId && thread.student_b_id !== viewerId) {
    return res.status(403).json({ error: 'Not a participant of this conversation.' });
  }

  const studentA = serializeStudent(
    db.prepare('SELECT * FROM students WHERE id = ?').get(thread.student_a_id),
  );
  const studentB = serializeStudent(
    db.prepare('SELECT * FROM students WHERE id = ?').get(thread.student_b_id),
  );
  const partner = viewerId === thread.student_a_id ? studentB : studentA;

  const messages = db
    .prepare(
      `SELECT m.*, s.name AS sender_name, s.avatar_color AS sender_color, s.is_ai AS sender_is_ai
       FROM messages m
       JOIN students s ON s.id = m.sender_id
       WHERE m.thread_id = ?
       ORDER BY m.id ASC`,
    )
    .all(id)
    .map(serializeMessage);

  const tasks = db
    .prepare(
      `SELECT t.*, s.name AS creator_name
       FROM collab_tasks t
       JOIN students s ON s.id = t.created_by
       WHERE t.thread_id = ?
       ORDER BY t.completed ASC, t.id ASC`,
    )
    .all(id);

  const resources = db
    .prepare(
      `SELECT r.*, s.name AS added_by_name
       FROM collab_resources r
       JOIN students s ON s.id = r.added_by
       WHERE r.thread_id = ?
       ORDER BY r.id DESC`,
    )
    .all(id);

  const exchanges = db
    .prepare('SELECT * FROM exchanges WHERE thread_id = ? ORDER BY id DESC')
    .all(id);

  res.json({
    ...thread,
    studentA,
    studentB,
    partner,
    messages,
    tasks,
    resources,
    exchanges,
  });
});

app.patch('/api/threads/:id', requireAuth, (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM threads WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Thread not found' });
  if (
    existing.student_a_id !== req.authStudent.id &&
    existing.student_b_id !== req.authStudent.id
  ) {
    return res.status(403).json({ error: 'Not authorized for this thread.' });
  }

  const body = req.body || {};
  const now = new Date().toISOString();
  db.prepare(
    `UPDATE threads
     SET topic = ?, shared_notes = ?, next_session_at = ?, next_session_mode = ?, updated_at = ?
     WHERE id = ?`,
  ).run(
    body.topic !== undefined ? String(body.topic).trim() : existing.topic,
    body.shared_notes !== undefined ? String(body.shared_notes) : existing.shared_notes,
    body.next_session_at !== undefined ? String(body.next_session_at).trim() : existing.next_session_at,
    body.next_session_mode !== undefined ? String(body.next_session_mode).trim() : existing.next_session_mode,
    now,
    id,
  );

  const updated = db.prepare('SELECT * FROM threads WHERE id = ?').get(id);
  broadcast('threads:updated', { threadId: id });
  res.json(updated);
});

app.post('/api/threads/:id/messages', requireAuth, async (req, res) => {
  const id = Number(req.params.id);
  const thread = db.prepare('SELECT * FROM threads WHERE id = ?').get(id);
  if (!thread) return res.status(404).json({ error: 'Thread not found' });

  const senderId = req.authStudent.id;
  if (thread.student_a_id !== senderId && thread.student_b_id !== senderId) {
    return res.status(403).json({ error: 'Not a participant of this conversation.' });
  }

  const { body, kind = 'text', meta = {}, autoReply = true } = req.body || {};
  if (!body?.trim()) {
    return res.status(400).json({ error: 'Message body is required.' });
  }

  const now = new Date().toISOString();
  const info = db
    .prepare(
      `INSERT INTO messages (thread_id, sender_id, body, kind, meta, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
    )
    .run(id, senderId, body.trim(), kind, JSON.stringify(meta || {}), now);

  if (kind === 'session_invite' && meta?.when) {
    db.prepare(
      `UPDATE threads SET next_session_at = ?, next_session_mode = ?, updated_at = ? WHERE id = ?`,
    ).run(String(meta.when), String(meta.mode || 'Video Call'), now, id);
  } else {
    db.prepare('UPDATE threads SET updated_at = ? WHERE id = ?').run(now, id);
  }

  const created = serializeMessage(
    db
      .prepare(
        `SELECT m.*, s.name AS sender_name, s.avatar_color AS sender_color, s.is_ai AS sender_is_ai
         FROM messages m JOIN students s ON s.id = m.sender_id
         WHERE m.id = ?`,
      )
      .get(info.lastInsertRowid),
  );

  // Contextual AI Mentor or Demo Peer reply
  const partnerId = thread.student_a_id === senderId ? thread.student_b_id : thread.student_a_id;
  const partner = db.prepare('SELECT * FROM students WHERE id = ?').get(partnerId);
  let replyMessage = null;
  let addedTasks = [];

  if (partner && kind === 'text') {
    if (partner.is_ai) {
      const senderFull = db.prepare('SELECT * FROM students WHERE id = ?').get(senderId);
      const result = await generateAiMentorReply({
        student: senderFull,
        thread,
        userMessage: body.trim(),
      });
      addedTasks = result.addedTasks || [];
      const replyNow = new Date(Date.now() + 250).toISOString();
      const replyInfo = db
        .prepare(
          `INSERT INTO messages (thread_id, sender_id, body, kind, meta, created_at)
           VALUES (?, ?, ?, 'text', '{}', ?)`,
        )
        .run(id, partner.id, result.reply, replyNow);

      db.prepare('UPDATE threads SET updated_at = ? WHERE id = ?').run(replyNow, id);
      replyMessage = serializeMessage(
        db
          .prepare(
            `SELECT m.*, s.name AS sender_name, s.avatar_color AS sender_color, s.is_ai AS sender_is_ai
             FROM messages m JOIN students s ON s.id = m.sender_id
             WHERE m.id = ?`,
          )
          .get(replyInfo.lastInsertRowid),
      );
    } else if (partner.is_demo && autoReply !== false) {
      const senderFull = db.prepare('SELECT * FROM students WHERE id = ?').get(senderId);
      const replyText = generateDemoPeerReply({
        sender: senderFull,
        recipient: partner,
        thread,
        userMessage: body.trim(),
      });
      const replyNow = new Date(Date.now() + 300).toISOString();
      const replyInfo = db
        .prepare(
          `INSERT INTO messages (thread_id, sender_id, body, kind, meta, created_at)
           VALUES (?, ?, ?, 'text', '{}', ?)`,
        )
        .run(id, partner.id, replyText, replyNow);

      db.prepare('UPDATE threads SET updated_at = ? WHERE id = ?').run(replyNow, id);
      replyMessage = serializeMessage(
        db
          .prepare(
            `SELECT m.*, s.name AS sender_name, s.avatar_color AS sender_color, s.is_ai AS sender_is_ai
             FROM messages m JOIN students s ON s.id = m.sender_id
             WHERE m.id = ?`,
          )
          .get(replyInfo.lastInsertRowid),
      );
    }
  }

  broadcast('threads:updated', { threadId: id });
  res.status(201).json({ message: created, reply: replyMessage, addedTasks });
});

app.post('/api/threads/:id/tasks', requireAuth, (req, res) => {
  const id = Number(req.params.id);
  const { title } = req.body || {};
  if (!title?.trim()) {
    return res.status(400).json({ error: 'Task title is required.' });
  }
  const now = new Date().toISOString();
  const info = db
    .prepare(
      `INSERT INTO collab_tasks (thread_id, title, completed, created_by, created_at)
       VALUES (?, ?, 0, ?, ?)`,
    )
    .run(id, title.trim(), req.authStudent.id, now);

  db.prepare('UPDATE threads SET updated_at = ? WHERE id = ?').run(now, id);
  const created = db
    .prepare(
      `SELECT t.*, s.name AS creator_name
       FROM collab_tasks t JOIN students s ON s.id = t.created_by WHERE t.id = ?`,
    )
    .get(info.lastInsertRowid);

  broadcast('threads:updated', { threadId: id });
  res.status(201).json(created);
});

app.patch('/api/threads/:id/tasks/:taskId', requireAuth, (req, res) => {
  const threadId = Number(req.params.id);
  const taskId = Number(req.params.taskId);
  const existing = db
    .prepare('SELECT * FROM collab_tasks WHERE id = ? AND thread_id = ?')
    .get(taskId, threadId);
  if (!existing) return res.status(404).json({ error: 'Task not found' });

  const body = req.body || {};
  const completed = body.completed !== undefined ? (body.completed ? 1 : 0) : existing.completed;
  const title = body.title?.trim() || existing.title;

  db.prepare('UPDATE collab_tasks SET completed = ?, title = ? WHERE id = ?').run(
    completed,
    title,
    taskId,
  );
  db.prepare('UPDATE threads SET updated_at = ? WHERE id = ?').run(
    new Date().toISOString(),
    threadId,
  );

  const updated = db
    .prepare(
      `SELECT t.*, s.name AS creator_name
       FROM collab_tasks t JOIN students s ON s.id = t.created_by WHERE t.id = ?`,
    )
    .get(taskId);
  broadcast('threads:updated', { threadId });
  res.json(updated);
});

app.delete('/api/threads/:id/tasks/:taskId', requireAuth, (req, res) => {
  const threadId = Number(req.params.id);
  const taskId = Number(req.params.taskId);
  db.prepare('DELETE FROM collab_tasks WHERE id = ? AND thread_id = ?').run(taskId, threadId);
  broadcast('threads:updated', { threadId });
  res.json({ deleted: true });
});

app.post('/api/threads/:id/resources', requireAuth, (req, res) => {
  const id = Number(req.params.id);
  const { title, url } = req.body || {};
  if (!title?.trim() || !url?.trim()) {
    return res.status(400).json({ error: 'Title and URL are required.' });
  }
  const normalizedUrl = /^https?:\/\//i.test(url.trim()) ? url.trim() : `https://${url.trim()}`;
  const now = new Date().toISOString();
  const info = db
    .prepare(
      `INSERT INTO collab_resources (thread_id, title, url, added_by, created_at)
       VALUES (?, ?, ?, ?, ?)`,
    )
    .run(id, title.trim(), normalizedUrl, req.authStudent.id, now);

  db.prepare('UPDATE threads SET updated_at = ? WHERE id = ?').run(now, id);
  const created = db
    .prepare(
      `SELECT r.*, s.name AS added_by_name
       FROM collab_resources r JOIN students s ON s.id = r.added_by WHERE r.id = ?`,
    )
    .get(info.lastInsertRowid);

  broadcast('threads:updated', { threadId: id });
  res.status(201).json(created);
});

app.delete('/api/threads/:id/resources/:resourceId', requireAuth, (req, res) => {
  const threadId = Number(req.params.id);
  const resourceId = Number(req.params.resourceId);
  db.prepare('DELETE FROM collab_resources WHERE id = ? AND thread_id = ?').run(
    resourceId,
    threadId,
  );
  broadcast('threads:updated', { threadId });
  res.json({ deleted: true });
});

// --- YOUTUBE COURSES CATALOG ---
function parseYouTubeMeta(rawUrl) {
  const clean = String(rawUrl || '').trim();
  try {
    const u = new URL(clean);
    const listId = u.searchParams.get('list');
    let videoId = u.searchParams.get('v');
    if (!videoId && u.hostname === 'youtu.be') {
      videoId = u.pathname.replace(/^\//, '').split('/')[0];
    }
    if (!videoId && u.pathname.startsWith('/embed/')) {
      videoId = u.pathname.split('/')[2];
    }
    if (videoId) {
      return {
        youtube_url: `https://www.youtube.com/watch?v=${videoId}`,
        embed_url: `https://www.youtube.com/embed/${videoId}`,
        thumbnail_url: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      };
    }
    if (listId) {
      return {
        youtube_url: `https://www.youtube.com/playlist?list=${listId}`,
        embed_url: `https://www.youtube.com/embed/videoseries?list=${listId}`,
        thumbnail_url: '',
      };
    }
  } catch {
    return null;
  }
  return null;
}

app.get('/api/courses', (req, res) => {
  const topic = String(req.query.topic || '').trim();
  const q = String(req.query.q || '').trim().toLowerCase();
  const rows = db.prepare('SELECT * FROM courses ORDER BY id ASC').all();
  let items = rows.map((r) => ({
    ...r,
    topics_covered: parseJsonArray(r.topics_covered),
  }));

  if (topic && topic !== 'All') {
    items = items.filter((c) => c.topic.toLowerCase() === topic.toLowerCase());
  }
  if (q) {
    items = items.filter((c) => {
      const hay = [c.topic, c.title, c.channel, c.description, ...c.topics_covered]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }
  res.json(items);
});

app.post('/api/courses', requireAuth, (req, res) => {
  const {
    topic = 'Java',
    title,
    channel = 'YouTube',
    level = 'Beginner to Intermediate',
    duration = 'Full Course',
    description = '',
    youtube_url,
    topics_covered = [],
  } = req.body || {};

  if (!title?.trim() || !youtube_url?.trim()) {
    return res.status(400).json({ error: 'Title and a valid YouTube URL are required.' });
  }
  const yt = parseYouTubeMeta(youtube_url);
  if (!yt) {
    return res.status(400).json({ error: 'Please provide a valid YouTube video or playlist URL.' });
  }

  const now = new Date().toISOString();
  const info = db
    .prepare(
      `INSERT INTO courses (
        topic, title, channel, level, duration, description,
        youtube_url, embed_url, thumbnail_url, topics_covered, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      topic.trim(),
      title.trim(),
      channel.trim() || 'YouTube',
      level.trim(),
      duration.trim() || 'Full Course',
      description.trim() || `${topic} course shared by ${req.authStudent.name}.`,
      yt.youtube_url,
      yt.embed_url,
      yt.thumbnail_url,
      JSON.stringify(Array.isArray(topics_covered) ? topics_covered : []),
      now,
    );

  const created = db.prepare('SELECT * FROM courses WHERE id = ?').get(info.lastInsertRowid);
  broadcast('courses:updated', { id: created.id });
  res.status(201).json({
    ...created,
    topics_covered: parseJsonArray(created.topics_covered),
  });
});

// --- Serve built frontend in production ---
const distDir = path.resolve(__dirname, '../dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

const PORT = Number(process.env.PORT || 3001);
app.listen(PORT, () => {
  console.log(`SkillBridge API running on http://localhost:${PORT}`);
});
