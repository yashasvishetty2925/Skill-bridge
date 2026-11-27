export const C_PROBLEMS = [
  {
    id: 'c-sum-array',
    topic: 'C',
    title: 'Sum & Average of Array',
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description:
      'Read n followed by n integers in C, then print their integer sum and average (2 decimal places) separated by a space.',
    constraints: '1 <= n <= 1000',
    hint: 'Cast sum to (double) before dividing by n to avoid integer division.',
    examples: [{ input: '4\n10 20 30 40', output: '100 25.00' }],
    testCases: [
      { input: '4\n10 20 30 40\n', expected: '100 25.00' },
      { input: '3\n1 2 2\n', expected: '5 1.67' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int main(void) {
    int n, x;
    long long sum = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &x);
        // TODO: accumulate sum
    }
    // TODO: print "%lld %.2f\\n" with sum and average
    printf("0 0.00\\n");
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int main(void) {
    int n, x;
    long long sum = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &x);
        sum += x;
    }
    printf("%lld %.2f\\n", sum, (double)sum / n);
    return 0;
}
`,
    },
  },
  {
    id: 'c-reverse-pointers',
    topic: 'C',
    title: 'Reverse Array Using Pointers',
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description:
      'Read n integers into an array, reverse the array in-place using two pointers (left and right), and print the reversed elements separated by spaces.',
    constraints: '1 <= n <= 1000',
    hint: 'Use int *l = arr; int *r = arr + n - 1; while (l < r) swap(*l++, *r--).',
    examples: [{ input: '5\n1 2 3 4 5', output: '5 4 3 2 1' }],
    testCases: [
      { input: '5\n1 2 3 4 5\n', expected: '5 4 3 2 1' },
      { input: '4\n9 4 2 8\n', expected: '8 2 4 9' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int main(void) {
    int n, arr[1005];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
    // TODO: reverse arr in-place using two pointers *l and *r

    for (int i = 0; i < n; i++) {
        printf("%d%s", arr[i], i + 1 < n ? " " : "\\n");
    }
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int main(void) {
    int n, arr[1005];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
    int *l = arr, *r = arr + n - 1;
    while (l < r) {
        int tmp = *l;
        *l = *r;
        *r = tmp;
        l++;
        r--;
    }
    for (int i = 0; i < n; i++) {
        printf("%d%s", arr[i], i + 1 < n ? " " : "\\n");
    }
    return 0;
}
`,
    },
  },
  {
    id: 'c-count-vowels',
    topic: 'C',
    title: 'Count Vowels in C String',
    difficulty: 'Medium',
    languages: ['C'],
    defaultLanguage: 'C',
    description:
      'Read a single word (no spaces) into a char array and print the number of vowels (a, e, i, o, u — case-insensitive).',
    constraints: '1 <= strlen(s) <= 1000',
    hint: 'Use tolower((unsigned char)s[i]) from <ctype.h>.',
    examples: [{ input: 'SkillBridge', output: '3' }],
    testCases: [
      { input: 'SkillBridge\n', expected: '3' },
      { input: 'Education\n', expected: '5' },
      { input: 'rhythm\n', expected: '0' },
    ],
    starterCode: {
      C: `#include <stdio.h>
#include <ctype.h>

int main(void) {
    char s[1005];
    scanf("%1004s", s);
    int count = 0;
    // TODO: count vowels (a, e, i, o, u) case-insensitively in s

    printf("%d\\n", count);
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>
#include <ctype.h>

int main(void) {
    char s[1005];
    scanf("%1004s", s);
    int count = 0;
    for (int i = 0; s[i] != '\\0'; i++) {
        char c = (char)tolower((unsigned char)s[i]);
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') count++;
    }
    printf("%d\\n", count);
    return 0;
}
`,
    },
  },
  {
    id: 'c-min-max-array',
    topic: 'C',
    title: 'Find Min & Max in Array',
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read n followed by n integers and print the minimum and maximum values separated by a space.',
    constraints: '1 <= n <= 1000',
    hint: 'Initialize minVal and maxVal to arr[0] and update while scanning.',
    examples: [{ input: '5\n4 -2 9 0 7', output: '-2 9' }],
    testCases: [
      { input: '5\n4 -2 9 0 7\n', expected: '-2 9' },
      { input: '1\n42\n', expected: '42 42' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int main(void) {
    int n, x, mn, mx;
    scanf("%d", &n);
    // TODO: read n integers and compute mn and mx
    scanf("%d", &mn);
    mx = mn;
    printf("%d %d\\n", mn, mx);
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int main(void) {
    int n, x, mn, mx;
    scanf("%d", &n);
    scanf("%d", &mn);
    mx = mn;
    for (int i = 1; i < n; i++) {
        scanf("%d", &x);
        if (x < mn) mn = x;
        if (x > mx) mx = x;
    }
    printf("%d %d\\n", mn, mx);
    return 0;
}
`,
    },
  },
  {
    id: 'c-factorial-iter',
    topic: 'C',
    title: 'Iterative Factorial (64-bit)',
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read non-negative integer n (0 <= n <= 20) and print n! as an unsigned 64-bit integer.',
    constraints: '0 <= n <= 20',
    hint: 'Use unsigned long long res = 1; and multiply 2..n.',
    examples: [{ input: '5', output: '120' }],
    testCases: [
      { input: '5\n', expected: '120' },
      { input: '0\n', expected: '1' },
      { input: '20\n', expected: '2432902008176640000' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    unsigned long long ans = 1;
    // TODO: compute n!
    printf("%llu\\n", ans);
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    unsigned long long ans = 1;
    for (int i = 2; i <= n; i++) ans *= (unsigned long long)i;
    printf("%llu\\n", ans);
    return 0;
}
`,
    },
  },
  {
    id: 'c-is-prime',
    topic: 'C',
    title: 'Prime Number Test',
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read an integer n and print PRIME if it is prime, otherwise NOT PRIME.',
    constraints: '0 <= n <= 10^9',
    hint: 'Check divisors i from 2 while i * i <= n (or i <= n / i to avoid overflow).',
    examples: [{ input: '29', output: 'PRIME' }],
    testCases: [
      { input: '29\n', expected: 'PRIME' },
      { input: '1\n', expected: 'NOT PRIME' },
      { input: '100\n', expected: 'NOT PRIME' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int main(void) {
    long long n;
    scanf("%lld", &n);
    // TODO: print PRIME or NOT PRIME
    printf("NOT PRIME\\n");
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int main(void) {
    long long n;
    scanf("%lld", &n);
    int prime = n >= 2;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            prime = 0;
            break;
        }
    }
    printf(prime ? "PRIME\\n" : "NOT PRIME\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'c-gcd-euclid',
    topic: 'C',
    title: "Euclid's GCD Algorithm",
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read two positive integers a and b and print their Greatest Common Divisor using recursion or iteration.',
    constraints: '1 <= a, b <= 10^9',
    hint: 'While (b != 0) { int t = a % b; a = b; b = t; }.',
    examples: [{ input: '48 18', output: '6' }],
    testCases: [
      { input: '48 18\n', expected: '6' },
      { input: '17 31\n', expected: '1' },
    ],
    starterCode: {
      C: `#include <stdio.h>

long long gcd(long long a, long long b) {
    // TODO: implement Euclid's GCD
    return 1;
}

int main(void) {
    long long a, b;
    scanf("%lld %lld", &a, &b);
    printf("%lld\\n", gcd(a, b));
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

long long gcd(long long a, long long b) {
    while (b != 0) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}

int main(void) {
    long long a, b;
    scanf("%lld %lld", &a, &b);
    printf("%lld\\n", gcd(a, b));
    return 0;
}
`,
    },
  },
  {
    id: 'c-reverse-number',
    topic: 'C',
    title: 'Reverse Integer Digits',
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read a non-negative integer n and print the integer formed by reversing its digits (dropping leading zeros).',
    constraints: '0 <= n <= 10^9',
    hint: 'rev = rev * 10 + (n % 10); n /= 10;',
    examples: [{ input: '12040', output: '4021' }],
    testCases: [
      { input: '12040\n', expected: '4021' },
      { input: '987\n', expected: '789' },
      { input: '0\n', expected: '0' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int main(void) {
    long long n, rev = 0;
    scanf("%lld", &n);
    // TODO: reverse digits of n into rev
    printf("%lld\\n", rev);
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int main(void) {
    long long n, rev = 0;
    scanf("%lld", &n);
    while (n > 0) {
        rev = rev * 10 + (n % 10);
        n /= 10;
    }
    printf("%lld\\n", rev);
    return 0;
}
`,
    },
  },
  {
    id: 'c-count-set-bits',
    topic: 'C',
    title: 'Count Set Bits (Bitwise)',
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read an unsigned 32-bit integer n and print the number of 1 bits in its binary representation.',
    constraints: '0 <= n <= 2^32 - 1',
    hint: 'Use Brian Kernighan trick: while (n) { n &= (n - 1); count++; }.',
    examples: [{ input: '29', output: '4' }],
    testCases: [
      { input: '29\n', expected: '4' },
      { input: '0\n', expected: '0' },
      { input: '255\n', expected: '8' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int main(void) {
    unsigned int n;
    scanf("%u", &n);
    int bits = 0;
    // TODO: count 1 bits in n
    printf("%d\\n", bits);
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int main(void) {
    unsigned int n;
    scanf("%u", &n);
    int bits = 0;
    while (n) {
        n &= (n - 1);
        bits++;
    }
    printf("%d\\n", bits);
    return 0;
}
`,
    },
  },
  {
    id: 'c-power-of-two',
    topic: 'C',
    title: 'Power of Two Check (Bitwise)',
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read integer n and print YES if n is a power of two (n > 0 and (n & (n - 1)) == 0), else NO.',
    constraints: '-10^9 <= n <= 10^9',
    hint: 'Ensure n > 0 before testing (n & (n - 1)) == 0.',
    examples: [{ input: '64', output: 'YES' }],
    testCases: [
      { input: '64\n', expected: 'YES' },
      { input: '0\n', expected: 'NO' },
      { input: '18\n', expected: 'NO' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int main(void) {
    long long n;
    scanf("%lld", &n);
    // TODO: print YES if power of 2 else NO
    printf("NO\\n");
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int main(void) {
    long long n;
    scanf("%lld", &n);
    printf((n > 0 && (n & (n - 1)) == 0) ? "YES\\n" : "NO\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'c-string-length-ptr',
    topic: 'C',
    title: 'Custom strlen Using Pointer',
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read a single word into char s[1005] and compute its length using pointer arithmetic without calling strlen().',
    constraints: '1 <= len <= 1000',
    hint: 'Advance char *p = s until *p == "\\0", then subtract p - s.',
    examples: [{ input: 'pointers', output: '8' }],
    testCases: [
      { input: 'pointers\n', expected: '8' },
      { input: 'C\n', expected: '1' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int my_strlen(const char *s) {
    // TODO: compute length using pointer arithmetic
    return 0;
}

int main(void) {
    char s[1005];
    scanf("%1004s", s);
    printf("%d\\n", my_strlen(s));
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int my_strlen(const char *s) {
    const char *p = s;
    while (*p != '\\0') p++;
    return (int)(p - s);
}

int main(void) {
    char s[1005];
    scanf("%1004s", s);
    printf("%d\\n", my_strlen(s));
    return 0;
}
`,
    },
  },
  {
    id: 'c-palindrome-string',
    topic: 'C',
    title: 'Check String Palindrome in C',
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read a single lowercase word and print YES if it is a palindrome, else NO.',
    constraints: '1 <= strlen(s) <= 1000',
    hint: 'Compare s[l] and s[r] moving inward from 0 and len - 1.',
    examples: [{ input: 'racecar', output: 'YES' }],
    testCases: [
      { input: 'racecar\n', expected: 'YES' },
      { input: 'clang\n', expected: 'NO' },
    ],
    starterCode: {
      C: `#include <stdio.h>
#include <string.h>

int main(void) {
    char s[1005];
    scanf("%1004s", s);
    // TODO: print YES if palindrome else NO
    printf("NO\\n");
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>
#include <string.h>

int main(void) {
    char s[1005];
    scanf("%1004s", s);
    int l = 0, r = (int)strlen(s) - 1, ok = 1;
    while (l < r) {
        if (s[l] != s[r]) { ok = 0; break; }
        l++; r--;
    }
    printf(ok ? "YES\\n" : "NO\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'c-bubble-sort',
    topic: 'C',
    title: 'Sort Array Using Bubble Sort',
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read n integers and sort them in ascending order in C, then print them separated by spaces.',
    constraints: '1 <= n <= 500',
    hint: 'Compare adjacent pairs arr[j] > arr[j+1] and swap if out of order.',
    examples: [{ input: '5\n5 1 4 2 8', output: '1 2 4 5 8' }],
    testCases: [
      { input: '5\n5 1 4 2 8\n', expected: '1 2 4 5 8' },
      { input: '4\n9 -3 0 2\n', expected: '-3 0 2 9' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int main(void) {
    int n, a[505];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    // TODO: sort array a in ascending order

    for (int i = 0; i < n; i++) printf("%d%s", a[i], i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int main(void) {
    int n, a[505];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
            }
        }
    }
    for (int i = 0; i < n; i++) printf("%d%s", a[i], i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'c-merge-sorted-arrays',
    topic: 'C',
    title: 'Merge Two Sorted Arrays',
    difficulty: 'Medium',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read n followed by n sorted integers, then m followed by m sorted integers. Print all n+m merged integers in sorted order.',
    constraints: '1 <= n, m <= 500',
    hint: 'Use two index pointers i and j merging into output.',
    examples: [{ input: '3\n1 3 5\n3\n2 4 6', output: '1 2 3 4 5 6' }],
    testCases: [
      { input: '3\n1 3 5\n3\n2 4 6\n', expected: '1 2 3 4 5 6' },
      { input: '2\n10 20\n2\n5 15\n', expected: '5 10 15 20' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int main(void) {
    int n, m, a[505], b[505], out[1010];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &m);
    for (int i = 0; i < m; i++) scanf("%d", &b[i]);
    // TODO: merge sorted arrays a[0..n-1] and b[0..m-1] into out

    for (int i = 0; i < n + m; i++) printf("%d%s", out[i], i + 1 < n + m ? " " : "\\n");
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int main(void) {
    int n, m, a[505], b[505], out[1010];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &m);
    for (int i = 0; i < m; i++) scanf("%d", &b[i]);
    int i = 0, j = 0, k = 0;
    while (i < n && j < m) {
        out[k++] = (a[i] <= b[j]) ? a[i++] : b[j++];
    }
    while (i < n) out[k++] = a[i++];
    while (j < m) out[k++] = b[j++];
    for (int t = 0; t < k; t++) printf("%d%s", out[t], t + 1 < k ? " " : "\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'c-matrix-row-sums',
    topic: 'C',
    title: 'Matrix Row & Column Totals',
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read r and c followed by an r x c matrix. On line 1 print each row sum; on line 2 print each column sum.',
    constraints: '1 <= r, c <= 20',
    hint: 'Compute rowSum during input and accumulate into colSum[j].',
    examples: [{ input: '2 3\n1 2 3\n4 5 6', output: '6 15\n5 7 9' }],
    testCases: [
      { input: '2 3\n1 2 3\n4 5 6\n', expected: '6 15\n5 7 9' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int main(void) {
    int r, c, mat[25][25];
    scanf("%d %d", &r, &c);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++)
            scanf("%d", &mat[i][j]);
    // TODO: print row sums on line 1 and column sums on line 2
    printf("\\n\\n");
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int main(void) {
    int r, c, mat[25][25];
    scanf("%d %d", &r, &c);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++)
            scanf("%d", &mat[i][j]);
    for (int i = 0; i < r; i++) {
        int rs = 0;
        for (int j = 0; j < c; j++) rs += mat[i][j];
        printf("%d%s", rs, i + 1 < r ? " " : "\\n");
    }
    for (int j = 0; j < c; j++) {
        int cs = 0;
        for (int i = 0; i < r; i++) cs += mat[i][j];
        printf("%d%s", cs, j + 1 < c ? " " : "\\n");
    }
    return 0;
}
`,
    },
  },
  {
    id: 'c-decimal-to-binary',
    topic: 'C',
    title: 'Decimal to Binary String',
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read non-negative integer n and print its binary representation without leading zeros (or "0" if n == 0).',
    constraints: '0 <= n <= 10^9',
    hint: 'Extract bits with n % 2 into a char buffer and print in reverse.',
    examples: [{ input: '13', output: '1101' }],
    testCases: [
      { input: '13\n', expected: '1101' },
      { input: '0\n', expected: '0' },
      { input: '32\n', expected: '100000' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int main(void) {
    unsigned int n;
    scanf("%u", &n);
    // TODO: print binary representation of n
    printf("0\\n");
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int main(void) {
    unsigned int n;
    scanf("%u", &n);
    if (n == 0) { printf("0\\n"); return 0; }
    char bits[40];
    int len = 0;
    while (n > 0) {
        bits[len++] = (char)('0' + (n & 1));
        n >>= 1;
    }
    for (int i = len - 1; i >= 0; i--) putchar(bits[i]);
    putchar('\\n');
    return 0;
}
`,
    },
  },
  {
    id: 'c-remove-duplicates-sorted',
    topic: 'C',
    title: 'Deduplicate Sorted Array In-Place',
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read n sorted integers, remove duplicates in-place, and print the unique elements space-separated.',
    constraints: '1 <= n <= 1000',
    hint: 'Keep write index k = 1 and only write arr[i] if arr[i] != arr[k - 1].',
    examples: [{ input: '6\n1 1 2 2 2 3', output: '1 2 3' }],
    testCases: [
      { input: '6\n1 1 2 2 2 3\n', expected: '1 2 3' },
      { input: '4\n5 5 5 5\n', expected: '5' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int main(void) {
    int n, a[1005];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    // TODO: compact unique elements into a[0..k-1]
    int k = n;
    for (int i = 0; i < k; i++) printf("%d%s", a[i], i + 1 < k ? " " : "\\n");
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int main(void) {
    int n, a[1005];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int k = 1;
    for (int i = 1; i < n; i++) {
        if (a[i] != a[k - 1]) a[k++] = a[i];
    }
    for (int i = 0; i < k; i++) printf("%d%s", a[i], i + 1 < k ? " " : "\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'c-rotate-left-k',
    topic: 'C',
    title: 'Left Rotate Array by K',
    difficulty: 'Medium',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read n and k, followed by n integers, then left-rotate the array by k positions using the 3-reversal technique.',
    constraints: '1 <= n <= 1000 · 0 <= k <= 10^5',
    hint: 'k %= n; reverse(0, k-1); reverse(k, n-1); reverse(0, n-1);',
    examples: [{ input: '5 2\n1 2 3 4 5', output: '3 4 5 1 2' }],
    testCases: [
      { input: '5 2\n1 2 3 4 5\n', expected: '3 4 5 1 2' },
      { input: '4 6\n10 20 30 40\n', expected: '30 40 10 20' },
    ],
    starterCode: {
      C: `#include <stdio.h>

void reverse(int *a, int l, int r) {
    // TODO: reverse slice [l..r]
}

int main(void) {
    int n, k, a[1005];
    scanf("%d %d", &n, &k);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    // TODO: rotate left by k

    for (int i = 0; i < n; i++) printf("%d%s", a[i], i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

void reverse(int *a, int l, int r) {
    while (l < r) {
        int t = a[l]; a[l] = a[r]; a[r] = t;
        l++; r--;
    }
}

int main(void) {
    int n, k, a[1005];
    scanf("%d %d", &n, &k);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    k %= n;
    if (k > 0) {
        reverse(a, 0, k - 1);
        reverse(a, k, n - 1);
        reverse(a, 0, n - 1);
    }
    for (int i = 0; i < n; i++) printf("%d%s", a[i], i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'c-xor-single-element',
    topic: 'C',
    title: 'Single Non-Duplicate (XOR)',
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read odd integer n and n integers where every element appears twice except one. Find and print the single element in O(1) space.',
    constraints: '1 <= n <= 10^4',
    hint: 'XOR all numbers together: a ^ a == 0 and a ^ 0 == a.',
    examples: [{ input: '5\n4 1 2 1 2', output: '4' }],
    testCases: [
      { input: '5\n4 1 2 1 2\n', expected: '4' },
      { input: '3\n9 7 9\n', expected: '7' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int main(void) {
    int n, x, ans = 0;
    scanf("%d", &n);
    // TODO: XOR all n integers into ans
    printf("%d\\n", ans);
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int main(void) {
    int n, x, ans = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &x);
        ans ^= x;
    }
    printf("%d\\n", ans);
    return 0;
}
`,
    },
  },
  {
    id: 'c-string-anagram',
    topic: 'C',
    title: 'Check Anagram Strings (C)',
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read two lowercase words and print YES if they are anagrams of each other, else NO.',
    constraints: 'Lowercase a-z characters only, len <= 1000',
    hint: 'Keep an int count[26] = {0}; increment for s1 and decrement for s2.',
    examples: [{ input: 'listen silent', output: 'YES' }],
    testCases: [
      { input: 'listen silent\n', expected: 'YES' },
      { input: 'apple paple\n', expected: 'YES' },
      { input: 'apple apply\n', expected: 'NO' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int main(void) {
    char a[1005], b[1005];
    scanf("%1004s %1004s", a, b);
    // TODO: check if a and b have identical character counts
    printf("NO\\n");
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int main(void) {
    char a[1005], b[1005];
    scanf("%1004s %1004s", a, b);
    int freq[26] = {0};
    for (int i = 0; a[i]; i++) freq[a[i] - 'a']++;
    for (int i = 0; b[i]; i++) freq[b[i] - 'a']--;
    int ok = 1;
    for (int i = 0; i < 26; i++) if (freq[i] != 0) ok = 0;
    printf(ok ? "YES\\n" : "NO\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'c-struct-topper',
    topic: 'C',
    title: 'Highest Scoring Student (Struct)',
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Define a Student struct (name, marks). Read n students and print the name of the student with highest marks (first on ties).',
    constraints: '1 <= n <= 100',
    hint: 'Store an array of struct Student and track maxIdx.',
    examples: [{ input: '3\nAsha 88\nRohan 95\nDiya 91', output: 'Rohan' }],
    testCases: [
      { input: '3\nAsha 88\nRohan 95\nDiya 91\n', expected: 'Rohan' },
      { input: '2\nKabir 70\nNeha 70\n', expected: 'Kabir' },
    ],
    starterCode: {
      C: `#include <stdio.h>

struct Student {
    char name[64];
    int marks;
};

int main(void) {
    int n;
    struct Student list[105];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%63s %d", list[i].name, &list[i].marks);
    // TODO: print name of topper
    printf("%s\\n", list[0].name);
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

struct Student {
    char name[64];
    int marks;
};

int main(void) {
    int n;
    struct Student list[105];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%63s %d", list[i].name, &list[i].marks);
    int best = 0;
    for (int i = 1; i < n; i++) {
        if (list[i].marks > list[best].marks) best = i;
    }
    printf("%s\\n", list[best].name);
    return 0;
}
`,
    },
  },
  {
    id: 'c-count-words-line',
    topic: 'C',
    title: 'Count Words in Sentence',
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read a line of text using fgets and count the number of whitespace-separated words.',
    constraints: 'Line length <= 1000',
    hint: 'Track an inWord flag: increment word count when transitioning from space to non-space.',
    examples: [{ input: '  C   pointers   are   fast  ', output: '4' }],
    testCases: [
      { input: '  C   pointers   are   fast  \n', expected: '4' },
      { input: 'hello\n', expected: '1' },
    ],
    starterCode: {
      C: `#include <stdio.h>
#include <ctype.h>

int main(void) {
    char line[1005];
    if (!fgets(line, sizeof(line), stdin)) return 0;
    int words = 0;
    // TODO: count whitespace-separated words in line
    printf("%d\\n", words);
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>
#include <ctype.h>

int main(void) {
    char line[1005];
    if (!fgets(line, sizeof(line), stdin)) return 0;
    int words = 0, inWord = 0;
    for (int i = 0; line[i]; i++) {
        if (!isspace((unsigned char)line[i])) {
            if (!inWord) { words++; inWord = 1; }
        } else {
            inWord = 0;
        }
    }
    printf("%d\\n", words);
    return 0;
}
`,
    },
  },
  {
    id: 'c-fast-power',
    topic: 'C',
    title: 'Modular Exponentiation (a^b mod M)',
    difficulty: 'Medium',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read integers base a, exponent b, and modulus m, and print (a^b) % m using binary exponentiation in O(log b) time.',
    constraints: '0 <= a, b <= 10^9 · 1 <= m <= 10^9',
    hint: 'Square base modulo m on each step and multiply into res whenever (b & 1).',
    examples: [{ input: '2 10 1000', output: '24' }],
    testCases: [
      { input: '2 10 1000\n', expected: '24' },
      { input: '3 13 1000000007\n', expected: '1594323' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int main(void) {
    long long a, b, m, res = 1;
    scanf("%lld %lld %lld", &a, &b, &m);
    // TODO: compute (a^b) % m via binary exponentiation
    printf("%lld\\n", res % m);
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int main(void) {
    long long a, b, m, res = 1;
    scanf("%lld %lld %lld", &a, &b, &m);
    a %= m;
    res %= m;
    while (b > 0) {
        if (b & 1) res = (res * a) % m;
        a = (a * a) % m;
        b >>= 1;
    }
    printf("%lld\\n", res);
    return 0;
}
`,
    },
  },
  {
    id: 'c-matrix-transpose',
    topic: 'C',
    title: 'Transpose Matrix in C',
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read dimensions r and c, then r x c integers, and print the c x r transpose.',
    constraints: '1 <= r, c <= 20',
    hint: 'Swap loop order: outer j = 0..c-1, inner i = 0..r-1 printing mat[i][j].',
    examples: [{ input: '2 3\n1 2 3\n4 5 6', output: '1 4\n2 5\n3 6' }],
    testCases: [
      { input: '2 3\n1 2 3\n4 5 6\n', expected: '1 4\n2 5\n3 6' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int main(void) {
    int r, c, m[25][25];
    scanf("%d %d", &r, &c);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++)
            scanf("%d", &m[i][j]);
    // TODO: print c x r transpose

    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int main(void) {
    int r, c, m[25][25];
    scanf("%d %d", &r, &c);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++)
            scanf("%d", &m[i][j]);
    for (int j = 0; j < c; j++) {
        for (int i = 0; i < r; i++) {
            printf("%d%s", m[i][j], i + 1 < r ? " " : "\\n");
        }
    }
    return 0;
}
`,
    },
  },
  {
    id: 'c-swap-case',
    topic: 'C',
    title: 'Toggle Character Case',
    difficulty: 'Easy',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read a word and swap every uppercase letter to lowercase and vice versa.',
    constraints: '1 <= strlen(s) <= 1000',
    hint: 'Use islower, isupper, toupper, tolower from <ctype.h>.',
    examples: [{ input: 'HeLLo123', output: 'hEllO123' }],
    testCases: [
      { input: 'HeLLo123\n', expected: 'hEllO123' },
      { input: 'SkillBridge\n', expected: 'sKILLbRIDGE' },
    ],
    starterCode: {
      C: `#include <stdio.h>
#include <ctype.h>

int main(void) {
    char s[1005];
    scanf("%1004s", s);
    // TODO: toggle case of alphabetic characters in s

    printf("%s\\n", s);
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>
#include <ctype.h>

int main(void) {
    char s[1005];
    scanf("%1004s", s);
    for (int i = 0; s[i]; i++) {
        unsigned char c = (unsigned char)s[i];
        if (islower(c)) s[i] = (char)toupper(c);
        else if (isupper(c)) s[i] = (char)tolower(c);
    }
    printf("%s\\n", s);
    return 0;
}
`,
    },
  },
  {
    id: 'c-prefix-equilibrium',
    topic: 'C',
    title: 'Array Equilibrium Index',
    difficulty: 'Medium',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read n integers and find the lowest 0-based index i where sum of elements to the left equals sum of elements to the right (or -1).',
    constraints: '1 <= n <= 1000',
    hint: 'Compute totalSum; walk left-to-right tracking leftSum and checking leftSum == totalSum - leftSum - a[i].',
    examples: [{ input: '6\n1 7 3 6 5 6', output: '3' }],
    testCases: [
      { input: '6\n1 7 3 6 5 6\n', expected: '3' },
      { input: '3\n1 2 3\n', expected: '-1' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int main(void) {
    int n, a[1005];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    // TODO: print lowest equilibrium index or -1
    printf("-1\\n");
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int main(void) {
    int n, a[1005];
    long long total = 0, left = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
        total += a[i];
    }
    int ans = -1;
    for (int i = 0; i < n; i++) {
        if (left == total - left - a[i]) { ans = i; break; }
        left += a[i];
    }
    printf("%d\\n", ans);
    return 0;
}
`,
    },
  },
  {
    id: 'c-selection-sort-ptr',
    topic: 'C',
    title: 'Pointer-Based qsort Comparator',
    difficulty: 'Medium',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read n integers and sort them in descending order using C standard library qsort() and a custom comparator function.',
    constraints: '1 <= n <= 1000',
    hint: 'In cmp(const void *a, const void *b), compare *(const int *)b with *(const int *)a.',
    examples: [{ input: '5\n3 1 4 1 5', output: '5 4 3 1 1' }],
    testCases: [
      { input: '5\n3 1 4 1 5\n', expected: '5 4 3 1 1' },
      { input: '4\n-10 20 0 5\n', expected: '20 5 0 -10' },
    ],
    starterCode: {
      C: `#include <stdio.h>
#include <stdlib.h>

int cmpDesc(const void *a, const void *b) {
    // TODO: return <0, 0, >0 for descending integer sort
    return 0;
}

int main(void) {
    int n, a[1005];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    qsort(a, (size_t)n, sizeof(int), cmpDesc);
    for (int i = 0; i < n; i++) printf("%d%s", a[i], i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>
#include <stdlib.h>

int cmpDesc(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    return (y > x) - (y < x);
}

int main(void) {
    int n, a[1005];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    qsort(a, (size_t)n, sizeof(int), cmpDesc);
    for (int i = 0; i < n; i++) printf("%d%s", a[i], i + 1 < n ? " " : "\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'c-substring-search',
    topic: 'C',
    title: 'First Substring Occurrence Index',
    difficulty: 'Medium',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read two words haystack and needle, and print the 0-based index of the first occurrence of needle in haystack (or -1).',
    constraints: '1 <= len <= 1000',
    hint: 'Use strstr(haystack, needle) and subtract haystack pointer if non-NULL.',
    examples: [{ input: 'skillbridge bridge', output: '5' }],
    testCases: [
      { input: 'skillbridge bridge\n', expected: '5' },
      { input: 'programming java\n', expected: '-1' },
    ],
    starterCode: {
      C: `#include <stdio.h>
#include <string.h>

int main(void) {
    char hay[1005], ned[1005];
    scanf("%1004s %1004s", hay, ned);
    // TODO: print 0-based index of ned inside hay, or -1
    printf("-1\\n");
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>
#include <string.h>

int main(void) {
    char hay[1005], ned[1005];
    scanf("%1004s %1004s", hay, ned);
    char *found = strstr(hay, ned);
    printf("%d\\n", found ? (int)(found - hay) : -1);
    return 0;
}
`,
    },
  },
  {
    id: 'c-spiral-order-matrix',
    topic: 'C',
    title: 'Boundary Elements of Matrix',
    difficulty: 'Medium',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read n and m (n, m >= 2) followed by an n x m matrix. Print its clockwise boundary elements (top row, right col, bottom row reversed, left col reversed).',
    constraints: '2 <= n, m <= 20',
    hint: 'Traverse 4 loops without repeating corner elements.',
    examples: [{ input: '3 3\n1 2 3\n4 5 6\n7 8 9', output: '1 2 3 6 9 8 7 4' }],
    testCases: [
      { input: '3 3\n1 2 3\n4 5 6\n7 8 9\n', expected: '1 2 3 6 9 8 7 4' },
      { input: '2 3\n1 2 3\n4 5 6\n', expected: '1 2 3 6 5 4' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int main(void) {
    int n, m, a[25][25];
    scanf("%d %d", &n, &m);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++)
            scanf("%d", &a[i][j]);
    // TODO: print clockwise boundary elements separated by spaces

    printf("\\n");
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int main(void) {
    int n, m, a[25][25], first = 1;
    scanf("%d %d", &n, &m);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++)
            scanf("%d", &a[i][j]);
    for (int j = 0; j < m; j++) { printf(first ? "%d" : " %d", a[0][j]); first = 0; }
    for (int i = 1; i < n; i++) printf(" %d", a[i][m - 1]);
    for (int j = m - 2; j >= 0; j--) printf(" %d", a[n - 1][j]);
    for (int i = n - 2; i >= 1; i--) printf(" %d", a[i][0]);
    printf("\\n");
    return 0;
}
`,
    },
  },
  {
    id: 'c-kadane-subarray',
    topic: 'C',
    title: 'Maximum Contiguous Sum in C',
    difficulty: 'Hard',
    languages: ['C'],
    defaultLanguage: 'C',
    description: 'Read n integers (possibly negative) and print the maximum sum of any contiguous non-empty subarray.',
    constraints: '1 <= n <= 10^4',
    hint: 'cur = (x > cur + x) ? x : cur + x; best = (cur > best) ? cur : best;',
    examples: [{ input: '8\n-2 -3 4 -1 -2 1 5 -3', output: '7' }],
    testCases: [
      { input: '8\n-2 -3 4 -1 -2 1 5 -3\n', expected: '7' },
      { input: '3\n-8 -3 -5\n', expected: '-3' },
    ],
    starterCode: {
      C: `#include <stdio.h>

int main(void) {
    int n;
    long long x;
    scanf("%d", &n);
    // TODO: compute max contiguous subarray sum with Kadane's algorithm
    scanf("%lld", &x);
    printf("%lld\\n", x);
    return 0;
}
`,
    },
    solutionCode: {
      C: `#include <stdio.h>

int main(void) {
    int n;
    long long x, cur, best;
    scanf("%d", &n);
    scanf("%lld", &x);
    cur = best = x;
    for (int i = 1; i < n; i++) {
        scanf("%lld", &x);
        cur = (x > cur + x) ? x : cur + x;
        if (cur > best) best = cur;
    }
    printf("%lld\\n", best);
    return 0;
}
`,
    },
  },
];
