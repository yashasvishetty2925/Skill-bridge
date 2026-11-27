export const CPP_PROBLEMS = [
  {
    id: 'cpp-kadane',
    topic: 'C++',
    title: 'Maximum Subarray Sum (Kadane)',
    difficulty: 'Medium',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description:
      'Given n integers (which may include negatives), find and print the largest sum of any contiguous non-empty subarray.',
    constraints: '1 <= n <= 10^5',
    hint: 'Track cur = max(x, cur + x) and best = max(best, cur) in O(n) time.',
    examples: [{ input: '9\n-2 1 -3 4 -1 2 1 -5 4', output: '6' }],
    testCases: [
      { input: '9\n-2 1 -3 4 -1 2 1 -5 4\n', expected: '6' },
      { input: '3\n-5 -2 -8\n', expected: '-2' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long best = 0;
    // TODO: compute maximum subarray sum using Kadane's algorithm

    cout << best << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long cur = a[0], best = a[0];
    for (int i = 1; i < n; i++) {
        cur = max(a[i], cur + a[i]);
        best = max(best, cur);
    }
    cout << best << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-move-zeroes',
    topic: 'C++',
    title: 'Move Zeroes to End',
    difficulty: 'Easy',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description:
      'Given n integers, move all 0s to the end of the vector while preserving the relative order of non-zero elements, and print the result.',
    constraints: '1 <= n <= 10^4',
    hint: 'Use a write pointer pos = 0 and swap non-zero values forward.',
    examples: [{ input: '5\n0 1 0 3 12', output: '1 3 12 0 0' }],
    testCases: [
      { input: '5\n0 1 0 3 12\n', expected: '1 3 12 0 0' },
      { input: '4\n0 0 5 1\n', expected: '5 1 0 0' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    // TODO: move all zeroes in v to the end in-place

    for (int i = 0; i < n; i++) {
        cout << v[i] << (i + 1 < n ? " " : "\\n");
    }
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    int pos = 0;
    for (int i = 0; i < n; i++) {
        if (v[i] != 0) swap(v[pos++], v[i]);
    }
    for (int i = 0; i < n; i++) {
        cout << v[i] << (i + 1 < n ? " " : "\\n");
    }
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-freq-count',
    topic: 'C++',
    title: 'Count Target Occurrences (STL)',
    difficulty: 'Easy',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description:
      'Given n integers and a target integer x, print how many times x appears using an unordered_map or std::count.',
    constraints: '1 <= n <= 10^5',
    hint: 'Use unordered_map<int, int> freq or std::count(v.begin(), v.end(), x).',
    examples: [{ input: '6\n1 2 2 3 2 5\n2', output: '3' }],
    testCases: [
      { input: '6\n1 2 2 3 2 5\n2\n', expected: '3' },
      { input: '4\n10 20 30 40\n99\n', expected: '0' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n, x;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    cin >> x;
    // TODO: print how many times x appears in v
    cout << 0 << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n, x;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    cin >> x;
    cout << count(v.begin(), v.end(), x) << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-sort-unique-set',
    topic: 'C++',
    title: 'Unique Sorted Elements (std::set)',
    difficulty: 'Easy',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Read n integers and print all distinct values in strictly ascending order separated by spaces.',
    constraints: '1 <= n <= 10^4',
    hint: 'Insert elements into std::set<int> or use sort + unique + erase.',
    examples: [{ input: '6\n5 2 8 2 1 5', output: '1 2 5 8' }],
    testCases: [
      { input: '6\n5 2 8 2 1 5\n', expected: '1 2 5 8' },
      { input: '3\n4 4 4\n', expected: '4' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
#include <set>
using namespace std;

int main() {
    int n, x;
    cin >> n;
    set<int> s;
    for (int i = 0; i < n; i++) { cin >> x; s.insert(x); }
    // TODO: print sorted unique values separated by spaces
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
#include <set>
using namespace std;

int main() {
    int n, x;
    cin >> n;
    set<int> s;
    for (int i = 0; i < n; i++) { cin >> x; s.insert(x); }
    bool first = true;
    for (int v : s) {
        if (!first) cout << " ";
        cout << v;
        first = false;
    }
    cout << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-lower-upper-bound',
    topic: 'C++',
    title: 'First & Last Position (Binary Search STL)',
    difficulty: 'Medium',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Given a sorted vector of n integers and target x, print its first and last 0-based indices (or "-1 -1").',
    constraints: '1 <= n <= 10^5',
    hint: 'Use std::lower_bound and std::upper_bound from <algorithm>.',
    examples: [{ input: '6\n5 7 7 8 8 10\n8', output: '3 4' }],
    testCases: [
      { input: '6\n5 7 7 8 8 10\n8\n', expected: '3 4' },
      { input: '4\n1 2 3 4\n9\n', expected: '-1 -1' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n, x;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    cin >> x;
    // TODO: print first and last 0-based index of x, or -1 -1
    cout << "-1 -1" << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n, x;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    cin >> x;
    auto lo = lower_bound(v.begin(), v.end(), x);
    if (lo == v.end() || *lo != x) {
        cout << "-1 -1" << endl;
    } else {
        auto hi = upper_bound(v.begin(), v.end(), x);
        cout << (lo - v.begin()) << " " << (hi - v.begin() - 1) << endl;
    }
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-next-greater-element',
    topic: 'C++',
    title: 'Next Greater Element (Monotonic Stack)',
    difficulty: 'Medium',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'For each element in an array of n integers, print the next greater element to its right (or -1 if none exists).',
    constraints: '1 <= n <= 10^5',
    hint: 'Maintain a monotonic decreasing std::stack<int> of indices.',
    examples: [{ input: '4\n4 5 2 25', output: '5 25 25 -1' }],
    testCases: [
      { input: '4\n4 5 2 25\n', expected: '5 25 25 -1' },
      { input: '4\n13 7 6 12\n', expected: '-1 12 12 -1' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
#include <stack>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n), ans(n, -1);
    for (int i = 0; i < n; i++) cin >> a[i];
    // TODO: compute next greater element for each position using a stack

    for (int i = 0; i < n; i++) cout << ans[i] << (i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
#include <stack>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n), ans(n, -1);
    for (int i = 0; i < n; i++) cin >> a[i];
    stack<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && a[st.top()] < a[i]) {
            ans[st.top()] = a[i];
            st.pop();
        }
        st.push(i);
    }
    for (int i = 0; i < n; i++) cout << ans[i] << (i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-kth-largest-pq',
    topic: 'C++',
    title: 'Kth Largest Element (priority_queue)',
    difficulty: 'Medium',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Given n, k, and n integers, find the kth largest element (1-indexed) using a min-heap priority_queue.',
    constraints: '1 <= k <= n <= 10^5',
    hint: 'Keep priority_queue<int, vector<int>, greater<int>> of size k.',
    examples: [{ input: '6 2\n3 2 1 5 6 4', output: '5' }],
    testCases: [
      { input: '6 2\n3 2 1 5 6 4\n', expected: '5' },
      { input: '5 1\n10 4 20 8 15\n', expected: '20' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    int n, k, x;
    cin >> n >> k;
    // TODO: read n numbers and output kth largest using priority_queue
    cout << 0 << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    int n, k, x;
    cin >> n >> k;
    priority_queue<int, vector<int>, greater<int>> minHeap;
    for (int i = 0; i < n; i++) {
        cin >> x;
        minHeap.push(x);
        if ((int)minHeap.size() > k) minHeap.pop();
    }
    cout << minHeap.top() << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-custom-pair-sort',
    topic: 'C++',
    title: 'Sort Leaderboard Pairs (Lambda)',
    difficulty: 'Easy',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Read n pairs of (name, score). Print names sorted by score descending, then name ascending on ties.',
    constraints: '1 <= n <= 1000',
    hint: 'Use std::sort with a lambda comparing score desc then name asc.',
    examples: [{ input: '3\nZia 90\nAarav 90\nMeera 98', output: 'Meera Aarav Zia' }],
    testCases: [
      { input: '3\nZia 90\nAarav 90\nMeera 98\n', expected: 'Meera Aarav Zia' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<pair<string, int>> v(n);
    for (int i = 0; i < n; i++) cin >> v[i].first >> v[i].second;
    // TODO: sort v with score descending, name ascending

    for (int i = 0; i < n; i++) cout << v[i].first << (i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<pair<string, int>> v(n);
    for (int i = 0; i < n; i++) cin >> v[i].first >> v[i].second;
    sort(v.begin(), v.end(), [](const pair<string, int>& a, const pair<string, int>& b) {
        if (a.second != b.second) return a.second > b.second;
        return a.first < b.first;
    });
    for (int i = 0; i < n; i++) cout << v[i].first << (i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-two-sum-sorted',
    topic: 'C++',
    title: 'Two Sum in Sorted Vector (1-Indexed)',
    difficulty: 'Easy',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Given sorted integers and a target, use two pointers to print the 1-based indices of the pair summing to target.',
    constraints: '2 <= n <= 10^5 · Guaranteed unique answer',
    hint: 'Start l = 0, r = n - 1 and adjust based on v[l] + v[r] compared to target.',
    examples: [{ input: '4\n2 7 11 15\n9', output: '1 2' }],
    testCases: [
      { input: '4\n2 7 11 15\n9\n', expected: '1 2' },
      { input: '3\n2 3 4\n6\n', expected: '1 3' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, target;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    cin >> target;
    // TODO: find 1-indexed pair (l+1, r+1) summing to target
    cout << "1 2" << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, target;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    cin >> target;
    int l = 0, r = n - 1;
    while (l < r) {
        int s = v[l] + v[r];
        if (s == target) { cout << (l + 1) << " " << (r + 1) << endl; return 0; }
        if (s < target) l++;
        else r--;
    }
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-trapping-rain',
    topic: 'C++',
    title: 'Trapping Rain Water',
    difficulty: 'Hard',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Given n non-negative integers representing elevation bars of width 1, compute how much water can be trapped after raining.',
    constraints: '1 <= n <= 10^5',
    hint: 'Use two pointers l and r tracking leftMax and rightMax in O(1) extra space.',
    examples: [{ input: '12\n0 1 0 2 1 0 1 3 2 1 2 1', output: '6' }],
    testCases: [
      { input: '12\n0 1 0 2 1 0 1 3 2 1 2 1\n', expected: '6' },
      { input: '6\n4 2 0 3 2 5\n', expected: '9' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    long long water = 0;
    // TODO: compute trapped rain water
    cout << water << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    int l = 0, r = n - 1, lMax = 0, rMax = 0;
    long long water = 0;
    while (l < r) {
        if (h[l] <= h[r]) {
            if (h[l] >= lMax) lMax = h[l];
            else water += lMax - h[l];
            l++;
        } else {
            if (h[r] >= rMax) rMax = h[r];
            else water += rMax - h[r];
            r--;
        }
    }
    cout << water << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-longest-common-prefix',
    topic: 'C++',
    title: 'Longest Common Prefix',
    difficulty: 'Easy',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Given n strings, print their longest common prefix (or NONE if empty).',
    constraints: '1 <= n <= 200',
    hint: 'Sort the vector<string> and compare only v.front() and v.back()!',
    examples: [{ input: '3\nflower flow flight', output: 'fl' }],
    testCases: [
      { input: '3\nflower flow flight\n', expected: 'fl' },
      { input: '3\ndog racecar car\n', expected: 'NONE' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<string> s(n);
    for (int i = 0; i < n; i++) cin >> s[i];
    // TODO: print longest common prefix or "NONE"
    cout << "NONE" << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<string> s(n);
    for (int i = 0; i < n; i++) cin >> s[i];
    sort(s.begin(), s.end());
    string a = s.front(), b = s.back();
    int len = 0;
    while (len < (int)a.size() && len < (int)b.size() && a[len] == b[len]) len++;
    cout << (len ? a.substr(0, len) : "NONE") << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-coin-change-min',
    topic: 'C++',
    title: 'Coin Change Minimum Coins (DP)',
    difficulty: 'Medium',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Given n coin denominations and target amount, print minimum coins needed to make amount (or -1 if impossible).',
    constraints: '1 <= n <= 20 · 0 <= amount <= 10^4',
    hint: 'Bottom-up 1D DP: dp[x] = min(dp[x], dp[x - coin] + 1).',
    examples: [{ input: '3 11\n1 2 5', output: '3' }],
    testCases: [
      { input: '3 11\n1 2 5\n', expected: '3' },
      { input: '1 3\n2\n', expected: '-1' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n, amount;
    cin >> n >> amount;
    vector<int> coins(n);
    for (int i = 0; i < n; i++) cin >> coins[i];
    // TODO: print minimum coins for amount, or -1
    cout << -1 << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n, amount;
    cin >> n >> amount;
    vector<int> coins(n);
    for (int i = 0; i < n; i++) cin >> coins[i];
    const int INF = amount + 1;
    vector<int> dp(amount + 1, INF);
    dp[0] = 0;
    for (int x = 1; x <= amount; x++) {
        for (int c : coins) {
            if (x - c >= 0) dp[x] = min(dp[x], dp[x - c] + 1);
        }
    }
    cout << (dp[amount] > amount ? -1 : dp[amount]) << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-lis-length',
    topic: 'C++',
    title: 'Longest Increasing Subsequence',
    difficulty: 'Hard',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Given n integers, print the length of the longest strictly increasing subsequence in O(n log n) time.',
    constraints: '1 <= n <= 10^5',
    hint: 'Maintain tails vector and replace using lower_bound(tails.begin(), tails.end(), x).',
    examples: [{ input: '8\n10 9 2 5 3 7 101 18', output: '4' }],
    testCases: [
      { input: '8\n10 9 2 5 3 7 101 18\n', expected: '4' },
      { input: '6\n0 1 0 3 2 3\n', expected: '4' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // TODO: compute LIS length in O(n log n) using lower_bound
    cout << 0 << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n), tails;
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int x : a) {
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    cout << tails.size() << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-house-robber',
    topic: 'C++',
    title: 'Max Non-Adjacent Sum (House Robber DP)',
    difficulty: 'Medium',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Given n non-negative integers, find the maximum sum you can pick without choosing any two adjacent elements.',
    constraints: '1 <= n <= 10^4',
    hint: 'At each step: cur = max(prev1, prev2 + val).',
    examples: [{ input: '5\n2 7 9 3 1', output: '12' }],
    testCases: [
      { input: '5\n2 7 9 3 1\n', expected: '12' },
      { input: '4\n1 2 3 1\n', expected: '4' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // TODO: compute max non-adjacent sum
    cout << 0 << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long prev2 = 0, prev1 = 0;
    for (long long x : a) {
        long long cur = max(prev1, prev2 + x);
        prev2 = prev1;
        prev1 = cur;
    }
    cout << prev1 << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-merge-intervals',
    topic: 'C++',
    title: 'Merge Overlapping Intervals',
    difficulty: 'Medium',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Read n intervals (start end), merge overlapping ones, and print each merged interval as start-end separated by spaces.',
    constraints: '1 <= n <= 10^4',
    hint: 'Sort vector<pair<int, int>> and merge if next.first <= cur.second.',
    examples: [{ input: '4\n1 3\n2 6\n8 10\n15 18', output: '1-6 8-10 15-18' }],
    testCases: [
      { input: '4\n1 3\n2 6\n8 10\n15 18\n', expected: '1-6 8-10 15-18' },
      { input: '2\n1 5\n2 3\n', expected: '1-5' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<pair<int, int>> iv(n);
    for (int i = 0; i < n; i++) cin >> iv[i].first >> iv[i].second;
    // TODO: sort & merge overlapping intervals and print start-end

    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<pair<int, int>> iv(n), merged;
    for (int i = 0; i < n; i++) cin >> iv[i].first >> iv[i].second;
    sort(iv.begin(), iv.end());
    for (const auto& p : iv) {
        if (merged.empty() || p.first > merged.back().second) merged.push_back(p);
        else merged.back().second = max(merged.back().second, p.second);
    }
    for (int i = 0; i < (int)merged.size(); i++) {
        cout << merged[i].first << "-" << merged[i].second << (i + 1 < (int)merged.size() ? " " : "\\n");
    }
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-dutch-national-flag',
    topic: 'C++',
    title: 'Sort 0s, 1s, and 2s (3-Way Partition)',
    difficulty: 'Medium',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Given n elements consisting only of 0, 1, and 2, sort them in-place in one pass using Dutch National Flag pointers.',
    constraints: '1 <= n <= 10^4',
    hint: 'Maintain low, mid, high pointers; swap 0s to low++ and 2s to high--.',
    examples: [{ input: '6\n2 0 2 1 1 0', output: '0 0 1 1 2 2' }],
    testCases: [
      { input: '6\n2 0 2 1 1 0\n', expected: '0 0 1 1 2 2' },
      { input: '4\n2 1 0 1\n', expected: '0 1 1 2' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // TODO: 3-way partition 0, 1, 2 in O(n)

    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int low = 0, mid = 0, high = n - 1;
    while (mid <= high) {
        if (a[mid] == 0) swap(a[low++], a[mid++]);
        else if (a[mid] == 1) mid++;
        else swap(a[mid], a[high--]);
    }
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-longest-unique-substr',
    topic: 'C++',
    title: 'Longest Substring Without Repeating Chars',
    difficulty: 'Medium',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Given a non-empty word s, print the length of the longest substring with all unique characters.',
    constraints: '1 <= s.size() <= 10^5',
    hint: 'Use a sliding window [l..r] and int lastPos[256] initialized to -1.',
    examples: [{ input: 'abcabcbb', output: '3' }],
    testCases: [
      { input: 'abcabcbb\n', expected: '3' },
      { input: 'bbbbb\n', expected: '1' },
      { input: 'pwwkew\n', expected: '3' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    string s;
    cin >> s;
    // TODO: compute longest unique-character substring length
    cout << 0 << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    string s;
    cin >> s;
    vector<int> last(256, -1);
    int best = 0, l = 0;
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
    },
  },
  {
    id: 'cpp-product-except-self',
    topic: 'C++',
    title: 'Product of Array Except Self',
    difficulty: 'Medium',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Given n integers, compute an output vector where out[i] equals the product of all elements except a[i], without using division.',
    constraints: '2 <= n <= 1000',
    hint: 'Do one pass left-to-right storing prefix products, and one pass right-to-left multiplying suffix products.',
    examples: [{ input: '4\n1 2 3 4', output: '24 12 8 6' }],
    testCases: [
      { input: '4\n1 2 3 4\n', expected: '24 12 8 6' },
      { input: '5\n-1 1 0 -3 3\n', expected: '0 0 9 0 0' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n), out(n, 1);
    for (int i = 0; i < n; i++) cin >> a[i];
    // TODO: fill out[i] with product of all elements except a[i]

    for (int i = 0; i < n; i++) cout << out[i] << (i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n), out(n, 1);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long pref = 1;
    for (int i = 0; i < n; i++) {
        out[i] = pref;
        pref *= a[i];
    }
    long long suff = 1;
    for (int i = n - 1; i >= 0; i--) {
        out[i] *= suff;
        suff *= a[i];
    }
    for (int i = 0; i < n; i++) cout << out[i] << (i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-bfs-shortest-path',
    topic: 'C++',
    title: 'Shortest Path in Unweighted Graph (BFS)',
    difficulty: 'Hard',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Given n vertices (0..n-1), m undirected edges, and start=0, target=n-1, print shortest edge distance from 0 to n-1 (or -1 if unreachable).',
    constraints: '2 <= n <= 1000',
    hint: 'Use BFS with queue<int> and vector<int> dist(n, -1).',
    examples: [{ input: '5 5\n0 1\n0 2\n1 3\n2 3\n3 4', output: '3' }],
    testCases: [
      { input: '5 5\n0 1\n0 2\n1 3\n2 3\n3 4\n', expected: '3' },
      { input: '4 2\n0 1\n2 3\n', expected: '-1' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> adj(n);
    for (int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    // TODO: BFS shortest path from 0 to n - 1
    cout << -1 << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> adj(n);
    for (int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    vector<int> dist(n, -1);
    queue<int> q;
    dist[0] = 0;
    q.push(0);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : adj[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }
    cout << dist[n - 1] << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-next-permutation',
    topic: 'C++',
    title: 'Next Lexicographical Permutation',
    difficulty: 'Medium',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Given n integers, rearrange them into the next lexicographically greater permutation (wrapping around to ascending if already largest).',
    constraints: '1 <= n <= 100',
    hint: 'Find rightmost pivot a[i] < a[i+1], swap with smallest larger element on the right, and reverse suffix (or use std::next_permutation).',
    examples: [{ input: '3\n1 2 3', output: '1 3 2' }],
    testCases: [
      { input: '3\n1 2 3\n', expected: '1 3 2' },
      { input: '3\n3 2 1\n', expected: '1 2 3' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // TODO: rearrange into next permutation

    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    next_permutation(a.begin(), a.end());
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-palindrome-int',
    topic: 'C++',
    title: 'Palindrome Check for String',
    difficulty: 'Easy',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Read a lowercase word s and print YES if it is a palindrome, else NO.',
    constraints: '1 <= s.size() <= 10^4',
    hint: 'Compare s == string(s.rbegin(), s.rend()) or use two indices.',
    examples: [{ input: 'madam', output: 'YES' }],
    testCases: [
      { input: 'madam\n', expected: 'YES' },
      { input: 'vector\n', expected: 'NO' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    // TODO: print YES if palindrome else NO
    cout << "NO" << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    string rev(s.rbegin(), s.rend());
    cout << (s == rev ? "YES" : "NO") << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-remove-adjacent-dups',
    topic: 'C++',
    title: 'Remove Adjacent Duplicate Characters',
    difficulty: 'Easy',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Repeatedly remove pairs of equal adjacent lowercase letters from s until no adjacent duplicates remain (print EMPTY if all cancelled).',
    constraints: '1 <= s.size() <= 10^5',
    hint: 'Use a std::string as a character stack: push_back or pop_back when back() == ch.',
    examples: [{ input: 'abbaca', output: 'ca' }],
    testCases: [
      { input: 'abbaca\n', expected: 'ca' },
      { input: 'abba\n', expected: 'EMPTY' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s, st;
    cin >> s;
    // TODO: use st as a stack removing adjacent matching pairs
    cout << (st.empty() ? "EMPTY" : st) << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s, st;
    cin >> s;
    for (char c : s) {
        if (!st.empty() && st.back() == c) st.pop_back();
        else st.push_back(c);
    }
    cout << (st.empty() ? "EMPTY" : st) << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-min-in-rotated',
    topic: 'C++',
    title: 'Minimum in Rotated Sorted Array',
    difficulty: 'Medium',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Given a strictly increasing array rotated at an unknown pivot, print its minimum element in O(log n) time.',
    constraints: '1 <= n <= 10^4',
    hint: 'Binary search comparing a[mid] with a[r].',
    examples: [{ input: '5\n3 4 5 1 2', output: '1' }],
    testCases: [
      { input: '5\n3 4 5 1 2\n', expected: '1' },
      { input: '4\n11 13 15 17\n', expected: '11' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // TODO: find minimum element in O(log n)
    cout << a[0] << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int l = 0, r = n - 1;
    while (l < r) {
        int m = l + (r - l) / 2;
        if (a[m] > a[r]) l = m + 1;
        else r = m;
    }
    cout << a[l] << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-max-product-two',
    topic: 'C++',
    title: 'Max Product of Any Two Integers',
    difficulty: 'Easy',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Given n integers (which may include negatives), print the maximum product of two distinct positions.',
    constraints: '2 <= n <= 10^4',
    hint: 'Sort the vector and compare a[0]*a[1] vs a[n-1]*a[n-2].',
    examples: [{ input: '5\n-10 -8 1 2 7', output: '80' }],
    testCases: [
      { input: '5\n-10 -8 1 2 7\n', expected: '80' },
      { input: '4\n2 9 3 5\n', expected: '45' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // TODO: compute max product of two elements
    cout << 0 << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    cout << max(a[0] * a[1], a[n - 1] * a[n - 2]) << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-prefix-range-sum',
    topic: 'C++',
    title: 'Prefix Sum Range Queries',
    difficulty: 'Easy',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Read n integers and q queries [l r] (0-indexed inclusive). Print each range sum separated by spaces.',
    constraints: '1 <= n, q <= 10^4',
    hint: 'Build pref[i+1] = pref[i] + a[i], then answer each query in O(1) as pref[r+1] - pref[l].',
    examples: [{ input: '5 2\n2 4 6 8 10\n0 2\n1 4', output: '12 28' }],
    testCases: [
      { input: '5 2\n2 4 6 8 10\n0 2\n1 4\n', expected: '12 28' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // TODO: answer q queries [l, r] using prefix sums
    for (int i = 0; i < q; i++) {
        int l, r;
        cin >> l >> r;
        cout << 0 << (i + 1 < q ? " " : "\\n");
    }
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, q;
    cin >> n >> q;
    vector<long long> pref(n + 1, 0);
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        pref[i + 1] = pref[i] + x;
    }
    for (int i = 0; i < q; i++) {
        int l, r;
        cin >> l >> r;
        cout << (pref[r + 1] - pref[l]) << (i + 1 < q ? " " : "\\n");
    }
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-distinct-window',
    topic: 'C++',
    title: 'Distinct Count in Every Window of K',
    difficulty: 'Medium',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Given n, k, and n integers, print the count of distinct integers in each contiguous window of size k.',
    constraints: '1 <= k <= n <= 10^4',
    hint: 'Use unordered_map<int, int> erasing keys when frequency drops to 0.',
    examples: [{ input: '7 4\n1 2 1 3 4 2 3', output: '3 4 4 3' }],
    testCases: [
      { input: '7 4\n1 2 1 3 4 2 3\n', expected: '3 4 4 3' },
      { input: '4 2\n5 5 5 5\n', expected: '1 1 1' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // TODO: print distinct counts for every window of size k

    cout << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    unordered_map<int, int> mp;
    for (int i = 0; i < n; i++) {
        mp[a[i]]++;
        if (i >= k) {
            if (--mp[a[i - k]] == 0) mp.erase(a[i - k]);
        }
        if (i >= k - 1) {
            cout << mp.size() << (i + 1 < n ? " " : "\\n");
        }
    }
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-grid-unique-paths',
    topic: 'C++',
    title: 'Unique Grid Paths (DP)',
    difficulty: 'Medium',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Given grid rows r and cols c, count unique paths from top-left (0,0) to bottom-right (r-1,c-1) moving only right or down.',
    constraints: '1 <= r, c <= 15',
    hint: 'Use 1D DP vector<long long> dp(c, 1); and update dp[j] += dp[j - 1].',
    examples: [{ input: '3 7', output: '28' }],
    testCases: [
      { input: '3 7\n', expected: '28' },
      { input: '3 2\n', expected: '3' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int r, c;
    cin >> r >> c;
    // TODO: compute unique grid paths
    cout << 1 << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int r, c;
    cin >> r >> c;
    vector<long long> dp(c, 1);
    for (int i = 1; i < r; i++) {
        for (int j = 1; j < c; j++) dp[j] += dp[j - 1];
    }
    cout << dp[c - 1] << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-dsu-components',
    topic: 'C++',
    title: 'Connected Components (Union-Find / DSU)',
    difficulty: 'Hard',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Given n vertices (0..n-1) and m undirected edges, count connected components using Disjoint Set Union (Union-Find).',
    constraints: '1 <= n <= 10^4 · 0 <= m <= 10^4',
    hint: 'Initialize count = n; whenever union(u, v) merges two distinct roots, decrement count.',
    examples: [{ input: '5 3\n0 1\n1 2\n3 4', output: '2' }],
    testCases: [
      { input: '5 3\n0 1\n1 2\n3 4\n', expected: '2' },
      { input: '4 0\n', expected: '4' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    // TODO: implement DSU over n nodes and m edges, print component count
    cout << n << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
#include <numeric>
using namespace std;

int findRoot(vector<int>& p, int x) {
    return p[x] == x ? x : p[x] = findRoot(p, p[x]);
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> p(n);
    iota(p.begin(), p.end(), 0);
    int comps = n;
    for (int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        int ru = findRoot(p, u), rv = findRoot(p, v);
        if (ru != rv) { p[ru] = rv; comps--; }
    }
    cout << comps << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-median-two-arrays',
    topic: 'C++',
    title: 'Container With Most Water',
    difficulty: 'Medium',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Given n bar heights, find two lines that together with the x-axis form a container holding the most water.',
    constraints: '2 <= n <= 10^5',
    hint: 'Start two pointers at l = 0, r = n - 1 and always advance the shorter height pointer.',
    examples: [{ input: '9\n1 8 6 2 5 4 8 3 7', output: '49' }],
    testCases: [
      { input: '9\n1 8 6 2 5 4 8 3 7\n', expected: '49' },
      { input: '2\n1 1\n', expected: '1' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    long long best = 0;
    // TODO: find max container area in O(n)
    cout << best << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    int l = 0, r = n - 1;
    long long best = 0;
    while (l < r) {
        best = max(best, (long long)(r - l) * min(h[l], h[r]));
        if (h[l] < h[r]) l++;
        else r--;
    }
    cout << best << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'cpp-knapsack-01',
    topic: 'C++',
    title: '0/1 Knapsack Maximum Value (DP)',
    difficulty: 'Hard',
    languages: ['C++'],
    defaultLanguage: 'C++',
    description: 'Given n items and capacity W, followed by n lines of (weight value), print the maximum total value achievable without exceeding W.',
    constraints: '1 <= n <= 100 · 1 <= W <= 5000',
    hint: 'Iterate capacity w backwards from W down to weight[i] in 1D DP.',
    examples: [{ input: '3 4\n1 15\n3 20\n4 30', output: '35' }],
    testCases: [
      { input: '3 4\n1 15\n3 20\n4 30\n', expected: '35' },
      { input: '3 50\n10 60\n20 100\n30 120\n', expected: '220' },
    ],
    starterCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n, W;
    cin >> n >> W;
    vector<int> wt(n), val(n);
    for (int i = 0; i < n; i++) cin >> wt[i] >> val[i];
    // TODO: compute max 0/1 knapsack value for capacity W
    cout << 0 << endl;
    return 0;
}
`,
    },
    solutionCode: {
      'C++': `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n, W;
    cin >> n >> W;
    vector<int> wt(n), val(n);
    for (int i = 0; i < n; i++) cin >> wt[i] >> val[i];
    vector<int> dp(W + 1, 0);
    for (int i = 0; i < n; i++) {
        for (int w = W; w >= wt[i]; w--) {
            dp[w] = max(dp[w], dp[w - wt[i]] + val[i]);
        }
    }
    cout << dp[W] << endl;
    return 0;
}
`,
    },
  },
];
