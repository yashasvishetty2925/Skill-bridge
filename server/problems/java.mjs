export const JAVA_PROBLEMS = [
  {
    id: 'java-second-largest',
    topic: 'Java',
    title: 'Second Largest Element',
    difficulty: 'Easy',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description:
      'Given n integers, find and print the second largest distinct integer in a single pass. If there is no second distinct element, print -1.',
    constraints: '1 <= n <= 10^5',
    hint: 'Track two variables: first and second, updating carefully when duplicates appear.',
    examples: [
      { input: '5\n12 35 1 10 34', output: '34' },
      { input: '3\n7 7 7', output: '-1' },
    ],
    testCases: [
      { input: '5\n12 35 1 10 34\n', expected: '34' },
      { input: '3\n7 7 7\n', expected: '-1' },
      { input: '4\n-5 -2 -9 -2\n', expected: '-5' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static int secondLargest(int[] nums) {
        // TODO: return the second largest distinct element or -1
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(secondLargest(nums));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static int secondLargest(int[] nums) {
        int first = Integer.MIN_VALUE;
        int second = Integer.MIN_VALUE;
        boolean hasSecond = false;
        for (int x : nums) {
            if (x > first) {
                if (first != Integer.MIN_VALUE) {
                    second = first;
                    hasSecond = true;
                }
                first = x;
            } else if (x < first && (!hasSecond || x > second)) {
                second = x;
                hasSecond = true;
            }
        }
        return hasSecond ? second : -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(secondLargest(nums));
    }
}
`,
    },
  },
  {
    id: 'java-first-unique',
    topic: 'Java',
    title: 'First Unique Character Index',
    difficulty: 'Easy',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description:
      'Given a lowercase string s, find the 0-based index of the first non-repeating character. If none exists, print -1.',
    constraints: '1 <= s.length() <= 10^5',
    hint: 'Count frequencies in an int[26] array or HashMap, then scan s left-to-right.',
    examples: [
      { input: 'skillbridge', output: '0' },
      { input: 'aabb', output: '-1' },
    ],
    testCases: [
      { input: 'skillbridge\n', expected: '0' },
      { input: 'aabb\n', expected: '-1' },
      { input: 'lovejava\n', expected: '0' },
      { input: 'swiss\n', expected: '1' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static int firstUniqChar(String s) {
        // TODO: return index of first non-repeating char, or -1
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNext() ? sc.next() : "";
        System.out.println(firstUniqChar(s));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static int firstUniqChar(String s) {
        int[] freq = new int[26];
        for (char c : s.toCharArray()) freq[c - 'a']++;
        for (int i = 0; i < s.length(); i++) {
            if (freq[s.charAt(i) - 'a'] == 1) return i;
        }
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNext() ? sc.next() : "";
        System.out.println(firstUniqChar(s));
    }
}
`,
    },
  },
  {
    id: 'java-reverse-words',
    topic: 'Java',
    title: 'Reverse Words in a Sentence',
    difficulty: 'Medium',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description:
      'Given a sentence line, reverse the order of its words (separated by single spaces, trimming leading/trailing spaces) using StringBuilder.',
    constraints: '1 <= line.length() <= 10^4',
    hint: 'Split on "\\s+", loop backwards, and join with StringBuilder.',
    examples: [{ input: 'java makes oop clear', output: 'clear oop makes java' }],
    testCases: [
      { input: 'java makes oop clear\n', expected: 'clear oop makes java' },
      { input: '  hello   world  \n', expected: 'world hello' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static String reverseWords(String line) {
        // TODO: reverse word order and join with single spaces
        return "";
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(reverseWords(line));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static String reverseWords(String line) {
        String[] parts = line.trim().split("\\\\s+");
        StringBuilder sb = new StringBuilder();
        for (int i = parts.length - 1; i >= 0; i--) {
            sb.append(parts[i]);
            if (i > 0) sb.append(" ");
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(reverseWords(line));
    }
}
`,
    },
  },
  {
    id: 'java-anagram-groups',
    topic: 'Java',
    title: 'Count Distinct Anagram Groups',
    difficulty: 'Medium',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given n followed by n lowercase words, print how many distinct anagram groups they form using a HashSet.',
    constraints: '1 <= n <= 10^4',
    hint: 'Sort characters of each word to form a canonical key and add it to Set<String>.',
    examples: [{ input: '6\neat tea tan ate nat bat', output: '3' }],
    testCases: [
      { input: '6\neat tea tan ate nat bat\n', expected: '3' },
      { input: '3\nab ba c\n', expected: '2' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static int countAnagramGroups(String[] words) {
        // TODO: return number of unique sorted character keys
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = sc.next();
        System.out.println(countAnagramGroups(words));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static int countAnagramGroups(String[] words) {
        Set<String> groups = new HashSet<>();
        for (String w : words) {
            char[] ch = w.toCharArray();
            Arrays.sort(ch);
            groups.add(new String(ch));
        }
        return groups.size();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = sc.next();
        System.out.println(countAnagramGroups(words));
    }
}
`,
    },
  },
  {
    id: 'java-rotate-array',
    topic: 'Java',
    title: 'Rotate Array Right by K',
    difficulty: 'Easy',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given n, k, and n integers, rotate the array to the right by k positions and print space-separated values.',
    constraints: '1 <= n <= 10^4 · 0 <= k <= 10^6',
    hint: 'k %= n; reverse(0, n-1); reverse(0, k-1); reverse(k, n-1);',
    examples: [{ input: '5 2\n1 2 3 4 5', output: '4 5 1 2 3' }],
    testCases: [
      { input: '5 2\n1 2 3 4 5\n', expected: '4 5 1 2 3' },
      { input: '3 4\n10 20 30\n', expected: '30 10 20' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static void rotate(int[] nums, int k) {
        // TODO: rotate nums right by k steps in-place
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        rotate(nums, k);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(" ");
            sb.append(nums[i]);
        }
        System.out.println(sb);
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    private static void rev(int[] a, int l, int r) {
        while (l < r) {
            int t = a[l]; a[l] = a[r]; a[r] = t;
            l++; r--;
        }
    }

    public static void rotate(int[] nums, int k) {
        k %= nums.length;
        if (k == 0) return;
        rev(nums, 0, nums.length - 1);
        rev(nums, 0, k - 1);
        rev(nums, k, nums.length - 1);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        rotate(nums, k);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(" ");
            sb.append(nums[i]);
        }
        System.out.println(sb);
    }
}
`,
    },
  },
  {
    id: 'java-majority-element',
    topic: 'Java',
    title: 'Majority Element (Boyer-Moore)',
    difficulty: 'Easy',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given n integers where one element appears strictly more than n/2 times, find and print it in O(1) extra space.',
    constraints: '1 <= n <= 10^5',
    hint: 'Use Boyer-Moore voting: track candidate and count.',
    examples: [{ input: '7\n2 2 1 1 1 2 2', output: '2' }],
    testCases: [
      { input: '7\n2 2 1 1 1 2 2\n', expected: '2' },
      { input: '3\n3 2 3\n', expected: '3' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static int majorityElement(int[] nums) {
        // TODO: implement Boyer-Moore majority vote
        return nums[0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(majorityElement(nums));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static int majorityElement(int[] nums) {
        int cand = 0, cnt = 0;
        for (int x : nums) {
            if (cnt == 0) cand = x;
            cnt += (x == cand) ? 1 : -1;
        }
        return cand;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(majorityElement(nums));
    }
}
`,
    },
  },
  {
    id: 'java-balanced-stack',
    topic: 'Java',
    title: 'Evaluate Reverse Polish Notation',
    difficulty: 'Medium',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given n tokens representing a postfix expression (+, -, *, / with integer division truncating toward zero), evaluate and print the integer result.',
    constraints: '1 <= n <= 10^4',
    hint: 'Use ArrayDeque<Integer>; pop b then a so subtraction/division order is a op b.',
    examples: [{ input: '5\n2 1 + 3 *', output: '9' }],
    testCases: [
      { input: '5\n2 1 + 3 *\n', expected: '9' },
      { input: '5\n4 13 5 / +\n', expected: '6' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static int evalRPN(String[] tokens) {
        // TODO: evaluate postfix expression using ArrayDeque<Integer>
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] tokens = new String[n];
        for (int i = 0; i < n; i++) tokens[i] = sc.next();
        System.out.println(evalRPN(tokens));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static int evalRPN(String[] tokens) {
        Deque<Integer> st = new ArrayDeque<>();
        for (String t : tokens) {
            if (t.equals("+")) st.push(st.pop() + st.pop());
            else if (t.equals("*")) st.push(st.pop() * st.pop());
            else if (t.equals("-")) { int b = st.pop(); st.push(st.pop() - b); }
            else if (t.equals("/")) { int b = st.pop(); st.push(st.pop() / b); }
            else st.push(Integer.parseInt(t));
        }
        return st.pop();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] tokens = new String[n];
        for (int i = 0; i < n; i++) tokens[i] = sc.next();
        System.out.println(evalRPN(tokens));
    }
}
`,
    },
  },
  {
    id: 'java-hashmap-freq-sort',
    topic: 'Java',
    title: 'Top K Frequent Words',
    difficulty: 'Medium',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given n, k, and n words, print the k most frequent words separated by spaces (higher frequency first; ties broken alphabetically).',
    constraints: '1 <= k <= unique words',
    hint: 'Count with HashMap<String, Integer>, then sort keys with custom Comparator.',
    examples: [{ input: '6 2\ni love java i love coding', output: 'i love' }],
    testCases: [
      { input: '6 2\ni love java i love coding\n', expected: 'i love' },
      { input: '4 2\nbeta alpha beta alpha\n', expected: 'alpha beta' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static List<String> topKWords(String[] words, int k) {
        // TODO: return top k words by frequency desc then lexicographical asc
        return Collections.emptyList();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = sc.next();
        System.out.println(String.join(" ", topKWords(words, k)));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static List<String> topKWords(String[] words, int k) {
        Map<String, Integer> freq = new HashMap<>();
        for (String w : words) freq.put(w, freq.getOrDefault(w, 0) + 1);
        List<String> keys = new ArrayList<>(freq.keySet());
        keys.sort((a, b) -> {
            int cmp = Integer.compare(freq.get(b), freq.get(a));
            return cmp != 0 ? cmp : a.compareTo(b);
        });
        return keys.subList(0, k);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = sc.next();
        System.out.println(String.join(" ", topKWords(words, k)));
    }
}
`,
    },
  },
  {
    id: 'java-comparator-students',
    topic: 'Java',
    title: 'Sort Custom Student Records',
    difficulty: 'Easy',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Read n students (name, gpa*100 integer). Sort descending by GPA, then ascending by name, and print sorted names space-separated.',
    constraints: '1 <= n <= 1000',
    hint: 'Create a static class Student or sort List using Comparator.',
    examples: [{ input: '3\nRiya 385\nAman 385\nZaid 395', output: 'Zaid Aman Riya' }],
    testCases: [
      { input: '3\nRiya 385\nAman 385\nZaid 395\n', expected: 'Zaid Aman Riya' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    static class Student {
        String name;
        int score;
        Student(String name, int score) { this.name = name; this.score = score; }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        List<Student> list = new ArrayList<>();
        for (int i = 0; i < n; i++) list.add(new Student(sc.next(), sc.nextInt()));
        // TODO: sort list by score descending, then name ascending

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < list.size(); i++) {
            if (i > 0) sb.append(" ");
            sb.append(list.get(i).name);
        }
        System.out.println(sb);
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    static class Student {
        String name;
        int score;
        Student(String name, int score) { this.name = name; this.score = score; }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        List<Student> list = new ArrayList<>();
        for (int i = 0; i < n; i++) list.add(new Student(sc.next(), sc.nextInt()));
        list.sort((a, b) -> {
            int c = Integer.compare(b.score, a.score);
            return c != 0 ? c : a.name.compareTo(b.name);
        });
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < list.size(); i++) {
            if (i > 0) sb.append(" ");
            sb.append(list.get(i).name);
        }
        System.out.println(sb);
    }
}
`,
    },
  },
  {
    id: 'java-palindrome-number',
    topic: 'Java',
    title: 'Palindrome Integer Without Strings',
    difficulty: 'Easy',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given integer x, print true if x reads the same backwards as forwards without converting x to a String.',
    constraints: '-2^31 <= x <= 2^31 - 1',
    hint: 'Negative numbers are false; reverse digits using long rev = rev * 10 + x % 10.',
    examples: [{ input: '12321', output: 'true' }],
    testCases: [
      { input: '12321\n', expected: 'true' },
      { input: '-121\n', expected: 'false' },
      { input: '10\n', expected: 'false' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static boolean isPalindrome(int x) {
        // TODO: check numeric palindrome without String conversion
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(isPalindrome(sc.nextInt()));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static boolean isPalindrome(int x) {
        if (x < 0) return false;
        long orig = x, rev = 0;
        while (x > 0) {
            rev = rev * 10 + (x % 10);
            x /= 10;
        }
        return orig == rev;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(isPalindrome(sc.nextInt()));
    }
}
`,
    },
  },
  {
    id: 'java-merge-sorted-lists',
    topic: 'Java',
    title: 'Merge Two Sorted Lists',
    difficulty: 'Easy',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given two sorted integer lists (size n then elements, size m then elements), merge them into one sorted list and print space-separated.',
    constraints: '0 <= n, m <= 10^4',
    hint: 'Use two index pointers i and j building an ArrayList<Integer>.',
    examples: [{ input: '3\n1 2 4\n3\n1 3 4', output: '1 1 2 3 4 4' }],
    testCases: [
      { input: '3\n1 2 4\n3\n1 3 4\n', expected: '1 1 2 3 4 4' },
      { input: '2\n5 10\n2\n1 20\n', expected: '1 5 10 20' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static List<Integer> merge(int[] a, int[] b) {
        // TODO: merge sorted arrays a and b
        return Collections.emptyList();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int m = sc.nextInt();
        int[] b = new int[m];
        for (int i = 0; i < m; i++) b[i] = sc.nextInt();
        List<Integer> res = merge(a, b);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < res.size(); i++) {
            if (i > 0) sb.append(" ");
            sb.append(res.get(i));
        }
        System.out.println(sb);
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static List<Integer> merge(int[] a, int[] b) {
        List<Integer> res = new ArrayList<>(a.length + b.length);
        int i = 0, j = 0;
        while (i < a.length && j < b.length) {
            if (a[i] <= b[j]) res.add(a[i++]);
            else res.add(b[j++]);
        }
        while (i < a.length) res.add(a[i++]);
        while (j < b.length) res.add(b[j++]);
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int m = sc.nextInt();
        int[] b = new int[m];
        for (int i = 0; i < m; i++) b[i] = sc.nextInt();
        List<Integer> res = merge(a, b);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < res.size(); i++) {
            if (i > 0) sb.append(" ");
            sb.append(res.get(i));
        }
        System.out.println(sb);
    }
}
`,
    },
  },
  {
    id: 'java-spiral-matrix-print',
    topic: 'Java',
    title: 'Spiral Traversal of Matrix',
    difficulty: 'Medium',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given r, c, and an r x c integer matrix, print all elements in clockwise spiral order separated by spaces.',
    constraints: '1 <= r, c <= 20',
    hint: 'Maintain top, bottom, left, right boundaries and shrink them after each edge pass.',
    examples: [{ input: '3 3\n1 2 3\n4 5 6\n7 8 9', output: '1 2 3 6 9 8 7 4 5' }],
    testCases: [
      { input: '3 3\n1 2 3\n4 5 6\n7 8 9\n', expected: '1 2 3 6 9 8 7 4 5' },
      { input: '2 4\n1 2 3 4\n5 6 7 8\n', expected: '1 2 3 4 8 7 6 5' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static List<Integer> spiralOrder(int[][] m) {
        // TODO: return elements in clockwise spiral order
        return Collections.emptyList();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] m = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++)
                m[i][j] = sc.nextInt();
        List<Integer> res = spiralOrder(m);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < res.size(); i++) {
            if (i > 0) sb.append(" ");
            sb.append(res.get(i));
        }
        System.out.println(sb);
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static List<Integer> spiralOrder(int[][] m) {
        List<Integer> res = new ArrayList<>();
        int top = 0, bottom = m.length - 1, left = 0, right = m[0].length - 1;
        while (top <= bottom && left <= right) {
            for (int j = left; j <= right; j++) res.add(m[top][j]);
            top++;
            for (int i = top; i <= bottom; i++) res.add(m[i][right]);
            right--;
            if (top <= bottom) {
                for (int j = right; j >= left; j--) res.add(m[bottom][j]);
                bottom--;
            }
            if (left <= right) {
                for (int i = bottom; i >= top; i--) res.add(m[i][left]);
                left++;
            }
        }
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] m = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++)
                m[i][j] = sc.nextInt();
        List<Integer> res = spiralOrder(m);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < res.size(); i++) {
            if (i > 0) sb.append(" ");
            sb.append(res.get(i));
        }
        System.out.println(sb);
    }
}
`,
    },
  },
  {
    id: 'java-stream-even-square-sum',
    topic: 'Java',
    title: 'Java Streams: Even Squares Sum',
    difficulty: 'Easy',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given n integers, filter the even integers, square each, and print the total sum using Java Streams or loops.',
    constraints: '1 <= n <= 1000',
    hint: 'Arrays.stream(nums).filter(x -> x % 2 == 0).map(x -> x * x).sum().',
    examples: [{ input: '5\n1 2 3 4 5', output: '20' }],
    testCases: [
      { input: '5\n1 2 3 4 5\n', expected: '20' },
      { input: '3\n1 3 5\n', expected: '0' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static long sumEvenSquares(int[] nums) {
        // TODO: filter even integers, square them, and return sum
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(sumEvenSquares(nums));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static long sumEvenSquares(int[] nums) {
        return Arrays.stream(nums)
            .filter(x -> x % 2 == 0)
            .mapToLong(x -> (long) x * x)
            .sum();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(sumEvenSquares(nums));
    }
}
`,
    },
  },
  {
    id: 'java-climb-stairs',
    topic: 'Java',
    title: 'Climbing Stairs Ways (DP)',
    difficulty: 'Easy',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'You can climb 1 or 2 steps at a time. Given n steps, print how many distinct ways you can reach the top.',
    constraints: '1 <= n <= 45',
    hint: 'ways[n] = ways[n-1] + ways[n-2] starting from ways[1]=1, ways[2]=2.',
    examples: [{ input: '5', output: '8' }],
    testCases: [
      { input: '5\n', expected: '8' },
      { input: '1\n', expected: '1' },
      { input: '10\n', expected: '89' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static long climbStairs(int n) {
        // TODO: return number of distinct ways to climb n stairs
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(climbStairs(sc.nextInt()));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static long climbStairs(int n) {
        if (n <= 2) return n;
        long a = 1, b = 2;
        for (int i = 3; i <= n; i++) {
            long c = a + b;
            a = b;
            b = c;
        }
        return b;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(climbStairs(sc.nextInt()));
    }
}
`,
    },
  },
  {
    id: 'java-isomorphic-strings',
    topic: 'Java',
    title: 'Isomorphic Strings Check',
    difficulty: 'Medium',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given two words s and t of equal length, print true if characters in s can be one-to-one mapped to characters in t, else false.',
    constraints: '1 <= s.length() <= 10^4',
    hint: 'Track last-seen index+1 for both strings in int[256] arrays.',
    examples: [{ input: 'paper title', output: 'true' }],
    testCases: [
      { input: 'paper title\n', expected: 'true' },
      { input: 'foo bar\n', expected: 'false' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static boolean isIsomorphic(String s, String t) {
        // TODO: verify one-to-one character mapping
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(isIsomorphic(sc.next(), sc.next()));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static boolean isIsomorphic(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] m1 = new int[256], m2 = new int[256];
        for (int i = 0; i < s.length(); i++) {
            char a = s.charAt(i), b = t.charAt(i);
            if (m1[a] != m2[b]) return false;
            m1[a] = i + 1;
            m2[b] = i + 1;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(isIsomorphic(sc.next(), sc.next()));
    }
}
`,
    },
  },
  {
    id: 'java-oop-bank-account',
    topic: 'Java',
    title: 'OOP BankAccount Transaction Ledger',
    difficulty: 'Easy',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Build a BankAccount class starting at balance 0. Process n commands ("DEPOSIT x" adds x; "WITHDRAW x" subtracts x only if balance >= x) and print final balance.',
    constraints: '1 <= n <= 1000',
    hint: 'Encapsulate private int balance with deposit(int) and withdraw(int) methods.',
    examples: [{ input: '4\nDEPOSIT 500\nWITHDRAW 200\nWITHDRAW 400\nDEPOSIT 50', output: '350' }],
    testCases: [
      { input: '4\nDEPOSIT 500\nWITHDRAW 200\nWITHDRAW 400\nDEPOSIT 50\n', expected: '350' },
      { input: '2\nWITHDRAW 100\nDEPOSIT 25\n', expected: '25' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    static class BankAccount {
        private int balance = 0;
        // TODO: implement deposit(int) and withdraw(int)
        public int getBalance() { return balance; }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        BankAccount acc = new BankAccount();
        for (int i = 0; i < n; i++) {
            String op = sc.next();
            int amt = sc.nextInt();
            // TODO: dispatch op on acc
        }
        System.out.println(acc.getBalance());
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    static class BankAccount {
        private int balance = 0;
        public void deposit(int amt) { if (amt > 0) balance += amt; }
        public void withdraw(int amt) { if (amt > 0 && balance >= amt) balance -= amt; }
        public int getBalance() { return balance; }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        BankAccount acc = new BankAccount();
        for (int i = 0; i < n; i++) {
            String op = sc.next();
            int amt = sc.nextInt();
            if ("DEPOSIT".equals(op)) acc.deposit(amt);
            else if ("WITHDRAW".equals(op)) acc.withdraw(amt);
        }
        System.out.println(acc.getBalance());
    }
}
`,
    },
  },
  {
    id: 'java-kth-smallest-matrix',
    topic: 'Java',
    title: 'Search Target in Sorted 2D Matrix',
    difficulty: 'Medium',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given r, c, an r x c matrix where rows and columns are sorted ascending, and target t, print true if t exists in the matrix else false.',
    constraints: '1 <= r, c <= 100',
    hint: 'Start from top-right corner (row=0, col=c-1) and step left or down in O(r + c) time.',
    examples: [{ input: '3 3\n1 4 7\n2 5 8\n3 6 9\n5', output: 'true' }],
    testCases: [
      { input: '3 3\n1 4 7\n2 5 8\n3 6 9\n5\n', expected: 'true' },
      { input: '2 2\n1 3\n2 4\n6\n', expected: 'false' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static boolean searchMatrix(int[][] mat, int target) {
        // TODO: search sorted matrix in O(r + c) time
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++)
                mat[i][j] = sc.nextInt();
        int target = sc.nextInt();
        System.out.println(searchMatrix(mat, target));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static boolean searchMatrix(int[][] mat, int target) {
        int r = 0, c = mat[0].length - 1;
        while (r < mat.length && c >= 0) {
            if (mat[r][c] == target) return true;
            if (mat[r][c] > target) c--;
            else r++;
        }
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++)
                mat[i][j] = sc.nextInt();
        int target = sc.nextInt();
        System.out.println(searchMatrix(mat, target));
    }
}
`,
    },
  },
  {
    id: 'java-min-stack',
    topic: 'Java',
    title: 'MinStack with O(1) getMin()',
    difficulty: 'Medium',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Process n stack operations ("PUSH x", "POP", "MIN"). Print the result of every MIN command separated by spaces.',
    constraints: '1 <= n <= 1000',
    hint: 'Store int[]{value, currentMin} pairs on an ArrayDeque.',
    examples: [{ input: '6\nPUSH 5\nPUSH 2\nMIN\nPUSH 8\nPOP\nMIN', output: '2 2' }],
    testCases: [
      { input: '6\nPUSH 5\nPUSH 2\nMIN\nPUSH 8\nPOP\nMIN\n', expected: '2 2' },
      { input: '5\nPUSH 3\nPUSH 1\nMIN\nPOP\nMIN\n', expected: '1 3' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        List<String> out = new ArrayList<>();
        // TODO: implement PUSH x, POP, and MIN using O(1) min tracking

        System.out.println(String.join(" ", out));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Deque<int[]> st = new ArrayDeque<>();
        List<String> out = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            String op = sc.next();
            if ("PUSH".equals(op)) {
                int x = sc.nextInt();
                int curMin = st.isEmpty() ? x : Math.min(x, st.peek()[1]);
                st.push(new int[]{x, curMin});
            } else if ("POP".equals(op)) {
                if (!st.isEmpty()) st.pop();
            } else if ("MIN".equals(op)) {
                out.add(String.valueOf(st.peek()[1]));
            }
        }
        System.out.println(String.join(" ", out));
    }
}
`,
    },
  },
  {
    id: 'java-gcd-lcm',
    topic: 'Java',
    title: 'GCD of Integer Array',
    difficulty: 'Easy',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given n positive integers, compute and print the Greatest Common Divisor of all n numbers.',
    constraints: '1 <= n <= 1000',
    hint: 'Fold gcd(acc, arr[i]) across the array.',
    examples: [{ input: '4\n24 36 60 48', output: '12' }],
    testCases: [
      { input: '4\n24 36 60 48\n', expected: '12' },
      { input: '3\n7 14 20\n', expected: '1' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static int arrayGcd(int[] nums) {
        // TODO: compute GCD of all numbers in nums
        return 1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(arrayGcd(nums));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    private static int gcd(int a, int b) {
        while (b != 0) { int t = a % b; a = b; b = t; }
        return a;
    }

    public static int arrayGcd(int[] nums) {
        int g = nums[0];
        for (int i = 1; i < nums.length; i++) g = gcd(g, nums[i]);
        return g;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(arrayGcd(nums));
    }
}
`,
    },
  },
  {
    id: 'java-number-of-islands',
    topic: 'Java',
    title: 'Number of Islands (DFS/BFS Grid)',
    difficulty: 'Hard',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given r, c, and r strings of 0s and 1s, count the number of connected islands (4-directional horizontal/vertical 1s).',
    constraints: '1 <= r, c <= 100',
    hint: 'When encountering "1", increment islands and flood-fill connected cells to "0".',
    examples: [{ input: '4 5\n11000\n11000\n00100\n00011', output: '3' }],
    testCases: [
      { input: '4 5\n11000\n11000\n00100\n00011\n', expected: '3' },
      { input: '2 2\n11\n11\n', expected: '1' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static int numIslands(char[][] grid) {
        // TODO: count connected 1-islands
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        char[][] grid = new char[r][c];
        for (int i = 0; i < r; i++) grid[i] = sc.next().toCharArray();
        System.out.println(numIslands(grid));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    private static void dfs(char[][] g, int r, int c) {
        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;
        g[r][c] = '0';
        dfs(g, r + 1, c); dfs(g, r - 1, c);
        dfs(g, r, c + 1); dfs(g, r, c - 1);
    }

    public static int numIslands(char[][] grid) {
        int count = 0;
        for (int i = 0; i < grid.length; i++) {
            for (int j = 0; j < grid[0].length; j++) {
                if (grid[i][j] == '1') {
                    count++;
                    dfs(grid, i, j);
                }
            }
        }
        return count;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        char[][] grid = new char[r][c];
        for (int i = 0; i < r; i++) grid[i] = sc.next().toCharArray();
        System.out.println(numIslands(grid));
    }
}
`,
    },
  },
  {
    id: 'java-edit-distance',
    topic: 'Java',
    title: 'Edit Distance (Levenshtein DP)',
    difficulty: 'Hard',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given two words a and b, print the minimum number of insert, delete, or replace operations to convert a into b.',
    constraints: '1 <= len <= 500',
    hint: '2D DP where dp[i][j] compares a[i-1] == b[j-1] and takes 1 + min(insert, delete, replace).',
    examples: [{ input: 'horse ros', output: '3' }],
    testCases: [
      { input: 'horse ros\n', expected: '3' },
      { input: 'intention execution\n', expected: '5' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static int minDistance(String a, String b) {
        // TODO: compute Levenshtein edit distance
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(minDistance(sc.next(), sc.next()));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static int minDistance(String a, String b) {
        int n = a.length(), m = b.length();
        int[][] dp = new int[n + 1][m + 1];
        for (int i = 0; i <= n; i++) dp[i][0] = i;
        for (int j = 0; j <= m; j++) dp[0][j] = j;
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= m; j++) {
                if (a.charAt(i - 1) == b.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1];
                else dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
            }
        }
        return dp[n][m];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(minDistance(sc.next(), sc.next()));
    }
}
`,
    },
  },
  {
    id: 'java-two-sum-map',
    topic: 'Java',
    title: 'Pair Sum With HashMap',
    difficulty: 'Easy',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given n, target, and n integers, print true if any two distinct elements sum to target, else false.',
    constraints: '2 <= n <= 10^5',
    hint: 'Store seen values in a HashSet<Integer> while scanning.',
    examples: [{ input: '4 9\n2 7 11 15', output: 'true' }],
    testCases: [
      { input: '4 9\n2 7 11 15\n', expected: 'true' },
      { input: '3 10\n1 2 3\n', expected: 'false' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static boolean hasPairSum(int[] nums, int target) {
        // TODO: check if any pair sums to target
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), target = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(hasPairSum(nums, target));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static boolean hasPairSum(int[] nums, int target) {
        Set<Integer> seen = new HashSet<>();
        for (int x : nums) {
            if (seen.contains(target - x)) return true;
            seen.add(x);
        }
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), target = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(hasPairSum(nums, target));
    }
}
`,
    },
  },
  {
    id: 'java-lru-cache',
    topic: 'Java',
    title: 'LinkedHashMap LRU Cache Simulator',
    difficulty: 'Hard',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Simulate an LRU cache of capacity cap over n ops ("PUT k v" or "GET k"). Print all GET results (-1 on miss) space-separated.',
    constraints: '1 <= cap <= 100 · 1 <= n <= 500',
    hint: 'Extend LinkedHashMap<Integer, Integer>(cap, 0.75f, true) overriding removeEldestEntry.',
    examples: [{ input: '2 5\nPUT 1 10\nPUT 2 20\nGET 1\nPUT 3 30\nGET 2', output: '10 -1' }],
    testCases: [
      { input: '2 5\nPUT 1 10\nPUT 2 20\nGET 1\nPUT 3 30\nGET 2\n', expected: '10 -1' },
      { input: '1 4\nPUT 1 5\nPUT 2 6\nGET 1\nGET 2\n', expected: '-1 6' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int cap = sc.nextInt(), n = sc.nextInt();
        List<String> out = new ArrayList<>();
        // TODO: simulate LRU cache using LinkedHashMap with accessOrder=true

        System.out.println(String.join(" ", out));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int cap = sc.nextInt(), n = sc.nextInt();
        LinkedHashMap<Integer, Integer> cache = new LinkedHashMap<Integer, Integer>(cap, 0.75f, true) {
            protected boolean removeEldestEntry(Map.Entry<Integer, Integer> eldest) {
                return size() > cap;
            }
        };
        List<String> out = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            String op = sc.next();
            if ("PUT".equals(op)) {
                cache.put(sc.nextInt(), sc.nextInt());
            } else {
                out.add(String.valueOf(cache.getOrDefault(sc.nextInt(), -1)));
            }
        }
        System.out.println(String.join(" ", out));
    }
}
`,
    },
  },
  {
    id: 'java-longest-common-prefix',
    topic: 'Java',
    title: 'Longest Common Prefix',
    difficulty: 'Easy',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given n strings, print their longest common prefix (or NONE if no common prefix exists).',
    constraints: '1 <= n <= 200',
    hint: 'Sort the array and compare the first and last strings character by character.',
    examples: [{ input: '3\nflower flow flight', output: 'fl' }],
    testCases: [
      { input: '3\nflower flow flight\n', expected: 'fl' },
      { input: '3\ndog racecar car\n', expected: 'NONE' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static String lcp(String[] strs) {
        // TODO: return longest common prefix or "NONE"
        return "NONE";
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] s = new String[n];
        for (int i = 0; i < n; i++) s[i] = sc.next();
        System.out.println(lcp(s));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static String lcp(String[] strs) {
        Arrays.sort(strs);
        String a = strs[0], b = strs[strs.length - 1];
        int i = 0;
        while (i < a.length() && i < b.length() && a.charAt(i) == b.charAt(i)) i++;
        return i == 0 ? "NONE" : a.substring(0, i);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] s = new String[n];
        for (int i = 0; i < n; i++) s[i] = sc.next();
        System.out.println(lcp(s));
    }
}
`,
    },
  },
  {
    id: 'java-missing-number',
    topic: 'Java',
    title: 'Missing Number in Range 0..N',
    difficulty: 'Easy',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given n distinct integers chosen from 0..n, print the missing number.',
    constraints: '1 <= n <= 10^5',
    hint: 'Compute expected sum n*(n+1)/2 minus actual sum.',
    examples: [{ input: '3\n3 0 1', output: '2' }],
    testCases: [
      { input: '3\n3 0 1\n', expected: '2' },
      { input: '4\n0 1 2 3\n', expected: '4' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static int missingNumber(int[] nums) {
        // TODO: find missing integer in 0..nums.length
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(missingNumber(nums));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static int missingNumber(int[] nums) {
        long n = nums.length;
        long expected = n * (n + 1) / 2;
        long sum = 0;
        for (int x : nums) sum += x;
        return (int) (expected - sum);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(missingNumber(nums));
    }
}
`,
    },
  },
  {
    id: 'java-string-compression',
    topic: 'Java',
    title: 'Run-Length StringBuilder Compression',
    difficulty: 'Easy',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Compress a string by replacing consecutive repeated characters with char + count (e.g., aaabbc -> a3b2c1).',
    constraints: '1 <= s.length() <= 10^4',
    hint: 'Walk through s counting runs and append to StringBuilder.',
    examples: [{ input: 'aaabbc', output: 'a3b2c1' }],
    testCases: [
      { input: 'aaabbc\n', expected: 'a3b2c1' },
      { input: 'java\n', expected: 'j1a1v1a1' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static String compress(String s) {
        // TODO: return run-length compressed string using StringBuilder
        return "";
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(compress(sc.next()));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static String compress(String s) {
        StringBuilder sb = new StringBuilder();
        int i = 0;
        while (i < s.length()) {
            char c = s.charAt(i);
            int cnt = 0;
            while (i < s.length() && s.charAt(i) == c) {
                cnt++;
                i++;
            }
            sb.append(c).append(cnt);
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(compress(sc.next()));
    }
}
`,
    },
  },
  {
    id: 'java-priority-queue-merge',
    topic: 'Java',
    title: 'Connect Ropes With Minimum Cost (PriorityQueue)',
    difficulty: 'Medium',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given n rope lengths, repeatedly combine the two shortest ropes (cost = sum of their lengths) until 1 rope remains. Print minimum total cost.',
    constraints: '1 <= n <= 10^4',
    hint: 'Use a min-heap PriorityQueue<Long>, polling the 2 smallest values.',
    examples: [{ input: '4\n4 3 2 6', output: '29' }],
    testCases: [
      { input: '4\n4 3 2 6\n', expected: '29' },
      { input: '3\n1 2 3\n', expected: '9' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static long minCost(long[] ropes) {
        // TODO: compute minimum cost using PriorityQueue min-heap
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] ropes = new long[n];
        for (int i = 0; i < n; i++) ropes[i] = sc.nextLong();
        System.out.println(minCost(ropes));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static long minCost(long[] ropes) {
        PriorityQueue<Long> pq = new PriorityQueue<>();
        for (long r : ropes) pq.offer(r);
        long cost = 0;
        while (pq.size() > 1) {
            long sum = pq.poll() + pq.poll();
            cost += sum;
            pq.offer(sum);
        }
        return cost;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] ropes = new long[n];
        for (int i = 0; i < n; i++) ropes[i] = sc.nextLong();
        System.out.println(minCost(ropes));
    }
}
`,
    },
  },
  {
    id: 'java-valid-sudoku-row-check',
    topic: 'Java',
    title: 'Matrix Duplicate Checker (Row/Col Sets)',
    difficulty: 'Medium',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given an n x n integer matrix containing numbers 1..n, print true if every row and every column contains 1..n without duplicates, else false.',
    constraints: '1 <= n <= 50',
    hint: 'Use HashSet<Integer> per row and per column and check size() == n & valid range.',
    examples: [{ input: '3\n1 2 3\n2 3 1\n3 1 2', output: 'true' }],
    testCases: [
      { input: '3\n1 2 3\n2 3 1\n3 1 2\n', expected: 'true' },
      { input: '3\n1 2 3\n1 2 3\n1 2 3\n', expected: 'false' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static boolean isLatinSquare(int[][] mat) {
        // TODO: check every row and column contains 1..n
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] mat = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                mat[i][j] = sc.nextInt();
        System.out.println(isLatinSquare(mat));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static boolean isLatinSquare(int[][] mat) {
        int n = mat.length;
        for (int i = 0; i < n; i++) {
            Set<Integer> row = new HashSet<>(), col = new HashSet<>();
            for (int j = 0; j < n; j++) {
                int rVal = mat[i][j], cVal = mat[j][i];
                if (rVal < 1 || rVal > n || !row.add(rVal)) return false;
                if (cVal < 1 || cVal > n || !col.add(cVal)) return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] mat = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                mat[i][j] = sc.nextInt();
        System.out.println(isLatinSquare(mat));
    }
}
`,
    },
  },
  {
    id: 'java-coin-ways',
    topic: 'Java',
    title: 'Coin Change Combinations (Order-Independent)',
    difficulty: 'Hard',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given n coin denominations and target amount, count total unique combinations of coins that sum to amount.',
    constraints: '1 <= n <= 20 · 0 <= amount <= 500',
    hint: 'Loop coins in the outer loop and amounts in the inner loop: dp[a] += dp[a - coin].',
    examples: [{ input: '3 5\n1 2 5', output: '4' }],
    testCases: [
      { input: '3 5\n1 2 5\n', expected: '4' },
      { input: '1 3\n2\n', expected: '0' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static long countWays(int amount, int[] coins) {
        // TODO: count unique coin combinations summing to amount
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), amount = sc.nextInt();
        int[] coins = new int[n];
        for (int i = 0; i < n; i++) coins[i] = sc.nextInt();
        System.out.println(countWays(amount, coins));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static long countWays(int amount, int[] coins) {
        long[] dp = new long[amount + 1];
        dp[0] = 1;
        for (int c : coins) {
            for (int a = c; a <= amount; a++) {
                dp[a] += dp[a - c];
            }
        }
        return dp[amount];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), amount = sc.nextInt();
        int[] coins = new int[n];
        for (int i = 0; i < n; i++) coins[i] = sc.nextInt();
        System.out.println(countWays(amount, coins));
    }
}
`,
    },
  },
  {
    id: 'java-peak-element',
    topic: 'Java',
    title: 'Find Peak Element Index (Binary Search)',
    difficulty: 'Medium',
    languages: ['Java'],
    defaultLanguage: 'Java',
    description: 'Given n integers where adjacent values differ, find any peak element index (strictly greater than neighbors; boundaries count as -infinity). Input guarantees a unique peak for these test cases.',
    constraints: '1 <= n <= 10^4',
    hint: 'Compare nums[mid] with nums[mid + 1]: if smaller, move left = mid + 1, else right = mid.',
    examples: [{ input: '4\n1 2 3 1', output: '2' }],
    testCases: [
      { input: '4\n1 2 3 1\n', expected: '2' },
      { input: '5\n1 3 5 4 2\n', expected: '2' },
    ],
    starterCode: {
      Java: `import java.util.*;

public class Solution {
    public static int findPeak(int[] nums) {
        // TODO: binary search for peak index
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(findPeak(nums));
    }
}
`,
    },
    solutionCode: {
      Java: `import java.util.*;

public class Solution {
    public static int findPeak(int[] nums) {
        int l = 0, r = nums.length - 1;
        while (l < r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] < nums[mid + 1]) l = mid + 1;
            else r = mid;
        }
        return l;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(findPeak(nums));
    }
}
`,
    },
  },
];
