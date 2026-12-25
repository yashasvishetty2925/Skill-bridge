const TOKEN_KEY = 'skillbridge_auth_token';

export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY) || '';
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function request(path, options = {}) {
  const token = getAuthToken();
  const res = await fetch(path, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    ...options,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  // Auth
  me: () => request('/api/auth/me'),
  login: (payload) => request('/api/auth/login', { method: 'POST', body: payload }),
  signup: (payload) => request('/api/auth/signup', { method: 'POST', body: payload }),
  resetPassword: (payload) =>
    request('/api/auth/reset-password', { method: 'POST', body: payload }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),

  // Students
  getStudents: (q = '') => request(`/api/students${q ? `?q=${encodeURIComponent(q)}` : ''}`),
  getStudent: (id) => request(`/api/students/${id}`),
  updateStudent: (id, payload) => request(`/api/students/${id}`, { method: 'PATCH', body: payload }),

  // Study Hub (Cheat Sheets, Quizzes, Personal Notes)
  getStudyResources: () => request('/api/study/resources'),
  getStudyNotes: (topic = 'All') =>
    request(`/api/study/notes${topic && topic !== 'All' ? `?topic=${encodeURIComponent(topic)}` : ''}`),
  createStudyNote: (payload) => request('/api/study/notes', { method: 'POST', body: payload }),
  updateStudyNote: (id, payload) =>
    request(`/api/study/notes/${id}`, { method: 'PATCH', body: payload }),
  deleteStudyNote: (id) => request(`/api/study/notes/${id}`, { method: 'DELETE' }),
  getQuizAttempts: () => request('/api/study/attempts'),
  saveQuizAttempt: (payload) => request('/api/study/attempts', { method: 'POST', body: payload }),
  getDailyProgress: (today) =>
    request(`/api/study/progress${today ? `?today=${encodeURIComponent(today)}` : ''}`),
  sendStudyHeartbeat: (payload) =>
    request('/api/study/heartbeat', { method: 'POST', body: payload }),
  logDailyProgress: (payload) => request('/api/study/progress', { method: 'POST', body: payload }),
  getCodingProblems: () => request('/api/study/problems'),
  runCodingProblem: (id, payload) =>
    request(`/api/study/problems/${encodeURIComponent(id)}/run`, { method: 'POST', body: payload }),
  submitCodingProblem: (id, payload) =>
    request(`/api/study/problems/${encodeURIComponent(id)}/submit`, { method: 'POST', body: payload }),

  // Certifications
  getCertifications: (params = {}) => {
    const sp = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v && v !== 'All') sp.set(k, v);
    });
    const qs = sp.toString();
    return request(`/api/certifications${qs ? `?${qs}` : ''}`);
  },
  toggleCertModule: (courseId, payload) =>
    request(`/api/certifications/${courseId}/modules`, { method: 'POST', body: payload }),
  submitCertExam: (courseId, payload) =>
    request(`/api/certifications/${courseId}/complete`, { method: 'POST', body: payload }),
  verifyCertificate: (code) =>
    request(`/api/certifications/verify/${encodeURIComponent(code)}`),

  // Exchanges
  getExchanges: () => request('/api/exchanges'),
  createExchange: (payload) => request('/api/exchanges', { method: 'POST', body: payload }),
  updateExchange: (id, payload) =>
    request(`/api/exchanges/${id}`, { method: 'PATCH', body: payload }),

  // Threads & Collaboration
  getThreads: () => request('/api/threads'),
  createThread: (payload) => request('/api/threads', { method: 'POST', body: payload }),
  getThread: (id) => request(`/api/threads/${id}`),
  updateThread: (id, payload) => request(`/api/threads/${id}`, { method: 'PATCH', body: payload }),
  sendMessage: (threadId, payload) =>
    request(`/api/threads/${threadId}/messages`, { method: 'POST', body: payload }),

  addTask: (threadId, payload) =>
    request(`/api/threads/${threadId}/tasks`, { method: 'POST', body: payload }),
  updateTask: (threadId, taskId, payload) =>
    request(`/api/threads/${threadId}/tasks/${taskId}`, { method: 'PATCH', body: payload }),
  deleteTask: (threadId, taskId) =>
    request(`/api/threads/${threadId}/tasks/${taskId}`, { method: 'DELETE' }),

  addResource: (threadId, payload) =>
    request(`/api/threads/${threadId}/resources`, { method: 'POST', body: payload }),
  deleteResource: (threadId, resourceId) =>
    request(`/api/threads/${threadId}/resources/${resourceId}`, { method: 'DELETE' }),

  // YouTube Courses
  getCourses: (params = {}) => {
    const sp = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v && v !== 'All') sp.set(k, v);
    });
    const qs = sp.toString();
    return request(`/api/courses${qs ? `?${qs}` : ''}`);
  },
  createCourse: (payload) => request('/api/courses', { method: 'POST', body: payload }),
};
