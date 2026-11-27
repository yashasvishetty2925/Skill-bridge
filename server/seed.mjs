import { db, hashPassword } from './db.mjs';

export function ensureAiMentorStudent() {
  const existing = db
    .prepare("SELECT * FROM students WHERE is_ai = 1 OR email = 'ai-mentor@skillbridge.edu' LIMIT 1")
    .get();
  if (existing) {
    if (!existing.is_ai) {
      db.prepare('UPDATE students SET is_ai = 1 WHERE id = ?').run(existing.id);
    }
    return db.prepare('SELECT * FROM students WHERE id = ?').get(existing.id);
  }

  const now = new Date().toISOString();
  const info = db
    .prepare(
      `INSERT INTO students (
        name, email, password_hash, university, major, year, bio, avatar_color,
        availability, location, skills_offered_tags, skills_wanted_tags,
        portfolio_url, linkedin_url, completed_swaps, rating, is_ai, is_demo, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', 0, 5.0, 1, 0, ?)`,
    )
    .run(
      'SkillBridge AI Mentor',
      'ai-mentor@skillbridge.edu',
      hashPassword('ai-internal-unusable-pass'),
      'SkillBridge Campus',
      'Peer Learning & Study Coach',
      'AI',
      'Your built-in study coach and skill-matching assistant. Ask me to match you with peer mentors, build a study roadmap into your checklist, draft swap proposals, or explain tricky concepts!',
      '#4338CA',
      '24/7 Instant',
      'Chat & Collaboration Hub',
      JSON.stringify(['Skill Matching', 'Study Roadmaps', 'Swap Drafting', 'Concept Q&A']),
      JSON.stringify([]),
      '',
      now,
    );

  return db.prepare('SELECT * FROM students WHERE id = ?').get(info.lastInsertRowid);
}

export function ensureCoursesSeeded() {
  db.prepare(
    `UPDATE courses
     SET embed_url = 'https://www.youtube.com/embed/rZ41y93P2Qo?list=PL9gnSGHSqcnr_DxHsP7AW9ftq0AtAyYqJ'
     WHERE embed_url = 'https://www.youtube.com/embed/videoseries?list=PL9gnSGHSqcnr_DxHsP7AW9ftq0AtAyYqJ'`,
  ).run();

  const count = db.prepare('SELECT COUNT(*) AS count FROM courses').get().count;
  if (count > 0) return;

  const now = new Date().toISOString();
  const insertCourse = db.prepare(`
    INSERT INTO courses (
      topic, title, channel, level, duration, description,
      youtube_url, embed_url, thumbnail_url, topics_covered, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const courses = [
    [
      'DSA',
      'Algorithms and Data Structures Tutorial - Full Course for Beginners',
      'freeCodeCamp.org',
      'Beginner to Intermediate',
      '5+ hrs · Full Course',
      'Deep dive into algorithmic thinking, Big-O notation, arrays, linked lists, merge sort, recursion, and searching algorithms.',
      'https://www.youtube.com/watch?v=8hly31xKli0',
      'https://www.youtube.com/embed/8hly31xKli0',
      'https://i.ytimg.com/vi/8hly31xKli0/hqdefault.jpg',
      JSON.stringify(['Big-O', 'Arrays & Linked Lists', 'Sorting', 'Recursion']),
      now,
    ],
    [
      'DSA',
      'Java + DSA + Interview Preparation Bootcamp (Playlist)',
      'Kunal Kushwaha',
      'Beginner to Advanced',
      'Full Playlist',
      'Complete zero-to-advanced DSA bootcamp in Java covering flowcharts, binary search, trees, graphs, heaps, and dynamic programming.',
      'https://www.youtube.com/playlist?list=PL9gnSGHSqcnr_DxHsP7AW9ftq0AtAyYqJ',
      'https://www.youtube.com/embed/rZ41y93P2Qo?list=PL9gnSGHSqcnr_DxHsP7AW9ftq0AtAyYqJ',
      'https://i.ytimg.com/vi/rZ41y93P2Qo/hqdefault.jpg',
      JSON.stringify(['Java + DSA', 'Binary Search', 'Trees & Graphs', 'Dynamic Programming']),
      now,
    ],
    [
      'Java',
      'Java Full Course for Free',
      'Bro Code',
      'Beginner to Intermediate',
      '12 hrs · Full Course',
      'Complete hands-on Java course from setup and variables to OOP, polymorphism, interfaces, collections, generics, and multithreading.',
      'https://www.youtube.com/watch?v=xk4_1vDrzzo',
      'https://www.youtube.com/embed/xk4_1vDrzzo',
      'https://i.ytimg.com/vi/xk4_1vDrzzo/hqdefault.jpg',
      JSON.stringify(['Java Basics', 'OOP', 'Collections', 'Exception Handling', 'GUI']),
      now,
    ],
    [
      'Python',
      'Python Full Course for Free',
      'Bro Code',
      'Beginner to Intermediate',
      '12 hrs · Full Course',
      'Learn Python step-by-step: data types, functions, file handling, OOP, modules, list comprehensions, and mini projects.',
      'https://www.youtube.com/watch?v=XKHEtdqhLK8',
      'https://www.youtube.com/embed/XKHEtdqhLK8',
      'https://i.ytimg.com/vi/XKHEtdqhLK8/hqdefault.jpg',
      JSON.stringify(['Python Syntax', 'Lists & Dicts', 'OOP', 'File I/O', 'Projects']),
      now,
    ],
    [
      'C',
      'C Programming Full Course for Free',
      'Bro Code',
      'Beginner to Intermediate',
      '4 hrs · Full Course',
      'Master C fundamentals including variables, loops, arrays, strings, structs, memory addresses, and pointers.',
      'https://www.youtube.com/watch?v=87SH2Cn0s9A',
      'https://www.youtube.com/embed/87SH2Cn0s9A',
      'https://i.ytimg.com/vi/87SH2Cn0s9A/hqdefault.jpg',
      JSON.stringify(['C Syntax', 'Arrays & Strings', 'Structs', 'Pointers', 'File I/O']),
      now,
    ],
    [
      'C++',
      'C++ Tutorial for Beginners - Full Course',
      'freeCodeCamp.org',
      'Beginner',
      '4 hrs · Full Course',
      'Practical C++ course covering variables, functions, control flow, pointers, classes, objects, and inheritance.',
      'https://www.youtube.com/watch?v=vLnPwxZdW4Y',
      'https://www.youtube.com/embed/vLnPwxZdW4Y',
      'https://i.ytimg.com/vi/vLnPwxZdW4Y/hqdefault.jpg',
      JSON.stringify(['C++ Basics', 'Pointers', 'Classes & Objects', 'Inheritance']),
      now,
    ],
    [
      'JavaScript',
      'JavaScript Programming - Full Course',
      'freeCodeCamp.org',
      'Beginner to Intermediate',
      '7+ hrs · Full Course',
      'Interactive JavaScript course covering variables, functions, arrays, objects, DOM manipulation, and browser app projects.',
      'https://www.youtube.com/watch?v=jS4aFq5-91M',
      'https://www.youtube.com/embed/jS4aFq5-91M',
      'https://i.ytimg.com/vi/jS4aFq5-91M/hqdefault.jpg',
      JSON.stringify(['ES6 Basics', 'DOM Manipulation', 'Events', 'Browser Projects']),
      now,
    ],
  ];

  for (const c of courses) {
    insertCourse.run(...c);
  }
}

const REAL_LINKEDIN_STUDENTS = [
  {
    name: 'Abdelwahab Mahmoud Gharib',
    email: 'abdelwahab.gharib@devpost-directory.local',
    university: 'Computer Science (Egypt)',
    major: 'Computer Science',
    year: 'Senior',
    bio: 'Final-year Computer Science student and Bolt AI Hackathon builder focused on full-stack AI applications.',
    avatar_color: '#4F46E5',
    availability: 'Weeknights & Weekends',
    location: 'Online',
    skills_offered_tags: ['AI Apps', 'Full-Stack Web', 'JavaScript', 'Problem Solving'],
    skills_wanted_tags: ['System Design', 'Cloud Architecture'],
    portfolio_url: 'https://devpost.com',
    linkedin_url: 'https://www.linkedin.com/in/abdelwahabgharib',
    completed_swaps: 6,
    rating: 4.9,
  },
  {
    name: 'Ashveth Pawar',
    email: 'ashveth.pawar@devpost-directory.local',
    university: 'Devpost Student Community',
    major: 'Computer Science',
    year: 'Junior',
    bio: 'Student developer participating in WiCS Online Hackathon and Gemini 3 Hackathon, building AI-powered student tools.',
    avatar_color: '#059669',
    availability: 'Evenings & Weekends',
    location: 'Online',
    skills_offered_tags: ['Python', 'Gemini AI', 'Hackathon Prototyping'],
    skills_wanted_tags: ['React', 'UI/UX Design'],
    portfolio_url: 'https://devpost.com/ashveth_pawar',
    linkedin_url: 'https://www.linkedin.com/in/ashveth-pawar-820921327',
    completed_swaps: 5,
    rating: 4.9,
  },
  {
    name: 'Murali Bandaru',
    email: 'murali.bandaru@devpost-directory.local',
    university: 'CSE (AI & ML) Program',
    major: 'Computer Science (AI & ML)',
    year: 'Junior',
    bio: 'Computer Science Engineering (AI & ML) student and creator of EdBuddy / EduVerseX education hackathon projects.',
    avatar_color: '#D97706',
    availability: 'Tue/Thu Evenings',
    location: 'Online',
    skills_offered_tags: ['Python', 'Machine Learning', 'EdTech Apps'],
    skills_wanted_tags: ['DSA', 'Backend Scaling'],
    portfolio_url: 'https://devpost.com',
    linkedin_url: 'https://www.linkedin.com/in/murali-bandaru-a1b466330',
    completed_swaps: 7,
    rating: 5.0,
  },
  {
    name: 'George Shao',
    email: 'george.shao@devpost-directory.local',
    university: 'University of Waterloo',
    major: 'Software Engineering / CS',
    year: 'Junior',
    bio: 'Software Engineering & Computer Science student at the University of Waterloo and co-creator of the WATermelon Devpost project.',
    avatar_color: '#0284C7',
    availability: 'Mon/Wed/Fri Afternoons',
    location: 'Waterloo & Online',
    skills_offered_tags: ['Software Engineering', 'Algorithms', 'Web Development', 'C++'],
    skills_wanted_tags: ['Distributed Systems', 'Product Design'],
    portfolio_url: 'https://devpost.com',
    linkedin_url: 'https://www.linkedin.com/in/georgeshao/',
    completed_swaps: 9,
    rating: 5.0,
  },
  {
    name: 'Brandon Gartner',
    email: 'brandon.gartner@devpost-directory.local',
    university: 'University of Waterloo',
    major: 'Software Engineering / CS',
    year: 'Junior',
    bio: 'University of Waterloo Software Engineering & CS student and Devpost collaborator on the WATermelon hackathon project.',
    avatar_color: '#7C3AED',
    availability: 'Weekends Flexible',
    location: 'Waterloo & Online',
    skills_offered_tags: ['TypeScript', 'React', 'Backend APIs', 'Java'],
    skills_wanted_tags: ['Machine Learning', 'Figma'],
    portfolio_url: 'https://devpost.com',
    linkedin_url: 'https://www.linkedin.com/in/brandon-gartner/',
    completed_swaps: 8,
    rating: 4.9,
  },
  {
    name: 'Antonio Villarreal',
    email: 'antonio.villarreal@devpost-directory.local',
    university: 'Devpost Student Community',
    major: 'Computer Science',
    year: 'Senior',
    bio: 'Co-creator of Dyscovery (Dyslexia Education & Diagnostic Website) using React, JavaScript, Python FastAPI, and Scikit-learn.',
    avatar_color: '#EA580C',
    availability: 'Tue/Thu 4–8 PM',
    location: 'Online',
    skills_offered_tags: ['React', 'JavaScript', 'Python', 'FastAPI'],
    skills_wanted_tags: ['SQL Optimization', 'Testing'],
    portfolio_url: 'https://devpost.com',
    linkedin_url: 'https://www.linkedin.com/in/antoniovillarreal2024/',
    completed_swaps: 6,
    rating: 4.8,
  },
  {
    name: 'Sanjay Taylor',
    email: 'sanjay.taylor@devpost-directory.local',
    university: 'Devpost Student Community',
    major: 'Computer Science & AI',
    year: 'Junior',
    bio: 'Student developer behind Dyscovery on Devpost, building accessible React frontends backed by Python ML models.',
    avatar_color: '#059669',
    availability: 'Weeknights after 6 PM',
    location: 'Online',
    skills_offered_tags: ['Python', 'Scikit-learn', 'React', 'Machine Learning'],
    skills_wanted_tags: ['Docker', 'TypeScript'],
    portfolio_url: 'https://devpost.com',
    linkedin_url: 'https://www.linkedin.com/in/sanjaytaylor/',
    completed_swaps: 5,
    rating: 4.9,
  },
  {
    name: 'Vincent Lin',
    email: 'vincent.lin@devpost-directory.local',
    university: 'University of Florida',
    major: 'Computer Science',
    year: 'Junior',
    bio: 'University of Florida CS student and Dyscovery Devpost builder working across React, Python, and FastAPI.',
    avatar_color: '#4F46E5',
    availability: 'Wed/Fri Evenings',
    location: 'Gainesville & Online',
    skills_offered_tags: ['Python', 'FastAPI', 'React', 'Git'],
    skills_wanted_tags: ['DSA', 'Cloud Deployment'],
    portfolio_url: 'https://devpost.com',
    linkedin_url: 'https://www.linkedin.com/in/vincent-lin-uf/',
    completed_swaps: 7,
    rating: 4.9,
  },
  {
    name: 'Michael Logsdon',
    email: 'michael.logsdon@devpost-directory.local',
    university: 'Devpost Student Community',
    major: 'Software Development',
    year: 'Junior',
    bio: 'Student builder on the Dyscovery hackathon team focusing on JavaScript, React interfaces, and Python data workflows.',
    avatar_color: '#E11D48',
    availability: 'Sat/Sun Afternoons',
    location: 'Online',
    skills_offered_tags: ['JavaScript', 'React', 'Frontend UI'],
    skills_wanted_tags: ['C++', 'Algorithms'],
    portfolio_url: 'https://devpost.com',
    linkedin_url: 'https://www.linkedin.com/in/michaellogsdon1/',
    completed_swaps: 4,
    rating: 4.8,
  },
  {
    name: 'Walid Barazenji',
    email: 'walid.barazenji@devpost-directory.local',
    university: 'Devpost Student Community',
    major: 'Data Science & CS',
    year: 'Senior',
    bio: 'Machine learning and Python contributor on Dyscovery (Decision Trees & Scikit-learn pipelines) on Devpost.',
    avatar_color: '#0284C7',
    availability: 'Mon/Thu Evenings',
    location: 'Online',
    skills_offered_tags: ['Machine Learning', 'Scikit-learn', 'Python', 'Data Science'],
    skills_wanted_tags: ['React', 'JavaScript'],
    portfolio_url: 'https://devpost.com',
    linkedin_url: 'https://www.linkedin.com/in/walid-barazenji/',
    completed_swaps: 8,
    rating: 5.0,
  },
  {
    name: 'Edward Li',
    email: 'edward.li@devpost-directory.local',
    university: 'TOHacks Student Community',
    major: 'Computer Science',
    year: 'Junior',
    bio: 'TOHacks Freshify developer specializing in Python Flask backends, REST APIs, and rapid hackathon builds.',
    avatar_color: '#D97706',
    availability: 'Tue/Sat Flexible',
    location: 'Toronto & Online',
    skills_offered_tags: ['Python', 'Flask', 'REST APIs', 'Backend'],
    skills_wanted_tags: ['UI/UX Critique', 'Next.js'],
    portfolio_url: 'https://devpost.com',
    linkedin_url: 'https://www.linkedin.com/in/edwardjxli/',
    completed_swaps: 6,
    rating: 4.9,
  },
  {
    name: 'Manav Joshi',
    email: 'manav.joshi@devpost-directory.local',
    university: 'Devpost Student Community',
    major: 'Computer Engineering',
    year: 'Senior',
    bio: 'Builder of SafetyVision on Devpost combining React, Python Flask, Firebase, and YOLOv5 computer vision.',
    avatar_color: '#7C3AED',
    availability: 'Weeknights 7–9 PM',
    location: 'Online',
    skills_offered_tags: ['Computer Vision', 'YOLOv5', 'Python', 'Firebase'],
    skills_wanted_tags: ['C', 'Embedded Systems'],
    portfolio_url: 'https://devpost.com',
    linkedin_url: 'https://www.linkedin.com/in/manav-joshi-09357436/',
    completed_swaps: 7,
    rating: 4.9,
  },
  {
    name: 'Nareh Avagyan',
    email: 'nareh.avagyan@devpost-directory.local',
    university: 'UMBC',
    major: 'Computer Science',
    year: 'Junior',
    bio: 'Computer Science student at UMBC and co-creator of HackPSU project GITZILLA using TypeScript, Node.js, WebSockets, and Three.js.',
    avatar_color: '#E11D48',
    availability: 'Mon/Wed 5–8 PM',
    location: 'UMBC & Online',
    skills_offered_tags: ['TypeScript', 'Node.js', 'WebSockets', 'Three.js'],
    skills_wanted_tags: ['SQL', 'Data Visualization'],
    portfolio_url: 'https://devpost.com',
    linkedin_url: 'https://www.linkedin.com/in/nareh-avagyan/',
    completed_swaps: 8,
    rating: 5.0,
  },
  {
    name: 'Lorenzo Carver',
    email: 'lorenzo.carver@devpost-directory.local',
    university: 'Devpost Student Community',
    major: 'Software Engineering',
    year: 'Senior',
    bio: 'Co-creator of adaptive learning platform AIBux.org / Goalblox with TypeScript, Express, and Node.js Cloud Run APIs.',
    avatar_color: '#059669',
    availability: 'Fri & Sun Evenings',
    location: 'Online',
    skills_offered_tags: ['TypeScript', 'Express', 'Node.js', 'Cloud Run'],
    skills_wanted_tags: ['Python', 'MLOps'],
    portfolio_url: 'https://devpost.com',
    linkedin_url: 'https://www.linkedin.com/in/lorenzocarver',
    completed_swaps: 10,
    rating: 5.0,
  },
  {
    name: 'Yash Chaudhary',
    email: 'yash.chaudhary@devpost-directory.local',
    university: 'Devpost Student Community',
    major: 'Computer Science',
    year: 'Junior',
    bio: 'Student contributor on POP (Procurement Observability Platform) using React, TypeScript, and Node.js/Express.',
    avatar_color: '#EA580C',
    availability: 'Tue/Fri Afternoons',
    location: 'Online',
    skills_offered_tags: ['React', 'TypeScript', 'Node.js', 'Express'],
    skills_wanted_tags: ['Java', 'DSA'],
    portfolio_url: 'https://devpost.com',
    linkedin_url: 'https://www.linkedin.com/in/yash-chaudhary-308619208',
    completed_swaps: 6,
    rating: 4.9,
  },
];

export function ensureRealLinkedInStudents() {
  const oldFakeEmails = [
    'maya.lin@campus.edu',
    'leo.alvarez@campus.edu',
    'priya.nair@campus.edu',
    'noah.brooks@campus.edu',
    'sora.t@campus.edu',
  ];
  const placeholders = oldFakeEmails.map(() => '?').join(',');
  db.prepare(`DELETE FROM students WHERE email IN (${placeholders})`).run(...oldFakeEmails);

  const demoPassHash = hashPassword('demo1234');
  const now = new Date();
  const minsAgo = (m) => new Date(now.getTime() - m * 60_000).toISOString();

  const findByEmail = db.prepare('SELECT id FROM students WHERE email = ?');
  const insertStudent = db.prepare(`
    INSERT INTO students (
      name, email, password_hash, university, major, year, bio, avatar_color,
      availability, location, skills_offered_tags, skills_wanted_tags,
      portfolio_url, linkedin_url, completed_swaps, rating, is_ai, is_demo, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 1, ?)
  `);

  const ids = {};
  REAL_LINKEDIN_STUDENTS.forEach((st, idx) => {
    const existing = findByEmail.get(st.email);
    if (existing) {
      db.prepare('UPDATE students SET linkedin_url = ?, portfolio_url = ? WHERE id = ?').run(
        st.linkedin_url,
        st.portfolio_url,
        existing.id,
      );
      ids[st.email] = existing.id;
    } else {
      const info = insertStudent.run(
        st.name,
        st.email,
        demoPassHash,
        st.university,
        st.major,
        st.year,
        st.bio,
        st.avatar_color,
        st.availability,
        st.location,
        JSON.stringify(st.skills_offered_tags),
        JSON.stringify(st.skills_wanted_tags),
        st.portfolio_url,
        st.linkedin_url,
        st.completed_swaps,
        st.rating,
        minsAgo(10000 - idx * 300),
      );
      ids[st.email] = Number(info.lastInsertRowid);
    }
  });

  // Seed skills if empty (e.g. fresh DB or after removing old fake profiles)
  const skillCount = db.prepare('SELECT COUNT(*) AS count FROM skills').get().count;
  if (skillCount === 0) {
    const insertSkill = db.prepare(`
      INSERT INTO skills (
        student_id, title, category, level, format, duration,
        description, tags, seeking_in_return, status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'active', ?)
    `);

    const skillRows = [
      [
        ids['george.shao@devpost-directory.local'],
        'Algorithms & C++ Interview Prep Session',
        'Coding',
        'Intermediate',
        'Online',
        '60 min',
        'Practice core DSA problems, pointers, STL containers, and clean problem decomposition for coding interviews.',
        JSON.stringify(['C++', 'DSA', 'Algorithms']),
        'Distributed Systems or Product Design',
        minsAgo(3500),
      ],
      [
        ids['antonio.villarreal@devpost-directory.local'],
        'React + Python FastAPI Full-Stack Pairing',
        'Coding',
        'Intermediate',
        'Hybrid',
        '60 min',
        'Build a clean React frontend wired to a Python FastAPI backend, just like our Dyscovery hackathon stack.',
        JSON.stringify(['React', 'JavaScript', 'Python', 'FastAPI']),
        'SQL Optimization or Automated Testing',
        minsAgo(3100),
      ],
      [
        ids['walid.barazenji@devpost-directory.local'],
        'Scikit-learn & ML Model Building Crash Course',
        'Math & Science',
        'Intermediate',
        'Online',
        '45 min',
        'Walk through data preprocessing, Decision Trees, validation metrics, and clean Python ML pipelines.',
        JSON.stringify(['Python', 'Scikit-learn', 'Machine Learning']),
        'React or JavaScript UI tips',
        minsAgo(2700),
      ],
      [
        ids['nareh.avagyan@devpost-directory.local'],
        'TypeScript, Node.js & Real-Time WebSockets',
        'Coding',
        'Intermediate',
        'Online',
        '50 min',
        'Learn how to structure typed Node.js backends and real-time multiplayer/chat sockets with TypeScript.',
        JSON.stringify(['TypeScript', 'Node.js', 'WebSockets']),
        'SQL or Data Visualization',
        minsAgo(2200),
      ],
      [
        ids['brandon.gartner@devpost-directory.local'],
        'Java & Backend API Architecture Workshop',
        'Coding',
        'Beginner',
        'Hybrid',
        '45 min',
        'Hands-on help with Java OOP, TypeScript/React fundamentals, and clean REST endpoint design.',
        JSON.stringify(['Java', 'TypeScript', 'React', 'APIs']),
        'Machine Learning or Figma feedback',
        minsAgo(1800),
      ],
      [
        ids['ashveth.pawar@devpost-directory.local'],
        'Hackathon AI Prototyping with Python & Gemini',
        'Career & Writing',
        'Beginner',
        'Online',
        '45 min',
        'Go from blank page to a working AI hackathon prototype fast — idea scoping, Python glue code, and Devpost pitch.',
        JSON.stringify(['Python', 'AI Prototyping', 'Hackathons']),
        'React or UI/UX Design critique',
        minsAgo(1400),
      ],
    ];

    for (const sk of skillRows) {
      if (sk[0]) insertSkill.run(...sk);
    }
  }

  // Seed learning requests if empty
  const reqCount = db.prepare('SELECT COUNT(*) AS count FROM learning_requests').get().count;
  if (reqCount === 0) {
    const insertReq = db.prepare(`
      INSERT INTO learning_requests (
        student_id, title, category, current_level, preferred_format,
        timeframe, description, can_offer, status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'open', ?)
    `);

    const reqRows = [
      [
        ids['yash.chaudhary@devpost-directory.local'],
        'Looking for Java & DSA mock interview partner',
        'Coding',
        'Some Basics',
        'Online',
        'Next 3 weeks',
        'Practicing trees, graphs, and Java collections for technical interviews. Would love 45-min mock rounds!',
        'React, TypeScript, Node.js, or Express help',
        minsAgo(1600),
      ],
      [
        ids['manav.joshi@devpost-directory.local'],
        'Want to learn low-level C & pointer memory management',
        'Coding',
        'Complete Beginner',
        'Online',
        'This month',
        'Comfortable with Python & computer vision, now diving into C pointers, structs, and memory allocation.',
        'Python, Flask, Firebase, or YOLOv5 tutoring',
        minsAgo(1200),
      ],
      [
        ids['edward.li@devpost-directory.local'],
        'UI/UX portfolio & Figma wireframe feedback',
        'Design',
        'Some Basics',
        'Online',
        'Ongoing',
        'Building backend APIs fast with Python Flask and want help polishing frontend layouts and visual hierarchy.',
        'Python, Flask, or REST API coaching',
        minsAgo(800),
      ],
    ];

    for (const r of reqRows) {
      if (r[0]) insertReq.run(...r);
    }
  }
}

export function ensureCertificationsSeeded() {
  const count = db.prepare('SELECT COUNT(*) AS count FROM cert_courses').get().count;
  if (count > 0) return;

  const now = new Date().toISOString();
  const insert = db.prepare(`
    INSERT INTO cert_courses (
      slug, topic, title, instructor, duration, level,
      description, modules, passing_score, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const tracks = [
    [
      'dsa-algorithms-cert',
      'DSA',
      'Certified Data Structures & Algorithms Track',
      'SkillBridge Academy',
      '6 Modules · 5 hrs',
      'Beginner to Intermediate',
      'Master Big-O complexity, arrays, linked lists, stacks, queues, binary search, sorting, and graph traversal (BFS/DFS), then pass the final exam to earn your certificate.',
      JSON.stringify([
        { id: 'dsa-m1', title: 'Big-O Time & Space Complexity', duration: '45 min', summary: 'Analyze loops, logarithmic halving, and space trade-offs.' },
        { id: 'dsa-m2', title: 'Arrays, HashMaps & Two Pointers', duration: '55 min', summary: 'Solve frequency counting and sliding-window patterns in O(n).' },
        { id: 'dsa-m3', title: 'Linked Lists, Stacks & Queues', duration: '50 min', summary: 'Pointer manipulation, fast/slow cycle detection, and LIFO/FIFO.' },
        { id: 'dsa-m4', title: 'Binary Search & Merge/Quick Sort', duration: '55 min', summary: 'Divide-and-conquer searching and O(n log n) sorting.' },
        { id: 'dsa-m5', title: 'Trees & Graph Traversal (BFS/DFS)', duration: '60 min', summary: 'Level-order BFS queues, recursive DFS, and visited sets.' },
      ]),
      75,
      now,
    ],
    [
      'java-programming-cert',
      'Java',
      'Certified Java Programming & OOP Track',
      'SkillBridge Academy',
      '5 Modules · 6 hrs',
      'Beginner to Intermediate',
      'Build solid Java foundations across types, OOP pillars, interfaces, collections (ArrayList, HashMap, ArrayDeque), and exception handling.',
      JSON.stringify([
        { id: 'java-m1', title: 'JVM, Types & Control Flow', duration: '50 min', summary: 'Primitives, String immutability, StringBuilder, and methods.' },
        { id: 'java-m2', title: 'Classes, Encapsulation & Inheritance', duration: '65 min', summary: 'Constructors, private fields, getters/setters, and extends.' },
        { id: 'java-m3', title: 'Polymorphism, Interfaces & Abstract Classes', duration: '60 min', summary: 'Method overriding (@Override), dynamic dispatch, and contracts.' },
        { id: 'java-m4', title: 'Collections Framework & Generics', duration: '70 min', summary: 'ArrayList, LinkedList, HashMap, HashSet, and ArrayDeque.' },
        { id: 'java-m5', title: 'Exceptions & File Handling', duration: '45 min', summary: 'Checked vs unchecked exceptions and try-with-resources.' },
      ]),
      75,
      now,
    ],
    [
      'python-programming-cert',
      'Python',
      'Certified Python Programming Track',
      'SkillBridge Academy',
      '5 Modules · 5 hrs',
      'Beginner',
      'Learn Python syntax, functions, list comprehensions, dictionaries, OOP, and collections.deque to earn your Python Certificate.',
      JSON.stringify([
        { id: 'py-m1', title: 'Variables, Slicing & Control Flow', duration: '45 min', summary: 'Strings, slice notation ([::-1]), loops, and conditionals.' },
        { id: 'py-m2', title: 'Lists, Sets, Tuples & Dictionaries', duration: '60 min', summary: 'O(1) set/dict lookups, .get() defaults, and comprehensions.' },
        { id: 'py-m3', title: 'Functions, Modules & Collections', duration: '50 min', summary: 'Counter, defaultdict, deque, enumerate, and zip.' },
        { id: 'py-m4', title: 'Object-Oriented Python & Files', duration: '55 min', summary: 'Classes, __init__, inheritance, and with open() file I/O.' },
      ]),
      75,
      now,
    ],
    [
      'c-systems-cert',
      'C',
      'Certified C Programming & Pointers Track',
      'SkillBridge Academy',
      '4 Modules · 4 hrs',
      'Beginner to Intermediate',
      'Understand low-level C fundamentals: variables, arrays, null-terminated strings, pointers, structs, and dynamic memory allocation.',
      JSON.stringify([
        { id: 'c-m1', title: 'C Syntax, Loops & Functions', duration: '45 min', summary: 'Types, header files, format specifiers, and function prototypes.' },
        { id: 'c-m2', title: 'Pointers & Memory Addresses', duration: '65 min', summary: 'Address-of (&), dereference (*), and pointer arithmetic.' },
        { id: 'c-m3', title: 'Strings & Structs', duration: '55 min', summary: 'Null-terminated char arrays (\'\\0\') and ptr->field access.' },
        { id: 'c-m4', title: 'Dynamic Memory (malloc / free)', duration: '55 min', summary: 'Heap allocation, NULL checks, and preventing memory leaks.' },
      ]),
      75,
      now,
    ],
    [
      'cpp-stl-cert',
      'C++',
      'Certified C++ & STL Programming Track',
      'SkillBridge Academy',
      '4 Modules · 4.5 hrs',
      'Beginner to Intermediate',
      'Master C++ references, OOP, smart pointers, and the Standard Template Library (vector, map, unordered_map, priority_queue).',
      JSON.stringify([
        { id: 'cpp-m1', title: 'C++ Basics & References', duration: '50 min', summary: 'iostream, pass-by-value vs const T& references.' },
        { id: 'cpp-m2', title: 'Classes, Objects & Inheritance', duration: '60 min', summary: 'Constructors, destructors, virtual methods, and encapsulation.' },
        { id: 'cpp-m3', title: 'STL Containers (vector, map, heap)', duration: '70 min', summary: 'vector, map vs unordered_map, and priority_queue.' },
        { id: 'cpp-m4', title: 'Modern C++ Smart Pointers', duration: '45 min', summary: 'unique_ptr and shared_ptr ownership best practices.' },
      ]),
      75,
      now,
    ],
    [
      'javascript-web-cert',
      'JavaScript',
      'Certified Modern JavaScript Track',
      'SkillBridge Academy',
      '4 Modules · 5 hrs',
      'Beginner to Intermediate',
      'Learn ES6+ syntax, array transformations, strict equality, DOM events, and async/await fetch APIs to earn your JavaScript Certificate.',
      JSON.stringify([
        { id: 'js-m1', title: 'Variables, Types & Strict Equality', duration: '45 min', summary: 'const vs let, === vs ==, and template literals.' },
        { id: 'js-m2', title: 'Objects, Destructuring & Arrays', duration: '60 min', summary: '.map(), .filter(), .reduce(), and spread syntax.' },
        { id: 'js-m3', title: 'DOM Manipulation & Events', duration: '55 min', summary: 'querySelector, event listeners, and interactive UI state.' },
        { id: 'js-m4', title: 'Promises & Async / Await', duration: '60 min', summary: 'fetch(), try/catch error handling, and JSON APIs.' },
      ]),
      75,
      now,
    ],
  ];

  for (const t of tracks) {
    insert.run(...t);
  }
}

export function seedIfEmpty() {
  ensureAiMentorStudent();
  ensureCoursesSeeded();
  ensureCertificationsSeeded();
  ensureRealLinkedInStudents();
}
