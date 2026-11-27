export const DSA_PART_B = [
  {
    id: 'dsa-next-greater',
    topic: 'DSA',
    title: 'Next Greater Element (Stack)',
    difficulty: 'Medium',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n integers, for each position print the next strictly greater element to its right (or -1 if none).',
    constraints: '1 <= n <= 10^4',
    hint: 'Use a monotonic decreasing stack of indices.',
    examples: [{ input: '4\n4 5 2 25', output: '5 25 25 -1' }],
    testCases: [
      { input: '4\n4 5 2 25\n', expected: '5 25 25 -1' },
      { input: '4\n13 7 6 12\n', expected: '-1 12 12 -1' },
    ],
    starterCode: {
      Python: `import sys
a = list(map(int, sys.stdin.read().split()))[1:]
# TODO: monotonic stack for next greater element
print(" ".join(["-1"] * len(a)))
`,
      JavaScript: `import fs from 'node:fs';
const a = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
// TODO: monotonic stack for next greater element
console.log(new Array(a.length).fill(-1).join(' '));
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO: monotonic stack
        System.out.println();
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
#include <stack>
using namespace std;
int main() {
    int n; cin >> n;
    // TODO: monotonic stack
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; scanf("%d", &n);
    // TODO: monotonic stack
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
a = list(map(int, sys.stdin.read().split()))[1:]
ans, st = [-1] * len(a), []
for i, x in enumerate(a):
    while st and a[st[-1]] < x: ans[st.pop()] = x
    st.append(i)
print(" ".join(map(str, ans)))
`,
      JavaScript: `import fs from 'node:fs';
const a = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
const ans = new Array(a.length).fill(-1), st = [];
for (let i = 0; i < a.length; i++) {
  while (st.length && a[st[st.length - 1]] < a[i]) ans[st.pop()] = a[i];
  st.push(i);
}
console.log(ans.join(' '));
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); int[] a = new int[n], ans = new int[n];
        Arrays.fill(ans, -1);
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && a[st.peek()] < a[i]) ans[st.pop()] = a[i];
            st.push(i);
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) { if (i > 0) sb.append(" "); sb.append(ans[i]); }
        System.out.println(sb);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
#include <stack>
using namespace std;
int main() {
    int n; cin >> n; vector<int> a(n), ans(n, -1);
    for (int i = 0; i < n; i++) cin >> a[i];
    stack<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && a[st.top()] < a[i]) { ans[st.top()] = a[i]; st.pop(); }
        st.push(i);
    }
    for (int i = 0; i < n; i++) cout << ans[i] << (i + 1 < n ? " " : "\\n");
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n, a[10005], ans[10005], st[10005], top = -1;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) { scanf("%d", &a[i]); ans[i] = -1; }
    for (int i = 0; i < n; i++) {
        while (top >= 0 && a[st[top]] < a[i]) ans[st[top--]] = a[i];
        st[++top] = i;
    }
    for (int i = 0; i < n; i++) printf("%d%s", ans[i], i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-merge-intervals',
    topic: 'DSA',
    title: 'Merge Overlapping Intervals',
    difficulty: 'Medium',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n followed by n intervals [start end], merge all overlapping intervals and print start-end separated by spaces.',
    constraints: '1 <= n <= 10^4',
    hint: 'Sort by start time, then merge whenever next.start <= cur.end.',
    examples: [{ input: '4\n1 3\n2 6\n8 10\n15 18', output: '1-6 8-10 15-18' }],
    testCases: [
      { input: '4\n1 3\n2 6\n8 10\n15 18\n', expected: '1-6 8-10 15-18' },
      { input: '2\n1 4\n4 5\n', expected: '1-5' },
    ],
    starterCode: {
      Python: `import sys
d = list(map(int, sys.stdin.read().split()))
n = d[0]; iv = [[d[1 + 2*i], d[2 + 2*i]] for i in range(n)]
# TODO: merge overlapping intervals and print s-e
print("")
`,
      JavaScript: `import fs from 'node:fs';
const d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const n = d[0], iv = [];
for (let i = 0; i < n; i++) iv.push([d[1 + 2 * i], d[2 + 2 * i]]);
// TODO: merge intervals and print s-e
console.log('');
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO: merge intervals
        System.out.println();
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int n; cin >> n;
    // TODO: merge intervals
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; scanf("%d", &n);
    // TODO: merge intervals
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
d = list(map(int, sys.stdin.read().split()))
n = d[0]; iv = sorted([d[1 + 2*i], d[2 + 2*i]] for i in range(n))
m = [iv[0][:]]
for s, e in iv[1:]:
    if s <= m[-1][1]: m[-1][1] = max(m[-1][1], e)
    else: m.append([s, e])
print(" ".join(f"{s}-{e}" for s, e in m))
`,
      JavaScript: `import fs from 'node:fs';
const d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const n = d[0], iv = [];
for (let i = 0; i < n; i++) iv.push([d[1 + 2 * i], d[2 + 2 * i]]);
iv.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
const m = [iv[0].slice()];
for (let i = 1; i < iv.length; i++) {
  if (iv[i][0] <= m[m.length - 1][1]) m[m.length - 1][1] = Math.max(m[m.length - 1][1], iv[i][1]);
  else m.push(iv[i].slice());
}
console.log(m.map(([s, e]) => \`\${s}-\${e}\`).join(' '));
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); int[][] iv = new int[n][2];
        for (int i = 0; i < n; i++) { iv[i][0] = sc.nextInt(); iv[i][1] = sc.nextInt(); }
        Arrays.sort(iv, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        List<int[]> m = new ArrayList<>();
        for (int[] cur : iv) {
            if (m.isEmpty() || cur[0] > m.get(m.size() - 1)[1]) m.add(cur);
            else m.get(m.size() - 1)[1] = Math.max(m.get(m.size() - 1)[1], cur[1]);
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < m.size(); i++) {
            if (i > 0) sb.append(" ");
            sb.append(m.get(i)[0]).append("-").append(m.get(i)[1]);
        }
        System.out.println(sb);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    int n; cin >> n; vector<pair<int, int>> iv(n), m;
    for (int i = 0; i < n; i++) cin >> iv[i].first >> iv[i].second;
    sort(iv.begin(), iv.end());
    for (const auto& p : iv) {
        if (m.empty() || p.first > m.back().second) m.push_back(p);
        else m.back().second = max(m.back().second, p.second);
    }
    for (int i = 0; i < (int)m.size(); i++) cout << m[i].first << "-" << m[i].second << (i + 1 < (int)m.size() ? " " : "\\n");
    return 0;
}
`,
      C: `#include <stdio.h>
#include <stdlib.h>
typedef struct { int s, e; } Iv;
int cmp(const void *a, const void *b) {
    const Iv *x = (const Iv*)a, *y = (const Iv*)b;
    return x->s != y->s ? (x->s > y->s) - (x->s < y->s) : (x->e > y->e) - (x->e < y->e);
}
int main(void) {
    int n; Iv iv[10005], m[10005]; scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d %d", &iv[i].s, &iv[i].e);
    qsort(iv, (size_t)n, sizeof(Iv), cmp);
    int k = 0;
    for (int i = 0; i < n; i++) {
        if (k == 0 || iv[i].s > m[k - 1].e) m[k++] = iv[i];
        else if (iv[i].e > m[k - 1].e) m[k - 1].e = iv[i].e;
    }
    for (int i = 0; i < k; i++) printf("%d-%d%s", m[i].s, m[i].e, i + 1 < k ? " " : "\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-coin-change',
    topic: 'DSA',
    title: 'Coin Change Minimum Coins (DP)',
    difficulty: 'Medium',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n denominations and target amount, print the fewest coins needed to make amount (or -1 if impossible).',
    constraints: '1 <= n <= 20 · 0 <= amount <= 10^4',
    hint: '1D DP dp[x] = min(dp[x], dp[x - coin] + 1).',
    examples: [{ input: '3 11\n1 2 5', output: '3' }],
    testCases: [
      { input: '3 11\n1 2 5\n', expected: '3' },
      { input: '1 3\n2\n', expected: '-1' },
    ],
    starterCode: {
      Python: `import sys
d = list(map(int, sys.stdin.read().split()))
n, amount, coins = d[0], d[1], d[2:2 + d[0]]
# TODO: print minimum coins or -1
print(-1)
`,
      JavaScript: `import fs from 'node:fs';
const d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const n = d[0], amount = d[1], coins = d.slice(2, 2 + n);
// TODO: print minimum coins or -1
console.log(-1);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), amt = sc.nextInt();
        // TODO: coin change DP
        System.out.println(-1);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int n, amt; cin >> n >> amt;
    // TODO: coin change DP
    cout << -1 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n, amt; scanf("%d %d", &n, &amt);
    // TODO: coin change DP
    printf("-1\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
d = list(map(int, sys.stdin.read().split()))
n, amt, coins = d[0], d[1], d[2:2 + d[0]]
INF = amt + 1
dp = [INF] * (amt + 1); dp[0] = 0
for x in range(1, amt + 1):
    for c in coins:
        if x - c >= 0 and dp[x - c] + 1 < dp[x]: dp[x] = dp[x - c] + 1
print(-1 if dp[amt] > amt else dp[amt])
`,
      JavaScript: `import fs from 'node:fs';
const d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const n = d[0], amt = d[1], coins = d.slice(2, 2 + n);
const dp = new Array(amt + 1).fill(amt + 1); dp[0] = 0;
for (let x = 1; x <= amt; x++) for (const c of coins) if (x >= c) dp[x] = Math.min(dp[x], dp[x - c] + 1);
console.log(dp[amt] > amt ? -1 : dp[amt]);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), amt = sc.nextInt(); int[] coins = new int[n];
        for (int i = 0; i < n; i++) coins[i] = sc.nextInt();
        int[] dp = new int[amt + 1]; Arrays.fill(dp, amt + 1); dp[0] = 0;
        for (int x = 1; x <= amt; x++) for (int c : coins) if (x >= c) dp[x] = Math.min(dp[x], dp[x - c] + 1);
        System.out.println(dp[amt] > amt ? -1 : dp[amt]);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    int n, amt; cin >> n >> amt; vector<int> coins(n);
    for (int i = 0; i < n; i++) cin >> coins[i];
    vector<int> dp(amt + 1, amt + 1); dp[0] = 0;
    for (int x = 1; x <= amt; x++) for (int c : coins) if (x >= c) dp[x] = min(dp[x], dp[x - c] + 1);
    cout << (dp[amt] > amt ? -1 : dp[amt]) << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n, amt, coins[25], dp[10005];
    scanf("%d %d", &n, &amt);
    for (int i = 0; i < n; i++) scanf("%d", &coins[i]);
    for (int i = 1; i <= amt; i++) dp[i] = amt + 1;
    dp[0] = 0;
    for (int x = 1; x <= amt; x++) {
        for (int i = 0; i < n; i++) {
            if (x >= coins[i] && dp[x - coins[i]] + 1 < dp[x]) dp[x] = dp[x - coins[i]] + 1;
        }
    }
    printf("%d\\n", dp[amt] > amt ? -1 : dp[amt]);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-house-robber',
    topic: 'DSA',
    title: 'House Robber (Max Non-Adjacent Sum)',
    difficulty: 'Medium',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n non-negative house values in a row, find the max sum you can collect without picking adjacent houses.',
    constraints: '1 <= n <= 10^4',
    hint: 'cur = max(prev1, prev2 + x).',
    examples: [{ input: '5\n2 7 9 3 1', output: '12' }],
    testCases: [
      { input: '5\n2 7 9 3 1\n', expected: '12' },
      { input: '4\n1 2 3 1\n', expected: '4' },
    ],
    starterCode: {
      Python: `import sys
a = list(map(int, sys.stdin.read().split()))[1:]
# TODO: max non-adjacent sum
print(0)
`,
      JavaScript: `import fs from 'node:fs';
const a = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
// TODO: max non-adjacent sum
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO: max non-adjacent sum
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int n; cin >> n;
    // TODO: max non-adjacent sum
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; scanf("%d", &n);
    // TODO: max non-adjacent sum
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
a = list(map(int, sys.stdin.read().split()))[1:]
p2 = p1 = 0
for x in a: p2, p1 = p1, max(p1, p2 + x)
print(p1)
`,
      JavaScript: `import fs from 'node:fs';
const a = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
let p2 = 0, p1 = 0;
for (const x of a) [p2, p1] = [p1, Math.max(p1, p2 + x)];
console.log(p1);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); long p2 = 0, p1 = 0;
        for (int i = 0; i < n; i++) { long c = Math.max(p1, p2 + sc.nextLong()); p2 = p1; p1 = c; }
        System.out.println(p1);
    }
}
`,
      'C++': `#include <iostream>
#include <algorithm>
using namespace std;
int main() {
    int n; cin >> n; long long x, p2 = 0, p1 = 0;
    for (int i = 0; i < n; i++) { cin >> x; long long c = max(p1, p2 + x); p2 = p1; p1 = c; }
    cout << p1 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; long long x, p2 = 0, p1 = 0; scanf("%d", &n);
    for (int i = 0; i < n; i++) { scanf("%lld", &x); long long c = p1 > (p2 + x) ? p1 : (p2 + x); p2 = p1; p1 = c; }
    printf("%lld\\n", p1);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-lis-length',
    topic: 'DSA',
    title: 'Longest Increasing Subsequence',
    difficulty: 'Hard',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n integers, print the length of the longest strictly increasing subsequence.',
    constraints: '1 <= n <= 5000',
    hint: 'Use tails + binary search in O(n log n) or DP in O(n^2).',
    examples: [{ input: '8\n10 9 2 5 3 7 101 18', output: '4' }],
    testCases: [
      { input: '8\n10 9 2 5 3 7 101 18\n', expected: '4' },
      { input: '6\n0 1 0 3 2 3\n', expected: '4' },
    ],
    starterCode: {
      Python: `import sys
a = list(map(int, sys.stdin.read().split()))[1:]
# TODO: print LIS length
print(0)
`,
      JavaScript: `import fs from 'node:fs';
const a = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
// TODO: print LIS length
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO: print LIS length
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int n; cin >> n;
    // TODO: print LIS length
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; scanf("%d", &n);
    // TODO: print LIS length
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys, bisect
a = list(map(int, sys.stdin.read().split()))[1:]
tails = []
for x in a:
    idx = bisect.bisect_left(tails, x)
    if idx == len(tails): tails.append(x)
    else: tails[idx] = x
print(len(tails))
`,
      JavaScript: `import fs from 'node:fs';
const a = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
const tails = [];
for (const x of a) {
  let l = 0, r = tails.length;
  while (l < r) { const m = (l + r) >> 1; if (tails[m] < x) l = m + 1; else r = m; }
  tails[l] = x;
}
console.log(tails.length);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), len = 0; int[] tails = new int[n];
        for (int i = 0; i < n; i++) {
            int x = sc.nextInt();
            int pos = Arrays.binarySearch(tails, 0, len, x);
            if (pos < 0) pos = -(pos + 1);
            tails[pos] = x;
            if (pos == len) len++;
        }
        System.out.println(len);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    int n, x; cin >> n; vector<int> tails;
    for (int i = 0; i < n; i++) {
        cin >> x;
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x); else *it = x;
    }
    cout << tails.size() << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n, x, tails[5005], len = 0; scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &x);
        int l = 0, r = len;
        while (l < r) { int m = l + (r - l) / 2; if (tails[m] < x) l = m + 1; else r = m; }
        tails[l] = x;
        if (l == len) len++;
    }
    printf("%d\\n", len);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-number-of-islands',
    topic: 'DSA',
    title: 'Number of Islands (Grid BFS/DFS)',
    difficulty: 'Hard',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given r, c, and r lines of 0s and 1s, print total number of 4-directionally connected 1-islands.',
    constraints: '1 <= r, c <= 100',
    hint: 'Flood-fill each discovered "1" cell using DFS or BFS.',
    examples: [{ input: '4 5\n11000\n11000\n00100\n00011', output: '3' }],
    testCases: [
      { input: '4 5\n11000\n11000\n00100\n00011\n', expected: '3' },
      { input: '2 2\n11\n11\n', expected: '1' },
    ],
    starterCode: {
      Python: `import sys
lines = sys.stdin.read().strip().splitlines()
r, c = map(int, lines[0].split())
grid = [list(lines[i + 1].strip()) for i in range(r)]
# TODO: count connected 1-islands
print(0)
`,
      JavaScript: `import fs from 'node:fs';
const lines = fs.readFileSync(0, 'utf8').trim().split(/\\r?\\n/);
const [r, c] = lines[0].split(/\\s+/).map(Number);
const g = lines.slice(1, 1 + r).map((s) => s.trim().split(''));
// TODO: count connected 1-islands
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        // TODO: count islands
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int r, c; cin >> r >> c;
    // TODO: count islands
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int r, c; scanf("%d %d", &r, &c);
    // TODO: count islands
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
lines = sys.stdin.read().strip().splitlines()
r, c = map(int, lines[0].split())
g = [list(lines[i + 1].strip()) for i in range(r)]
ans = 0
for i in range(r):
    for j in range(c):
        if g[i][j] == '1':
            ans += 1
            st = [(i, j)]; g[i][j] = '0'
            while st:
                x, y = st.pop()
                for nx, ny in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
                    if 0 <= nx < r and 0 <= ny < c and g[nx][ny] == '1':
                        g[nx][ny] = '0'; st.append((nx, ny))
print(ans)
`,
      JavaScript: `import fs from 'node:fs';
const lines = fs.readFileSync(0, 'utf8').trim().split(/\\r?\\n/);
const [r, c] = lines[0].split(/\\s+/).map(Number);
const g = lines.slice(1, 1 + r).map((s) => s.trim().split(''));
let ans = 0;
for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) if (g[i][j] === '1') {
  ans++; const st = [[i, j]]; g[i][j] = '0';
  while (st.length) {
    const [x, y] = st.pop();
    for (const [nx, ny] of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]]) {
      if (nx >= 0 && ny >= 0 && nx < r && ny < c && g[nx][ny] === '1') { g[nx][ny] = '0'; st.push([nx, ny]); }
    }
  }
}
console.log(ans);
`,
      Java: `import java.util.*;
public class Solution {
    static void dfs(char[][] g, int x, int y) {
        if (x < 0 || y < 0 || x >= g.length || y >= g[0].length || g[x][y] != '1') return;
        g[x][y] = '0'; dfs(g, x+1, y); dfs(g, x-1, y); dfs(g, x, y+1); dfs(g, x, y-1);
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt(), ans = 0;
        char[][] g = new char[r][c];
        for (int i = 0; i < r; i++) g[i] = sc.next().toCharArray();
        for (int i = 0; i < r; i++) for (int j = 0; j < c; j++) if (g[i][j] == '1') { ans++; dfs(g, i, j); }
        System.out.println(ans);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
#include <string>
using namespace std;
void dfs(vector<string>& g, int x, int y) {
    if (x < 0 || y < 0 || x >= (int)g.size() || y >= (int)g[0].size() || g[x][y] != '1') return;
    g[x][y] = '0'; dfs(g, x+1, y); dfs(g, x-1, y); dfs(g, x, y+1); dfs(g, x, y-1);
}
int main() {
    int r, c, ans = 0; cin >> r >> c; vector<string> g(r);
    for (int i = 0; i < r; i++) cin >> g[i];
    for (int i = 0; i < r; i++) for (int j = 0; j < c; j++) if (g[i][j] == '1') { ans++; dfs(g, i, j); }
    cout << ans << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
char g[105][105]; int r, c;
void dfs(int x, int y) {
    if (x < 0 || y < 0 || x >= r || y >= c || g[x][y] != '1') return;
    g[x][y] = '0'; dfs(x+1, y); dfs(x-1, y); dfs(x, y+1); dfs(x, y-1);
}
int main(void) {
    int ans = 0; scanf("%d %d", &r, &c);
    for (int i = 0; i < r; i++) scanf("%104s", g[i]);
    for (int i = 0; i < r; i++) for (int j = 0; j < c; j++) if (g[i][j] == '1') { ans++; dfs(i, j); }
    printf("%d\\n", ans);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-cycle-dag',
    topic: 'DSA',
    title: 'Course Schedule Cycle Check (BFS Kahn)',
    difficulty: 'Hard',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n nodes (0..n-1) and m directed prerequisite edges u -> v, print true if a valid ordering exists (no cycle), else false.',
    constraints: '1 <= n <= 1000',
    hint: "Compute indegrees and run Kahn's topological BFS checking visited == n.",
    examples: [{ input: '4 3\n0 1\n1 2\n2 3', output: 'true' }],
    testCases: [
      { input: '4 3\n0 1\n1 2\n2 3\n', expected: 'true' },
      { input: '2 2\n0 1\n1 0\n', expected: 'false' },
    ],
    starterCode: {
      Python: `import sys
d = list(map(int, sys.stdin.read().split()))
n, m = d[0], d[1]
# TODO: Kahn's topological sort
print("false")
`,
      JavaScript: `import fs from 'node:fs';
const d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const n = d[0], m = d[1];
// TODO: Kahn's topological sort
console.log('false');
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        // TODO: Kahn's topological sort
        System.out.println("false");
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int n, m; cin >> n >> m;
    // TODO: Kahn's topological sort
    cout << "false" << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n, m; scanf("%d %d", &n, &m);
    // TODO: Kahn's topological sort
    printf("false\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
from collections import deque
d = list(map(int, sys.stdin.read().split()))
n, m = d[0], d[1]
adj = [[] for _ in range(n)]; indeg = [0] * n
for i in range(m):
    u, v = d[2 + 2*i], d[3 + 2*i]; adj[u].append(v); indeg[v] += 1
q = deque(i for i in range(n) if indeg[i] == 0); done = 0
while q:
    u = q.popleft(); done += 1
    for v in adj[u]:
        indeg[v] -= 1
        if indeg[v] == 0: q.append(v)
print("true" if done == n else "false")
`,
      JavaScript: `import fs from 'node:fs';
const d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const n = d[0], m = d[1], adj = Array.from({ length: n }, () => []), indeg = new Array(n).fill(0);
for (let i = 0; i < m; i++) { const u = d[2 + 2*i], v = d[3 + 2*i]; adj[u].push(v); indeg[v]++; }
const q = []; for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
let done = 0;
for (let i = 0; i < q.length; i++) { done++; for (const v of adj[q[i]]) if (--indeg[v] === 0) q.push(v); }
console.log(done === n ? 'true' : 'false');
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] ind = new int[n];
        for (int i = 0; i < m; i++) { int u = sc.nextInt(), v = sc.nextInt(); adj.get(u).add(v); ind[v]++; }
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (ind[i] == 0) q.offer(i);
        int done = 0;
        while (!q.isEmpty()) { int u = q.poll(); done++; for (int v : adj.get(u)) if (--ind[v] == 0) q.offer(v); }
        System.out.println(done == n ? "true" : "false");
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
#include <queue>
using namespace std;
int main() {
    int n, m; cin >> n >> m;
    vector<vector<int>> adj(n); vector<int> ind(n, 0);
    for (int i = 0; i < m; i++) { int u, v; cin >> u >> v; adj[u].push_back(v); ind[v]++; }
    queue<int> q; for (int i = 0; i < n; i++) if (ind[i] == 0) q.push(i);
    int done = 0;
    while (!q.empty()) { int u = q.front(); q.pop(); done++; for (int v : adj[u]) if (--ind[v] == 0) q.push(v); }
    cout << (done == n ? "true" : "false") << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int adj[1005][1005], degOut[1005], ind[1005], q[1005];
int main(void) {
    int n, m; scanf("%d %d", &n, &m);
    for (int i = 0; i < m; i++) { int u, v; scanf("%d %d", &u, &v); adj[u][degOut[u]++] = v; ind[v]++; }
    int head = 0, tail = 0, done = 0;
    for (int i = 0; i < n; i++) if (ind[i] == 0) q[tail++] = i;
    while (head < tail) {
        int u = q[head++]; done++;
        for (int i = 0; i < degOut[u]; i++) if (--ind[adj[u][i]] == 0) q[tail++] = adj[u][i];
    }
    printf(done == n ? "true\\n" : "false\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-bfs-shortest-path',
    topic: 'DSA',
    title: 'Shortest Path in Graph (BFS)',
    difficulty: 'Medium',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n vertices (0..n-1) and m undirected edges, print the shortest distance (edges) from 0 to n-1, or -1 if unreachable.',
    constraints: '2 <= n <= 1000',
    hint: 'Standard BFS starting at 0 with dist initialized to -1.',
    examples: [{ input: '5 5\n0 1\n0 2\n1 3\n2 3\n3 4', output: '3' }],
    testCases: [
      { input: '5 5\n0 1\n0 2\n1 3\n2 3\n3 4\n', expected: '3' },
      { input: '4 2\n0 1\n2 3\n', expected: '-1' },
    ],
    starterCode: {
      Python: `import sys
# TODO: BFS shortest path from 0 to n - 1
print(-1)
`,
      JavaScript: `import fs from 'node:fs';
// TODO: BFS shortest path from 0 to n - 1
console.log(-1);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // TODO: BFS shortest path
        System.out.println(-1);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    // TODO: BFS shortest path
    cout << -1 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    // TODO: BFS shortest path
    printf("-1\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
from collections import deque
d = list(map(int, sys.stdin.read().split()))
n, m = d[0], d[1]
adj = [[] for _ in range(n)]
for i in range(m): u, v = d[2 + 2*i], d[3 + 2*i]; adj[u].append(v); adj[v].append(u)
dist = [-1] * n; dist[0] = 0; q = deque([0])
while q:
    u = q.popleft()
    for v in adj[u]:
        if dist[v] == -1: dist[v] = dist[u] + 1; q.append(v)
print(dist[n - 1])
`,
      JavaScript: `import fs from 'node:fs';
const d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const n = d[0], m = d[1], adj = Array.from({ length: n }, () => []);
for (let i = 0; i < m; i++) { const u = d[2+2*i], v = d[3+2*i]; adj[u].push(v); adj[v].push(u); }
const dist = new Array(n).fill(-1); dist[0] = 0; const q = [0];
for (let i = 0; i < q.length; i++) for (const v of adj[q[i]]) if (dist[v] === -1) { dist[v] = dist[q[i]] + 1; q.push(v); }
console.log(dist[n - 1]);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int i = 0; i < m; i++) { int u = sc.nextInt(), v = sc.nextInt(); adj.get(u).add(v); adj.get(v).add(u); }
        int[] dist = new int[n]; Arrays.fill(dist, -1); dist[0] = 0;
        Queue<Integer> q = new ArrayDeque<>(); q.offer(0);
        while (!q.isEmpty()) { int u = q.poll(); for (int v : adj.get(u)) if (dist[v] == -1) { dist[v] = dist[u] + 1; q.offer(v); } }
        System.out.println(dist[n - 1]);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
#include <queue>
using namespace std;
int main() {
    int n, m; cin >> n >> m; vector<vector<int>> adj(n);
    for (int i = 0; i < m; i++) { int u, v; cin >> u >> v; adj[u].push_back(v); adj[v].push_back(u); }
    vector<int> dist(n, -1); dist[0] = 0; queue<int> q; q.push(0);
    while (!q.empty()) { int u = q.front(); q.pop(); for (int v : adj[u]) if (dist[v] == -1) { dist[v] = dist[u] + 1; q.push(v); } }
    cout << dist[n - 1] << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int adj[1005][1005], deg[1005], dist[1005], q[1005];
int main(void) {
    int n, m; scanf("%d %d", &n, &m);
    for (int i = 0; i < n; i++) dist[i] = -1;
    for (int i = 0; i < m; i++) { int u, v; scanf("%d %d", &u, &v); adj[u][deg[u]++] = v; adj[v][deg[v]++] = u; }
    int head = 0, tail = 0; dist[0] = 0; q[tail++] = 0;
    while (head < tail) {
        int u = q[head++];
        for (int i = 0; i < deg[u]; i++) {
            int v = adj[u][i];
            if (dist[v] == -1) { dist[v] = dist[u] + 1; q[tail++] = v; }
        }
    }
    printf("%d\\n", dist[n - 1]);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-knapsack-01',
    topic: 'DSA',
    title: '0/1 Knapsack Value (DP)',
    difficulty: 'Hard',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n items and capacity W, followed by n (weight, value) pairs, print the max total value fitting in W.',
    constraints: '1 <= n <= 100 · 1 <= W <= 5000',
    hint: 'Loop w from W down to weight[i] so each item is used at most once.',
    examples: [{ input: '3 4\n1 15\n3 20\n4 30', output: '35' }],
    testCases: [
      { input: '3 4\n1 15\n3 20\n4 30\n', expected: '35' },
      { input: '3 50\n10 60\n20 100\n30 120\n', expected: '220' },
    ],
    starterCode: {
      Python: `import sys
# TODO: 0/1 Knapsack DP
print(0)
`,
      JavaScript: `import fs from 'node:fs';
// TODO: 0/1 Knapsack DP
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // TODO: 0/1 Knapsack DP
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    // TODO: 0/1 Knapsack DP
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    // TODO: 0/1 Knapsack DP
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
d = list(map(int, sys.stdin.read().split()))
n, W = d[0], d[1]
dp = [0] * (W + 1)
for i in range(n):
    wt, val = d[2 + 2*i], d[3 + 2*i]
    for w in range(W, wt - 1, -1):
        if dp[w - wt] + val > dp[w]: dp[w] = dp[w - wt] + val
print(dp[W])
`,
      JavaScript: `import fs from 'node:fs';
const d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const n = d[0], W = d[1], dp = new Array(W + 1).fill(0);
for (let i = 0; i < n; i++) {
  const wt = d[2 + 2*i], val = d[3 + 2*i];
  for (let w = W; w >= wt; w--) dp[w] = Math.max(dp[w], dp[w - wt] + val);
}
console.log(dp[W]);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), W = sc.nextInt(); int[] dp = new int[W + 1];
        for (int i = 0; i < n; i++) {
            int wt = sc.nextInt(), val = sc.nextInt();
            for (int w = W; w >= wt; w--) dp[w] = Math.max(dp[w], dp[w - wt] + val);
        }
        System.out.println(dp[W]);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    int n, W; cin >> n >> W; vector<int> dp(W + 1, 0);
    for (int i = 0; i < n; i++) {
        int wt, val; cin >> wt >> val;
        for (int w = W; w >= wt; w--) dp[w] = max(dp[w], dp[w - wt] + val);
    }
    cout << dp[W] << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int dp[5005];
int main(void) {
    int n, W; scanf("%d %d", &n, &W);
    for (int i = 0; i < n; i++) {
        int wt, val; scanf("%d %d", &wt, &val);
        for (int w = W; w >= wt; w--) if (dp[w - wt] + val > dp[w]) dp[w] = dp[w - wt] + val;
    }
    printf("%d\\n", dp[W]);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-edit-distance',
    topic: 'DSA',
    title: 'Edit Distance (Levenshtein)',
    difficulty: 'Hard',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given two words a and b, find the minimum edit operations (insert, delete, replace) to turn a into b.',
    constraints: '1 <= len <= 500',
    hint: '2D DP dp[i][j] comparing a[i-1] and b[j-1].',
    examples: [{ input: 'horse ros', output: '3' }],
    testCases: [
      { input: 'horse ros\n', expected: '3' },
      { input: 'intention execution\n', expected: '5' },
    ],
    starterCode: {
      Python: `import sys
a, b = sys.stdin.read().split()
# TODO: edit distance DP
print(0)
`,
      JavaScript: `import fs from 'node:fs';
const [a, b] = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);
// TODO: edit distance DP
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String a = sc.next(), b = sc.next();
        // TODO: edit distance DP
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
#include <string>
using namespace std;
int main() {
    string a, b; cin >> a >> b;
    // TODO: edit distance DP
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    char a[505], b[505]; scanf("%504s %504s", a, b);
    // TODO: edit distance DP
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
a, b = sys.stdin.read().split()
n, m = len(a), len(b)
dp = [[0] * (m + 1) for _ in range(n + 1)]
for i in range(n + 1): dp[i][0] = i
for j in range(m + 1): dp[0][j] = j
for i in range(1, n + 1):
    for j in range(1, m + 1):
        dp[i][j] = dp[i-1][j-1] if a[i-1] == b[j-1] else 1 + min(dp[i-1][j-1], dp[i-1][j], dp[i][j-1])
print(dp[n][m])
`,
      JavaScript: `import fs from 'node:fs';
const [a, b] = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);
const n = a.length, m = b.length;
const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
for (let i = 0; i <= n; i++) dp[i][0] = i;
for (let j = 0; j <= m; j++) dp[0][j] = j;
for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
  dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1] : 1 + Math.min(dp[i-1][j-1], dp[i-1][j], dp[i][j-1]);
}
console.log(dp[n][m]);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String a = sc.next(), b = sc.next();
        int n = a.length(), m = b.length();
        int[][] dp = new int[n + 1][m + 1];
        for (int i = 0; i <= n; i++) dp[i][0] = i;
        for (int j = 0; j <= m; j++) dp[0][j] = j;
        for (int i = 1; i <= n; i++) for (int j = 1; j <= m; j++) {
            dp[i][j] = a.charAt(i-1) == b.charAt(j-1) ? dp[i-1][j-1] : 1 + Math.min(dp[i-1][j-1], Math.min(dp[i-1][j], dp[i][j-1]));
        }
        System.out.println(dp[n][m]);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;
int main() {
    string a, b; cin >> a >> b; int n = a.size(), m = b.size();
    vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
    for (int i = 0; i <= n; i++) dp[i][0] = i;
    for (int j = 0; j <= m; j++) dp[0][j] = j;
    for (int i = 1; i <= n; i++) for (int j = 1; j <= m; j++) {
        dp[i][j] = (a[i-1] == b[j-1]) ? dp[i-1][j-1] : 1 + min(dp[i-1][j-1], min(dp[i-1][j], dp[i][j-1]));
    }
    cout << dp[n][m] << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
#include <string.h>
int dp[505][505];
int min3(int a, int b, int c) { int m = a < b ? a : b; return m < c ? m : c; }
int main(void) {
    char a[505], b[505]; scanf("%504s %504s", a, b);
    int n = (int)strlen(a), m = (int)strlen(b);
    for (int i = 0; i <= n; i++) dp[i][0] = i;
    for (int j = 0; j <= m; j++) dp[0][j] = j;
    for (int i = 1; i <= n; i++) for (int j = 1; j <= m; j++) {
        dp[i][j] = (a[i-1] == b[j-1]) ? dp[i-1][j-1] : 1 + min3(dp[i-1][j-1], dp[i-1][j], dp[i][j-1]);
    }
    printf("%d\\n", dp[n][m]);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-lcs-length',
    topic: 'DSA',
    title: 'Longest Common Subsequence',
    difficulty: 'Medium',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given two strings a and b, print the length of their longest common subsequence.',
    constraints: '1 <= len <= 500',
    hint: 'If a[i-1] == b[j-1] take 1 + dp[i-1][j-1], else max(dp[i-1][j], dp[i][j-1]).',
    examples: [{ input: 'abcde ace', output: '3' }],
    testCases: [
      { input: 'abcde ace\n', expected: '3' },
      { input: 'abc def\n', expected: '0' },
    ],
    starterCode: {
      Python: `import sys
a, b = sys.stdin.read().split()
# TODO: LCS DP
print(0)
`,
      JavaScript: `import fs from 'node:fs';
const [a, b] = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);
// TODO: LCS DP
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String a = sc.next(), b = sc.next();
        // TODO: LCS DP
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
#include <string>
using namespace std;
int main() {
    string a, b; cin >> a >> b;
    // TODO: LCS DP
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    char a[505], b[505]; scanf("%504s %504s", a, b);
    // TODO: LCS DP
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
a, b = sys.stdin.read().split()
n, m = len(a), len(b)
dp = [[0] * (m + 1) for _ in range(n + 1)]
for i in range(1, n + 1):
    for j in range(1, m + 1):
        dp[i][j] = 1 + dp[i-1][j-1] if a[i-1] == b[j-1] else max(dp[i-1][j], dp[i][j-1])
print(dp[n][m])
`,
      JavaScript: `import fs from 'node:fs';
const [a, b] = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);
const n = a.length, m = b.length;
const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
  dp[i][j] = a[i-1] === b[j-1] ? 1 + dp[i-1][j-1] : Math.max(dp[i-1][j], dp[i][j-1]);
}
console.log(dp[n][m]);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String a = sc.next(), b = sc.next();
        int n = a.length(), m = b.length(); int[][] dp = new int[n + 1][m + 1];
        for (int i = 1; i <= n; i++) for (int j = 1; j <= m; j++) {
            dp[i][j] = a.charAt(i-1) == b.charAt(j-1) ? 1 + dp[i-1][j-1] : Math.max(dp[i-1][j], dp[i][j-1]);
        }
        System.out.println(dp[n][m]);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;
int main() {
    string a, b; cin >> a >> b; int n = a.size(), m = b.size();
    vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
    for (int i = 1; i <= n; i++) for (int j = 1; j <= m; j++) {
        dp[i][j] = (a[i-1] == b[j-1]) ? 1 + dp[i-1][j-1] : max(dp[i-1][j], dp[i][j-1]);
    }
    cout << dp[n][m] << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
#include <string.h>
int dp[505][505];
int main(void) {
    char a[505], b[505]; scanf("%504s %504s", a, b);
    int n = (int)strlen(a), m = (int)strlen(b);
    for (int i = 1; i <= n; i++) for (int j = 1; j <= m; j++) {
        dp[i][j] = (a[i-1] == b[j-1]) ? 1 + dp[i-1][j-1] : (dp[i-1][j] > dp[i][j-1] ? dp[i-1][j] : dp[i][j-1]);
    }
    printf("%d\\n", dp[n][m]);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-trapping-rain',
    topic: 'DSA',
    title: 'Trapping Rain Water',
    difficulty: 'Hard',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n elevation heights, compute total trapped rainwater after raining.',
    constraints: '1 <= n <= 10^4',
    hint: 'Two pointers tracking leftMax and rightMax.',
    examples: [{ input: '12\n0 1 0 2 1 0 1 3 2 1 2 1', output: '6' }],
    testCases: [
      { input: '12\n0 1 0 2 1 0 1 3 2 1 2 1\n', expected: '6' },
      { input: '6\n4 2 0 3 2 5\n', expected: '9' },
    ],
    starterCode: {
      Python: `import sys
h = list(map(int, sys.stdin.read().split()))[1:]
# TODO: trapping rain water
print(0)
`,
      JavaScript: `import fs from 'node:fs';
const h = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
// TODO: trapping rain water
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // TODO: trapping rain water
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    // TODO: trapping rain water
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    // TODO: trapping rain water
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
h = list(map(int, sys.stdin.read().split()))[1:]
l, r, lm, rm, w = 0, len(h) - 1, 0, 0, 0
while l < r:
    if h[l] <= h[r]:
        lm = max(lm, h[l]); w += lm - h[l]; l += 1
    else:
        rm = max(rm, h[r]); w += rm - h[r]; r -= 1
print(w)
`,
      JavaScript: `import fs from 'node:fs';
const h = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
let l = 0, r = h.length - 1, lm = 0, rm = 0, w = 0;
while (l < r) {
  if (h[l] <= h[r]) { lm = Math.max(lm, h[l]); w += lm - h[l++]; }
  else { rm = Math.max(rm, h[r]); w += rm - h[r--]; }
}
console.log(w);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = sc.nextLong();
        int l = 0, r = n - 1; long lm = 0, rm = 0, w = 0;
        while (l < r) {
            if (h[l] <= h[r]) { lm = Math.max(lm, h[l]); w += lm - h[l++]; }
            else { rm = Math.max(rm, h[r]); w += rm - h[r--]; }
        }
        System.out.println(w);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    int n; cin >> n; vector<long long> h(n); for (int i = 0; i < n; i++) cin >> h[i];
    int l = 0, r = n - 1; long long lm = 0, rm = 0, w = 0;
    while (l < r) {
        if (h[l] <= h[r]) { lm = max(lm, h[l]); w += lm - h[l++]; }
        else { rm = max(rm, h[r]); w += rm - h[r--]; }
    }
    cout << w << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; long long h[10005]; scanf("%d", &n); for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    int l = 0, r = n - 1; long long lm = 0, rm = 0, w = 0;
    while (l < r) {
        if (h[l] <= h[r]) { if (h[l] > lm) lm = h[l]; w += lm - h[l++]; }
        else { if (h[r] > rm) rm = h[r]; w += rm - h[r--]; }
    }
    printf("%lld\\n", w);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-union-find',
    topic: 'DSA',
    title: 'Connected Components (Union-Find)',
    difficulty: 'Medium',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n vertices (0..n-1) and m undirected edges, count connected components.',
    constraints: '1 <= n <= 10^4',
    hint: 'Track parent[] with path compression and decrement components on each merge.',
    examples: [{ input: '5 3\n0 1\n1 2\n3 4', output: '2' }],
    testCases: [
      { input: '5 3\n0 1\n1 2\n3 4\n', expected: '2' },
      { input: '4 0\n', expected: '4' },
    ],
    starterCode: {
      Python: `import sys
# TODO: Disjoint Set Union
print(0)
`,
      JavaScript: `import fs from 'node:fs';
// TODO: Disjoint Set Union
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // TODO: Disjoint Set Union
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    // TODO: Disjoint Set Union
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    // TODO: Disjoint Set Union
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
d = list(map(int, sys.stdin.read().split()))
n, m = d[0], d[1]
p = list(range(n))
def find(x):
    while p[x] != x: p[x] = p[p[x]]; x = p[x]
    return x
c = n
for i in range(m):
    ra, rb = find(d[2 + 2*i]), find(d[3 + 2*i])
    if ra != rb: p[ra] = rb; c -= 1
print(c)
`,
      JavaScript: `import fs from 'node:fs';
const d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const n = d[0], m = d[1], p = Array.from({ length: n }, (_, i) => i);
const find = (x) => { while (p[x] !== x) { p[x] = p[p[x]]; x = p[x]; } return x; };
let c = n;
for (let i = 0; i < m; i++) {
  const ra = find(d[2 + 2*i]), rb = find(d[3 + 2*i]);
  if (ra !== rb) { p[ra] = rb; c--; }
}
console.log(c);
`,
      Java: `import java.util.*;
public class Solution {
    static int find(int[] p, int x) { while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; } return x; }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt(), c = n;
        int[] p = new int[n]; for (int i = 0; i < n; i++) p[i] = i;
        for (int i = 0; i < m; i++) {
            int ra = find(p, sc.nextInt()), rb = find(p, sc.nextInt());
            if (ra != rb) { p[ra] = rb; c--; }
        }
        System.out.println(c);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
#include <numeric>
using namespace std;
int findR(vector<int>& p, int x) { return p[x] == x ? x : p[x] = findR(p, p[x]); }
int main() {
    int n, m; cin >> n >> m; int c = n; vector<int> p(n); iota(p.begin(), p.end(), 0);
    for (int i = 0; i < m; i++) {
        int u, v; cin >> u >> v; int ru = findR(p, u), rv = findR(p, v);
        if (ru != rv) { p[ru] = rv; c--; }
    }
    cout << c << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int p[10005];
int findR(int x) { while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; } return x; }
int main(void) {
    int n, m; scanf("%d %d", &n, &m); int c = n;
    for (int i = 0; i < n; i++) p[i] = i;
    for (int i = 0; i < m; i++) {
        int u, v; scanf("%d %d", &u, &v); int ru = findR(u), rv = findR(v);
        if (ru != rv) { p[ru] = rv; c--; }
    }
    printf("%d\\n", c);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-min-rotated',
    topic: 'DSA',
    title: 'Minimum in Rotated Sorted Array',
    difficulty: 'Medium',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given a strictly increasing array rotated at some pivot, print its minimum element in O(log n) time.',
    constraints: '1 <= n <= 10^4',
    hint: 'Compare mid with right boundary.',
    examples: [{ input: '5\n3 4 5 1 2', output: '1' }],
    testCases: [
      { input: '5\n3 4 5 1 2\n', expected: '1' },
      { input: '4\n11 13 15 17\n', expected: '11' },
    ],
    starterCode: {
      Python: `import sys
a = list(map(int, sys.stdin.read().split()))[1:]
# TODO: O(log n) minimum in rotated sorted array
print(0)
`,
      JavaScript: `import fs from 'node:fs';
const a = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
// TODO: O(log n) minimum
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // TODO: O(log n) minimum
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    // TODO: O(log n) minimum
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    // TODO: O(log n) minimum
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
a = list(map(int, sys.stdin.read().split()))[1:]
l, r = 0, len(a) - 1
while l < r:
    m = (l + r) // 2
    if a[m] > a[r]: l = m + 1
    else: r = m
print(a[l])
`,
      JavaScript: `import fs from 'node:fs';
const a = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
let l = 0, r = a.length - 1;
while (l < r) { const m = (l + r) >> 1; if (a[m] > a[r]) l = m + 1; else r = m; }
console.log(a[l]);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int l = 0, r = n - 1;
        while (l < r) { int m = l + (r - l) / 2; if (a[m] > a[r]) l = m + 1; else r = m; }
        System.out.println(a[l]);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n; cin >> n; vector<int> a(n); for (int i = 0; i < n; i++) cin >> a[i];
    int l = 0, r = n - 1;
    while (l < r) { int m = l + (r - l) / 2; if (a[m] > a[r]) l = m + 1; else r = m; }
    cout << a[l] << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n, a[10005]; scanf("%d", &n); for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int l = 0, r = n - 1;
    while (l < r) { int m = l + (r - l) / 2; if (a[m] > a[r]) l = m + 1; else r = m; }
    printf("%d\\n", a[l]);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-subarray-sum-k',
    topic: 'DSA',
    title: 'Subarray Sum Equals K',
    difficulty: 'Medium',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n, k, and n integers (possibly negative), count contiguous subarrays summing to k.',
    constraints: '1 <= n <= 10^4',
    hint: 'Store prefix sum frequencies in a HashMap (or compute O(n^2) prefix differences).',
    examples: [{ input: '3 2\n1 1 1', output: '2' }],
    testCases: [
      { input: '3 2\n1 1 1\n', expected: '2' },
      { input: '6 3\n1 2 3 -3 1 2\n', expected: '4' },
    ],
    starterCode: {
      Python: `import sys
# TODO: count subarrays with sum == k
print(0)
`,
      JavaScript: `import fs from 'node:fs';
// TODO: count subarrays with sum == k
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // TODO: count subarrays with sum == k
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    // TODO: count subarrays with sum == k
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    // TODO: count subarrays with sum == k
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
from collections import defaultdict
d = list(map(int, sys.stdin.read().split()))
k, nums = d[1], d[2:2 + d[0]]
mp = defaultdict(int); mp[0] = 1; pref = ans = 0
for x in nums: pref += x; ans += mp[pref - k]; mp[pref] += 1
print(ans)
`,
      JavaScript: `import fs from 'node:fs';
const d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const k = d[1], nums = d.slice(2, 2 + d[0]), mp = new Map([[0, 1]]);
let pref = 0, ans = 0;
for (const x of nums) { pref += x; ans += mp.get(pref - k) || 0; mp.set(pref, (mp.get(pref) || 0) + 1); }
console.log(ans);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); long k = sc.nextLong(), pref = 0, ans = 0;
        Map<Long, Long> mp = new HashMap<>(); mp.put(0L, 1L);
        for (int i = 0; i < n; i++) {
            pref += sc.nextLong();
            ans += mp.getOrDefault(pref - k, 0L);
            mp.put(pref, mp.getOrDefault(pref, 0L) + 1);
        }
        System.out.println(ans);
    }
}
`,
      'C++': `#include <iostream>
#include <unordered_map>
using namespace std;
int main() {
    int n; long long k, x, pref = 0, ans = 0; cin >> n >> k;
    unordered_map<long long, long long> mp; mp[0] = 1;
    for (int i = 0; i < n; i++) { cin >> x; pref += x; ans += mp[pref - k]; mp[pref]++; }
    cout << ans << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
long long pref[10005];
int main(void) {
    int n; long long k, x; scanf("%d %lld", &n, &k);
    pref[0] = 0;
    for (int i = 0; i < n; i++) { scanf("%lld", &x); pref[i + 1] = pref[i] + x; }
    long long ans = 0;
    for (int i = 0; i < n; i++) for (int j = i + 1; j <= n; j++) if (pref[j] - pref[i] == k) ans++;
    printf("%lld\\n", ans);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-longest-consecutive',
    topic: 'DSA',
    title: 'Longest Consecutive Sequence',
    difficulty: 'Hard',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n unsorted integers, find the length of the longest sequence of consecutive integer values.',
    constraints: '1 <= n <= 10^4',
    hint: 'Sort or use a HashSet starting only from elements where x - 1 is absent.',
    examples: [{ input: '6\n100 4 200 1 3 2', output: '4' }],
    testCases: [
      { input: '6\n100 4 200 1 3 2\n', expected: '4' },
      { input: '10\n0 3 7 2 5 8 4 6 0 1\n', expected: '9' },
    ],
    starterCode: {
      Python: `import sys
# TODO: longest consecutive sequence length
print(0)
`,
      JavaScript: `import fs from 'node:fs';
// TODO: longest consecutive sequence length
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // TODO: longest consecutive sequence length
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    // TODO: longest consecutive sequence length
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    // TODO: longest consecutive sequence length
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
s = set(map(int, sys.stdin.read().split()[1:]))
best = 0
for x in s:
    if x - 1 not in s:
        c = 1
        while x + c in s: c += 1
        best = max(best, c)
print(best)
`,
      JavaScript: `import fs from 'node:fs';
const s = new Set(fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1));
let best = 0;
for (const x of s) if (!s.has(x - 1)) { let c = 1; while (s.has(x + c)) c++; best = Math.max(best, c); }
console.log(best);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); Set<Integer> s = new HashSet<>();
        for (int i = 0; i < n; i++) s.add(sc.nextInt());
        int best = 0;
        for (int x : s) if (!s.contains(x - 1)) { int c = 1; while (s.contains(x + c)) c++; best = Math.max(best, c); }
        System.out.println(best);
    }
}
`,
      'C++': `#include <iostream>
#include <unordered_set>
#include <algorithm>
using namespace std;
int main() {
    int n, x, best = 0; cin >> n; unordered_set<int> s;
    for (int i = 0; i < n; i++) { cin >> x; s.insert(x); }
    for (int v : s) if (!s.count(v - 1)) { int c = 1; while (s.count(v + c)) c++; best = max(best, c); }
    cout << best << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
#include <stdlib.h>
int cmp(const void *a, const void *b) { int x = *(const int*)a, y = *(const int*)b; return (x > y) - (x < y); }
int main(void) {
    int n, a[10005]; scanf("%d", &n); for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    qsort(a, (size_t)n, sizeof(int), cmp);
    int cur = 1, best = 1;
    for (int i = 1; i < n; i++) {
        if (a[i] == a[i - 1]) continue;
        if (a[i] == a[i - 1] + 1) cur++; else cur = 1;
        if (cur > best) best = cur;
    }
    printf("%d\\n", best);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-valid-palindrome',
    topic: 'DSA',
    title: 'Palindrome Word Check',
    difficulty: 'Easy',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given a lowercase word s, print true if it is a palindrome, else false.',
    constraints: '1 <= len(s) <= 10^4',
    hint: 'Two pointers from both ends.',
    examples: [{ input: 'racecar', output: 'true' }],
    testCases: [
      { input: 'racecar\n', expected: 'true' },
      { input: 'student\n', expected: 'false' },
    ],
    starterCode: {
      Python: `import sys
s = sys.stdin.read().strip()
# TODO: print true or false
print("false")
`,
      JavaScript: `import fs from 'node:fs';
const s = fs.readFileSync(0, 'utf8').trim();
// TODO: print true or false
console.log('false');
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        String s = new Scanner(System.in).next();
        // TODO: print true or false
        System.out.println("false");
    }
}
`,
      'C++': `#include <iostream>
#include <string>
using namespace std;
int main() {
    string s; cin >> s;
    // TODO: print true or false
    cout << "false" << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    char s[10005]; scanf("%10004s", s);
    // TODO: print true or false
    printf("false\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
s = sys.stdin.read().strip()
print("true" if s == s[::-1] else "false")
`,
      JavaScript: `import fs from 'node:fs';
const s = fs.readFileSync(0, 'utf8').trim();
console.log(s === s.split('').reverse().join('') ? 'true' : 'false');
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        String s = new Scanner(System.in).next();
        System.out.println(s.equals(new StringBuilder(s).reverse().toString()) ? "true" : "false");
    }
}
`,
      'C++': `#include <iostream>
#include <string>
using namespace std;
int main() {
    string s; cin >> s;
    cout << (s == string(s.rbegin(), s.rend()) ? "true" : "false") << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
#include <string.h>
int main(void) {
    char s[10005]; scanf("%10004s", s);
    int l = 0, r = (int)strlen(s) - 1;
    while (l < r) { if (s[l] != s[r]) { printf("false\\n"); return 0; } l++; r--; }
    printf("true\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-equilibrium-index',
    topic: 'DSA',
    title: 'Pivot / Equilibrium Index',
    difficulty: 'Easy',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Find the leftmost index i where the sum of elements strictly to its left equals the sum strictly to its right (or -1).',
    constraints: '1 <= n <= 10^4',
    hint: 'Check leftSum == total - leftSum - a[i] in a single pass.',
    examples: [{ input: '6\n1 7 3 6 5 6', output: '3' }],
    testCases: [
      { input: '6\n1 7 3 6 5 6\n', expected: '3' },
      { input: '3\n1 2 3\n', expected: '-1' },
    ],
    starterCode: {
      Python: `import sys
a = list(map(int, sys.stdin.read().split()))[1:]
# TODO: print pivot index or -1
print(-1)
`,
      JavaScript: `import fs from 'node:fs';
const a = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
// TODO: print pivot index or -1
console.log(-1);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // TODO: print pivot index or -1
        System.out.println(-1);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    // TODO: print pivot index or -1
    cout << -1 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    // TODO: print pivot index or -1
    printf("-1\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
a = list(map(int, sys.stdin.read().split()))[1:]
tot, left = sum(a), 0
for i, x in enumerate(a):
    if left == tot - left - x: print(i); sys.exit(0)
    left += x
print(-1)
`,
      JavaScript: `import fs from 'node:fs';
const a = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
const tot = a.reduce((s, x) => s + x, 0); let left = 0;
for (let i = 0; i < a.length; i++) {
  if (left === tot - left - a[i]) { console.log(i); process.exit(0); }
  left += a[i];
}
console.log(-1);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); long[] a = new long[n]; long tot = 0, left = 0;
        for (int i = 0; i < n; i++) { a[i] = sc.nextLong(); tot += a[i]; }
        for (int i = 0; i < n; i++) {
            if (left == tot - left - a[i]) { System.out.println(i); return; }
            left += a[i];
        }
        System.out.println(-1);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n; cin >> n; vector<long long> a(n); long long tot = 0, left = 0;
    for (int i = 0; i < n; i++) { cin >> a[i]; tot += a[i]; }
    for (int i = 0; i < n; i++) {
        if (left == tot - left - a[i]) { cout << i << endl; return 0; }
        left += a[i];
    }
    cout << -1 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; long long a[10005], tot = 0, left = 0; scanf("%d", &n);
    for (int i = 0; i < n; i++) { scanf("%lld", &a[i]); tot += a[i]; }
    for (int i = 0; i < n; i++) {
        if (left == tot - left - a[i]) { printf("%d\\n", i); return 0; }
        left += a[i];
    }
    printf("-1\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-grid-unique-paths',
    topic: 'DSA',
    title: 'Unique Grid Paths (DP)',
    difficulty: 'Medium',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given r rows and c cols, count distinct paths from top-left to bottom-right moving only right or down.',
    constraints: '1 <= r, c <= 15',
    hint: '1D DP dp[j] += dp[j-1].',
    examples: [{ input: '3 7', output: '28' }],
    testCases: [
      { input: '3 7\n', expected: '28' },
      { input: '3 2\n', expected: '3' },
    ],
    starterCode: {
      Python: `import sys
r, c = map(int, sys.stdin.read().split())
# TODO: count unique paths
print(0)
`,
      JavaScript: `import fs from 'node:fs';
const [r, c] = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
// TODO: count unique paths
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        // TODO: count unique paths
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int r, c; cin >> r >> c;
    // TODO: count unique paths
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int r, c; scanf("%d %d", &r, &c);
    // TODO: count unique paths
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
r, c = map(int, sys.stdin.read().split())
dp = [1] * c
for _ in range(1, r):
    for j in range(1, c): dp[j] += dp[j - 1]
print(dp[-1])
`,
      JavaScript: `import fs from 'node:fs';
const [r, c] = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const dp = new Array(c).fill(1);
for (let i = 1; i < r; i++) for (let j = 1; j < c; j++) dp[j] += dp[j - 1];
console.log(dp[c - 1]);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt(); long[] dp = new long[c]; Arrays.fill(dp, 1);
        for (int i = 1; i < r; i++) for (int j = 1; j < c; j++) dp[j] += dp[j - 1];
        System.out.println(dp[c - 1]);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int r, c; cin >> r >> c; vector<long long> dp(c, 1);
    for (int i = 1; i < r; i++) for (int j = 1; j < c; j++) dp[j] += dp[j - 1];
    cout << dp[c - 1] << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int r, c; scanf("%d %d", &r, &c); long long dp[20];
    for (int j = 0; j < c; j++) dp[j] = 1;
    for (int i = 1; i < r; i++) for (int j = 1; j < c; j++) dp[j] += dp[j - 1];
    printf("%lld\\n", dp[c - 1]);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-gcd-lcm',
    topic: 'DSA',
    title: "Euclid's GCD of Two Numbers",
    difficulty: 'Easy',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given two positive integers a and b, print their Greatest Common Divisor.',
    constraints: '1 <= a, b <= 10^9',
    hint: 'Repeatedly replace (a, b) with (b, a % b) while b != 0.',
    examples: [{ input: '48 18', output: '6' }],
    testCases: [
      { input: '48 18\n', expected: '6' },
      { input: '13 29\n', expected: '1' },
    ],
    starterCode: {
      Python: `import sys
a, b = map(int, sys.stdin.read().split())
# TODO: print gcd(a, b)
print(1)
`,
      JavaScript: `import fs from 'node:fs';
const [a, b] = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
// TODO: print gcd(a, b)
console.log(1);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long a = sc.nextLong(), b = sc.nextLong();
        // TODO: print gcd(a, b)
        System.out.println(1);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    long long a, b; cin >> a >> b;
    // TODO: print gcd(a, b)
    cout << 1 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    long long a, b; scanf("%lld %lld", &a, &b);
    // TODO: print gcd(a, b)
    printf("1\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys, math
a, b = map(int, sys.stdin.read().split())
print(math.gcd(a, b))
`,
      JavaScript: `import fs from 'node:fs';
let [a, b] = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
while (b) [a, b] = [b, a % b];
console.log(a);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long a = sc.nextLong(), b = sc.nextLong();
        while (b != 0) { long t = a % b; a = b; b = t; }
        System.out.println(a);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    long long a, b; cin >> a >> b;
    while (b) { long long t = a % b; a = b; b = t; }
    cout << a << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    long long a, b; scanf("%lld %lld", &a, &b);
    while (b) { long long t = a % b; a = b; b = t; }
    printf("%lld\\n", a);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-count-primes',
    topic: 'DSA',
    title: 'Sieve of Eratosthenes (Count Primes <= N)',
    difficulty: 'Medium',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n, count how many prime numbers exist <= n.',
    constraints: '0 <= n <= 10^5',
    hint: 'Mark multiples p*p, p*p+p, ... as non-prime for p <= sqrt(n).',
    examples: [{ input: '10', output: '4' }],
    testCases: [
      { input: '10\n', expected: '4' },
      { input: '100\n', expected: '25' },
    ],
    starterCode: {
      Python: `import sys
n = int(sys.stdin.read().strip())
# TODO: count primes <= n
print(0)
`,
      JavaScript: `import fs from 'node:fs';
const n = Number(fs.readFileSync(0, 'utf8').trim());
// TODO: count primes <= n
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        int n = new Scanner(System.in).nextInt();
        // TODO: count primes <= n
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int n; cin >> n;
    // TODO: count primes <= n
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; scanf("%d", &n);
    // TODO: count primes <= n
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
n = int(sys.stdin.read().strip())
if n < 2: print(0); sys.exit(0)
s = [True] * (n + 1); s[0] = s[1] = False
p = 2
while p * p <= n:
    if s[p]:
        for m in range(p * p, n + 1, p): s[m] = False
    p += 1
print(sum(s))
`,
      JavaScript: `import fs from 'node:fs';
const n = Number(fs.readFileSync(0, 'utf8').trim());
if (n < 2) { console.log(0); process.exit(0); }
const s = new Uint8Array(n + 1).fill(1); s[0] = s[1] = 0;
for (let p = 2; p * p <= n; p++) if (s[p]) for (let m = p * p; m <= n; m += p) s[m] = 0;
let cnt = 0; for (let i = 2; i <= n; i++) cnt += s[i];
console.log(cnt);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        int n = new Scanner(System.in).nextInt();
        if (n < 2) { System.out.println(0); return; }
        boolean[] comp = new boolean[n + 1]; int cnt = 0;
        for (int p = 2; p * p <= n; p++) if (!comp[p]) for (int m = p * p; m <= n; m += p) comp[m] = true;
        for (int i = 2; i <= n; i++) if (!comp[i]) cnt++;
        System.out.println(cnt);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n; cin >> n; if (n < 2) { cout << 0 << endl; return 0; }
    vector<char> p(n + 1, 1); p[0] = p[1] = 0;
    for (int i = 2; i * i <= n; i++) if (p[i]) for (int m = i * i; m <= n; m += i) p[m] = 0;
    int cnt = 0; for (int i = 2; i <= n; i++) cnt += p[i];
    cout << cnt << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
char comp[100005];
int main(void) {
    int n, cnt = 0; scanf("%d", &n);
    for (int p = 2; p * p <= n; p++) if (!comp[p]) for (int m = p * p; m <= n; m += p) comp[m] = 1;
    for (int i = 2; i <= n; i++) if (!comp[i]) cnt++;
    printf("%d\\n", cnt);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-longest-common-prefix',
    topic: 'DSA',
    title: 'Longest Common Prefix',
    difficulty: 'Easy',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n strings, print their longest common prefix (or NONE if none exists).',
    constraints: '1 <= n <= 200',
    hint: 'Compare characters of the lexicographically smallest and largest strings.',
    examples: [{ input: '3\nflower flow flight', output: 'fl' }],
    testCases: [
      { input: '3\nflower flow flight\n', expected: 'fl' },
      { input: '3\ndog racecar car\n', expected: 'NONE' },
    ],
    starterCode: {
      Python: `import sys
w = sys.stdin.read().split()[1:]
# TODO: print longest common prefix or NONE
print("NONE")
`,
      JavaScript: `import fs from 'node:fs';
const w = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).slice(1);
// TODO: print longest common prefix or NONE
console.log('NONE');
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // TODO: print longest common prefix or NONE
        System.out.println("NONE");
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    // TODO: print longest common prefix or NONE
    cout << "NONE" << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    // TODO: print longest common prefix or NONE
    printf("NONE\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
w = sorted(sys.stdin.read().split()[1:])
a, b, i = w[0], w[-1], 0
while i < len(a) and i < len(b) and a[i] == b[i]: i += 1
print(a[:i] if i else "NONE")
`,
      JavaScript: `import fs from 'node:fs';
const w = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).slice(1).sort();
const a = w[0], b = w[w.length - 1]; let i = 0;
while (i < a.length && i < b.length && a[i] === b[i]) i++;
console.log(i ? a.slice(0, i) : 'NONE');
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); String[] w = new String[n]; for (int i = 0; i < n; i++) w[i] = sc.next();
        Arrays.sort(w); String a = w[0], b = w[n - 1]; int i = 0;
        while (i < a.length() && i < b.length() && a.charAt(i) == b.charAt(i)) i++;
        System.out.println(i > 0 ? a.substring(0, i) : "NONE");
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;
int main() {
    int n; cin >> n; vector<string> w(n); for (int i = 0; i < n; i++) cin >> w[i];
    sort(w.begin(), w.end()); string a = w.front(), b = w.back(); int i = 0;
    while (i < (int)a.size() && i < (int)b.size() && a[i] == b[i]) i++;
    cout << (i ? a.substr(0, i) : "NONE") << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; char w[205][205]; scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%200s", w[i]);
    int len = 0;
    while (w[0][len]) {
        char c = w[0][len]; int ok = 1;
        for (int i = 1; i < n; i++) if (w[i][len] != c) { ok = 0; break; }
        if (!ok) break;
        len++;
    }
    if (len == 0) printf("NONE\\n"); else { w[0][len] = '\\0'; printf("%s\\n", w[0]); }
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-peak-element',
    topic: 'DSA',
    title: 'Find Peak Element Index',
    difficulty: 'Medium',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n distinct-neighbor integers, find the 0-based index of a peak element in O(log n) time.',
    constraints: '1 <= n <= 10^4 · Test cases have a unique peak',
    hint: 'Compare a[mid] < a[mid + 1] to decide which half contains a peak.',
    examples: [{ input: '5\n1 3 5 4 2', output: '2' }],
    testCases: [
      { input: '5\n1 3 5 4 2\n', expected: '2' },
      { input: '4\n1 2 3 1\n', expected: '2' },
    ],
    starterCode: {
      Python: `import sys
a = list(map(int, sys.stdin.read().split()))[1:]
# TODO: O(log n) peak search
print(0)
`,
      JavaScript: `import fs from 'node:fs';
const a = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
// TODO: O(log n) peak search
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // TODO: O(log n) peak search
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    // TODO: O(log n) peak search
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    // TODO: O(log n) peak search
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
a = list(map(int, sys.stdin.read().split()))[1:]
l, r = 0, len(a) - 1
while l < r:
    m = (l + r) // 2
    if a[m] < a[m + 1]: l = m + 1
    else: r = m
print(l)
`,
      JavaScript: `import fs from 'node:fs';
const a = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
let l = 0, r = a.length - 1;
while (l < r) { const m = (l + r) >> 1; if (a[m] < a[m + 1]) l = m + 1; else r = m; }
console.log(l);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); int[] a = new int[n]; for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int l = 0, r = n - 1;
        while (l < r) { int m = l + (r - l) / 2; if (a[m] < a[m + 1]) l = m + 1; else r = m; }
        System.out.println(l);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n; cin >> n; vector<int> a(n); for (int i = 0; i < n; i++) cin >> a[i];
    int l = 0, r = n - 1;
    while (l < r) { int m = l + (r - l) / 2; if (a[m] < a[m + 1]) l = m + 1; else r = m; }
    cout << l << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n, a[10005]; scanf("%d", &n); for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int l = 0, r = n - 1;
    while (l < r) { int m = l + (r - l) / 2; if (a[m] < a[m + 1]) l = m + 1; else r = m; }
    printf("%d\\n", l);
    return 0;
}
`,
    },
  },
];
