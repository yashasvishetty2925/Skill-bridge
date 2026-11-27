export const DSA_PART_A = [
  {
    id: 'dsa-two-sum',
    topic: 'DSA',
    title: 'Two Sum Indices',
    difficulty: 'Easy',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description:
      'Given an array of n integers and a target integer, find the 0-based indices of the two distinct elements that add up to target. Print the smaller index followed by the larger index separated by a space.',
    constraints: '2 <= n <= 10^4 · Exactly one valid pair exists.',
    hint: 'Use a HashMap / dictionary mapping value -> index so you can look up (target - num) in O(1) time.',
    examples: [
      { input: '4\n2 7 11 15\n9', output: '0 1' },
      { input: '3\n3 2 4\n6', output: '1 2' },
    ],
    testCases: [
      { input: '4\n2 7 11 15\n9\n', expected: '0 1' },
      { input: '3\n3 2 4\n6\n', expected: '1 2' },
      { input: '4\n1 5 3 8\n11\n', expected: '2 3' },
    ],
    starterCode: {
      Python: `import sys

def two_sum(nums, target):
    # TODO: return (i, j) where nums[i] + nums[j] == target
    return 0, 0

if __name__ == "__main__":
    data = sys.stdin.read().strip().split()
    n = int(data[0])
    nums = list(map(int, data[1:1 + n]))
    target = int(data[1 + n])
    a, b = two_sum(nums, target)
    print(f"{a} {b}")
`,
      JavaScript: `import fs from 'node:fs';

function twoSum(nums, target) {
  // TODO: return [i, j] where nums[i] + nums[j] == target
  return [0, 0];
}

const data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const n = data[0];
const [a, b] = twoSum(data.slice(1, 1 + n), data[1 + n]);
console.log(\`\${a} \${b}\`);
`,
      Java: `import java.util.*;

public class Solution {
    public static int[] twoSum(int[] nums, int target) {
        // TODO: return new int[]{i, j}
        return new int[]{0, 0};
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int target = sc.nextInt();
        int[] ans = twoSum(nums, target);
        System.out.println(ans[0] + " " + ans[1]);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

pair<int, int> twoSum(const vector<int>& nums, int target) {
    // TODO: return {i, j}
    return {0, 0};
}

int main() {
    int n, target;
    cin >> n;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    cin >> target;
    auto ans = twoSum(nums, target);
    cout << ans.first << " " << ans.second << endl;
    return 0;
}
`,
      C: `#include <stdio.h>

int main(void) {
    int n, target, nums[10005];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &nums[i]);
    scanf("%d", &target);
    // TODO: print i j where nums[i] + nums[j] == target
    printf("0 0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys

def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        need = target - num
        if need in seen:
            return seen[need], i
        seen[num] = i

if __name__ == "__main__":
    data = sys.stdin.read().strip().split()
    n = int(data[0])
    nums = list(map(int, data[1:1 + n]))
    target = int(data[1 + n])
    a, b = two_sum(nums, target)
    print(f"{a} {b}")
`,
      JavaScript: `import fs from 'node:fs';

function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
}

const data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const n = data[0];
const [a, b] = twoSum(data.slice(1, 1 + n), data[1 + n]);
console.log(\`\${a} \${b}\`);
`,
      Java: `import java.util.*;

public class Solution {
    public static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int need = target - nums[i];
            if (seen.containsKey(need)) return new int[]{seen.get(need), i};
            seen.put(nums[i], i);
        }
        return new int[]{0, 0};
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int target = sc.nextInt();
        int[] ans = twoSum(nums, target);
        System.out.println(ans[0] + " " + ans[1]);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

pair<int, int> twoSum(const vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)nums.size(); i++) {
        int need = target - nums[i];
        if (seen.count(need)) return {seen[need], i};
        seen[nums[i]] = i;
    }
    return {0, 0};
}

int main() {
    int n, target;
    cin >> n;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    cin >> target;
    auto ans = twoSum(nums, target);
    cout << ans.first << " " << ans.second << endl;
    return 0;
}
`,
      C: `#include <stdio.h>

int main(void) {
    int n, target, nums[10005];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &nums[i]);
    scanf("%d", &target);
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (nums[i] + nums[j] == target) {
                printf("%d %d\\n", i, j);
                return 0;
            }
        }
    }
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-valid-parens',
    topic: 'DSA',
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description:
      'Given a string containing only the characters (), {}, and [], determine whether the brackets are closed in the correct order. Print true if valid, otherwise print false.',
    constraints: '1 <= s.length <= 10^4',
    hint: 'Push opening brackets onto a Stack; when you see a closing bracket, check that the stack top matches.',
    examples: [{ input: '()[]{}', output: 'true' }, { input: '([)]', output: 'false' }],
    testCases: [
      { input: '()[]{}\n', expected: 'true' },
      { input: '([)]\n', expected: 'false' },
      { input: '{[()]}\n', expected: 'true' },
      { input: '(((\n', expected: 'false' },
    ],
    starterCode: {
      Python: `import sys

def is_valid(s):
    # TODO: check bracket balance using a stack
    return False

print("true" if is_valid(sys.stdin.read().strip()) else "false")
`,
      JavaScript: `import fs from 'node:fs';

function isValid(s) {
  // TODO: check bracket balance using a stack
  return false;
}

console.log(isValid(fs.readFileSync(0, 'utf8').trim()) ? 'true' : 'false');
`,
      Java: `import java.util.*;

public class Solution {
    public static boolean isValid(String s) {
        // TODO: check bracket balance
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(isValid(sc.hasNext() ? sc.next() : "") ? "true" : "false");
    }
}
`,
      'C++': `#include <iostream>
#include <stack>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    // TODO: print true or false
    cout << "false" << endl;
    return 0;
}
`,
      C: `#include <stdio.h>

int main(void) {
    char s[10005];
    scanf("%10004s", s);
    // TODO: print true or false
    printf("false\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys

def is_valid(s):
    pairs = {')': '(', ']': '[', '}': '{'}
    stack = []
    for ch in s:
        if ch in '([{': stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]: return False
    return not stack

print("true" if is_valid(sys.stdin.read().strip()) else "false")
`,
      JavaScript: `import fs from 'node:fs';

function isValid(s) {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const ch of s) {
    if ('([{'.includes(ch)) stack.push(ch);
    else if (pairs[ch] && stack.pop() !== pairs[ch]) return false;
  }
  return stack.length === 0;
}

console.log(isValid(fs.readFileSync(0, 'utf8').trim()) ? 'true' : 'false');
`,
      Java: `import java.util.*;

public class Solution {
    public static boolean isValid(String s) {
        Deque<Character> st = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '[' || c == '{') st.push(c);
            else {
                if (st.isEmpty()) return false;
                char t = st.pop();
                if ((c == ')' && t != '(') || (c == ']' && t != '[') || (c == '}' && t != '{')) return false;
            }
        }
        return st.isEmpty();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(isValid(sc.hasNext() ? sc.next() : "") ? "true" : "false");
    }
}
`,
      'C++': `#include <iostream>
#include <stack>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') st.push(c);
        else {
            if (st.empty()) { cout << "false" << endl; return 0; }
            char t = st.top(); st.pop();
            if ((c == ')' && t != '(') || (c == ']' && t != '[') || (c == '}' && t != '{')) {
                cout << "false" << endl; return 0;
            }
        }
    }
    cout << (st.empty() ? "true" : "false") << endl;
    return 0;
}
`,
      C: `#include <stdio.h>

int main(void) {
    char s[10005], st[10005];
    scanf("%10004s", s);
    int top = -1;
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c == '(' || c == '[' || c == '{') st[++top] = c;
        else {
            if (top < 0) { printf("false\\n"); return 0; }
            char t = st[top--];
            if ((c == ')' && t != '(') || (c == ']' && t != '[') || (c == '}' && t != '{')) {
                printf("false\\n"); return 0;
            }
        }
    }
    printf(top == -1 ? "true\\n" : "false\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-binary-search',
    topic: 'DSA',
    title: 'Binary Search Target',
    difficulty: 'Easy',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description:
      'Given a sorted array of n integers in ascending order and a target value, return the 0-based index of target in O(log n) time, or -1 if not present.',
    constraints: '1 <= n <= 10^5',
    hint: 'Maintain left and right pointers and compute mid = left + (right - left) // 2.',
    examples: [{ input: '6\n-1 0 3 5 9 12\n9', output: '4' }],
    testCases: [
      { input: '6\n-1 0 3 5 9 12\n9\n', expected: '4' },
      { input: '5\n1 2 3 4 5\n6\n', expected: '-1' },
      { input: '1\n42\n42\n', expected: '0' },
    ],
    starterCode: {
      Python: `import sys

def binary_search(nums, target):
    # TODO: O(log n) binary search
    return -1

data = list(map(int, sys.stdin.read().split()))
n = data[0]
print(binary_search(data[1:1 + n], data[1 + n]))
`,
      JavaScript: `import fs from 'node:fs';

function binarySearch(nums, target) {
  // TODO: O(log n) binary search
  return -1;
}

const data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const n = data[0];
console.log(binarySearch(data.slice(1, 1 + n), data[1 + n]));
`,
      Java: `import java.util.*;

public class Solution {
    public static int binarySearch(int[] nums, int target) {
        // TODO: O(log n) binary search
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(binarySearch(nums, sc.nextInt()));
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, target;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cin >> target;
    // TODO: print index or -1
    cout << -1 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>

int main(void) {
    int n, target, a[100005];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &target);
    // TODO: print index or -1
    printf("-1\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys

def binary_search(nums, target):
    l, r = 0, len(nums) - 1
    while l <= r:
        m = l + (r - l) // 2
        if nums[m] == target: return m
        if nums[m] < target: l = m + 1
        else: r = m - 1
    return -1

data = list(map(int, sys.stdin.read().split()))
n = data[0]
print(binary_search(data[1:1 + n], data[1 + n]))
`,
      JavaScript: `import fs from 'node:fs';

function binarySearch(nums, target) {
  let l = 0, r = nums.length - 1;
  while (l <= r) {
    const m = l + Math.floor((r - l) / 2);
    if (nums[m] === target) return m;
    if (nums[m] < target) l = m + 1;
    else r = m - 1;
  }
  return -1;
}

const data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const n = data[0];
console.log(binarySearch(data.slice(1, 1 + n), data[1 + n]));
`,
      Java: `import java.util.*;

public class Solution {
    public static int binarySearch(int[] nums, int target) {
        int l = 0, r = nums.length - 1;
        while (l <= r) {
            int m = l + (r - l) / 2;
            if (nums[m] == target) return m;
            if (nums[m] < target) l = m + 1;
            else r = m - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(binarySearch(nums, sc.nextInt()));
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, target;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cin >> target;
    int l = 0, r = n - 1, ans = -1;
    while (l <= r) {
        int m = l + (r - l) / 2;
        if (a[m] == target) { ans = m; break; }
        if (a[m] < target) l = m + 1;
        else r = m - 1;
    }
    cout << ans << endl;
    return 0;
}
`,
      C: `#include <stdio.h>

int main(void) {
    int n, target, a[100005];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &target);
    int l = 0, r = n - 1, ans = -1;
    while (l <= r) {
        int m = l + (r - l) / 2;
        if (a[m] == target) { ans = m; break; }
        if (a[m] < target) l = m + 1;
        else r = m - 1;
    }
    printf("%d\\n", ans);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-max-subarray',
    topic: 'DSA',
    title: "Maximum Subarray Sum (Kadane's)",
    difficulty: 'Medium',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n integers (including negatives), find the contiguous non-empty subarray with the largest sum and print that sum.',
    constraints: '1 <= n <= 10^5',
    hint: 'At each element, decide whether to extend current subarray or start fresh at current element.',
    examples: [{ input: '9\n-2 1 -3 4 -1 2 1 -5 4', output: '6' }],
    testCases: [
      { input: '9\n-2 1 -3 4 -1 2 1 -5 4\n', expected: '6' },
      { input: '3\n-5 -2 -9\n', expected: '-2' },
    ],
    starterCode: {
      Python: `import sys

def max_subarray(nums):
    # TODO: Kadane's algorithm
    return 0

data = list(map(int, sys.stdin.read().split()))
print(max_subarray(data[1:1 + data[0]]))
`,
      JavaScript: `import fs from 'node:fs';

function maxSubarray(nums) {
  // TODO: Kadane's algorithm
  return 0;
}

const data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
console.log(maxSubarray(data.slice(1, 1 + data[0])));
`,
      Java: `import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO: Kadane's algorithm
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;

int main() {
    int n; cin >> n;
    // TODO: Kadane's algorithm
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>

int main(void) {
    int n; scanf("%d", &n);
    // TODO: Kadane's algorithm
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys

def max_subarray(nums):
    cur = best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best

data = list(map(int, sys.stdin.read().split()))
print(max_subarray(data[1:1 + data[0]]))
`,
      JavaScript: `import fs from 'node:fs';

function maxSubarray(nums) {
  let cur = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
  }
  return best;
}

const data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
console.log(maxSubarray(data.slice(1, 1 + data[0])));
`,
      Java: `import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long x = sc.nextLong(), cur = x, best = x;
        for (int i = 1; i < n; i++) {
            x = sc.nextLong();
            cur = Math.max(x, cur + x);
            best = Math.max(best, cur);
        }
        System.out.println(best);
    }
}
`,
      'C++': `#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int n; cin >> n;
    long long x, cur, best;
    cin >> x; cur = best = x;
    for (int i = 1; i < n; i++) {
        cin >> x;
        cur = max(x, cur + x);
        best = max(best, cur);
    }
    cout << best << endl;
    return 0;
}
`,
      C: `#include <stdio.h>

int main(void) {
    int n; scanf("%d", &n);
    long long x, cur, best;
    scanf("%lld", &x); cur = best = x;
    for (int i = 1; i < n; i++) {
        scanf("%lld", &x);
        cur = x > cur + x ? x : cur + x;
        if (cur > best) best = cur;
    }
    printf("%lld\\n", best);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-best-time-stock',
    topic: 'DSA',
    title: 'Best Time to Buy & Sell Stock',
    difficulty: 'Easy',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n daily prices, compute the maximum profit from one buy followed by one future sell (0 if none).',
    constraints: '1 <= n <= 10^5',
    hint: 'Track minimum price seen so far and update max(profit, price - minPrice).',
    examples: [{ input: '6\n7 1 5 3 6 4', output: '5' }],
    testCases: [
      { input: '6\n7 1 5 3 6 4\n', expected: '5' },
      { input: '5\n7 6 4 3 1\n', expected: '0' },
    ],
    starterCode: {
      Python: `import sys
data = list(map(int, sys.stdin.read().split()))
prices = data[1:1 + data[0]]
# TODO: print maximum profit
print(0)
`,
      JavaScript: `import fs from 'node:fs';
const data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const prices = data.slice(1, 1 + data[0]);
// TODO: print maximum profit
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO: print max profit
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int n; cin >> n;
    // TODO: print max profit
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; scanf("%d", &n);
    // TODO: print max profit
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
data = list(map(int, sys.stdin.read().split()))
prices = data[1:1 + data[0]]
mn, best = float('inf'), 0
for p in prices:
    if p < mn: mn = p
    elif p - mn > best: best = p - mn
print(best)
`,
      JavaScript: `import fs from 'node:fs';
const data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const prices = data.slice(1, 1 + data[0]);
let mn = Infinity, best = 0;
for (const p of prices) {
  if (p < mn) mn = p;
  else if (p - mn > best) best = p - mn;
}
console.log(best);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int mn = Integer.MAX_VALUE, best = 0;
        for (int i = 0; i < n; i++) {
            int p = sc.nextInt();
            if (p < mn) mn = p;
            else if (p - mn > best) best = p - mn;
        }
        System.out.println(best);
    }
}
`,
      'C++': `#include <iostream>
#include <algorithm>
using namespace std;
int main() {
    int n, p, mn = 1000000000, best = 0;
    cin >> n;
    for (int i = 0; i < n; i++) {
        cin >> p;
        mn = min(mn, p);
        best = max(best, p - mn);
    }
    cout << best << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n, p, mn = 1000000000, best = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &p);
        if (p < mn) mn = p;
        if (p - mn > best) best = p - mn;
    }
    printf("%d\\n", best);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-contains-duplicate',
    topic: 'DSA',
    title: 'Contains Duplicate Check',
    difficulty: 'Easy',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n integers, print true if any value appears at least twice, else false.',
    constraints: '1 <= n <= 10^4',
    hint: 'Track seen integers in a HashSet, or sort adjacent elements.',
    examples: [{ input: '4\n1 2 3 1', output: 'true' }],
    testCases: [
      { input: '4\n1 2 3 1\n', expected: 'true' },
      { input: '4\n1 2 3 4\n', expected: 'false' },
    ],
    starterCode: {
      Python: `import sys
nums = list(map(int, sys.stdin.read().split()))[1:]
# TODO: print true or false
print("false")
`,
      JavaScript: `import fs from 'node:fs';
const nums = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
// TODO: print true or false
console.log('false');
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO: print true or false
        System.out.println("false");
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int n; cin >> n;
    // TODO: print true or false
    cout << "false" << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; scanf("%d", &n);
    // TODO: print true or false
    printf("false\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
nums = list(map(int, sys.stdin.read().split()))[1:]
print("true" if len(set(nums)) < len(nums) else "false")
`,
      JavaScript: `import fs from 'node:fs';
const nums = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
console.log(new Set(nums).size < nums.length ? 'true' : 'false');
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Set<Integer> s = new HashSet<>();
        boolean dup = false;
        for (int i = 0; i < n; i++) if (!s.add(sc.nextInt())) dup = true;
        System.out.println(dup ? "true" : "false");
    }
}
`,
      'C++': `#include <iostream>
#include <unordered_set>
using namespace std;
int main() {
    int n, x; cin >> n;
    unordered_set<int> s;
    bool dup = false;
    for (int i = 0; i < n; i++) { cin >> x; if (!s.insert(x).second) dup = true; }
    cout << (dup ? "true" : "false") << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
#include <stdlib.h>
int cmp(const void *a, const void *b) { int x = *(const int*)a, y = *(const int*)b; return (x > y) - (x < y); }
int main(void) {
    int n, a[10005]; scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    qsort(a, (size_t)n, sizeof(int), cmp);
    for (int i = 1; i < n; i++) if (a[i] == a[i - 1]) { printf("true\\n"); return 0; }
    printf("false\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-move-zeroes',
    topic: 'DSA',
    title: 'Move Zeroes In-Place',
    difficulty: 'Easy',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n integers, move all 0s to the end while keeping non-zero elements in their relative order.',
    constraints: '1 <= n <= 10^4',
    hint: 'Keep a slow write index k = 0 and swap non-zero items forward.',
    examples: [{ input: '5\n0 1 0 3 12', output: '1 3 12 0 0' }],
    testCases: [
      { input: '5\n0 1 0 3 12\n', expected: '1 3 12 0 0' },
      { input: '3\n0 0 1\n', expected: '1 0 0' },
    ],
    starterCode: {
      Python: `import sys
nums = list(map(int, sys.stdin.read().split()))[1:]
# TODO: move zeroes to end preserving relative order
print(" ".join(map(str, nums)))
`,
      JavaScript: `import fs from 'node:fs';
const nums = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
// TODO: move zeroes to end
console.log(nums.join(' '));
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        // TODO: move zeroes to end
        System.out.println();
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // TODO: move zeroes to end
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "\\n");
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n, a[10005]; scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    // TODO: move zeroes to end
    for (int i = 0; i < n; i++) printf("%d%s", a[i], i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
nums = list(map(int, sys.stdin.read().split()))[1:]
k = 0
for i in range(len(nums)):
    if nums[i] != 0:
        nums[k], nums[i] = nums[i], nums[k]
        k += 1
print(" ".join(map(str, nums)))
`,
      JavaScript: `import fs from 'node:fs';
const nums = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
let k = 0;
for (let i = 0; i < nums.length; i++) {
  if (nums[i] !== 0) { [nums[k], nums[i]] = [nums[i], nums[k]]; k++; }
}
console.log(nums.join(' '));
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int k = 0;
        for (int i = 0; i < n; i++) {
            if (a[i] != 0) { int t = a[k]; a[k] = a[i]; a[i] = t; k++; }
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) { if (i > 0) sb.append(" "); sb.append(a[i]); }
        System.out.println(sb);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int k = 0;
    for (int i = 0; i < n; i++) if (a[i] != 0) swap(a[k++], a[i]);
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "\\n");
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n, a[10005]; scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int k = 0;
    for (int i = 0; i < n; i++) if (a[i] != 0) { int t = a[k]; a[k] = a[i]; a[i] = t; k++; }
    for (int i = 0; i < n; i++) printf("%d%s", a[i], i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-rotate-array',
    topic: 'DSA',
    title: 'Rotate Array Right by K',
    difficulty: 'Medium',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n, k, and n integers, rotate the array right by k positions in O(n) time.',
    constraints: '1 <= n <= 10^4 · 0 <= k <= 10^6',
    hint: 'k %= n; reverse(0, n-1); reverse(0, k-1); reverse(k, n-1);',
    examples: [{ input: '5 2\n1 2 3 4 5', output: '4 5 1 2 3' }],
    testCases: [
      { input: '5 2\n1 2 3 4 5\n', expected: '4 5 1 2 3' },
      { input: '3 5\n10 20 30\n', expected: '20 30 10' },
    ],
    starterCode: {
      Python: `import sys
d = list(map(int, sys.stdin.read().split()))
n, k, a = d[0], d[1], d[2:2 + d[0]]
# TODO: rotate right by k
print(" ".join(map(str, a)))
`,
      JavaScript: `import fs from 'node:fs';
const d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const n = d[0], k = d[1], a = d.slice(2, 2 + n);
// TODO: rotate right by k
console.log(a.join(' '));
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        // TODO: rotate right by k
        System.out.println();
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // TODO: rotate right by k
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "\\n");
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n, k, a[10005]; scanf("%d %d", &n, &k);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    // TODO: rotate right by k
    for (int i = 0; i < n; i++) printf("%d%s", a[i], i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
d = list(map(int, sys.stdin.read().split()))
n, k, a = d[0], d[1], d[2:2 + d[0]]
k %= n
if k: a = a[-k:] + a[:-k]
print(" ".join(map(str, a)))
`,
      JavaScript: `import fs from 'node:fs';
const d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const n = d[0], k = d[1] % d[0], a = d.slice(2, 2 + n);
const res = k ? [...a.slice(-k), ...a.slice(0, -k)] : a;
console.log(res.join(' '));
`,
      Java: `import java.util.*;
public class Solution {
    static void rev(int[] a, int l, int r) { while (l < r) { int t = a[l]; a[l++] = a[r]; a[r--] = t; } }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt() % n;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        if (k > 0) { rev(a, 0, n - 1); rev(a, 0, k - 1); rev(a, k, n - 1); }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) { if (i > 0) sb.append(" "); sb.append(a[i]); }
        System.out.println(sb);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    k %= n;
    rotate(a.begin(), a.end() - k, a.end());
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "\\n");
    return 0;
}
`,
      C: `#include <stdio.h>
void rev(int *a, int l, int r) { while (l < r) { int t = a[l]; a[l++] = a[r]; a[r--] = t; } }
int main(void) {
    int n, k, a[10005]; scanf("%d %d", &n, &k);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    k %= n;
    if (k > 0) { rev(a, 0, n - 1); rev(a, 0, k - 1); rev(a, k, n - 1); }
    for (int i = 0; i < n; i++) printf("%d%s", a[i], i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-majority-element',
    topic: 'DSA',
    title: 'Majority Element (> N/2)',
    difficulty: 'Easy',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n integers where one element occurs more than floor(n/2) times, find and print it in O(n) time and O(1) space.',
    constraints: '1 <= n <= 10^5',
    hint: 'Boyer-Moore voting cancels different pairs leaving the majority candidate.',
    examples: [{ input: '7\n2 2 1 1 1 2 2', output: '2' }],
    testCases: [
      { input: '7\n2 2 1 1 1 2 2\n', expected: '2' },
      { input: '3\n3 2 3\n', expected: '3' },
    ],
    starterCode: {
      Python: `import sys
nums = list(map(int, sys.stdin.read().split()))[1:]
# TODO: Boyer-Moore voting
print(0)
`,
      JavaScript: `import fs from 'node:fs';
const nums = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
// TODO: Boyer-Moore voting
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO: Boyer-Moore voting
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int n; cin >> n;
    // TODO: Boyer-Moore voting
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; scanf("%d", &n);
    // TODO: Boyer-Moore voting
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
nums = list(map(int, sys.stdin.read().split()))[1:]
cand = cnt = 0
for x in nums:
    if cnt == 0: cand = x
    cnt += 1 if x == cand else -1
print(cand)
`,
      JavaScript: `import fs from 'node:fs';
const nums = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
let cand = 0, cnt = 0;
for (const x of nums) {
  if (cnt === 0) cand = x;
  cnt += x === cand ? 1 : -1;
}
console.log(cand);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), cand = 0, cnt = 0;
        for (int i = 0; i < n; i++) {
            int x = sc.nextInt();
            if (cnt == 0) cand = x;
            cnt += (x == cand) ? 1 : -1;
        }
        System.out.println(cand);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int n, x, cand = 0, cnt = 0;
    cin >> n;
    for (int i = 0; i < n; i++) {
        cin >> x;
        if (cnt == 0) cand = x;
        cnt += (x == cand) ? 1 : -1;
    }
    cout << cand << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n, x, cand = 0, cnt = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &x);
        if (cnt == 0) cand = x;
        cnt += (x == cand) ? 1 : -1;
    }
    printf("%d\\n", cand);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-climbing-stairs',
    topic: 'DSA',
    title: 'Climbing Stairs (DP)',
    difficulty: 'Easy',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'You can climb 1 or 2 steps at a time. Given n, print the number of distinct ways to reach the top.',
    constraints: '1 <= n <= 45',
    hint: 'ways[i] = ways[i-1] + ways[i-2].',
    examples: [{ input: '5', output: '8' }],
    testCases: [
      { input: '5\n', expected: '8' },
      { input: '1\n', expected: '1' },
      { input: '10\n', expected: '89' },
    ],
    starterCode: {
      Python: `import sys
n = int(sys.stdin.read().strip())
# TODO: print distinct ways
print(0)
`,
      JavaScript: `import fs from 'node:fs';
const n = Number(fs.readFileSync(0, 'utf8').trim());
// TODO: print distinct ways
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        int n = new Scanner(System.in).nextInt();
        // TODO: print distinct ways
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int n; cin >> n;
    // TODO: print distinct ways
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; scanf("%d", &n);
    // TODO: print distinct ways
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
n = int(sys.stdin.read().strip())
a, b = 1, 1
for _ in range(n - 1): a, b = b, a + b
print(b)
`,
      JavaScript: `import fs from 'node:fs';
const n = Number(fs.readFileSync(0, 'utf8').trim());
let a = 1, b = 1;
for (let i = 1; i < n; i++) [a, b] = [b, a + b];
console.log(b);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        int n = new Scanner(System.in).nextInt();
        long a = 1, b = 1;
        for (int i = 1; i < n; i++) { long c = a + b; a = b; b = c; }
        System.out.println(b);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int n; cin >> n;
    long long a = 1, b = 1;
    for (int i = 1; i < n; i++) { long long c = a + b; a = b; b = c; }
    cout << b << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; scanf("%d", &n);
    long long a = 1, b = 1;
    for (int i = 1; i < n; i++) { long long c = a + b; a = b; b = c; }
    printf("%lld\\n", b);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-fibonacci',
    topic: 'DSA',
    title: 'Nth Fibonacci Number',
    difficulty: 'Easy',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n (with F(0)=0, F(1)=1), print F(n).',
    constraints: '0 <= n <= 50',
    hint: 'Iterate in O(n) keeping two previous values.',
    examples: [{ input: '10', output: '55' }],
    testCases: [
      { input: '10\n', expected: '55' },
      { input: '0\n', expected: '0' },
      { input: '20\n', expected: '6765' },
    ],
    starterCode: {
      Python: `import sys
n = int(sys.stdin.read().strip())
# TODO: compute F(n)
print(0)
`,
      JavaScript: `import fs from 'node:fs';
const n = Number(fs.readFileSync(0, 'utf8').trim());
// TODO: compute F(n)
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        int n = new Scanner(System.in).nextInt();
        // TODO: compute F(n)
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int n; cin >> n;
    // TODO: compute F(n)
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; scanf("%d", &n);
    // TODO: compute F(n)
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
n = int(sys.stdin.read().strip())
a, b = 0, 1
for _ in range(n): a, b = b, a + b
print(a)
`,
      JavaScript: `import fs from 'node:fs';
const n = Number(fs.readFileSync(0, 'utf8').trim());
let a = 0, b = 1;
for (let i = 0; i < n; i++) [a, b] = [b, a + b];
console.log(a);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        int n = new Scanner(System.in).nextInt();
        long a = 0, b = 1;
        for (int i = 0; i < n; i++) { long c = a + b; a = b; b = c; }
        System.out.println(a);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int n; cin >> n;
    long long a = 0, b = 1;
    for (int i = 0; i < n; i++) { long long c = a + b; a = b; b = c; }
    cout << a << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; scanf("%d", &n);
    long long a = 0, b = 1;
    for (int i = 0; i < n; i++) { long long c = a + b; a = b; b = c; }
    printf("%lld\\n", a);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-single-number',
    topic: 'DSA',
    title: 'Single Number (Bitwise XOR)',
    difficulty: 'Easy',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n integers where every element appears twice except one, find and print the unique element.',
    constraints: '1 <= n <= 10^4',
    hint: 'XOR cancels duplicates in O(1) space.',
    examples: [{ input: '5\n4 1 2 1 2', output: '4' }],
    testCases: [
      { input: '5\n4 1 2 1 2\n', expected: '4' },
      { input: '3\n7 3 7\n', expected: '3' },
    ],
    starterCode: {
      Python: `import sys
nums = list(map(int, sys.stdin.read().split()))[1:]
# TODO: print unique element
print(0)
`,
      JavaScript: `import fs from 'node:fs';
const nums = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
// TODO: print unique element
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO: XOR all values
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int n; cin >> n;
    // TODO: XOR all values
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; scanf("%d", &n);
    // TODO: XOR all values
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
ans = 0
for x in map(int, sys.stdin.read().split()[1:]): ans ^= x
print(ans)
`,
      JavaScript: `import fs from 'node:fs';
const nums = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
console.log(nums.reduce((a, b) => a ^ b, 0));
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), ans = 0;
        for (int i = 0; i < n; i++) ans ^= sc.nextInt();
        System.out.println(ans);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int n, x, ans = 0; cin >> n;
    for (int i = 0; i < n; i++) { cin >> x; ans ^= x; }
    cout << ans << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n, x, ans = 0; scanf("%d", &n);
    for (int i = 0; i < n; i++) { scanf("%d", &x); ans ^= x; }
    printf("%d\\n", ans);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-missing-number',
    topic: 'DSA',
    title: 'Missing Number (0..N)',
    difficulty: 'Easy',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n distinct numbers from 0..n, print the missing number.',
    constraints: '1 <= n <= 10^5',
    hint: 'Expected sum n*(n+1)/2 minus actual sum.',
    examples: [{ input: '3\n3 0 1', output: '2' }],
    testCases: [
      { input: '3\n3 0 1\n', expected: '2' },
      { input: '4\n0 1 2 3\n', expected: '4' },
    ],
    starterCode: {
      Python: `import sys
d = list(map(int, sys.stdin.read().split()))
n, nums = d[0], d[1:1 + d[0]]
# TODO: print missing number
print(0)
`,
      JavaScript: `import fs from 'node:fs';
const d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const n = d[0], nums = d.slice(1, 1 + n);
// TODO: print missing number
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO: print missing number
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int n; cin >> n;
    // TODO: print missing number
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; scanf("%d", &n);
    // TODO: print missing number
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
d = list(map(int, sys.stdin.read().split()))
n = d[0]
print(n * (n + 1) // 2 - sum(d[1:1 + n]))
`,
      JavaScript: `import fs from 'node:fs';
const d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const n = d[0], nums = d.slice(1, 1 + n);
console.log((n * (n + 1)) / 2 - nums.reduce((a, b) => a + b, 0));
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong(), sum = 0;
        for (int i = 0; i < n; i++) sum += sc.nextLong();
        System.out.println(n * (n + 1) / 2 - sum);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    long long n, x, sum = 0; cin >> n;
    for (int i = 0; i < n; i++) { cin >> x; sum += x; }
    cout << (n * (n + 1) / 2 - sum) << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    long long n, x, sum = 0; scanf("%lld", &n);
    for (int i = 0; i < n; i++) { scanf("%lld", &x); sum += x; }
    printf("%lld\\n", n * (n + 1) / 2 - sum);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-merge-sorted',
    topic: 'DSA',
    title: 'Merge Two Sorted Arrays',
    difficulty: 'Easy',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n sorted integers, then m sorted integers, merge and print all n+m integers in sorted ascending order.',
    constraints: '1 <= n, m <= 10^4',
    hint: 'Two-pointer merge in O(n + m).',
    examples: [{ input: '3\n1 3 5\n3\n2 4 6', output: '1 2 3 4 5 6' }],
    testCases: [
      { input: '3\n1 3 5\n3\n2 4 6\n', expected: '1 2 3 4 5 6' },
      { input: '2\n10 20\n2\n5 15\n', expected: '5 10 15 20' },
    ],
    starterCode: {
      Python: `import sys
d = list(map(int, sys.stdin.read().split()))
n = d[0]; a = d[1:1 + n]; m = d[1 + n]; b = d[2 + n:2 + n + m]
# TODO: merge a and b
print("")
`,
      JavaScript: `import fs from 'node:fs';
const d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const n = d[0], a = d.slice(1, 1 + n), m = d[1 + n], b = d.slice(2 + n, 2 + n + m);
// TODO: merge a and b
console.log('');
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); int[] a = new int[n]; for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int m = sc.nextInt(); int[] b = new int[m]; for (int i = 0; i < m; i++) b[i] = sc.nextInt();
        // TODO: merge a and b
        System.out.println();
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n, m; cin >> n; vector<int> a(n); for (int i = 0; i < n; i++) cin >> a[i];
    cin >> m; vector<int> b(m); for (int i = 0; i < m; i++) cin >> b[i];
    // TODO: merge a and b
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n, m, a[5005], b[5005];
    scanf("%d", &n); for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &m); for (int i = 0; i < m; i++) scanf("%d", &b[i]);
    // TODO: merge a and b
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
d = list(map(int, sys.stdin.read().split()))
n = d[0]; a = d[1:1 + n]; m = d[1 + n]; b = d[2 + n:2 + n + m]
i = j = 0; out = []
while i < n and j < m:
    if a[i] <= b[j]: out.append(a[i]); i += 1
    else: out.append(b[j]); j += 1
out.extend(a[i:]); out.extend(b[j:])
print(" ".join(map(str, out)))
`,
      JavaScript: `import fs from 'node:fs';
const d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const n = d[0], a = d.slice(1, 1 + n), m = d[1 + n], b = d.slice(2 + n, 2 + n + m);
let i = 0, j = 0; const out = [];
while (i < n && j < m) out.push(a[i] <= b[j] ? a[i++] : b[j++]);
while (i < n) out.push(a[i++]);
while (j < m) out.push(b[j++]);
console.log(out.join(' '));
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); int[] a = new int[n]; for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int m = sc.nextInt(); int[] b = new int[m]; for (int i = 0; i < m; i++) b[i] = sc.nextInt();
        int i = 0, j = 0; StringBuilder sb = new StringBuilder();
        while (i < n || j < m) {
            if (sb.length() > 0) sb.append(" ");
            if (j == m || (i < n && a[i] <= b[j])) sb.append(a[i++]);
            else sb.append(b[j++]);
        }
        System.out.println(sb);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n, m; cin >> n; vector<int> a(n); for (int i = 0; i < n; i++) cin >> a[i];
    cin >> m; vector<int> b(m); for (int i = 0; i < m; i++) cin >> b[i];
    int i = 0, j = 0; bool first = true;
    while (i < n || j < m) {
        if (!first) cout << " ";
        first = false;
        if (j == m || (i < n && a[i] <= b[j])) cout << a[i++];
        else cout << b[j++];
    }
    cout << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n, m, a[5005], b[5005];
    scanf("%d", &n); for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &m); for (int i = 0; i < m; i++) scanf("%d", &b[i]);
    int i = 0, j = 0, first = 1;
    while (i < n || j < m) {
        if (!first) putchar(' ');
        first = 0;
        if (j == m || (i < n && a[i] <= b[j])) printf("%d", a[i++]);
        else printf("%d", b[j++]);
    }
    putchar('\\n');
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-search-insert-pos',
    topic: 'DSA',
    title: 'Search Insert Position (Lower Bound)',
    difficulty: 'Easy',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given sorted distinct integers and target, print the index where target is found or would be inserted in order.',
    constraints: '1 <= n <= 10^4',
    hint: 'Binary search for first index i where nums[i] >= target.',
    examples: [{ input: '4\n1 3 5 6\n2', output: '1' }],
    testCases: [
      { input: '4\n1 3 5 6\n2\n', expected: '1' },
      { input: '4\n1 3 5 6\n7\n', expected: '4' },
    ],
    starterCode: {
      Python: `import sys
d = list(map(int, sys.stdin.read().split()))
nums, target = d[1:1 + d[0]], d[1 + d[0]]
# TODO: print lower bound index
print(0)
`,
      JavaScript: `import fs from 'node:fs';
const d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const nums = d.slice(1, 1 + d[0]), target = d[1 + d[0]];
// TODO: print lower bound index
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int t = sc.nextInt();
        // TODO: print lower bound index
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n, t; cin >> n; vector<int> a(n); for (int i = 0; i < n; i++) cin >> a[i]; cin >> t;
    // TODO: print lower bound index
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n, t, a[10005]; scanf("%d", &n); for (int i = 0; i < n; i++) scanf("%d", &a[i]); scanf("%d", &t);
    // TODO: print lower bound index
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
d = list(map(int, sys.stdin.read().split()))
a, t = d[1:1 + d[0]], d[1 + d[0]]
l, r = 0, len(a)
while l < r:
    m = (l + r) // 2
    if a[m] < t: l = m + 1
    else: r = m
print(l)
`,
      JavaScript: `import fs from 'node:fs';
const d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const a = d.slice(1, 1 + d[0]), t = d[1 + d[0]];
let l = 0, r = a.length;
while (l < r) { const m = (l + r) >> 1; if (a[m] < t) l = m + 1; else r = m; }
console.log(l);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int t = sc.nextInt(), l = 0, r = n;
        while (l < r) { int m = l + (r - l) / 2; if (a[m] < t) l = m + 1; else r = m; }
        System.out.println(l);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    int n, t; cin >> n; vector<int> a(n); for (int i = 0; i < n; i++) cin >> a[i]; cin >> t;
    cout << (lower_bound(a.begin(), a.end(), t) - a.begin()) << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n, t, a[10005]; scanf("%d", &n); for (int i = 0; i < n; i++) scanf("%d", &a[i]); scanf("%d", &t);
    int l = 0, r = n;
    while (l < r) { int m = l + (r - l) / 2; if (a[m] < t) l = m + 1; else r = m; }
    printf("%d\\n", l);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-valid-anagram',
    topic: 'DSA',
    title: 'Valid Anagram',
    difficulty: 'Easy',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given two lowercase strings s and t, print true if t is an anagram of s, else false.',
    constraints: '1 <= len <= 10^4',
    hint: 'Compare frequency arrays of size 26.',
    examples: [{ input: 'anagram nagaram', output: 'true' }],
    testCases: [
      { input: 'anagram nagaram\n', expected: 'true' },
      { input: 'rat car\n', expected: 'false' },
    ],
    starterCode: {
      Python: `import sys
s, t = sys.stdin.read().split()
# TODO: print true or false
print("false")
`,
      JavaScript: `import fs from 'node:fs';
const [s, t] = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);
// TODO: print true or false
console.log('false');
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next(), t = sc.next();
        // TODO: print true or false
        System.out.println("false");
    }
}
`,
      'C++': `#include <iostream>
#include <string>
using namespace std;
int main() {
    string s, t; cin >> s >> t;
    // TODO: print true or false
    cout << "false" << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    char s[10005], t[10005]; scanf("%10004s %10004s", s, t);
    // TODO: print true or false
    printf("false\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
from collections import Counter
s, t = sys.stdin.read().split()
print("true" if Counter(s) == Counter(t) else "false")
`,
      JavaScript: `import fs from 'node:fs';
const [s, t] = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);
const norm = (x) => x.split('').sort().join('');
console.log(norm(s) === norm(t) ? 'true' : 'false');
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char[] a = sc.next().toCharArray(), b = sc.next().toCharArray();
        Arrays.sort(a); Arrays.sort(b);
        System.out.println(Arrays.equals(a, b) ? "true" : "false");
    }
}
`,
      'C++': `#include <iostream>
#include <string>
#include <algorithm>
using namespace std;
int main() {
    string s, t; cin >> s >> t;
    sort(s.begin(), s.end()); sort(t.begin(), t.end());
    cout << (s == t ? "true" : "false") << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    char s[10005], t[10005]; scanf("%10004s %10004s", s, t);
    int c[26] = {0};
    for (int i = 0; s[i]; i++) c[s[i] - 'a']++;
    for (int i = 0; t[i]; i++) c[t[i] - 'a']--;
    for (int i = 0; i < 26; i++) if (c[i] != 0) { printf("false\\n"); return 0; }
    printf("true\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-container-water',
    topic: 'DSA',
    title: 'Container With Most Water',
    difficulty: 'Medium',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n bar heights, find the maximum water area between two vertical lines and the x-axis.',
    constraints: '2 <= n <= 10^5',
    hint: 'Two pointers from ends; move the shorter height inward.',
    examples: [{ input: '9\n1 8 6 2 5 4 8 3 7', output: '49' }],
    testCases: [
      { input: '9\n1 8 6 2 5 4 8 3 7\n', expected: '49' },
      { input: '2\n1 1\n', expected: '1' },
    ],
    starterCode: {
      Python: `import sys
h = list(map(int, sys.stdin.read().split()))[1:]
# TODO: two-pointer max water area
print(0)
`,
      JavaScript: `import fs from 'node:fs';
const h = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
// TODO: two-pointer max water area
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO: two-pointer max water area
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int n; cin >> n;
    // TODO: two-pointer max water area
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; scanf("%d", &n);
    // TODO: two-pointer max water area
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
h = list(map(int, sys.stdin.read().split()))[1:]
l, r, best = 0, len(h) - 1, 0
while l < r:
    best = max(best, (r - l) * min(h[l], h[r]))
    if h[l] < h[r]: l += 1
    else: r -= 1
print(best)
`,
      JavaScript: `import fs from 'node:fs';
const h = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
let l = 0, r = h.length - 1, best = 0;
while (l < r) {
  best = Math.max(best, (r - l) * Math.min(h[l], h[r]));
  if (h[l] < h[r]) l++; else r--;
}
console.log(best);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = sc.nextLong();
        int l = 0, r = n - 1; long best = 0;
        while (l < r) {
            best = Math.max(best, (long)(r - l) * Math.min(h[l], h[r]));
            if (h[l] < h[r]) l++; else r--;
        }
        System.out.println(best);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    int n; cin >> n; vector<long long> h(n); for (int i = 0; i < n; i++) cin >> h[i];
    int l = 0, r = n - 1; long long best = 0;
    while (l < r) { best = max(best, (long long)(r - l) * min(h[l], h[r])); if (h[l] < h[r]) l++; else r--; }
    cout << best << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; long long h[10005]; scanf("%d", &n); for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    int l = 0, r = n - 1; long long best = 0;
    while (l < r) {
        long long mh = h[l] < h[r] ? h[l] : h[r];
        long long area = (long long)(r - l) * mh;
        if (area > best) best = area;
        if (h[l] < h[r]) l++; else r--;
    }
    printf("%lld\\n", best);
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-product-except-self',
    topic: 'DSA',
    title: 'Product of Array Except Self',
    difficulty: 'Medium',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n integers, print an array where out[i] is the product of all elements except a[i], without using division.',
    constraints: '2 <= n <= 1000',
    hint: 'Compute prefix products left-to-right, then multiply by suffix products right-to-left.',
    examples: [{ input: '4\n1 2 3 4', output: '24 12 8 6' }],
    testCases: [
      { input: '4\n1 2 3 4\n', expected: '24 12 8 6' },
      { input: '5\n-1 1 0 -3 3\n', expected: '0 0 9 0 0' },
    ],
    starterCode: {
      Python: `import sys
a = list(map(int, sys.stdin.read().split()))[1:]
# TODO: compute product except self without division
print(" ".join(["0"] * len(a)))
`,
      JavaScript: `import fs from 'node:fs';
const a = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
// TODO: compute product except self
console.log(new Array(a.length).fill(0).join(' '));
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO: product except self
        System.out.println();
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n; cin >> n;
    // TODO: product except self
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; scanf("%d", &n);
    // TODO: product except self
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
a = list(map(int, sys.stdin.read().split()))[1:]
n = len(a); out = [1] * n; p = 1
for i in range(n): out[i] = p; p *= a[i]
s = 1
for i in range(n - 1, -1, -1): out[i] *= s; s *= a[i]
print(" ".join(map(str, out)))
`,
      JavaScript: `import fs from 'node:fs';
const a = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
const n = a.length, out = new Array(n).fill(1);
let p = 1, s = 1;
for (let i = 0; i < n; i++) { out[i] = p; p *= a[i]; }
for (let i = n - 1; i >= 0; i--) { out[i] *= s; s *= a[i]; }
console.log(out.join(' '));
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); long[] a = new long[n], out = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        long p = 1, s = 1;
        for (int i = 0; i < n; i++) { out[i] = p; p *= a[i]; }
        for (int i = n - 1; i >= 0; i--) { out[i] *= s; s *= a[i]; }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) { if (i > 0) sb.append(" "); sb.append(out[i]); }
        System.out.println(sb);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n; cin >> n; vector<long long> a(n), out(n, 1);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long p = 1, s = 1;
    for (int i = 0; i < n; i++) { out[i] = p; p *= a[i]; }
    for (int i = n - 1; i >= 0; i--) { out[i] *= s; s *= a[i]; }
    for (int i = 0; i < n; i++) cout << out[i] << (i + 1 < n ? " " : "\\n");
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; long long a[1005], out[1005]; scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long p = 1, s = 1;
    for (int i = 0; i < n; i++) { out[i] = p; p *= a[i]; }
    for (int i = n - 1; i >= 0; i--) { out[i] *= s; s *= a[i]; }
    for (int i = 0; i < n; i++) printf("%lld%s", out[i], i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-sort-colors',
    topic: 'DSA',
    title: 'Sort Colors (0, 1, 2)',
    difficulty: 'Medium',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given n values of 0, 1, or 2, sort them in-place in one pass using Dutch National Flag pointers.',
    constraints: '1 <= n <= 10^4',
    hint: 'Use low, mid, high pointers.',
    examples: [{ input: '6\n2 0 2 1 1 0', output: '0 0 1 1 2 2' }],
    testCases: [
      { input: '6\n2 0 2 1 1 0\n', expected: '0 0 1 1 2 2' },
      { input: '3\n2 0 1\n', expected: '0 1 2' },
    ],
    starterCode: {
      Python: `import sys
a = list(map(int, sys.stdin.read().split()))[1:]
# TODO: sort 0s, 1s, 2s in one pass
print(" ".join(map(str, a)))
`,
      JavaScript: `import fs from 'node:fs';
const a = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
// TODO: sort 0s, 1s, 2s in one pass
console.log(a.join(' '));
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO: sort 0s, 1s, 2s in one pass
        System.out.println();
    }
}
`,
      'C++': `#include <iostream>
using namespace std;
int main() {
    int n; cin >> n;
    // TODO: sort 0s, 1s, 2s in one pass
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n; scanf("%d", &n);
    // TODO: sort 0s, 1s, 2s in one pass
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
a = list(map(int, sys.stdin.read().split()))[1:]
l, m, h = 0, 0, len(a) - 1
while m <= h:
    if a[m] == 0: a[l], a[m] = a[m], a[l]; l += 1; m += 1
    elif a[m] == 1: m += 1
    else: a[m], a[h] = a[h], a[m]; h -= 1
print(" ".join(map(str, a)))
`,
      JavaScript: `import fs from 'node:fs';
const a = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number).slice(1);
let l = 0, m = 0, h = a.length - 1;
while (m <= h) {
  if (a[m] === 0) { [a[l], a[m]] = [a[m], a[l]]; l++; m++; }
  else if (a[m] === 1) m++;
  else { [a[m], a[h]] = [a[h], a[m]]; h--; }
}
console.log(a.join(' '));
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int l = 0, m = 0, h = n - 1;
        while (m <= h) {
            if (a[m] == 0) { int t = a[l]; a[l++] = a[m]; a[m++] = t; }
            else if (a[m] == 1) m++;
            else { int t = a[m]; a[m] = a[h]; a[h--] = t; }
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) { if (i > 0) sb.append(" "); sb.append(a[i]); }
        System.out.println(sb);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n; cin >> n; vector<int> a(n); for (int i = 0; i < n; i++) cin >> a[i];
    int l = 0, m = 0, h = n - 1;
    while (m <= h) { if (a[m] == 0) swap(a[l++], a[m++]); else if (a[m] == 1) m++; else swap(a[m], a[h--]); }
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "\\n");
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    int n, a[10005]; scanf("%d", &n); for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int l = 0, m = 0, h = n - 1;
    while (m <= h) {
        if (a[m] == 0) { int t = a[l]; a[l++] = a[m]; a[m++] = t; }
        else if (a[m] == 1) m++;
        else { int t = a[m]; a[m] = a[h]; a[h--] = t; }
    }
    for (int i = 0; i < n; i++) printf("%d%s", a[i], i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'dsa-longest-unique-substring',
    topic: 'DSA',
    title: 'Longest Substring Without Repeats',
    difficulty: 'Medium',
    languages: ['Python', 'JavaScript', 'Java', 'C++', 'C'],
    defaultLanguage: 'Python',
    description: 'Given a non-empty word s, print the length of the longest substring without repeating characters.',
    constraints: '1 <= len(s) <= 10^5',
    hint: 'Sliding window tracking last seen index of each character.',
    examples: [{ input: 'abcabcbb', output: '3' }],
    testCases: [
      { input: 'abcabcbb\n', expected: '3' },
      { input: 'pwwkew\n', expected: '3' },
      { input: 'bbbbb\n', expected: '1' },
    ],
    starterCode: {
      Python: `import sys
s = sys.stdin.read().strip()
# TODO: print length of longest substring without repeating characters
print(0)
`,
      JavaScript: `import fs from 'node:fs';
const s = fs.readFileSync(0, 'utf8').trim();
// TODO: print length of longest substring without repeating characters
console.log(0);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        String s = new Scanner(System.in).next();
        // TODO: print length
        System.out.println(0);
    }
}
`,
      'C++': `#include <iostream>
#include <string>
using namespace std;
int main() {
    string s; cin >> s;
    // TODO: print length
    cout << 0 << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    char s[100005]; scanf("%100004s", s);
    // TODO: print length
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      Python: `import sys
s = sys.stdin.read().strip()
last = {}; l = best = 0
for r, ch in enumerate(s):
    if last.get(ch, -1) >= l: l = last[ch] + 1
    last[ch] = r
    if r - l + 1 > best: best = r - l + 1
print(best)
`,
      JavaScript: `import fs from 'node:fs';
const s = fs.readFileSync(0, 'utf8').trim();
const last = new Map(); let l = 0, best = 0;
for (let r = 0; r < s.length; r++) {
  if ((last.get(s[r]) ?? -1) >= l) l = last.get(s[r]) + 1;
  last.set(s[r], r);
  best = Math.max(best, r - l + 1);
}
console.log(best);
`,
      Java: `import java.util.*;
public class Solution {
    public static void main(String[] args) {
        String s = new Scanner(System.in).next();
        int[] last = new int[256]; Arrays.fill(last, -1);
        int l = 0, best = 0;
        for (int r = 0; r < s.length(); r++) {
            int c = s.charAt(r);
            if (last[c] >= l) l = last[c] + 1;
            last[c] = r;
            best = Math.max(best, r - l + 1);
        }
        System.out.println(best);
    }
}
`,
      'C++': `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;
int main() {
    string s; cin >> s;
    vector<int> last(256, -1);
    int l = 0, best = 0;
    for (int r = 0; r < (int)s.size(); r++) {
        unsigned char c = (unsigned char)s[r];
        if (last[c] >= l) l = last[c] + 1;
        last[c] = r;
        best = max(best, r - l + 1);
    }
    cout << best << endl;
    return 0;
}
`,
      C: `#include <stdio.h>
int main(void) {
    char s[100005]; scanf("%100004s", s);
    int last[256]; for (int i = 0; i < 256; i++) last[i] = -1;
    int l = 0, best = 0;
    for (int r = 0; s[r]; r++) {
        unsigned char c = (unsigned char)s[r];
        if (last[c] >= l) l = last[c] + 1;
        last[c] = r;
        if (r - l + 1 > best) best = r - l + 1;
    }
    printf("%d\\n", best);
    return 0;
}
`,
    },
  },
];
