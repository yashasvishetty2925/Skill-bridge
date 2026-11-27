import { db, parseJsonArray } from './db.mjs';
import { ensureAiMentorStudent } from './seed.mjs';

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'have', 'what', 'when',
  'where', 'which', 'would', 'could', 'should', 'about', 'want', 'need', 'learn',
  'teach', 'help', 'please', 'can', 'you', 'your', 'are', 'how', 'who', 'into',
  'some', 'more', 'best', 'find', 'give', 'make', 'like', 'just', 'they', 'them',
  'there', 'here', 'know', 'tell', 'explain', 'does', 'will', 'also', 'well',
  'website', 'websiite', 'site', 'platform', 'app', 'page', 'thing', 'things',
  'anything', 'something', 'someone', 'anybody', 'mentor', 'skill', 'skills',
  'swap', 'exchange', 'hey', 'hello', 'hi', 'ur', 'im', 'its', 'ok', 'okay',
  'thanks', 'thank', 'course', 'courses', 'class', 'classes', 'workshop',
  'tutorial', 'tutorials', 'lesson', 'lessons', 'crash', 'basics', 'intro',
  'login', 'signin', 'signup', 'logout', 'account', 'password', 'register',
  'get', 'got', 'avail', 'available', 'offer', 'offered', 'provide',
]);

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasWholeWord(text, term) {
  const clean = term.trim().toLowerCase();
  if (!clean) return false;
  const pattern = new RegExp(`(^|[^a-z0-9+#])${escapeRegex(clean)}([^a-z0-9+#]|$)`, 'i');
  return pattern.test(text);
}

function normalizeText(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/\bwebsi+te\b/g, 'website')
    .replace(/\bphython\b/g, 'python')
    .replace(/\bcpp\b/g, 'c++')
    .replace(/\blog\s*in\b/g, 'login')
    .replace(/\bsign\s*up\b/g, 'signup')
    .replace(/\bsign\s*in\b/g, 'signin')
    .replace(/\blog\s*out\b/g, 'logout');
}

function extractKeywords(text) {
  return normalizeText(text)
    .replace(/[^a-z0-9+#.\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
}

function scoreWordMatch(haystack, keywords) {
  let score = 0;
  for (const kw of keywords) {
    if (kw.length < 3 && !['c', 'r', 'go', 'js', 'ts', 'ai', 'ml', 'ui', 'ux'].includes(kw)) {
      continue;
    }
    if (hasWholeWord(haystack, kw)) score += 1;
  }
  return score;
}

const KNOWLEDGE_TOPICS = [
  {
    id: 'java',
    name: 'Java',
    keys: ['java', 'jvm', 'jdk', 'oop', 'polymorphism', 'inheritance', 'encapsulation', 'interface', 'abstract class', 'arraylist', 'hashmap'],
    answer: (q) => {
      if (hasWholeWord(q, 'polymorphism') || hasWholeWord(q, 'oop') || hasWholeWord(q, 'inheritance') || hasWholeWord(q, 'encapsulation')) {
        return `In **Java OOP**, the four pillars work together like this:\n• **Encapsulation**: Keep fields \`private\` and expose controlled \`public\` getters/setters.\n• **Inheritance**: Reuse shared behavior with \`extends\` (a subclass inherits non-private members).\n• **Polymorphism**: One interface or parent type, multiple behaviors — via method overriding (\`@Override\`) at runtime or overloading at compile time.\n• **Abstraction**: Hide implementation details using \`abstract class\` or \`interface\`.\n\nWant a quick Java code example or a practice problem?`;
      }
      if (hasWholeWord(q, 'interface') || hasWholeWord(q, 'abstract')) {
        return `In Java:\n• Use an **interface** to define a capability contract (e.g. \`Comparable\`, \`Runnable\`) — a class can \`implements\` multiple interfaces.\n• Use an **abstract class** when closely related classes share state (instance fields/constructors) and partial implementation via \`extends\` (single inheritance only).`;
      }
      if (hasWholeWord(q, 'hashmap') || hasWholeWord(q, 'arraylist') || hasWholeWord(q, 'collection')) {
        return `Quick Java Collections rule of thumb:\n• **ArrayList**: Fast O(1) random index access, great for ordered lists.\n• **LinkedList**: Fast O(1) insert/remove at ends, O(n) index lookup.\n• **HashMap<K, V>**: Average O(1) key lookup/insert (keys must implement \`hashCode()\` & \`equals()\`).\n• **HashSet<T>**: Fast O(1) uniqueness checks.`;
      }
      return `**Java** is a strongly typed, object-oriented language running on the JVM (write once, run anywhere). For strong fundamentals, focus on:\n1. **OOP & Interfaces** (classes, encapsulation, polymorphism)\n2. **Collections Framework** (\`List\`, \`Set\`, \`Map\`, \`Queue\`)\n3. **Streams & Generics** (\`<T>\`, \`.stream().filter().map()\`) and **Exception Handling**.\n\nAsk me about any Java concept (like \`HashMap\`, OOP, threads, or syntax) and I'll walk through it with you!`;
    },
    steps: [
      'Review Java OOP pillars (classes, interfaces, overriding)',
      'Practice ArrayList, HashMap, and HashSet with 5 small exercises',
      'Solve 3 string & array problems in Java without IDE autocomplete',
      'Post your Java skill listing or find a DSA swap partner',
    ],
  },
  {
    id: 'dsa',
    name: 'Data Structures & Algorithms (DSA)',
    keys: ['dsa', 'data structure', 'data structures', 'algorithm', 'algorithms', 'big o', 'complexity', 'binary search', 'linked list', 'stack', 'queue', 'tree', 'bst', 'graph', 'bfs', 'dfs', 'recursion', 'dynamic programming', 'dp', 'sorting', 'quicksort', 'mergesort', 'leetcode'],
    answer: (q) => {
      if (hasWholeWord(q, 'binary search')) {
        return `**Binary Search** finds a target in a **sorted** array in **O(log n)** time by halving the search space each step:\n1. Set \`left = 0\`, \`right = n - 1\`.\n2. While \`left <= right\`, compute \`mid = left + (right - left) / 2\` (avoids integer overflow).\n3. If \`arr[mid] == target\` return \`mid\`; if \`arr[mid] < target\` set \`left = mid + 1\`; else \`right = mid - 1\`.\n\nPro tip: Beyond finding exact values, binary search also works on monotonic "answer spaces" (like minimum capacity or speed)!`;
      }
      if (hasWholeWord(q, 'stack') || hasWholeWord(q, 'queue')) {
        return `• **Stack (LIFO — Last In, First Out)**: \`push()\`, \`pop()\`, \`peek()\` all run in **O(1)**. Used for undo history, balanced parentheses, DFS, and call stacks.\n• **Queue (FIFO — First In, First Out)**: \`offer()/enqueue\`, \`poll()/dequeue\` in **O(1)**. Used for BFS shortest paths, task scheduling, and level-order tree traversal.\n\nIn Java, prefer \`ArrayDeque\` over the legacy \`Stack\` class for both stacks and queues!`;
      }
      if (hasWholeWord(q, 'linked list')) {
        return `A **Linked List** stores nodes where each node holds data + a \`next\` pointer (and \`prev\` in doubly linked lists):\n• **Pros**: O(1) insertion/deletion when you already have the node/head.\n• **Cons**: O(n) random access (no indexing like arrays) and extra pointer memory.\n• **Top interview patterns**: Fast & slow pointers (cycle detection, finding middle) and in-place pointer reversal.`;
      }
      if (hasWholeWord(q, 'bfs') || hasWholeWord(q, 'dfs') || hasWholeWord(q, 'graph') || hasWholeWord(q, 'tree')) {
        return `**Trees & Graphs Traversal**:\n• **BFS (Breadth-First Search)**: Uses a **Queue** to explore level by level — ideal for **shortest path** in unweighted graphs and level-order tree traversal.\n• **DFS (Depth-First Search)**: Uses **Recursion / Stack** to explore as deep as possible before backtracking — ideal for cycle detection, topological sort, and tree path problems.\n\nAlways track a \`visited\` set on graphs so you don't loop infinitely!`;
      }
      if (hasWholeWord(q, 'dynamic programming') || hasWholeWord(q, 'dp')) {
        return `**Dynamic Programming (DP)** optimizes problems that have **overlapping subproblems** and **optimal substructure**:\n1. Define the **state** clearly (what does \`dp[i]\` or \`dp[i][j]\` mean?).\n2. Write the **recurrence relation** (how to compute \`dp[i]\` from smaller states).\n3. Set **base cases** and choose **top-down memoization** (recursion + cache) or **bottom-up tabulation** (loops).\n\nGreat starter DP problems: Climbing Stairs, House Robber, Coin Change, Longest Common Subsequence.`;
      }
      if (hasWholeWord(q, 'big o') || hasWholeWord(q, 'complexity')) {
        return `**Big-O Time Complexity** measures how runtime grows as input size \`n\` scales:\n• **O(1)**: HashMap lookup, array index access\n• **O(log n)**: Binary search, balanced BST lookup\n• **O(n)**: Single loop, two-pointer scan\n• **O(n log n)**: Merge sort, quicksort (avg), heap sort\n• **O(n²)**: Nested loops over pairs\n• **O(2ⁿ)**: Generating all subsets without pruning`;
      }
      return `**DSA (Data Structures & Algorithms)** is about organizing data efficiently and solving problems with minimal time and memory. The smartest order to learn it is:\n1. **Arrays, Hashing & Two Pointers**\n2. **Stacks, Queues & Linked Lists**\n3. **Trees, Recursion & Binary Search**\n4. **Graphs (BFS/DFS), Heaps & Dynamic Programming**\n\nAsk me about any specific topic (e.g. Binary Search, BFS vs DFS, Big-O, or DP) or ask for a **DSA study plan** to add milestones to your checklist!`;
    },
    steps: [
      'Master Arrays, HashMaps, and Two-Pointer / Sliding Window patterns',
      'Practice Stack, Queue, and Linked List pointer problems',
      'Solve 5 Binary Search & Binary Tree (DFS/BFS) questions',
      'Book a mock technical interview with George Shao via Student Profiles',
    ],
  },
  {
    id: 'react',
    name: 'React & Frontend',
    keys: ['react', 'frontend', 'hook', 'hooks', 'component', 'jsx', 'state', 'useeffect', 'usestate'],
    answer: () =>
      `In **React**, keep your architecture clean with three core habits:\n1. **Minimal State**: Store only what can't be derived from existing props/state.\n2. **Component Composition**: Break large screens into small single-purpose components passing data via props.\n3. **Effects for Syncing**: Use \`useEffect\` only to sync with external systems (APIs, timers, event streams) — not for transforming data you can compute during render.\n\nWant a 4-step React study plan or a peer mentor recommendation?`,
    steps: [
      'Sketch component hierarchy & decide where state lives',
      'Build 2 reusable UI components with clean props',
      'Connect one live API endpoint with loading & error states',
      'Pair-review component structure with a React mentor',
    ],
  },
  {
    id: 'python',
    name: 'Python & Data',
    keys: ['python', 'pandas', 'numpy', 'script', 'automation', 'machine learning', 'ml'],
    answer: () =>
      `For **Python & Data Science**, focus on writing readable, Pythonic code (list comprehensions, dictionaries, clean functions) and mastering **Pandas** for data wrangling (\`.read_csv()\`, \`.info()\`, \`.groupby()\`, \`.merge()\`).\n\nWhat specifically are you building or learning in Python?`,
    steps: [
      'Set up virtual environment and load a sample CSV dataset',
      'Practice filtering, groupby, and merging two tables in Pandas',
      'Build one mini automation script or summary chart',
      'Review edge cases and clean code style with a peer',
    ],
  },
  {
    id: 'sql',
    name: 'SQL & Databases',
    keys: ['sql', 'database', 'sqlite', 'postgres', 'mysql', 'query', 'join', 'window function'],
    answer: () =>
      `To master **SQL** quickly:\n• **JOINs**: \`INNER JOIN\` keeps matching rows in both tables; \`LEFT JOIN\` keeps all rows from the left table.\n• **Aggregations**: \`GROUP BY\` summarizes rows, and \`HAVING\` filters after grouping (unlike \`WHERE\`, which filters before).\n• **Window Functions**: \`ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...)\` lets you rank or compute running totals without collapsing rows.`,
    steps: [
      'Write 5 multi-table JOIN queries on a sample schema',
      'Practice GROUP BY aggregations with HAVING filters',
      'Solve 3 window-function problems (top-N per category)',
      'Run a mock 30-min SQL walkthrough with a peer mentor',
    ],
  },
  {
    id: 'figma',
    name: 'Figma & UI/UX Design',
    keys: ['figma', 'ui', 'ux', 'design', 'prototype', 'auto-layout', 'wireframe'],
    answer: () =>
      `In **Figma**, the fastest way to level up is:\n1. Use **Auto-Layout** (\`Shift + A\`) on cards, navbars, and buttons so layouts adapt automatically.\n2. Turn repeated elements into **Components with Variants**.\n3. Define **Text & Color Styles/Variables** early so your screens stay consistent.`,
    steps: [
      'Define typography scale and 4–5 color styles/variables',
      'Build a responsive card component using Auto-Layout',
      'Assemble a 3-screen mobile + desktop wireframe flow',
      'Run a 20-min UI/UX critique session with a peer mentor',
    ],
  },
  {
    id: 'spanish',
    name: 'Spanish',
    keys: ['spanish', 'espanol', 'hablar'],
    answer: () =>
      `The fastest way to improve **conversational Spanish** is short, regular speaking practice (20–30 minutes, 2x a week) centered on everyday scenarios — ordering food, talking about classes, and weekend plans — plus learning high-frequency connector phrases like *por eso*, *en realidad*, and *depende*.`,
    steps: [
      'Prepare 10 go-to conversational phrases & connectors',
      'Do a 15-min café or campus-life roleplay without notes',
      'Record 5 new idioms/corrections from your partner',
      'Schedule a second 30-min speaking check-in this week',
    ],
  },
  {
    id: 'japanese',
    name: 'Japanese',
    keys: ['japanese', 'jlpt', 'kanji', 'nihongo'],
    answer: () =>
      `For **Japanese**, pair short shadowing drills (repeating natural audio rhythm) with core conversational patterns like \`〜てみる\` (try doing), \`〜ほうがいい\` (better to), and \`〜と思います\` (I think) so you can speak naturally even with beginner vocabulary.`,
    steps: [
      'Pick 1 everyday topic (hobbies, food, classes)',
      'Practice 8 core sentence patterns aloud for 10 minutes',
      'Do a 20-min casual speaking swap with a peer partner',
      'Review kanji & vocab flashcards from the session',
    ],
  },
  {
    id: 'math',
    name: 'Math & Linear Algebra',
    keys: ['linear algebra', 'eigenvalue', 'eigenvalues', 'matrix', 'matrices', 'vector', 'calculus', 'statistics'],
    answer: () =>
      `In **Linear Algebra**, think geometrically: a matrix is a linear transformation of space. An **eigenvector** is a special direction that only gets scaled (never rotated off its line) by that matrix, and its **eigenvalue** \`λ\` is the scaling factor (\`Av = λv\`).`,
    steps: [
      'Visualize 2x2 matrix transformations (rotation, shear, scaling)',
      'Work through 4 characteristic polynomial & eigenvector problems',
      'Connect orthogonality and diagonalization to projection',
      'Teach one solved problem aloud to verify understanding',
    ],
  },
  {
    id: 'c',
    name: 'C Programming',
    keys: ['c', 'pointers', 'pointer', 'malloc', 'calloc', 'struct', 'structs'],
    answer: () =>
      `In **C**, everything builds around memory and control:\n• **Pointers** store memory addresses (\`int *p = &x;\`, \`*p\` dereferences).\n• **Dynamic Memory**: Use \`malloc\`/\`calloc\` and always \`free()\` allocated blocks.\n• **Structs**: Group related variables into custom data types.\n\nCheck out the **C Programming Full Course** in our **Courses** tab to watch step-by-step!`,
    steps: [
      'Master variables, loops, functions, and arrays in C',
      'Practice pointer arithmetic, & address-of, and * dereferencing',
      'Build a small program using structs and dynamic memory (malloc/free)',
      'Watch Bro Code’s C Full Course in the Courses tab',
    ],
  },
  {
    id: 'c++',
    name: 'C++',
    keys: ['c++', 'stl', 'vector', 'vectors', 'iostream'],
    answer: () =>
      `**C++** combines low-level speed with OOP and the **STL (Standard Template Library)** — \`std::vector\`, \`std::unordered_map\`, \`std::set\`, \`std::sort\`, and \`std::priority_queue\` make it a top choice for competitive programming and systems work.\n\nYou can watch the full **C++ Tutorial for Beginners** course right in the **Courses** tab!`,
    steps: [
      'Learn C++ syntax, references, and pointers',
      'Practice classes, constructors, and inheritance',
      'Use STL containers: vector, map, set, and priority_queue',
      'Watch the C++ Full Course in the Courses tab',
    ],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    keys: ['javascript', 'js', 'dom', 'async', 'await', 'promise', 'promises', 'es6'],
    answer: () =>
      `For **JavaScript**, focus on:\n1. **Core ES6**: \`const\`/\`let\`, arrow functions, destructuring, and array methods (\`.map()\`, \`.filter()\`, \`.reduce()\`).\n2. **Async JS**: Promises and \`async\`/\`await\` with \`fetch()\`.\n3. **DOM Manipulation**: Querying elements, handling events, and updating UI state.\n\nWatch **JavaScript Programming - Full Course** right inside our **Courses** tab!`,
    steps: [
      'Practice variables, functions, objects, and array methods',
      'Build an interactive DOM mini-app with event listeners',
      'Fetch live JSON data using async/await',
      'Watch freeCodeCamp’s JavaScript Full Course in the Courses tab',
    ],
  },
  {
    id: 'music',
    name: 'Music & Audio Production',
    keys: ['ableton', 'audio', 'music', 'mixing', 'podcast', 'guitar', 'piano'],
    answer: () =>
      `For **audio mixing & music production**, clean recordings and balance beat heavy effects: gain-stage tracks comfortably below clipping (-12 dB to -6 dB), use a gentle high-pass filter on vocals/guitars to clear low-end mud, and apply light compression (2:1–3:1) for consistency.`,
    steps: [
      'Record or import clean stems with proper gain staging',
      'Apply subtractive EQ to remove low-end rumble and mud',
      'Balance vocal/instrument dynamics with gentle compression',
      'Compare mix against a reference track with a peer mentor',
    ],
  },
];

function formatAboutWebsite(student) {
  const offered = parseJsonArray(student?.skills_offered_tags);
  const wanted = parseJsonArray(student?.skills_wanted_tags);
  const totalStudents = db.prepare('SELECT COUNT(*) AS c FROM students WHERE is_ai = 0').get().c;
  const totalCourses = db.prepare('SELECT COUNT(*) AS c FROM courses').get().c;
  const totalCerts = db.prepare('SELECT COUNT(*) AS c FROM cert_courses').get().c;

  let personalized = '';
  if (offered.length || wanted.length) {
    personalized = `\n\nFor your account (**${student.name}**): since you want to learn **${
      wanted.join(', ') || 'new topics'
    }**, jump into **Study Hub** for cheat sheets & notes, **Courses** to watch videos, or **Certifications** to take 20-question exams and earn verified certificates!`;
  }

  return (
    `**SkillBridge** is a student learning & peer-collaboration platform with **${totalStudents} student profiles**, **${totalCourses} free YouTube courses**, and **${totalCerts} certification tracks**.\n\n` +
    `Here are the main sections of the website:\n` +
    `1. **Study Hub**: Instant cheat sheets (DSA, Java, Python, C, C++, JS), a 25m/5m Pomodoro focus timer, and your personal study notes & doubts.\n` +
    `2. **Courses**: Watch full-length YouTube courses for DSA, Java, Python, C, C++, and JavaScript right inside the site.\n` +
    `3. **Progress**: Automatic live study-time tracking, 28-day activity heatmap, and daily learning streaks.\n` +
    `4. **Certifications**: Complete structured course modules and pass the 20-question final exam (75%+) to earn downloadable, verifiable Certificates of Completion.\n` +
    `5. **Student Profiles & Chat/Collab**: Explore classmates (with LinkedIn links) and collaborate with peers or me (your AI Mentor).` +
    personalized
  );
}

async function tryExternalLlm({ student, history, userMessage }) {
  const geminiKey = process.env.GEMINI_API_KEY;
  if (!geminiKey) return null;

  try {
    const skills = db
      .prepare(
        `SELECT sk.title, sk.category, sk.level, sk.format, sk.duration, st.name AS mentor
         FROM skills sk JOIN students st ON st.id = sk.student_id LIMIT 12`,
      )
      .all();

    const systemPrompt =
      `You are SkillBridge AI Mentor, a friendly, concise assistant inside the SkillBridge Student Learning & Collaboration Platform. ` +
      `The platform sections are: Study Hub (Focus Timer, Practice Quizzes, Cheat Sheets, Study Notes), Courses (YouTube courses for DSA, Java, Python, C, C++, JavaScript), Progress (auto-tracked study time & daily streaks), Certifications (module tracks, final exam, downloadable verified certificates), Student Profiles, and Chat & Collab. ` +
      `Current student: ${student.name} (${student.year}, ${student.major}). Teaches: ${student.skills_offered_tags}. Wants to learn: ${student.skills_wanted_tags}. ` +
      `Answer the student's exact question directly, naturally, and accurately.`;

    const contents = [
      ...history.slice(-8).map((m) => ({
        role: m.sender_id === student.id ? 'user' : 'model',
        parts: [{ text: m.body }],
      })),
      { role: 'user', parts: [{ text: userMessage }] },
    ];

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
        geminiKey,
      )}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
        }),
      },
    );
    if (!res.ok) return null;
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return text ? text.trim() : null;
  } catch {
    return null;
  }
}

export function ensureAiThreadForStudent(studentId) {
  const ai = ensureAiMentorStudent();
  const sid = Number(studentId);
  if (!sid || sid === ai.id) return null;

  const existing = db
    .prepare(
      `SELECT * FROM threads
       WHERE (student_a_id = ? AND student_b_id = ?)
          OR (student_a_id = ? AND student_b_id = ?)
       LIMIT 1`,
    )
    .get(sid, ai.id, ai.id, sid);

  if (existing) return existing;

  const student = db.prepare('SELECT * FROM students WHERE id = ?').get(sid);
  if (!student) return null;

  const wanted = parseJsonArray(student.skills_wanted_tags);
  const offered = parseJsonArray(student.skills_offered_tags);
  const now = new Date().toISOString();

  const info = db
    .prepare(
      `INSERT INTO threads (
        student_a_id, student_b_id, topic, shared_notes,
        next_session_at, next_session_mode, updated_at
      ) VALUES (?, ?, ?, ?, '', 'AI Mentor Chat', ?)`,
    )
    .run(
      sid,
      ai.id,
      'AI Study & Skill Matching Assistant',
      'Ask the AI Mentor anything:\n- How SkillBridge works\n- Questions on Java, DSA, React, Python, SQL, Figma, Math\n- Matching peers & skill listings\n- Study roadmaps (auto-added to your checklist!)',
      now,
    );

  const threadId = Number(info.lastInsertRowid);
  const wantedNote = wanted.length ? ` Since you want to learn ${wanted.join(', ')},` : '';
  const offeredNote = offered.length ? ` and can teach ${offered.join(', ')},` : '';

  const welcome =
    `Hi ${student.name}! I'm your SkillBridge AI Mentor.` +
    (wantedNote || offeredNote
      ? `${wantedNote}${offeredNote} feel free to ask me anything about your subjects, study plans, or how the platform works.`
      : ' Ask me anything about the platform, peer matches, or any topic you are studying!');

  db.prepare(
    `INSERT INTO messages (thread_id, sender_id, body, kind, meta, created_at)
     VALUES (?, ?, ?, 'text', '{}', ?)`,
  ).run(threadId, ai.id, welcome, now);

  return db.prepare('SELECT * FROM threads WHERE id = ?').get(threadId);
}

export async function generateAiMentorReply({ student, thread, userMessage }) {
  const raw = String(userMessage || '').trim();
  const lower = normalizeText(raw);
  const addedTasks = [];

  const history = db
    .prepare('SELECT * FROM messages WHERE thread_id = ? ORDER BY id ASC')
    .all(thread.id);

  // If GEMINI_API_KEY is configured, use the live LLM first
  const llmReply = await tryExternalLlm({ student, history, userMessage: raw });
  if (llmReply) {
    return { reply: llmReply, addedTasks };
  }

  const studentOffered = parseJsonArray(student?.skills_offered_tags);
  const studentWanted = parseJsonArray(student?.skills_wanted_tags);

  const allSkills = db
    .prepare(
      `SELECT sk.*, st.name AS student_name, st.major AS student_major, st.availability AS student_availability
       FROM skills sk
       JOIN students st ON st.id = sk.student_id
       WHERE sk.student_id != ? AND st.is_ai = 0`,
    )
    .all(student.id);

  const allStudents = db
    .prepare('SELECT * FROM students WHERE id != ? AND is_ai = 0')
    .all(student.id);

  const allRequests = db
    .prepare(
      `SELECT lr.*, st.name AS student_name
       FROM learning_requests lr
       JOIN students st ON st.id = lr.student_id
       WHERE lr.student_id != ? AND lr.status = 'open'`,
    )
    .all(student.id);

  // 1. Gratitude / acknowledgment
  if (/^(thanks|thank you|thx|ty|got it|cool|awesome|nice|great|ok|okay)[\s!.]*$/i.test(raw)) {
    return {
      reply: `You're welcome, ${student.name.split(' ')[0]}! Let me know anytime if you want help with a topic, a study checklist, or finding a peer to swap skills with.`,
      addedTasks,
    };
  }

  // 2. Pure greeting
  if (/^(hi|hello|hey|hiya|good morning|good afternoon|good evening|sup)[\s!?.]*$/i.test(raw)) {
    return {
      reply: `Hey ${student.name.split(' ')[0]}! How can I help you today? You can ask me about how SkillBridge works, ask a technical/study question${
        studentWanted.length ? ` (like ${studentWanted.join(' or ')})` : ''
      }, or ask me to find peer mentors and build a study plan.`,
      addedTasks,
    };
  }

  // 3. SPECIFIC ACCOUNT / LOGIN / SIGNUP / LOGOUT QUESTIONS (check BEFORE general website check!)
  if (/\b(login|signin|signup|logout|log out|register|create account|password|switch account)\b/i.test(lower)) {
    if (/\b(logout|log out|sign out)\b/i.test(lower)) {
      return {
        reply:
          `To **log out**, click the **Log Out** button in the top-right navigation bar. After logging out, you can sign back in with another student account or create a new one anytime.`,
        addedTasks,
      };
    }
    if (/\b(signup|register|create account|new account)\b/i.test(lower)) {
      return {
        reply:
          `To **sign up** for a new student account:\n` +
          `1. Click **Sign Up** in the top-right bar (or switch to the **Create Account** tab on the Login / Sign Up screen).\n` +
          `2. Enter your name, campus email, password (6+ characters), major, university, and the skills you teach & want to learn.\n` +
          `3. Submit — you'll be logged in immediately with your own profile and AI Mentor room!`,
        addedTasks,
      };
    }
    return {
      reply:
        `To **log in** on SkillBridge:\n` +
        `1. If you're currently signed in, click **Log Out** in the top-right corner first (you're currently logged in as **${student.name}**).\n` +
        `2. Click **Log In** in the top-right bar (or open the **Login / Sign Up** tab).\n` +
        `3. Enter your registered campus email and password — or use one of the **Quick Demo Student Login** buttons (password: \`demo1234\`) to test another student account.\n` +
        `4. Need a brand-new account? Switch to the **Create Account** tab to sign up!`,
      addedTasks,
    };
  }

  // 4. Specific how-to questions about certificates, notes, profile, collaboration
  if (/\b(certificate|certificates|certification|certified|exam)\b/i.test(lower)) {
    return {
      reply:
        `To earn a **Certificate** on SkillBridge:\n` +
        `1. Open the **Certifications** tab and pick any track (**DSA, Java, Python, C, C++, or JavaScript**).\n` +
        `2. Complete and check off all modules in that track.\n` +
        `3. Pass the **Final Certification Exam** (75%+).\n` +
        `4. Your official Certificate with a unique verifiable ID (\`SB-...\`) is issued immediately — you can **Print / Save PDF** or **Download PNG Certificate**!`,
      addedTasks,
    };
  }

  if (/\bhow\b.*\b(post|create|add|edit|delete|remove|update)\b.*\b(note|profile|course)\b/i.test(lower)) {
    return {
      reply:
        `Here's how to manage your items on SkillBridge:\n` +
        `• **Save Study Notes**: Open **Study Hub** and add a note or doubt under *My Study Notes & Doubts*.\n` +
        `• **Share a YouTube Course**: Go to **Courses** and click **+ Share YouTube Course**.\n` +
        `• **Edit Your Profile**: Click your name badge in the top-right bar, then click **Edit My Profile**.`,
      addedTasks,
    };
  }

  if (/\bhow\b.*\b(swap|exchange|schedule|session|collaborate|chat)\b/i.test(lower)) {
    return {
      reply:
        `To collaborate with a peer:\n` +
        `1. Open **Student Profiles** and click **Chat & Collab** on any classmate.\n` +
        `2. That opens a shared **Chat & Collab** room.\n` +
        `3. Use **Schedule Session** in chat and track goals together in the **Shared Checklist** and **Shared Notes** on the right!`,
      addedTasks,
    };
  }

  // 5. General questions about the website / SkillBridge / who are you
  const asksAboutWebsite =
    /\b(about your website|about the website|about ur website|about this website|about skillbridge|what is skillbridge|what is this website|how does this website work|how does this platform work|how it works|what can you do|who are you|tell me more about.*website|know about.*website)\b/i.test(
      lower,
    );

  if (asksAboutWebsite) {
    return { reply: formatAboutWebsite(student), addedTasks };
  }

  // Detect topic from current message (and ONLY explicit continuation phrases use history)
  let matchedTopic = KNOWLEDGE_TOPICS.find((t) =>
    t.keys.some((k) => hasWholeWord(lower, k)),
  );

  const isExplicitFollowUp =
    /^(tell me more|more|give me an example|example|another example|elaborate|continue|explain that|go deeper|details)[\s?!.]*$/i.test(
      raw,
    );

  if (!matchedTopic && isExplicitFollowUp) {
    const recentText = history
      .slice(-4)
      .map((m) => m.body.toLowerCase())
      .join(' ');
    matchedTopic = KNOWLEDGE_TOPICS.find((t) =>
      t.keys.some((k) => hasWholeWord(recentText, k)),
    );
  }

  const keywords = extractKeywords(raw);
  const asksAvailability =
    /\b(can i get|is there|do you have|anyone teaching|who teaches|who can teach|find|match|mentor|peer|tutor|recommend|course|courses|class|classes|workshop)\b/i.test(
      lower,
    );
  const asksForStudyPlan =
    /\b(plan|roadmap|checklist|steps|curriculum|how should i start|where do i start|prepare for)\b/i.test(
      lower,
    );
  const asksForDraft =
    /\b(draft|intro message|outreach|proposal|write me a message|how do i ask)\b/i.test(lower);
  const asksWhoNeedsHelp =
    /\b(who needs|open requests|who wants to learn|can i teach|help someone)\b/i.test(lower);

  const searchTerms = keywords.length
    ? keywords
    : matchedTopic
      ? [matchedTopic.id]
      : [];

  const rankedSkills = searchTerms.length
    ? allSkills
        .map((sk) => {
          const tags = parseJsonArray(sk.tags).join(' ');
          const hay = `${sk.title} ${sk.category} ${sk.description} ${tags}`;
          return { ...sk, score: scoreWordMatch(hay, searchTerms) };
        })
        .filter((s) => s.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
    : [];

  const rankedPeers = searchTerms.length
    ? allStudents
        .map((st) => {
          const off = parseJsonArray(st.skills_offered_tags);
          const want = parseJsonArray(st.skills_wanted_tags);
          const hay = `${st.name} ${st.major} ${st.bio} ${off.join(' ')}`;
          let score = scoreWordMatch(hay, searchTerms);
          const mutual = studentOffered.some((mySkill) =>
            want.some((theirWant) => theirWant.toLowerCase().includes(mySkill.toLowerCase())),
          );
          if (score > 0 && mutual) score += 1.5;
          return { ...st, off, want, mutual, score };
        })
        .filter((p) => p.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
    : [];

  // 6. Who needs help / open learning requests
  if (asksWhoNeedsHelp) {
    const matchTerms = keywords.length
      ? keywords
      : studentOffered.flatMap((s) => extractKeywords(s));
    const matchedReqs = allRequests
      .map((r) => ({
        ...r,
        score: scoreWordMatch(`${r.title} ${r.category} ${r.description}`, matchTerms),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    if (matchedReqs.length > 0) {
      const lines = matchedReqs.map(
        (r) =>
          `• **${r.title}** — by ${r.student_name} (${r.preferred_format}, ${r.timeframe})${
            r.can_offer ? ` · Can offer: ${r.can_offer}` : ''
          }`,
      );
      return {
        reply: `Here are open learning requests right now:\n${lines.join('\n')}\n\nOpen the **Learning Requests** tab and click **Offer to Teach** on any of these to start a swap!`,
        addedTasks,
      };
    }
  }

  // 7. Study plan / checklist request
  if (asksForStudyPlan) {
    const topicLabel =
      matchedTopic?.name || (keywords.length ? keywords.join(' ') : studentWanted[0] || 'your goal');
    const steps = matchedTopic?.steps || [
      `Define one concrete mini-project or target for ${topicLabel}`,
      `Complete a 30-min foundational practice session on ${topicLabel}`,
      `Post a Learning Request or book a peer swap on SkillBridge`,
      `Review notes & pin key study links in your Collaboration Workspace`,
    ];

    const existingTitles = new Set(
      db
        .prepare('SELECT title FROM collab_tasks WHERE thread_id = ?')
        .all(thread.id)
        .map((t) => t.title.toLowerCase()),
    );

    const now = new Date().toISOString();
    const insertTask = db.prepare(
      'INSERT INTO collab_tasks (thread_id, title, completed, created_by, created_at) VALUES (?, ?, 0, ?, ?)',
    );
    const ai = ensureAiMentorStudent();

    for (const step of steps) {
      if (!existingTitles.has(step.toLowerCase())) {
        const info = insertTask.run(thread.id, step, ai.id, now);
        addedTasks.push({ id: Number(info.lastInsertRowid), title: step });
      }
    }

    return {
      reply:
        `Here is a 4-step study plan for **${topicLabel}**:\n` +
        steps.map((s, i) => `${i + 1}. ${s}`).join('\n') +
        (addedTasks.length
          ? `\n\nI also added these ${addedTasks.length} tasks to your **Shared Checklist** on the right!`
          : ''),
      addedTasks,
    };
  }

  // 8. Draft a swap proposal / intro message
  if (asksForDraft) {
    const target = rankedPeers[0];
    const targetName = target ? target.name.split(' ')[0] : 'there';
    const learnTopic =
      (keywords.length ? keywords.join(' ') : null) ||
      (target ? target.off[0] : null) ||
      studentWanted[0] ||
      'your skill workshop';
    const offerTopic = studentOffered.length ? studentOffered.slice(0, 2).join(' or ') : 'my skills';

    return {
      reply: `Here's a message you can send:\n\n"Hey ${targetName}! I'm ${student.name} (${student.year}, ${student.major}). I'd love to learn **${learnTopic}** with you — in return, I can teach you **${offerTopic}**. Would a 45-min session this week work for you?"`,
      addedTasks,
    };
  }

  // 9. Asking whether a course / mentor / listing is available on SkillBridge ("i want java course can i get here", "who can teach me figma?")
  if (asksAvailability) {
    const allCourses = db.prepare('SELECT * FROM courses ORDER BY id ASC').all();
    const matchedCourses = searchTerms.length
      ? allCourses
          .map((c) => ({
            ...c,
            score: scoreWordMatch(
              `${c.topic} ${c.title} ${c.channel} ${parseJsonArray(c.topics_covered).join(' ')}`,
              searchTerms,
            ),
          }))
          .filter((c) => c.score > 0)
          .sort((a, b) => b.score - a.score)
          .slice(0, 3)
      : [];

    if (matchedCourses.length > 0 || rankedSkills.length > 0 || rankedPeers.length > 0) {
      const parts = [];
      if (matchedCourses.length > 0) {
        parts.push(
          `**YouTube Courses Available on SkillBridge (Courses tab):**\n${matchedCourses
            .map((c) => `• **${c.topic} — ${c.title}** by ${c.channel} (${c.duration})`)
            .join('\n')}`,
        );
      }
      if (rankedSkills.length > 0) {
        parts.push(
          `**Available Peer Skill Listings:**\n${rankedSkills
            .map(
              (s) =>
                `• **${s.title}** by ${s.student_name} (${s.level} · ${s.format} · ${s.duration})`,
            )
            .join('\n')}`,
        );
      }
      if (rankedPeers.length > 0) {
        parts.push(
          `**Peers Offering This:**\n${rankedPeers
            .map(
              (p) =>
                `• **${p.name}** (${p.major}) · Teaches: ${p.off.join(', ')} · Available: ${p.availability}`,
            )
            .join('\n')}`,
        );
      }
      return {
        reply: `Yes! Here is what we have on SkillBridge:\n\n${parts.join('\n\n')}\n\nOpen the **Courses** tab to watch full YouTube courses directly on the site, practice in **Study Hub**, or connect with peers in **Student Profiles**.`,
        addedTasks,
      };
    }

    const topicText = keywords.length ? keywords.join(' ') : 'that topic';
    return {
      reply:
        `Nobody has listed **${topicText}** as a peer skill yet — though you can check **Courses** for DSA, Java, Python, C, C++, and JavaScript videos, or **Certifications** to earn a verified certificate!`,
      addedTasks,
    };
  }

  // 10. Direct technical / study Q&A
  if (matchedTopic) {
    const mainAnswer = matchedTopic.answer(lower);
    const peerHint =
      rankedSkills.length > 0
        ? `\n\n*(Tip: **${rankedSkills[0].student_name}** also offers **"${rankedSkills[0].title}"** on SkillBridge if you want live 1-on-1 practice.)*`
        : '';
    return { reply: `${mainAnswer}${peerHint}`, addedTasks };
  }

  // 11. Matched a real peer by keyword
  if (rankedPeers.length > 0 && keywords.length > 0) {
    const top = rankedPeers[0];
    return {
      reply: `For **${keywords.join(' ')}**, **${top.name}** (${top.major}) teaches ${top.off.join(', ')}. You can message them in **Student Profiles**, or ask me to explain a concept or build a study plan!`,
      addedTasks,
    };
  }

  // 12. Honest, specific clarification fallback
  return {
    reply: `I didn't quite catch what you need for "${raw}". Could you rephrase or tell me what you're looking for? You can ask me:\n• **Platform help**: *"How do I log in?"*, *"How do I post a skill?"*, or *"Tell me about SkillBridge"*\n• **Course/mentor search**: *"Can I get a Python or Figma mentor here?"*\n• **Study Q&A**: *"Explain binary search"*, *"What is polymorphism in Java?"*, or *"Build a study plan for DSA"*`,
    addedTasks,
  };
}

export function generateDemoPeerReply({ sender, recipient, thread, userMessage }) {
  const raw = String(userMessage || '').trim();
  const lower = raw.toLowerCase();
  const offered = parseJsonArray(recipient.skills_offered_tags);
  const wanted = parseJsonArray(recipient.skills_wanted_tags);
  const senderOffered = parseJsonArray(sender.skills_offered_tags);

  const firstName = sender.name.split(' ')[0];
  const myFirst = recipient.name.split(' ')[0];

  if (/^(hi|hello|hey|yo)[\s!?.]*$/i.test(raw)) {
    return `Hey ${firstName}! Good to hear from you. I'm usually free ${recipient.availability}. What were you hoping to work on together?`;
  }

  if (/\b(when|time|schedule|meet|free|tomorrow|week|zoom|library|today|availability)\b/i.test(lower)) {
    return `I'm normally available **${recipient.availability}** (${recipient.location}). Feel free to click **Schedule Session** at the top of this chat to lock in a slot that works for you!`;
  }

  if (/\b(swap|trade|offer|teach|learn|help|session|checklist|notes)\b/i.test(lower)) {
    const canOfferLine = senderOffered.length
      ? `I'd also love to pick up some **${senderOffered[0]}** from you if we split the session!`
      : wanted.length
        ? `In return, I'm currently trying to learn **${wanted.slice(0, 2).join(' or ')}**.`
        : '';
    return `Sounds great, ${firstName}! I can definitely help with **${offered.slice(0, 2).join(' & ') || thread.topic}**. ${canOfferLine} Feel free to drop your goals in the **Shared Checklist** on the right!`;
  }

  return `Thanks for reaching out, ${firstName}! On my end (${myFirst}, ${recipient.major}), I can walk through **${offered.slice(0, 2).join(' / ') || 'what we discussed'}** step by step. My best times are ${recipient.availability} — want to propose a session time above?`;
}
