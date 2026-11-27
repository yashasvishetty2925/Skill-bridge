export const JS_PROBLEMS = [
  {
    id: 'js-dedupe-order',
    topic: 'JavaScript',
    title: 'Deduplicate Preserving Order',
    difficulty: 'Easy',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description:
      'Given a JSON array of numbers or strings on stdin, remove duplicate values while preserving first-seen order and print the resulting JSON array.',
    constraints: 'Input is a valid JSON array',
    hint: 'In modern JS, [...new Set(arr)] preserves insertion order in O(n)!',
    examples: [{ input: '[1,2,2,3,1,4]', output: '[1,2,3,4]' }],
    testCases: [
      { input: '[1,2,2,3,1,4]\n', expected: '[1,2,3,4]' },
      { input: '["js","py","js","c"]\n', expected: '["js","py","c"]' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function uniqueInOrder(arr) {
  // TODO: return deduplicated array preserving first-seen order
  return [];
}

const arr = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(uniqueInOrder(arr)));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function uniqueInOrder(arr) {
  return [...new Set(arr)];
}

const arr = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(uniqueInOrder(arr)));
`,
    },
  },
  {
    id: 'js-flatten-sum',
    topic: 'JavaScript',
    title: 'Flatten Nested Array & Sum',
    difficulty: 'Easy',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description:
      'Given an arbitrarily nested JSON array of numbers, flatten it completely and print the total sum.',
    constraints: 'Use arr.flat(Infinity) or recursion + .reduce().',
    hint: 'arr.flat(Infinity).reduce((acc, n) => acc + n, 0)',
    examples: [{ input: '[1,[2,[3,4]],5]', output: '15' }],
    testCases: [
      { input: '[1,[2,[3,4]],5]\n', expected: '15' },
      { input: '[[10],[[20,-5]],0]\n', expected: '25' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function flattenSum(arr) {
  // TODO: flatten nested array and return sum of all numbers
  return 0;
}

const arr = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(flattenSum(arr));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function flattenSum(arr) {
  return arr.flat(Infinity).reduce((sum, x) => sum + x, 0);
}

const arr = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(flattenSum(arr));
`,
    },
  },
  {
    id: 'js-group-by-length',
    topic: 'JavaScript',
    title: 'Longest Word Length',
    difficulty: 'Medium',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description:
      'Given a sentence string on stdin, split it into words and print the longest word (if tied, return the first longest word).',
    constraints: '1 <= sentence.length <= 10^4',
    hint: 'Use sentence.trim().split(/\\s+/).reduce((best, w) => w.length > best.length ? w : best, "")',
    examples: [{ input: 'javascript powers interactive websites', output: 'interactive' }],
    testCases: [
      { input: 'javascript powers interactive websites\n', expected: 'interactive' },
      { input: 'code fast learn more\n', expected: 'learn' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function longestWord(sentence) {
  // TODO: return the longest word in sentence
  return '';
}

const text = fs.readFileSync(0, 'utf8');
console.log(longestWord(text));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function longestWord(sentence) {
  return sentence
    .trim()
    .split(/\\s+/)
    .reduce((best, word) => (word.length > best.length ? word : best), '');
}

const text = fs.readFileSync(0, 'utf8');
console.log(longestWord(text));
`,
    },
  },
  {
    id: 'js-chunk-array',
    topic: 'JavaScript',
    title: 'Chunk Array by Size',
    difficulty: 'Easy',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given a JSON object {"arr": [...], "size": k}, split arr into chunks of length up to size and print the JSON result.',
    constraints: 'size >= 1',
    hint: 'Loop i from 0 to arr.length stepping by size and push arr.slice(i, i + size).',
    examples: [{ input: '{"arr":[1,2,3,4,5],"size":2}', output: '[[1,2],[3,4],[5]]' }],
    testCases: [
      { input: '{"arr":[1,2,3,4,5],"size":2}\n', expected: '[[1,2],[3,4],[5]]' },
      { input: '{"arr":["a","b","c"],"size":5}\n', expected: '[["a","b","c"]]' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function chunkArray(arr, size) {
  // TODO: split arr into chunks of length size
  return [];
}

const { arr, size } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(chunkArray(arr, size)));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function chunkArray(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

const { arr, size } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(chunkArray(arr, size)));
`,
    },
  },
  {
    id: 'js-count-occurrences',
    topic: 'JavaScript',
    title: 'Frequency Map of Array',
    difficulty: 'Easy',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given a JSON array of strings, count occurrences of each item sorted alphabetically by key and print JSON.',
    constraints: 'Valid JSON string array',
    hint: 'Count with reduce/Map then build an object from sorted keys.',
    examples: [{ input: '["js","ts","js","react"]', output: '{"js":2,"react":1,"ts":1}' }],
    testCases: [
      { input: '["js","ts","js","react"]\n', expected: '{"js":2,"react":1,"ts":1}' },
      { input: '["a","b","a"]\n', expected: '{"a":2,"b":1}' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function freqMap(arr) {
  // TODO: return object mapping item -> count with keys sorted alphabetically
  return {};
}

const arr = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(freqMap(arr)));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function freqMap(arr) {
  const counts = {};
  for (const item of arr) counts[item] = (counts[item] || 0) + 1;
  const sorted = {};
  for (const k of Object.keys(counts).sort()) sorted[k] = counts[k];
  return sorted;
}

const arr = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(freqMap(arr)));
`,
    },
  },
  {
    id: 'js-deep-get',
    topic: 'JavaScript',
    title: 'Safe Deep Property Access',
    difficulty: 'Medium',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given JSON {"obj": {...}, "path": "a.b.c"}, return the nested value if found or "UNDEFINED" if any segment is missing.',
    constraints: 'Dot-separated path keys',
    hint: 'Split path on "." and walk down safely checking != null.',
    examples: [{ input: '{"obj":{"user":{"name":"Asha"}},"path":"user.name"}', output: '"Asha"' }],
    testCases: [
      { input: '{"obj":{"user":{"name":"Asha"}},"path":"user.name"}\n', expected: '"Asha"' },
      { input: '{"obj":{"user":{"name":"Asha"}},"path":"user.age"}\n', expected: '"UNDEFINED"' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function deepGet(obj, pathStr) {
  // TODO: safely read nested property or return 'UNDEFINED'
  return 'UNDEFINED';
}

const { obj, path } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(deepGet(obj, path)));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function deepGet(obj, pathStr) {
  let cur = obj;
  for (const key of pathStr.split('.')) {
    if (cur == null || !(key in Object(cur))) return 'UNDEFINED';
    cur = cur[key];
  }
  return cur === undefined ? 'UNDEFINED' : cur;
}

const { obj, path } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(deepGet(obj, path)));
`,
    },
  },
  {
    id: 'js-camel-to-kebab',
    topic: 'JavaScript',
    title: 'camelCase to kebab-case',
    difficulty: 'Easy',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Convert a camelCase or PascalCase identifier string to lowercase kebab-case.',
    constraints: 'Alphanumeric identifier',
    hint: 'Use regex replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase().',
    examples: [{ input: 'studentStudyTimer', output: 'student-study-timer' }],
    testCases: [
      { input: 'studentStudyTimer\n', expected: 'student-study-timer' },
      { input: 'SkillBridgeApp\n', expected: 'skill-bridge-app' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function toKebab(str) {
  // TODO: convert camelCase / PascalCase to kebab-case
  return '';
}

console.log(toKebab(fs.readFileSync(0, 'utf8').trim()));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function toKebab(str) {
  return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

console.log(toKebab(fs.readFileSync(0, 'utf8').trim()));
`,
    },
  },
  {
    id: 'js-group-by-key',
    topic: 'JavaScript',
    title: 'Group Records by Field',
    difficulty: 'Medium',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given JSON {"items": [...], "key": "topic"}, group items into an object keyed by item[key] (with keys sorted alphabetically) and print JSON.',
    constraints: 'Valid JSON object',
    hint: 'Accumulate arrays per key, then sort keys.',
    examples: [{ input: '{"items":[{"name":"a","t":"JS"},{"name":"b","t":"Py"},{"name":"c","t":"JS"}],"key":"t"}', output: '{"JS":[{"name":"a","t":"JS"},{"name":"c","t":"JS"}],"Py":[{"name":"b","t":"Py"}]}' }],
    testCases: [
      { input: '{"items":[{"name":"a","t":"JS"},{"name":"b","t":"Py"},{"name":"c","t":"JS"}],"key":"t"}\n', expected: '{"JS":[{"name":"a","t":"JS"},{"name":"c","t":"JS"}],"Py":[{"name":"b","t":"Py"}]}' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function groupBy(items, key) {
  // TODO: group objects by item[key] with alphabetically sorted keys
  return {};
}

const { items, key } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(groupBy(items, key)));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function groupBy(items, key) {
  const map = {};
  for (const item of items) {
    const k = item[key];
    if (!map[k]) map[k] = [];
    map[k].push(item);
  }
  const out = {};
  for (const k of Object.keys(map).sort()) out[k] = map[k];
  return out;
}

const { items, key } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(groupBy(items, key)));
`,
    },
  },
  {
    id: 'js-pick-keys',
    topic: 'JavaScript',
    title: 'Object Pick Utility',
    difficulty: 'Easy',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given JSON {"obj": {...}, "keys": [...]}, create a new object containing only the specified keys that exist in obj.',
    constraints: 'Preserve order of keys array',
    hint: 'Use Object.prototype.hasOwnProperty.call(obj, k).',
    examples: [{ input: '{"obj":{"a":1,"b":2,"c":3},"keys":["c","a","z"]}', output: '{"c":3,"a":1}' }],
    testCases: [
      { input: '{"obj":{"a":1,"b":2,"c":3},"keys":["c","a","z"]}\n', expected: '{"c":3,"a":1}' },
      { input: '{"obj":{"x":0},"keys":["x","y"]}\n', expected: '{"x":0}' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function pick(obj, keys) {
  // TODO: return object with only keys present in obj
  return {};
}

const { obj, keys } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(pick(obj, keys)));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function pick(obj, keys) {
  const res = {};
  for (const k of keys) {
    if (Object.prototype.hasOwnProperty.call(obj, k)) res[k] = obj[k];
  }
  return res;
}

const { obj, keys } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(pick(obj, keys)));
`,
    },
  },
  {
    id: 'js-array-diff',
    topic: 'JavaScript',
    title: 'Symmetric Array Difference',
    difficulty: 'Easy',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given JSON {"a": [...], "b": [...]} of numbers, return a sorted JSON array of unique values in exactly one of the arrays.',
    constraints: 'Valid JSON arrays of integers',
    hint: 'Build two Sets and keep values not in the other Set, then sort numerically.',
    examples: [{ input: '{"a":[1,2,3,4],"b":[3,4,5,6]}', output: '[1,2,5,6]' }],
    testCases: [
      { input: '{"a":[1,2,3,4],"b":[3,4,5,6]}\n', expected: '[1,2,5,6]' },
      { input: '{"a":[10,20],"b":[20,10]}\n', expected: '[]' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function symDiff(a, b) {
  // TODO: return sorted unique symmetric difference
  return [];
}

const { a, b } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(symDiff(a, b)));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function symDiff(a, b) {
  const sa = new Set(a);
  const sb = new Set(b);
  const res = new Set();
  for (const x of sa) if (!sb.has(x)) res.add(x);
  for (const x of sb) if (!sa.has(x)) res.add(x);
  return [...res].sort((x, y) => x - y);
}

const { a, b } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(symDiff(a, b)));
`,
    },
  },
  {
    id: 'js-pipe-compose',
    topic: 'JavaScript',
    title: 'Function Pipeline Evaluator',
    difficulty: 'Medium',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given JSON {"start": x, "ops": ["double","inc","square","negate"]}, apply each named transform left-to-right and print the final number.',
    constraints: 'Ops: double (*2), inc (+1), dec (-1), square (x*x), negate (-x)',
    hint: 'Use a lookup map of functions and Array.prototype.reduce.',
    examples: [{ input: '{"start":3,"ops":["inc","double","square"]}', output: '64' }],
    testCases: [
      { input: '{"start":3,"ops":["inc","double","square"]}\n', expected: '64' },
      { input: '{"start":5,"ops":["square","dec","negate"]}\n', expected: '-24' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function runPipeline(start, ops) {
  // TODO: reduce start through ops (double, inc, dec, square, negate)
  return start;
}

const { start, ops } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(runPipeline(start, ops));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function runPipeline(start, ops) {
  const fns = {
    double: (x) => x * 2,
    inc: (x) => x + 1,
    dec: (x) => x - 1,
    square: (x) => x * x,
    negate: (x) => -x,
  };
  return ops.reduce((acc, op) => fns[op](acc), start);
}

const { start, ops } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(runPipeline(start, ops));
`,
    },
  },
  {
    id: 'js-invert-object',
    topic: 'JavaScript',
    title: 'Invert Key-Value Object',
    difficulty: 'Easy',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given a JSON object mapping string keys to string/number values (with unique values), print a JSON object swapping keys and values.',
    constraints: 'Unique primitive values',
    hint: 'Use Object.fromEntries(Object.entries(obj).map(([k, v]) => [String(v), k])).',
    examples: [{ input: '{"a":1,"b":2}', output: '{"1":"a","2":"b"}' }],
    testCases: [
      { input: '{"a":1,"b":2}\n', expected: '{"1":"a","2":"b"}' },
      { input: '{"one":"x","two":"y"}\n', expected: '{"x":"one","y":"two"}' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function invertObj(obj) {
  // TODO: swap keys and values
  return {};
}

const obj = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(invertObj(obj)));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function invertObj(obj) {
  return Object.fromEntries(Object.entries(obj).map(([k, v]) => [String(v), k]));
}

const obj = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(invertObj(obj)));
`,
    },
  },
  {
    id: 'js-zip-arrays',
    topic: 'JavaScript',
    title: 'Zip Two Arrays Into Pairs',
    difficulty: 'Easy',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given JSON {"a": [...], "b": [...]}, pair elements up to the shorter array length and print JSON.',
    constraints: 'Valid JSON arrays',
    hint: 'Slice up to Math.min(a.length, b.length).',
    examples: [{ input: '{"a":[1,2,3],"b":["x","y"]}', output: '[[1,"x"],[2,"y"]]' }],
    testCases: [
      { input: '{"a":[1,2,3],"b":["x","y"]}\n', expected: '[[1,"x"],[2,"y"]]' },
      { input: '{"a":[10],"b":[20,30]}\n', expected: '[[10,20]]' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function zip(a, b) {
  // TODO: pair elements up to min length
  return [];
}

const { a, b } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(zip(a, b)));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function zip(a, b) {
  const len = Math.min(a.length, b.length);
  const out = [];
  for (let i = 0; i < len; i++) out.push([a[i], b[i]]);
  return out;
}

const { a, b } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(zip(a, b)));
`,
    },
  },
  {
    id: 'js-sum-nested-values',
    topic: 'JavaScript',
    title: 'Sum All Numeric Values in Nested JSON',
    difficulty: 'Medium',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given an arbitrary nested JSON object/array, compute the sum of all numeric leaf values (ignoring booleans/strings).',
    constraints: 'Valid JSON value',
    hint: 'Recurse over arrays and Object.values(node), adding when typeof val === "number".',
    examples: [{ input: '{"a":10,"b":[5,{"c":3,"d":"skip"}]}', output: '18' }],
    testCases: [
      { input: '{"a":10,"b":[5,{"c":3,"d":"skip"}]}\n', expected: '18' },
      { input: '[1,{"x":[2,{"y":7}]}]\n', expected: '10' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function sumNumbers(node) {
  // TODO: recursively sum all numbers inside node
  return 0;
}

const data = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(sumNumbers(data));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function sumNumbers(node) {
  if (typeof node === 'number') return node;
  if (Array.isArray(node)) return node.reduce((s, v) => s + sumNumbers(v), 0);
  if (node && typeof node === 'object') {
    return Object.values(node).reduce((s, v) => s + sumNumbers(v), 0);
  }
  return 0;
}

const data = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(sumNumbers(data));
`,
    },
  },
  {
    id: 'js-sort-by-score-name',
    topic: 'JavaScript',
    title: 'Multi-Key Student Sort',
    difficulty: 'Easy',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given a JSON array of {"name", "score"} objects, sort by score descending, then name ascending, and print the sorted array of names as JSON.',
    constraints: 'Valid JSON array',
    hint: 'Return b.score - a.score || a.name.localeCompare(b.name).',
    examples: [{ input: '[{"name":"Zia","score":90},{"name":"Aarav","score":90},{"name":"Meera","score":95}]', output: '["Meera","Aarav","Zia"]' }],
    testCases: [
      { input: '[{"name":"Zia","score":90},{"name":"Aarav","score":90},{"name":"Meera","score":95}]\n', expected: '["Meera","Aarav","Zia"]' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function rankStudents(list) {
  // TODO: sort by score desc then name asc, return names
  return [];
}

const list = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(rankStudents(list)));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function rankStudents(list) {
  return [...list]
    .sort((a, b) => b.score - a.score || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0))
    .map((s) => s.name);
}

const list = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(rankStudents(list)));
`,
    },
  },
  {
    id: 'js-parse-query-string',
    topic: 'JavaScript',
    title: 'Query String Parser',
    difficulty: 'Medium',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given a URL query string (e.g. "topic=DSA&level=easy&level=med"), parse into JSON where repeated keys become arrays, single keys stay strings, with keys sorted alphabetically.',
    constraints: 'Assume decoded or URLSearchParams format',
    hint: 'Use new URLSearchParams(qs) and aggregate keys.',
    examples: [{ input: 'topic=DSA&lang=JS&lang=Py', output: '{"lang":["JS","Py"],"topic":"DSA"}' }],
    testCases: [
      { input: 'topic=DSA&lang=JS&lang=Py\n', expected: '{"lang":["JS","Py"],"topic":"DSA"}' },
      { input: 'b=2&a=1\n', expected: '{"a":"1","b":"2"}' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function parseQuery(qs) {
  // TODO: parse query string into sorted key->value/array object
  return {};
}

const qs = fs.readFileSync(0, 'utf8').trim();
console.log(JSON.stringify(parseQuery(qs)));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function parseQuery(qs) {
  const sp = new URLSearchParams(qs.startsWith('?') ? qs.slice(1) : qs);
  const raw = {};
  for (const [k, v] of sp.entries()) {
    if (!(k in raw)) raw[k] = v;
    else if (Array.isArray(raw[k])) raw[k].push(v);
    else raw[k] = [raw[k], v];
  }
  const out = {};
  for (const k of Object.keys(raw).sort()) out[k] = raw[k];
  return out;
}

const qs = fs.readFileSync(0, 'utf8').trim();
console.log(JSON.stringify(parseQuery(qs)));
`,
    },
  },
  {
    id: 'js-moving-average',
    topic: 'JavaScript',
    title: 'Sliding Window Average',
    difficulty: 'Medium',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given JSON {"nums": [...], "k": k}, compute the average of every contiguous subarray of length k (rounded to 2 decimals) as a JSON array.',
    constraints: '1 <= k <= nums.length',
    hint: 'Maintain a running windowSum, subtract nums[i - k] and add nums[i].',
    examples: [{ input: '{"nums":[1,3,2,6,-1,4],"k":3}', output: '[2,3.67,2.33,3]' }],
    testCases: [
      { input: '{"nums":[1,3,2,6,-1,4],"k":3}\n', expected: '[2,3.67,2.33,3]' },
      { input: '{"nums":[10,20,30],"k":2}\n', expected: '[15,25]' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function movingAvg(nums, k) {
  // TODO: return sliding averages rounded with Number((sum/k).toFixed(2))
  return [];
}

const { nums, k } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(movingAvg(nums, k)));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function movingAvg(nums, k) {
  const res = [];
  let sum = 0;
  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];
    if (i >= k) sum -= nums[i - k];
    if (i >= k - 1) res.push(Number((sum / k).toFixed(2)));
  }
  return res;
}

const { nums, k } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(movingAvg(nums, k)));
`,
    },
  },
  {
    id: 'js-first-nonrepeating-word',
    topic: 'JavaScript',
    title: 'First Unique Word in Text',
    difficulty: 'Easy',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given a space-separated string, print the first word (case-insensitive) that occurs exactly once, or NONE if all words repeat.',
    constraints: '1 <= words <= 10^4',
    hint: 'Use Map to preserve order and count lowercased words.',
    examples: [{ input: 'Code learn code grow fast learn', output: 'grow' }],
    testCases: [
      { input: 'Code learn code grow fast learn\n', expected: 'grow' },
      { input: 'hi hello hi hello\n', expected: 'NONE' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function firstUniqueWord(text) {
  // TODO: return first word appearing once (lowercased), or 'NONE'
  return 'NONE';
}

console.log(firstUniqueWord(fs.readFileSync(0, 'utf8').trim()));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function firstUniqueWord(text) {
  const words = text.toLowerCase().split(/\\s+/);
  const counts = new Map();
  for (const w of words) counts.set(w, (counts.get(w) || 0) + 1);
  for (const [w, c] of counts.entries()) {
    if (c === 1) return w;
  }
  return 'NONE';
}

console.log(firstUniqueWord(fs.readFileSync(0, 'utf8').trim()));
`,
    },
  },
  {
    id: 'js-deep-equal',
    topic: 'JavaScript',
    title: 'Deep Equality Checker',
    difficulty: 'Hard',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given JSON {"a": ..., "b": ...}, print true if a and b are structurally deep-equal (primitives, arrays, plain objects regardless of key order), else false.',
    constraints: 'JSON values only',
    hint: 'Check ===, null/type, Array.isArray match, key lengths, and recurse.',
    examples: [{ input: '{"a":{"x":1,"y":[2,3]},"b":{"y":[2,3],"x":1}}', output: 'true' }],
    testCases: [
      { input: '{"a":{"x":1,"y":[2,3]},"b":{"y":[2,3],"x":1}}\n', expected: 'true' },
      { input: '{"a":[1,2],"b":[2,1]}\n', expected: 'false' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function deepEqual(a, b) {
  // TODO: compare JSON values a and b deeply
  return false;
}

const { a, b } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(deepEqual(a, b) ? 'true' : 'false');
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function deepEqual(a, b) {
  if (a === b) return true;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  return ka.every((k) => Object.prototype.hasOwnProperty.call(b, k) && deepEqual(a[k], b[k]));
}

const { a, b } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(deepEqual(a, b) ? 'true' : 'false');
`,
    },
  },
  {
    id: 'js-lru-cache-sim',
    topic: 'JavaScript',
    title: 'LRU Cache Simulator (Map)',
    difficulty: 'Hard',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given JSON {"cap": c, "ops": [["put",k,v],["get",k],...]}, simulate an LRU cache and print the array of get results (-1 on miss) as JSON.',
    constraints: '1 <= cap <= 100',
    hint: 'JS Map preserves insertion order; delete and re-set a key to mark it most recently used.',
    examples: [{ input: '{"cap":2,"ops":[["put",1,10],["put",2,20],["get",1],["put",3,30],["get",2]]}', output: '[10,-1]' }],
    testCases: [
      { input: '{"cap":2,"ops":[["put",1,10],["put",2,20],["get",1],["put",3,30],["get",2]]}\n', expected: '[10,-1]' },
      { input: '{"cap":1,"ops":[["put",1,5],["put",2,6],["get",1],["get",2]]}\n', expected: '[-1,6]' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function simulateLRU(cap, ops) {
  // TODO: implement LRU cache operations using Map
  return [];
}

const { cap, ops } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(simulateLRU(cap, ops)));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function simulateLRU(cap, ops) {
  const cache = new Map();
  const out = [];
  for (const op of ops) {
    if (op[0] === 'get') {
      const k = op[1];
      if (!cache.has(k)) out.push(-1);
      else {
        const v = cache.get(k);
        cache.delete(k);
        cache.set(k, v);
        out.push(v);
      }
    } else if (op[0] === 'put') {
      const [, k, v] = op;
      if (cache.has(k)) cache.delete(k);
      cache.set(k, v);
      if (cache.size > cap) {
        const oldest = cache.keys().next().value;
        cache.delete(oldest);
      }
    }
  }
  return out;
}

const { cap, ops } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(simulateLRU(cap, ops)));
`,
    },
  },
  {
    id: 'js-roman-builder',
    topic: 'JavaScript',
    title: 'Integer to Roman Numeral',
    difficulty: 'Medium',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given a positive integer 1 <= n <= 3999, print its Roman numeral representation.',
    constraints: '1 <= n <= 3999',
    hint: 'Keep a descending table of [value, symbol] pairs including 900 CM, 400 CD, etc.',
    examples: [{ input: '1994', output: 'MCMXCIV' }],
    testCases: [
      { input: '1994\n', expected: 'MCMXCIV' },
      { input: '58\n', expected: 'LVIII' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function intToRoman(num) {
  // TODO: convert integer to Roman numeral string
  return '';
}

const n = Number(fs.readFileSync(0, 'utf8').trim());
console.log(intToRoman(n));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function intToRoman(num) {
  const table = [
    [1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],
    [100,'C'],[90,'XC'],[50,'L'],[40,'XL'],
    [10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']
  ];
  let out = '';
  for (const [v, sym] of table) {
    while (num >= v) {
      out += sym;
      num -= v;
    }
  }
  return out;
}

const n = Number(fs.readFileSync(0, 'utf8').trim());
console.log(intToRoman(n));
`,
    },
  },
  {
    id: 'js-top-k-frequent',
    topic: 'JavaScript',
    title: 'Top K Frequent Numbers',
    difficulty: 'Medium',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given JSON {"nums": [...], "k": k}, return the k most frequent numbers (ties broken by smaller number) as a JSON array.',
    constraints: '1 <= k <= unique count',
    hint: 'Count with Map, sort entries by count desc then value asc, slice(0, k).',
    examples: [{ input: '{"nums":[1,1,1,2,2,3],"k":2}', output: '[1,2]' }],
    testCases: [
      { input: '{"nums":[1,1,1,2,2,3],"k":2}\n', expected: '[1,2]' },
      { input: '{"nums":[4,4,2,2,5],"k":2}\n', expected: '[2,4]' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function topKFrequent(nums, k) {
  // TODO: return k most frequent numbers
  return [];
}

const { nums, k } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(topKFrequent(nums, k)));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function topKFrequent(nums, k) {
  const freq = new Map();
  for (const n of nums) freq.set(n, (freq.get(n) || 0) + 1);
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1] || a[0] - b[0])
    .slice(0, k)
    .map((e) => e[0]);
}

const { nums, k } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(topKFrequent(nums, k)));
`,
    },
  },
  {
    id: 'js-debounce-count',
    topic: 'JavaScript',
    title: 'Event Burst Coalescer (Debounce Logic)',
    difficulty: 'Medium',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given JSON {"times": [...], "wait": w} of sorted event timestamps in ms, compute when debounced handler actually fires (after wait ms of quiet). Print JSON array of firing timestamps.',
    constraints: 'Sorted non-negative timestamps',
    hint: 'For adjacent timestamps, if times[i+1] - times[i] > wait, it fires at times[i] + wait; always fires at last + wait.',
    examples: [{ input: '{"times":[0,50,120,400,450],"wait":100}', output: '[220,550]' }],
    testCases: [
      { input: '{"times":[0,50,120,400,450],"wait":100}\n', expected: '[220,550]' },
      { input: '{"times":[10,200],"wait":50}\n', expected: '[60,250]' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function debounceFires(times, wait) {
  // TODO: compute firing timestamps given wait window
  return [];
}

const { times, wait } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(debounceFires(times, wait)));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function debounceFires(times, wait) {
  if (!times.length) return [];
  const res = [];
  for (let i = 0; i < times.length - 1; i++) {
    if (times[i + 1] - times[i] > wait) res.push(times[i] + wait);
  }
  res.push(times[times.length - 1] + wait);
  return res;
}

const { times, wait } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(debounceFires(times, wait)));
`,
    },
  },
  {
    id: 'js-valid-json-brackets',
    topic: 'JavaScript',
    title: 'Balanced Code Brackets',
    difficulty: 'Easy',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given a JS snippet string, check only (), {}, [] characters (ignore letters/numbers/spaces) and print true if balanced, else false.',
    constraints: 'Ignore non-bracket characters',
    hint: 'Maintain a stack for opening brackets and verify closing matches.',
    examples: [{ input: 'function f(a) { return [a + 1]; }', output: 'true' }],
    testCases: [
      { input: 'function f(a) { return [a + 1]; }\n', expected: 'true' },
      { input: 'const x = (1 + [2)];\n', expected: 'false' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function checkBrackets(code) {
  // TODO: ignore non-bracket characters and verify (), [], {} match
  return false;
}

console.log(checkBrackets(fs.readFileSync(0, 'utf8')) ? 'true' : 'false');
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function checkBrackets(code) {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const ch of code) {
    if ('([{'.includes(ch)) stack.push(ch);
    else if (pairs[ch]) {
      if (stack.pop() !== pairs[ch]) return false;
    }
  }
  return stack.length === 0;
}

console.log(checkBrackets(fs.readFileSync(0, 'utf8')) ? 'true' : 'false');
`,
    },
  },
  {
    id: 'js-sum-even-squares',
    topic: 'JavaScript',
    title: 'Filter & Reduce Even Squares',
    difficulty: 'Easy',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given a JSON array of integers, keep even numbers, square each, and print the total sum.',
    constraints: 'Valid JSON integer array',
    hint: 'Chain .filter(x => x % 2 === 0).map(x => x * x).reduce((a, b) => a + b, 0).',
    examples: [{ input: '[1,2,3,4,5]', output: '20' }],
    testCases: [
      { input: '[1,2,3,4,5]\n', expected: '20' },
      { input: '[1,3,5]\n', expected: '0' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function sumEvenSquares(nums) {
  // TODO: return sum of squares of even numbers
  return 0;
}

const nums = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(sumEvenSquares(nums));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function sumEvenSquares(nums) {
  return nums.filter((x) => x % 2 === 0).reduce((s, x) => s + x * x, 0);
}

const nums = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(sumEvenSquares(nums));
`,
    },
  },
  {
    id: 'js-merge-objects-sum',
    topic: 'JavaScript',
    title: 'Merge Numeric Dictionaries',
    difficulty: 'Easy',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given a JSON array of objects mapping keys to numbers, merge them by summing shared keys (sorted alphabetically) and print JSON.',
    constraints: 'Valid JSON array of objects',
    hint: 'Loop over each obj entries and accumulate sums, then sort keys.',
    examples: [{ input: '[{"a":2,"b":3},{"b":4,"c":5}]', output: '{"a":2,"b":7,"c":5}' }],
    testCases: [
      { input: '[{"a":2,"b":3},{"b":4,"c":5}]\n', expected: '{"a":2,"b":7,"c":5}' },
      { input: '[{"x":1},{"x":2},{"y":9}]\n', expected: '{"x":3,"y":9}' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function mergeCounts(objs) {
  // TODO: merge objects by summing numeric values (sorted keys)
  return {};
}

const objs = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(mergeCounts(objs)));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function mergeCounts(objs) {
  const acc = {};
  for (const obj of objs) {
    for (const [k, v] of Object.entries(obj)) {
      acc[k] = (acc[k] || 0) + v;
    }
  }
  const out = {};
  for (const k of Object.keys(acc).sort()) out[k] = acc[k];
  return out;
}

const objs = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(mergeCounts(objs)));
`,
    },
  },
  {
    id: 'js-csv-to-json',
    topic: 'JavaScript',
    title: 'Parse Simple CSV to JSON',
    difficulty: 'Medium',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given comma-separated lines on stdin where line 1 is headers, convert all rows into a JSON array of objects.',
    constraints: 'No quoted commas in sample CSV',
    hint: 'Split lines, split headers, then map each row into Object.fromEntries.',
    examples: [{ input: 'id,name\n1,Asha\n2,Rohan', output: '[{"id":"1","name":"Asha"},{"id":"2","name":"Rohan"}]' }],
    testCases: [
      { input: 'id,name\n1,Asha\n2,Rohan\n', expected: '[{"id":"1","name":"Asha"},{"id":"2","name":"Rohan"}]' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function csvToJson(csv) {
  // TODO: parse CSV string into array of header-keyed objects
  return [];
}

console.log(JSON.stringify(csvToJson(fs.readFileSync(0, 'utf8').trim())));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function csvToJson(csv) {
  const lines = csv.split(/\\r?\\n/).filter(Boolean);
  if (lines.length < 2) return [];
  const headers = lines[0].split(',').map((s) => s.trim());
  return lines.slice(1).map((line) => {
    const vals = line.split(',').map((s) => s.trim());
    return Object.fromEntries(headers.map((h, i) => [h, vals[i] ?? '']));
  });
}

console.log(JSON.stringify(csvToJson(fs.readFileSync(0, 'utf8').trim())));
`,
    },
  },
  {
    id: 'js-max-profit-stock',
    topic: 'JavaScript',
    title: 'Best Time to Buy & Sell Stock',
    difficulty: 'Easy',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given a JSON array of daily prices, compute the maximum single-transaction profit (buy before sell), or 0 if no profit is possible.',
    constraints: '1 <= prices.length <= 10^5',
    hint: 'Track minPrice seen so far and update maxProfit = Math.max(maxProfit, price - minPrice).',
    examples: [{ input: '[7,1,5,3,6,4]', output: '5' }],
    testCases: [
      { input: '[7,1,5,3,6,4]\n', expected: '5' },
      { input: '[7,6,4,3,1]\n', expected: '0' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function maxProfit(prices) {
  // TODO: return max single buy/sell profit
  return 0;
}

const prices = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(maxProfit(prices));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function maxProfit(prices) {
  let minP = Infinity;
  let best = 0;
  for (const p of prices) {
    if (p < minP) minP = p;
    else if (p - minP > best) best = p - minP;
  }
  return best;
}

const prices = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(maxProfit(prices));
`,
    },
  },
  {
    id: 'js-topo-check',
    topic: 'JavaScript',
    title: 'Prerequisite Cycle Detector',
    difficulty: 'Hard',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given JSON {"n": count, "edges": [[u,v],...]} representing directed dependencies u -> v, print true if all tasks can be ordered (no cycle), else false.',
    constraints: '0 <= u, v < n <= 1000',
    hint: "Use Kahn's BFS topological sort with in-degrees and check visited count === n.",
    examples: [{ input: '{"n":4,"edges":[[0,1],[1,2],[2,3]]}', output: 'true' }],
    testCases: [
      { input: '{"n":4,"edges":[[0,1],[1,2],[2,3]]}\n', expected: 'true' },
      { input: '{"n":2,"edges":[[0,1],[1,0]]}\n', expected: 'false' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function canFinish(n, edges) {
  // TODO: detect whether directed graph is a DAG (no cycles)
  return false;
}

const { n, edges } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(canFinish(n, edges) ? 'true' : 'false');
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function canFinish(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  const indeg = new Array(n).fill(0);
  for (const [u, v] of edges) {
    adj[u].push(v);
    indeg[v]++;
  }
  const q = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
  let done = 0;
  for (let i = 0; i < q.length; i++) {
    done++;
    for (const nxt of adj[q[i]]) {
      if (--indeg[nxt] === 0) q.push(nxt);
    }
  }
  return done === n;
}

const { n, edges } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(canFinish(n, edges) ? 'true' : 'false');
`,
    },
  },
  {
    id: 'js-trie-prefix-count',
    topic: 'JavaScript',
    title: 'Prefix Autocomplete Matcher',
    difficulty: 'Medium',
    languages: ['JavaScript'],
    defaultLanguage: 'JavaScript',
    description: 'Given JSON {"words": [...], "prefix": p}, return up to 5 alphabetically sorted words starting with p (case-insensitive) as JSON.',
    constraints: 'Valid JSON input',
    hint: 'Filter lowercased startsWith(prefix.toLowerCase()), sort, slice(0, 5).',
    examples: [{ input: '{"words":["react","redux","router","java","rust","regex"],"prefix":"re"}', output: '["react","redux","regex"]' }],
    testCases: [
      { input: '{"words":["react","redux","router","java","rust","regex"],"prefix":"re"}\n', expected: '["react","redux","regex"]' },
      { input: '{"words":["alpha","beta"],"prefix":"z"}\n', expected: '[]' },
    ],
    starterCode: {
      JavaScript: `import fs from 'node:fs';

function autocomplete(words, prefix) {
  // TODO: return up to 5 alphabetically sorted matches
  return [];
}

const { words, prefix } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(autocomplete(words, prefix)));
`,
    },
    solutionCode: {
      JavaScript: `import fs from 'node:fs';

function autocomplete(words, prefix) {
  const p = prefix.toLowerCase();
  return [...words]
    .filter((w) => w.toLowerCase().startsWith(p))
    .sort()
    .slice(0, 5);
}

const { words, prefix } = JSON.parse(fs.readFileSync(0, 'utf8').trim());
console.log(JSON.stringify(autocomplete(words, prefix)));
`,
    },
  },
];
