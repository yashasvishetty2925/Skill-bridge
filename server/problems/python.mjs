export const PYTHON_PROBLEMS = [
  {
    id: 'py-palindrome',
    topic: 'Python',
    title: 'Alphanumeric Palindrome Check',
    difficulty: 'Easy',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description:
      'Given a string, ignore non-alphanumeric characters and case, and print True if it reads the same forwards and backwards, else False.',
    constraints: '1 <= len(s) <= 10^5',
    hint: 'Filter with ch.isalnum() and lower(), then compare cleaned == cleaned[::-1].',
    examples: [{ input: 'A man, a plan, a canal: Panama', output: 'True' }],
    testCases: [
      { input: 'A man, a plan, a canal: Panama\n', expected: 'True' },
      { input: 'race a car\n', expected: 'False' },
      { input: 'Madam\n', expected: 'True' },
    ],
    starterCode: {
      Python: `import sys

def is_palindrome(s):
    # TODO: clean alphanumeric chars, lowercase, and check palindrome
    return False

if __name__ == "__main__":
    s = sys.stdin.read().strip()
    print(is_palindrome(s))
`,
    },
    solutionCode: {
      Python: `import sys

def is_palindrome(s):
    cleaned = "".join(ch.lower() for ch in s if ch.isalnum())
    return cleaned == cleaned[::-1]

if __name__ == "__main__":
    s = sys.stdin.read().strip()
    print(is_palindrome(s))
`,
    },
  },
  {
    id: 'py-word-freq',
    topic: 'Python',
    title: 'Most Frequent Word',
    difficulty: 'Easy',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description:
      'Given a line of lowercase words, print the word that appears most frequently (on ties, print the alphabetically smallest word).',
    constraints: '1 <= words <= 10^4',
    hint: 'Use collections.Counter and sort by (-count, word).',
    examples: [{ input: 'python java python c python java', output: 'python' }],
    testCases: [
      { input: 'python java python c python java\n', expected: 'python' },
      { input: 'beta alpha beta alpha\n', expected: 'alpha' },
    ],
    starterCode: {
      Python: `import sys
from collections import Counter

def top_word(words):
    # TODO: return most frequent word (tie-break alphabetically)
    return ""

if __name__ == "__main__":
    words = sys.stdin.read().strip().split()
    print(top_word(words))
`,
    },
    solutionCode: {
      Python: `import sys
from collections import Counter

def top_word(words):
    counts = Counter(words)
    return min(counts.keys(), key=lambda w: (-counts[w], w))

if __name__ == "__main__":
    words = sys.stdin.read().strip().split()
    print(top_word(words))
`,
    },
  },
  {
    id: 'py-merge-unique',
    topic: 'Python',
    title: 'Merge Two Sorted Lists (Unique)',
    difficulty: 'Medium',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description:
      'Given two sorted lists of integers, merge them into one sorted space-separated output containing unique values only.',
    constraints: 'Line 1: space-separated sorted ints · Line 2: space-separated sorted ints',
    hint: 'Combine with sorted(set(a) | set(b)) or a two-pointer merge.',
    examples: [{ input: '1 2 4\n2 3 5', output: '1 2 3 4 5' }],
    testCases: [
      { input: '1 2 4\n2 3 5\n', expected: '1 2 3 4 5' },
      { input: '10 20 20\n5 10 30\n', expected: '5 10 20 30' },
    ],
    starterCode: {
      Python: `import sys

def merge_unique(a, b):
    # TODO: merge lists a and b into a sorted list of unique integers
    return []

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    a = list(map(int, lines[0].split())) if len(lines) > 0 else []
    b = list(map(int, lines[1].split())) if len(lines) > 1 else []
    print(" ".join(map(str, merge_unique(a, b))))
`,
    },
    solutionCode: {
      Python: `import sys

def merge_unique(a, b):
    return sorted(set(a) | set(b))

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    a = list(map(int, lines[0].split())) if len(lines) > 0 else []
    b = list(map(int, lines[1].split())) if len(lines) > 1 else []
    print(" ".join(map(str, merge_unique(a, b))))
`,
    },
  },
  {
    id: 'py-sum-digits',
    topic: 'Python',
    title: 'Sum of Digits Until Single Digit',
    difficulty: 'Easy',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given a non-negative integer n, repeatedly sum its digits until a single-digit number remains.',
    constraints: '0 <= n <= 10^12',
    hint: 'Loop while n >= 10: n = sum(int(d) for d in str(n)).',
    examples: [{ input: '9875', output: '2' }],
    testCases: [
      { input: '9875\n', expected: '2' },
      { input: '38\n', expected: '2' },
      { input: '0\n', expected: '0' },
    ],
    starterCode: {
      Python: `import sys

def digital_root(n):
    # TODO: return single-digit sum
    return 0

if __name__ == "__main__":
    n = int(sys.stdin.read().strip())
    print(digital_root(n))
`,
    },
    solutionCode: {
      Python: `import sys

def digital_root(n):
    while n >= 10:
        n = sum(int(d) for d in str(n))
    return n

if __name__ == "__main__":
    n = int(sys.stdin.read().strip())
    print(digital_root(n))
`,
    },
  },
  {
    id: 'py-anagram-check',
    topic: 'Python',
    title: 'Valid Anagram Pair',
    difficulty: 'Easy',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given two lowercase words separated by space or newline, print True if they are anagrams of each other, else False.',
    constraints: '1 <= len(a), len(b) <= 10^5',
    hint: 'Compare collections.Counter(a) == Counter(b) or sorted(a) == sorted(b).',
    examples: [{ input: 'listen silent', output: 'True' }],
    testCases: [
      { input: 'listen silent\n', expected: 'True' },
      { input: 'hello world\n', expected: 'False' },
      { input: 'triangle integral\n', expected: 'True' },
    ],
    starterCode: {
      Python: `import sys
from collections import Counter

def is_anagram(a, b):
    # TODO: return True if a and b are anagrams
    return False

if __name__ == "__main__":
    a, b = sys.stdin.read().strip().split()
    print(is_anagram(a, b))
`,
    },
    solutionCode: {
      Python: `import sys
from collections import Counter

def is_anagram(a, b):
    return Counter(a) == Counter(b)

if __name__ == "__main__":
    a, b = sys.stdin.read().strip().split()
    print(is_anagram(a, b))
`,
    },
  },
  {
    id: 'py-fibonacci-n',
    topic: 'Python',
    title: 'Nth Fibonacci Number',
    difficulty: 'Easy',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given n (0-indexed where F(0)=0, F(1)=1), print F(n) using iteration in O(n) time.',
    constraints: '0 <= n <= 70',
    hint: 'Track a, b = 0, 1 and loop n times with a, b = b, a + b.',
    examples: [{ input: '10', output: '55' }],
    testCases: [
      { input: '10\n', expected: '55' },
      { input: '0\n', expected: '0' },
      { input: '20\n', expected: '6765' },
    ],
    starterCode: {
      Python: `import sys

def fib(n):
    # TODO: return F(n)
    return 0

if __name__ == "__main__":
    n = int(sys.stdin.read().strip())
    print(fib(n))
`,
    },
    solutionCode: {
      Python: `import sys

def fib(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a

if __name__ == "__main__":
    n = int(sys.stdin.read().strip())
    print(fib(n))
`,
    },
  },
  {
    id: 'py-fizzbuzz-count',
    topic: 'Python',
    title: 'FizzBuzz Sequence Summary',
    difficulty: 'Easy',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'For 1 to n, print space-separated Fizz (div by 3), Buzz (div by 5), FizzBuzz (div by 15), or the number.',
    constraints: '1 <= n <= 100',
    hint: 'Check i % 15 == 0 before i % 3 == 0 and i % 5 == 0.',
    examples: [{ input: '5', output: '1 2 Fizz 4 Buzz' }],
    testCases: [
      { input: '5\n', expected: '1 2 Fizz 4 Buzz' },
      { input: '15\n', expected: '1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz' },
    ],
    starterCode: {
      Python: `import sys

def fizzbuzz(n):
    # TODO: return list of n strings
    return []

if __name__ == "__main__":
    n = int(sys.stdin.read().strip())
    print(" ".join(fizzbuzz(n)))
`,
    },
    solutionCode: {
      Python: `import sys

def fizzbuzz(n):
    out = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            out.append("FizzBuzz")
        elif i % 3 == 0:
            out.append("Fizz")
        elif i % 5 == 0:
            out.append("Buzz")
        else:
            out.append(str(i))
    return out

if __name__ == "__main__":
    n = int(sys.stdin.read().strip())
    print(" ".join(fizzbuzz(n)))
`,
    },
  },
  {
    id: 'py-missing-number',
    topic: 'Python',
    title: 'Find Missing Number 0..n',
    difficulty: 'Easy',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given n distinct integers taken from 0, 1, ..., n, print the one missing number.',
    constraints: '1 <= n <= 10^5',
    hint: 'Expected sum is n * (n + 1) // 2 minus sum(nums).',
    examples: [{ input: '3 0 1', output: '2' }],
    testCases: [
      { input: '3 0 1\n', expected: '2' },
      { input: '9 6 4 2 3 5 7 0 1\n', expected: '8' },
    ],
    starterCode: {
      Python: `import sys

def missing_number(nums):
    # TODO: return the missing integer in 0..len(nums)
    return 0

if __name__ == "__main__":
    nums = list(map(int, sys.stdin.read().strip().split()))
    print(missing_number(nums))
`,
    },
    solutionCode: {
      Python: `import sys

def missing_number(nums):
    n = len(nums)
    return n * (n + 1) // 2 - sum(nums)

if __name__ == "__main__":
    nums = list(map(int, sys.stdin.read().strip().split()))
    print(missing_number(nums))
`,
    },
  },
  {
    id: 'py-count-vowels-dict',
    topic: 'Python',
    title: 'Vowel Frequency Summary',
    difficulty: 'Easy',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given a string, print counts of a, e, i, o, u (case-insensitive) in the format "a:X e:Y i:Z o:W u:V".',
    constraints: '1 <= len(s) <= 10^4',
    hint: 'Convert s to lowercase and count each vowel in "aeiou".',
    examples: [{ input: 'Education', output: 'a:1 e:1 i:1 o:1 u:1' }],
    testCases: [
      { input: 'Education\n', expected: 'a:1 e:1 i:1 o:1 u:1' },
      { input: 'SkillBridge\n', expected: 'a:0 e:1 i:2 o:0 u:0' },
    ],
    starterCode: {
      Python: `import sys

def vowel_summary(s):
    # TODO: return formatted vowel counts string
    return ""

if __name__ == "__main__":
    s = sys.stdin.read().strip()
    print(vowel_summary(s))
`,
    },
    solutionCode: {
      Python: `import sys

def vowel_summary(s):
    low = s.lower()
    return " ".join(f"{v}:{low.count(v)}" for v in "aeiou")

if __name__ == "__main__":
    s = sys.stdin.read().strip()
    print(vowel_summary(s))
`,
    },
  },
  {
    id: 'py-prime-count',
    topic: 'Python',
    title: 'Count Primes Up To N',
    difficulty: 'Medium',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given an integer n, print how many prime numbers are <= n using the Sieve of Eratosthenes.',
    constraints: '0 <= n <= 10^5',
    hint: 'Maintain a boolean list sieve of size n + 1 and mark multiples starting at i * i.',
    examples: [{ input: '10', output: '4' }],
    testCases: [
      { input: '10\n', expected: '4' },
      { input: '1\n', expected: '0' },
      { input: '100\n', expected: '25' },
    ],
    starterCode: {
      Python: `import sys

def count_primes(n):
    # TODO: return count of primes <= n
    return 0

if __name__ == "__main__":
    n = int(sys.stdin.read().strip())
    print(count_primes(n))
`,
    },
    solutionCode: {
      Python: `import sys

def count_primes(n):
    if n < 2:
        return 0
    is_prime = [True] * (n + 1)
    is_prime[0] = is_prime[1] = False
    p = 2
    while p * p <= n:
        if is_prime[p]:
            for m in range(p * p, n + 1, p):
                is_prime[m] = False
        p += 1
    return sum(is_prime)

if __name__ == "__main__":
    n = int(sys.stdin.read().strip())
    print(count_primes(n))
`,
    },
  },
  {
    id: 'py-rotate-list',
    topic: 'Python',
    title: 'Rotate List Right by K',
    difficulty: 'Easy',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given k on line 1 and space-separated integers on line 2, rotate the list to the right by k steps.',
    constraints: '0 <= k <= 10^5 · 1 <= len(nums) <= 10^4',
    hint: 'Use k %= len(nums) and list slicing nums[-k:] + nums[:-k].',
    examples: [{ input: '2\n1 2 3 4 5', output: '4 5 1 2 3' }],
    testCases: [
      { input: '2\n1 2 3 4 5\n', expected: '4 5 1 2 3' },
      { input: '7\n10 20 30\n', expected: '30 10 20' },
    ],
    starterCode: {
      Python: `import sys

def rotate_right(nums, k):
    # TODO: return rotated list
    return nums

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    k = int(lines[0])
    nums = list(map(int, lines[1].split()))
    print(" ".join(map(str, rotate_right(nums, k))))
`,
    },
    solutionCode: {
      Python: `import sys

def rotate_right(nums, k):
    if not nums:
        return nums
    k %= len(nums)
    return nums[-k:] + nums[:-k] if k else nums

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    k = int(lines[0])
    nums = list(map(int, lines[1].split()))
    print(" ".join(map(str, rotate_right(nums, k))))
`,
    },
  },
  {
    id: 'py-flatten-list',
    topic: 'Python',
    title: 'Flatten Arbitrarily Nested List',
    difficulty: 'Medium',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given a JSON nested list of integers on stdin, print all integers flattened in order separated by spaces.',
    constraints: 'Valid JSON list of ints/nested lists',
    hint: 'Write a recursive helper checking isinstance(item, list).',
    examples: [{ input: '[1, [2, [3, 4]], 5]', output: '1 2 3 4 5' }],
    testCases: [
      { input: '[1, [2, [3, 4]], 5]\n', expected: '1 2 3 4 5' },
      { input: '[[10, 20], [], [30]]\n', expected: '10 20 30' },
    ],
    starterCode: {
      Python: `import sys, json

def flatten(arr):
    # TODO: flatten nested Python list recursively
    return []

if __name__ == "__main__":
    arr = json.loads(sys.stdin.read().strip())
    print(" ".join(map(str, flatten(arr))))
`,
    },
    solutionCode: {
      Python: `import sys, json

def flatten(arr):
    out = []
    for item in arr:
        if isinstance(item, list):
            out.extend(flatten(item))
        else:
            out.append(item)
    return out

if __name__ == "__main__":
    arr = json.loads(sys.stdin.read().strip())
    print(" ".join(map(str, flatten(arr))))
`,
    },
  },
  {
    id: 'py-group-anagrams',
    topic: 'Python',
    title: 'Count Anagram Groups',
    difficulty: 'Medium',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given space-separated lowercase words, count how many distinct anagram groups exist.',
    constraints: '1 <= len(words) <= 10^4',
    hint: 'Group by tuple(sorted(word)) in a set or defaultdict(list).',
    examples: [{ input: 'eat tea tan ate nat bat', output: '3' }],
    testCases: [
      { input: 'eat tea tan ate nat bat\n', expected: '3' },
      { input: 'abc bca cab xyz zyx\n', expected: '2' },
    ],
    starterCode: {
      Python: `import sys

def count_anagram_groups(words):
    # TODO: return number of unique anagram groups
    return 0

if __name__ == "__main__":
    words = sys.stdin.read().strip().split()
    print(count_anagram_groups(words))
`,
    },
    solutionCode: {
      Python: `import sys

def count_anagram_groups(words):
    return len({"".join(sorted(w)) for w in words})

if __name__ == "__main__":
    words = sys.stdin.read().strip().split()
    print(count_anagram_groups(words))
`,
    },
  },
  {
    id: 'py-rle-compress',
    topic: 'Python',
    title: 'Run-Length String Compression',
    difficulty: 'Medium',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Compress a string using run-length encoding where consecutive repeated characters become char+count (even for count 1, e.g. aab -> a2b1).',
    constraints: '1 <= len(s) <= 10^4',
    hint: 'Use itertools.groupby(s) or track current char and count.',
    examples: [{ input: 'aaabbc', output: 'a3b2c1' }],
    testCases: [
      { input: 'aaabbc\n', expected: 'a3b2c1' },
      { input: 'wwwwaaadexxxxxx\n', expected: 'w4a3d1e1x6' },
    ],
    starterCode: {
      Python: `import sys

def compress(s):
    # TODO: return run-length encoded string
    return ""

if __name__ == "__main__":
    s = sys.stdin.read().strip()
    print(compress(s))
`,
    },
    solutionCode: {
      Python: `import sys
from itertools import groupby

def compress(s):
    return "".join(f"{ch}{len(list(grp))}" for ch, grp in groupby(s))

if __name__ == "__main__":
    s = sys.stdin.read().strip()
    print(compress(s))
`,
    },
  },
  {
    id: 'py-matrix-transpose',
    topic: 'Python',
    title: 'Transpose a Matrix',
    difficulty: 'Easy',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given r rows on subsequent lines after "r c", print the transposed c x r matrix row by row.',
    constraints: '1 <= r, c <= 50',
    hint: 'Use zip(*matrix) in Python!',
    examples: [{ input: '2 3\n1 2 3\n4 5 6', output: '1 4\n2 5\n3 6' }],
    testCases: [
      { input: '2 3\n1 2 3\n4 5 6\n', expected: '1 4\n2 5\n3 6' },
      { input: '2 2\n7 8\n9 10\n', expected: '7 9\n8 10' },
    ],
    starterCode: {
      Python: `import sys

def transpose(mat):
    # TODO: return transposed 2D list
    return []

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    r, c = map(int, lines[0].split())
    mat = [list(map(int, lines[i + 1].split())) for i in range(r)]
    for row in transpose(mat):
        print(" ".join(map(str, row)))
`,
    },
    solutionCode: {
      Python: `import sys

def transpose(mat):
    return [list(col) for col in zip(*mat)]

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    r, c = map(int, lines[0].split())
    mat = [list(map(int, lines[i + 1].split())) for i in range(r)]
    for row in transpose(mat):
        print(" ".join(map(str, row)))
`,
    },
  },
  {
    id: 'py-k-largest',
    topic: 'Python',
    title: 'Top K Largest Elements',
    difficulty: 'Medium',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given k on line 1 and integers on line 2, print the k largest integers in descending order.',
    constraints: '1 <= k <= len(nums) <= 10^5',
    hint: 'Use heapq.nlargest(k, nums) or sorted(nums, reverse=True)[:k].',
    examples: [{ input: '3\n4 1 9 7 2 8', output: '9 8 7' }],
    testCases: [
      { input: '3\n4 1 9 7 2 8\n', expected: '9 8 7' },
      { input: '2\n10 5 10 3\n', expected: '10 10' },
    ],
    starterCode: {
      Python: `import sys, heapq

def top_k(nums, k):
    # TODO: return k largest elements in descending order
    return []

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    k = int(lines[0])
    nums = list(map(int, lines[1].split()))
    print(" ".join(map(str, top_k(nums, k))))
`,
    },
    solutionCode: {
      Python: `import sys, heapq

def top_k(nums, k):
    return heapq.nlargest(k, nums)

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    k = int(lines[0])
    nums = list(map(int, lines[1].split()))
    print(" ".join(map(str, top_k(nums, k))))
`,
    },
  },
  {
    id: 'py-two-list-intersection',
    topic: 'Python',
    title: 'Sorted Common Elements',
    difficulty: 'Easy',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given two lines of space-separated integers, print sorted unique elements present in both lists (or NONE if empty).',
    constraints: '1 <= len(a), len(b) <= 10^4',
    hint: 'Use sorted(set(a) & set(b)).',
    examples: [{ input: '1 2 2 3 4\n2 4 4 6', output: '2 4' }],
    testCases: [
      { input: '1 2 2 3 4\n2 4 4 6\n', expected: '2 4' },
      { input: '1 3 5\n2 4 6\n', expected: 'NONE' },
    ],
    starterCode: {
      Python: `import sys

def common_elements(a, b):
    # TODO: return sorted common unique elements
    return []

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    a = list(map(int, lines[0].split()))
    b = list(map(int, lines[1].split()))
    res = common_elements(a, b)
    print(" ".join(map(str, res)) if res else "NONE")
`,
    },
    solutionCode: {
      Python: `import sys

def common_elements(a, b):
    return sorted(set(a) & set(b))

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    a = list(map(int, lines[0].split()))
    b = list(map(int, lines[1].split()))
    res = common_elements(a, b)
    print(" ".join(map(str, res)) if res else "NONE")
`,
    },
  },
  {
    id: 'py-title-case',
    topic: 'Python',
    title: 'Smart Title Case Formatter',
    difficulty: 'Easy',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Capitalize the first letter of every word while keeping small connector words ("of", "and", "the", "in") lowercase unless they are the first word.',
    constraints: '1 <= words <= 100',
    hint: 'Enumerate words after splitting; lowercase connectors when i > 0.',
    examples: [{ input: 'the lord of the rings', output: 'The Lord of the Rings' }],
    testCases: [
      { input: 'the lord of the rings\n', expected: 'The Lord of the Rings' },
      { input: 'algorithms and data structures in python\n', expected: 'Algorithms and Data Structures in Python' },
    ],
    starterCode: {
      Python: `import sys

def smart_title(sentence):
    # TODO: format sentence using smart title case
    return ""

if __name__ == "__main__":
    s = sys.stdin.read().strip()
    print(smart_title(s))
`,
    },
    solutionCode: {
      Python: `import sys

def smart_title(sentence):
    minor = {"of", "and", "the", "in"}
    words = sentence.split()
    res = []
    for i, w in enumerate(words):
        lw = w.lower()
        if i > 0 and lw in minor:
            res.append(lw)
        else:
            res.append(lw.capitalize())
    return " ".join(res)

if __name__ == "__main__":
    s = sys.stdin.read().strip()
    print(smart_title(s))
`,
    },
  },
  {
    id: 'py-armstrong-check',
    topic: 'Python',
    title: 'Armstrong Number Verification',
    difficulty: 'Easy',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given integer n, print True if n equals the sum of its digits each raised to the power of the number of digits.',
    constraints: '0 <= n <= 10^9',
    hint: 's = str(n); k = len(s); sum(int(d)**k for d in s) == n.',
    examples: [{ input: '153', output: 'True' }],
    testCases: [
      { input: '153\n', expected: 'True' },
      { input: '9474\n', expected: 'True' },
      { input: '123\n', expected: 'False' },
    ],
    starterCode: {
      Python: `import sys

def is_armstrong(n):
    # TODO: return True if Armstrong number
    return False

if __name__ == "__main__":
    n = int(sys.stdin.read().strip())
    print(is_armstrong(n))
`,
    },
    solutionCode: {
      Python: `import sys

def is_armstrong(n):
    s = str(n)
    k = len(s)
    return sum(int(d) ** k for d in s) == n

if __name__ == "__main__":
    n = int(sys.stdin.read().strip())
    print(is_armstrong(n))
`,
    },
  },
  {
    id: 'py-second-lowest-score',
    topic: 'Python',
    title: 'Second Lowest Student Score',
    difficulty: 'Medium',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given n lines of "name score", print the alphabetically sorted names of students having the second lowest distinct score (space-separated).',
    constraints: 'At least 2 distinct scores exist.',
    hint: 'Find sorted({score for _, score in students})[1].',
    examples: [{ input: '4\nHarry 37\nBerry 37\nTina 39\nAkriti 41', output: 'Tina' }],
    testCases: [
      { input: '4\nHarry 37\nBerry 37\nTina 39\nAkriti 41\n', expected: 'Tina' },
      { input: '4\nZoe 10\nBob 20\nAmy 20\nMax 30\n', expected: 'Amy Bob' },
    ],
    starterCode: {
      Python: `import sys

def second_lowest(records):
    # TODO: return sorted names with the second lowest distinct score
    return []

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    records = []
    for i in range(1, n + 1):
        name, sc = lines[i].split()
        records.append((name, float(sc)))
    print(" ".join(second_lowest(records)))
`,
    },
    solutionCode: {
      Python: `import sys

def second_lowest(records):
    scores = sorted({sc for _, sc in records})
    target = scores[1]
    return sorted(name for name, sc in records if sc == target)

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    records = []
    for i in range(1, n + 1):
        name, sc = lines[i].split()
        records.append((name, float(sc)))
    print(" ".join(second_lowest(records)))
`,
    },
  },
  {
    id: 'py-spiral-sum',
    topic: 'Python',
    title: 'Diagonal Sums of Square Matrix',
    difficulty: 'Easy',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given an n x n matrix, compute the sum of primary and secondary diagonals (do not double-count the center element if n is odd).',
    constraints: '1 <= n <= 100',
    hint: 'Add mat[i][i] + mat[i][n-1-i], and subtract mat[n//2][n//2] when n is odd.',
    examples: [{ input: '3\n1 2 3\n4 5 6\n7 8 9', output: '25' }],
    testCases: [
      { input: '3\n1 2 3\n4 5 6\n7 8 9\n', expected: '25' },
      { input: '2\n1 2\n3 4\n', expected: '10' },
    ],
    starterCode: {
      Python: `import sys

def diagonal_sum(mat):
    # TODO: return unique sum of both diagonals
    return 0

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    mat = [list(map(int, lines[i + 1].split())) for i in range(n)]
    print(diagonal_sum(mat))
`,
    },
    solutionCode: {
      Python: `import sys

def diagonal_sum(mat):
    n = len(mat)
    total = sum(mat[i][i] + mat[i][n - 1 - i] for i in range(n))
    if n % 2 == 1:
        total -= mat[n // 2][n // 2]
    return total

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    mat = [list(map(int, lines[i + 1].split())) for i in range(n)]
    print(diagonal_sum(mat))
`,
    },
  },
  {
    id: 'py-balanced-delimiters',
    topic: 'Python',
    title: 'Min Swaps / Unmatched Brackets Count',
    difficulty: 'Medium',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given a string of "(" and ")", find the minimum number of parentheses additions required to make the string valid.',
    constraints: '1 <= len(s) <= 10^4',
    hint: 'Track open balance; whenever balance would drop below 0, increment needed_open.',
    examples: [{ input: '()))((', output: '4' }],
    testCases: [
      { input: '()))((\n', expected: '4' },
      { input: '(((\n', expected: '3' },
      { input: '(())\n', expected: '0' },
    ],
    starterCode: {
      Python: `import sys

def min_add_to_make_valid(s):
    # TODO: return minimum additions required
    return 0

if __name__ == "__main__":
    print(min_add_to_make_valid(sys.stdin.read().strip()))
`,
    },
    solutionCode: {
      Python: `import sys

def min_add_to_make_valid(s):
    need_open = 0
    balance = 0
    for ch in s:
        if ch == '(':
            balance += 1
        elif ch == ')':
            if balance > 0:
                balance -= 1
            else:
                need_open += 1
    return need_open + balance

if __name__ == "__main__":
    print(min_add_to_make_valid(sys.stdin.read().strip()))
`,
    },
  },
  {
    id: 'py-roman-to-int',
    topic: 'Python',
    title: 'Roman Numeral to Integer',
    difficulty: 'Medium',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Convert a valid uppercase Roman numeral string (I, V, X, L, C, D, M) to its integer value.',
    constraints: '1 <= result <= 3999',
    hint: 'If value[s[i]] < value[s[i+1]], subtract it; otherwise add it.',
    examples: [{ input: 'MCMXCIV', output: '1994' }],
    testCases: [
      { input: 'MCMXCIV\n', expected: '1994' },
      { input: 'LVIII\n', expected: '58' },
      { input: 'IX\n', expected: '9' },
    ],
    starterCode: {
      Python: `import sys

def roman_to_int(s):
    # TODO: convert Roman numeral s to integer
    return 0

if __name__ == "__main__":
    print(roman_to_int(sys.stdin.read().strip()))
`,
    },
    solutionCode: {
      Python: `import sys

def roman_to_int(s):
    val = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000}
    total = 0
    for i, ch in enumerate(s):
        if i + 1 < len(s) and val[ch] < val[s[i + 1]]:
            total -= val[ch]
        else:
            total += val[ch]
    return total

if __name__ == "__main__":
    print(roman_to_int(sys.stdin.read().strip()))
`,
    },
  },
  {
    id: 'py-caesar-cipher',
    topic: 'Python',
    title: 'Caesar Cipher Encryption',
    difficulty: 'Easy',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given shift k on line 1 and text on line 2, shift alphabetical letters by k (preserving case) while leaving non-letters unchanged.',
    constraints: '0 <= k <= 100',
    hint: 'Compute base = ord("A") if ch.isupper() else ord("a") and shift modulo 26.',
    examples: [{ input: '3\nHello, Python!', output: 'Khoor, Sbwkrq!' }],
    testCases: [
      { input: '3\nHello, Python!\n', expected: 'Khoor, Sbwkrq!' },
      { input: '26\nStay Sharp 101\n', expected: 'Stay Sharp 101' },
    ],
    starterCode: {
      Python: `import sys

def caesar(text, k):
    # TODO: encrypt letters with shift k
    return text

if __name__ == "__main__":
    lines = sys.stdin.read().splitlines()
    k = int(lines[0])
    text = lines[1] if len(lines) > 1 else ""
    print(caesar(text, k))
`,
    },
    solutionCode: {
      Python: `import sys

def caesar(text, k):
    out = []
    for ch in text:
        if ch.isalpha():
            base = ord('A') if ch.isupper() else ord('a')
            out.append(chr(base + (ord(ch) - base + k) % 26))
        else:
            out.append(ch)
    return "".join(out)

if __name__ == "__main__":
    lines = sys.stdin.read().splitlines()
    k = int(lines[0])
    text = lines[1] if len(lines) > 1 else ""
    print(caesar(text, k))
`,
    },
  },
  {
    id: 'py-longest-consecutive',
    topic: 'Python',
    title: 'Longest Consecutive Sequence',
    difficulty: 'Hard',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given an unsorted list of integers, find the length of the longest sequence of consecutive integers in O(n) average time.',
    constraints: '0 <= len(nums) <= 10^5',
    hint: 'Put nums in a set and only count upward from numbers where (x - 1) not in s.',
    examples: [{ input: '100 4 200 1 3 2', output: '4' }],
    testCases: [
      { input: '100 4 200 1 3 2\n', expected: '4' },
      { input: '0 3 7 2 5 8 4 6 0 1\n', expected: '9' },
    ],
    starterCode: {
      Python: `import sys

def longest_consecutive(nums):
    # TODO: return length of longest consecutive integer run
    return 0

if __name__ == "__main__":
    nums = list(map(int, sys.stdin.read().strip().split()))
    print(longest_consecutive(nums))
`,
    },
    solutionCode: {
      Python: `import sys

def longest_consecutive(nums):
    s = set(nums)
    best = 0
    for x in s:
        if x - 1 not in s:
            cur = 1
            while x + cur in s:
                cur += 1
            if cur > best:
                best = cur
    return best

if __name__ == "__main__":
    nums = list(map(int, sys.stdin.read().strip().split()))
    print(longest_consecutive(nums))
`,
    },
  },
  {
    id: 'py-subarray-sum-k',
    topic: 'Python',
    title: 'Subarrays Summing to K',
    difficulty: 'Hard',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given target k on line 1 and integers (possibly negative) on line 2, count total contiguous subarrays whose sum equals k.',
    constraints: '1 <= len(nums) <= 10^4',
    hint: 'Track prefix_sum -> frequency in a dictionary starting with {0: 1}.',
    examples: [{ input: '2\n1 1 1', output: '2' }],
    testCases: [
      { input: '2\n1 1 1\n', expected: '2' },
      { input: '3\n1 2 3 -3 1 2\n', expected: '6' },
    ],
    starterCode: {
      Python: `import sys
from collections import defaultdict

def count_subarrays(nums, k):
    # TODO: count subarrays with sum == k in O(n)
    return 0

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    k = int(lines[0])
    nums = list(map(int, lines[1].split()))
    print(count_subarrays(nums, k))
`,
    },
    solutionCode: {
      Python: `import sys
from collections import defaultdict

def count_subarrays(nums, k):
    counts = defaultdict(int)
    counts[0] = 1
    pref = 0
    ans = 0
    for x in nums:
        pref += x
        ans += counts[pref - k]
        counts[pref] += 1
    return ans

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    k = int(lines[0])
    nums = list(map(int, lines[1].split()))
    print(count_subarrays(nums, k))
`,
    },
  },
  {
    id: 'py-pascals-row',
    topic: 'Python',
    title: "Pascal's Triangle Row N",
    difficulty: 'Easy',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: "Given 0-indexed row index n, print the nth row of Pascal's triangle space-separated.",
    constraints: '0 <= n <= 25',
    hint: 'Iteratively build row = [1] + [row[i]+row[i+1] for i in range(len(row)-1)] + [1].',
    examples: [{ input: '4', output: '1 4 6 4 1' }],
    testCases: [
      { input: '4\n', expected: '1 4 6 4 1' },
      { input: '0\n', expected: '1' },
      { input: '5\n', expected: '1 5 10 10 5 1' },
    ],
    starterCode: {
      Python: `import sys

def pascal_row(n):
    # TODO: return list of ints in nth row of Pascal's triangle
    return [1]

if __name__ == "__main__":
    n = int(sys.stdin.read().strip())
    print(" ".join(map(str, pascal_row(n))))
`,
    },
    solutionCode: {
      Python: `import sys

def pascal_row(n):
    row = [1]
    for _ in range(n):
        row = [1] + [row[i] + row[i + 1] for i in range(len(row) - 1)] + [1]
    return row

if __name__ == "__main__":
    n = int(sys.stdin.read().strip())
    print(" ".join(map(str, pascal_row(n))))
`,
    },
  },
  {
    id: 'py-gcd-lcm',
    topic: 'Python',
    title: 'GCD & LCM Pair',
    difficulty: 'Easy',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given two positive integers a and b, print their Greatest Common Divisor and Least Common Multiple separated by a space.',
    constraints: '1 <= a, b <= 10^9',
    hint: 'Compute gcd with math.gcd(a, b) and lcm = (a * b) // g.',
    examples: [{ input: '12 18', output: '6 36' }],
    testCases: [
      { input: '12 18\n', expected: '6 36' },
      { input: '7 13\n', expected: '1 91' },
    ],
    starterCode: {
      Python: `import sys, math

def gcd_lcm(a, b):
    # TODO: return (gcd, lcm)
    return 1, a * b

if __name__ == "__main__":
    a, b = map(int, sys.stdin.read().strip().split())
    g, l = gcd_lcm(a, b)
    print(f"{g} {l}")
`,
    },
    solutionCode: {
      Python: `import sys, math

def gcd_lcm(a, b):
    g = math.gcd(a, b)
    return g, (a * b) // g

if __name__ == "__main__":
    a, b = map(int, sys.stdin.read().strip().split())
    g, l = gcd_lcm(a, b)
    print(f"{g} {l}")
`,
    },
  },
  {
    id: 'py-merge-intervals',
    topic: 'Python',
    title: 'Merge Overlapping Intervals',
    difficulty: 'Medium',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given n lines of [start end] intervals, merge all overlapping intervals and print each merged interval as "start-end" separated by spaces.',
    constraints: '1 <= n <= 10^4',
    hint: 'Sort intervals by start time and merge if cur_start <= prev_end.',
    examples: [{ input: '4\n1 3\n2 6\n8 10\n15 18', output: '1-6 8-10 15-18' }],
    testCases: [
      { input: '4\n1 3\n2 6\n8 10\n15 18\n', expected: '1-6 8-10 15-18' },
      { input: '2\n1 4\n4 5\n', expected: '1-5' },
    ],
    starterCode: {
      Python: `import sys

def merge_intervals(intervals):
    # TODO: sort & merge overlapping [start, end] pairs
    return []

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    intervals = [list(map(int, lines[i + 1].split())) for i in range(n)]
    merged = merge_intervals(intervals)
    print(" ".join(f"{s}-{e}" for s, e in merged))
`,
    },
    solutionCode: {
      Python: `import sys

def merge_intervals(intervals):
    intervals.sort()
    merged = [intervals[0][:]]
    for s, e in intervals[1:]:
        if s <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], e)
        else:
            merged.append([s, e])
    return merged

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    intervals = [list(map(int, lines[i + 1].split())) for i in range(n)]
    merged = merge_intervals(intervals)
    print(" ".join(f"{s}-{e}" for s, e in merged))
`,
    },
  },
  {
    id: 'py-word-pattern',
    topic: 'Python',
    title: 'Word Pattern Bijection',
    difficulty: 'Medium',
    languages: ['Python'],
    defaultLanguage: 'Python',
    description: 'Given pattern on line 1 and space-separated words on line 2, print True if there is a one-to-one bijection between characters and words.',
    constraints: '1 <= len(pattern) <= 10^3',
    hint: 'Check len(p) == len(w) and len(set(zip(p, w))) == len(set(p)) == len(set(w)).',
    examples: [{ input: 'abba\ndog cat cat dog', output: 'True' }],
    testCases: [
      { input: 'abba\ndog cat cat dog\n', expected: 'True' },
      { input: 'abba\ndog cat cat fish\n', expected: 'False' },
      { input: 'abba\ndog dog dog dog\n', expected: 'False' },
    ],
    starterCode: {
      Python: `import sys

def matches_pattern(pattern, words):
    # TODO: check bijection between pattern chars and words
    return False

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    print(matches_pattern(lines[0].strip(), lines[1].split()))
`,
    },
    solutionCode: {
      Python: `import sys

def matches_pattern(pattern, words):
    if len(pattern) != len(words):
        return False
    return len(set(zip(pattern, words))) == len(set(pattern)) == len(set(words))

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    print(matches_pattern(lines[0].strip(), lines[1].split()))
`,
    },
  },
];
