import React from 'react';

const SUPPORTED_LANGUAGES = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'csharp', label: 'C#' },
  { value: 'cpp', label: 'C++' },
  { value: 'go', label: 'Go' },
  { value: 'rust', label: 'Rust' },
  { value: 'php', label: 'PHP' },
  { value: 'ruby', label: 'Ruby' },
  { value: 'swift', label: 'Swift' },
  { value: 'kotlin', label: 'Kotlin' },
];

// Comprehensive code samples for all 12 languages
const CODE_SAMPLES = {
  javascript: [
    `function isPalindrome(str) {\n  let reversed = str.split('').reverse().join('');\n  return str === reversed;\n}`,
    `async function fetchUserData(userId) {\n  const response = await fetch('https://api.example.com/users/' + userId);\n  const data = await response.json();\n  return data;\n}`,
    `function findDuplicates(arr) {\n  let duplicates = [];\n  for (let i = 0; i < arr.length; i++) {\n    for (let j = i + 1; j < arr.length; j++) {\n      if (arr[i] === arr[j]) {\n        duplicates.push(arr[i]);\n      }\n    }\n  }\n  return duplicates;\n}`,
    `class Stack {\n  constructor() {\n    this.items = [];\n  }\n  push(item) {\n    this.items.push(item);\n  }\n  pop() {\n    return this.items.pop();\n  }\n}`,
    `function bubbleSort(arr) {\n  for (let i = 0; i < arr.length; i++) {\n    for (let j = 0; j < arr.length - i - 1; j++) {\n      if (arr[j] > arr[j + 1]) {\n        let temp = arr[j];\n        arr[j] = arr[j + 1];\n        arr[j + 1] = temp;\n      }\n    }\n  }\n  return arr;\n}`,
    `const sum = (a, b) => a + b;\nconst multiply = (a, b) => a * b;\nconst calculate = (a, b, operation) => operation(a, b);`,
    `function debounce(func, wait) {\n  let timeout;\n  return function(...args) {\n    clearTimeout(timeout);\n    timeout = setTimeout(() => func.apply(this, args), wait);\n  };\n}`,
    `const user = { name: 'John', age: 30 };\nconst updateAge = () => {\n  user.age = user.age + 1;\n};\nupdateAge();`,
    `function flattenArray(arr) {\n  return arr.reduce((flat, item) => {\n    return flat.concat(Array.isArray(item) ? flattenArray(item) : item);\n  }, []);\n}`,
    `const fetchData = async (url) => {\n  const res = await fetch(url);\n  return res.json();\n};`,
  ],
  python: [
    `def merge_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    return merge(left, right)`,
    `def calculate_fibonacci(n):\n    if n <= 0:\n        return 0\n    if n == 1:\n        return 1\n    return calculate_fibonacci(n-1) + calculate_fibonacci(n-2)`,
    `def validate_email(email):\n    if '@' in email:\n        return True\n    return False`,
    `def binary_search(arr, target):\n    left = 0\n    right = len(arr)\n    while left < right:\n        mid = (left + right) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            left = mid + 1\n        else:\n            right = mid\n    return -1`,
    `def reverse_string(s):\n    return s[::-1]`,
    `class Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n    def greet(self):\n        print(f"Hello, my name is {self.name}")`,
    `def find_max(numbers):\n    max_num = numbers[0]\n    for num in numbers:\n        if num > max_num:\n            max_num = num\n    return max_num`,
    `def count_vowels(text):\n    vowels = 'aeiouAEIOU'\n    count = 0\n    for char in text:\n        if char in vowels:\n            count += 1\n    return count`,
    `def remove_duplicates(lst):\n    seen = set()\n    result = []\n    for item in lst:\n        if item not in seen:\n            seen.add(item)\n            result.append(item)\n    return result`,
    `def factorial(n):\n    if n == 0:\n        return 1\n    return n * factorial(n - 1)`,
  ],
  typescript: [
    `interface User {\n  name: string;\n  age: number;\n}\nfunction greet(user: User): string {\n  return \`Hello, \${user.name}\`;\n}`,
    `type Callback = (value: number) => void;\nfunction processArray(arr: number[], cb: Callback): void {\n  arr.forEach(cb);\n}`,
    `class Calculator {\n  add(a: number, b: number): number {\n    return a + b;\n  }\n}`,
    `enum Status {\n  Active,\n  Inactive,\n  Pending\n}\nconst userStatus: Status = Status.Active;`,
    `function identity<T>(arg: T): T {\n  return arg;\n}`,
    `const numbers: number[] = [1, 2, 3, 4, 5];\nconst doubled = numbers.map(n => n * 2);`,
    `interface Animal {\n  name: string;\n  makeSound(): void;\n}`,
    `async function getData<T>(url: string): Promise<T> {\n  const response = await fetch(url);\n  return response.json();\n}`,
    `type Point = { x: number; y: number };\nconst origin: Point = { x: 0, y: 0 };`,
    `function isString(value: unknown): value is string {\n  return typeof value === 'string';\n}`,
  ],
  java: [
    `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello World");\n    }\n}`,
    `public int findMax(int[] arr) {\n    int max = arr[0];\n    for (int num : arr) {\n        if (num > max) {\n            max = num;\n        }\n    }\n    return max;\n}`,
    `public class Person {\n    private String name;\n    public Person(String name) {\n        this.name = name;\n    }\n    public String getName() {\n        return name;\n    }\n}`,
    `public boolean isPrime(int n) {\n    if (n <= 1) return false;\n    for (int i = 2; i < n; i++) {\n        if (n % i == 0) return false;\n    }\n    return true;\n}`,
    `public String reverseString(String str) {\n    return new StringBuilder(str).reverse().toString();\n}`,
    `public int factorial(int n) {\n    if (n == 0) return 1;\n    return n * factorial(n - 1);\n}`,
    `public List<Integer> filterEven(List<Integer> numbers) {\n    return numbers.stream()\n        .filter(n -> n % 2 == 0)\n        .collect(Collectors.toList());\n}`,
    `public interface Shape {\n    double getArea();\n}`,
    `public class Circle implements Shape {\n    private double radius;\n    public double getArea() {\n        return Math.PI * radius * radius;\n    }\n}`,
    `public void bubbleSort(int[] arr) {\n    for (int i = 0; i < arr.length; i++) {\n        for (int j = 0; j < arr.length - i - 1; j++) {\n            if (arr[j] > arr[j + 1]) {\n                int temp = arr[j];\n                arr[j] = arr[j + 1];\n                arr[j + 1] = temp;\n            }\n        }\n    }\n}`,
  ],
  csharp:[
    `public class Person {\n    public string Name { get; set; }\n    public int Age { get; set; }\n}`,
    `public int Sum(int a, int b) {\n    return a + b;\n}`,
    `public bool IsPalindrome(string str) {\n    char[] arr = str.ToCharArray();\n    Array.Reverse(arr);\n    return str == new string(arr);\n}`,
    `public List<int> GetEvenNumbers(List<int> numbers) {\n    return numbers.Where(n => n % 2 == 0).ToList();\n}`,
    `public async Task<string> FetchDataAsync(string url) {\n    using HttpClient client = new HttpClient();\n    return await client.GetStringAsync(url);\n}`,
    `public class Animal {\n    public virtual void MakeSound() {\n        Console.WriteLine("Some sound");\n    }\n}`,
    `public int Factorial(int n) {\n    return n == 0 ? 1 : n * Factorial(n - 1);\n}`,
    `public string ReverseString(string input) {\n    return new string(input.Reverse().ToArray());\n}`,
    `public interface IShape {\n    double GetArea();\n}`,
    `public void BubbleSort(int[] arr) {\n    for (int i = 0; i < arr.Length; i++) {\n        for (int j = 0; j < arr.Length - i - 1; j++) {\n            if (arr[j] > arr[j + 1]) {\n                int temp = arr[j];\n                arr[j] = arr[j + 1];\n                arr[j + 1] = temp;\n            }\n        }\n    }\n}`,
  ],
  cpp: [
    `int max(int a, int b) {\n    return (a > b) ? a : b;\n}`,
    `class Rectangle {\nprivate:\n    int width, height;\npublic:\n    Rectangle(int w, int h) : width(w), height(h) {}\n    int area() { return width * height; }\n};`,
    `void swap(int &a, int &b) {\n    int temp = a;\n    a = b;\n    b = temp;\n}`,
    `bool isPalindrome(string str) {\n    int left = 0, right = str.length() - 1;\n    while (left < right) {\n        if (str[left++] != str[right--]) return false;\n    }\n    return true;\n}`,
    `int factorial(int n) {\n    if (n == 0) return 1;\n    return n * factorial(n - 1);\n}`,
    `vector<int> filterEven(vector<int> nums) {\n    vector<int> result;\n    for (int n : nums) {\n        if (n % 2 == 0) result.push_back(n);\n    }\n    return result;\n}`,
    `template<typename T>\nT getMax(T a, T b) {\n    return (a > b) ? a : b;\n}`,
    `class Node {\npublic:\n    int data;\n    Node* next;\n    Node(int val) : data(val), next(nullptr) {}\n};`,
    `void bubbleSort(int arr[], int n) {\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < n - i - 1; j++) {\n            if (arr[j] > arr[j+1]) {\n                swap(arr[j], arr[j+1]);\n            }\n        }\n    }\n}`,
    `string reverseString(string s) {\n    reverse(s.begin(), s.end());\n    return s;\n}`,
  ],
  go: [
    `func sum(a, b int) int {\n    return a + b\n}`,
    `func isPalindrome(s string) bool {\n    runes := []rune(s)\n    for i, j := 0, len(runes)-1; i < j; i, j = i+1, j-1 {\n        if runes[i] != runes[j] {\n            return false\n        }\n    }\n    return true\n}`,
    `type Person struct {\n    Name string\n    Age  int\n}\nfunc (p Person) Greet() string {\n    return "Hello, " + p.Name\n}`,
    `func factorial(n int) int {\n    if n == 0 {\n        return 1\n    }\n    return n * factorial(n-1)\n}`,
    `func filter(nums []int, fn func(int) bool) []int {\n    result := []int{}\n    for _, n := range nums {\n        if fn(n) {\n            result = append(result, n)\n        }\n    }\n    return result\n}`,
    `func reverseString(s string) string {\n    runes := []rune(s)\n    for i, j := 0, len(runes)-1; i < j; i, j = i+1, j-1 {\n        runes[i], runes[j] = runes[j], runes[i]\n    }\n    return string(runes)\n}`,
    `func findMax(arr []int) int {\n    max := arr[0]\n    for _, num := range arr {\n        if num > max {\n            max = num\n        }\n    }\n    return max\n}`,
    `func bubbleSort(arr []int) {\n    n := len(arr)\n    for i := 0; i < n; i++ {\n        for j := 0; j < n-i-1; j++ {\n            if arr[j] > arr[j+1] {\n                arr[j], arr[j+1] = arr[j+1], arr[j]\n            }\n        }\n    }\n}`,
    `type Stack []int\nfunc (s *Stack) Push(v int) {\n    *s = append(*s, v)\n}\nfunc (s *Stack) Pop() int {\n    n := len(*s)\n    v := (*s)[n-1]\n    *s = (*s)[:n-1]\n    return v\n}`,
    `func contains(arr []string, target string) bool {\n    for _, item := range arr {\n        if item == target {\n            return true\n        }\n    }\n    return false\n}`,
  ],
  rust: [
    `fn add(a: i32, b: i32) -> i32 {\n    a + b\n}`,
    `fn is_even(n: i32) -> bool {\n    n % 2 == 0\n}`,
    `struct Person {\n    name: String,\n    age: u32,\n}\nimpl Person {\n    fn new(name: String, age: u32) -> Person {\n        Person { name, age }\n    }\n}`,
    `fn factorial(n: u32) -> u32 {\n    if n == 0 {\n        1\n    } else {\n        n * factorial(n - 1)\n    }\n}`,
    `fn reverse_string(s: &str) -> String {\n    s.chars().rev().collect()\n}`,
    `fn find_max(arr: &[i32]) -> Option<&i32> {\n    arr.iter().max()\n}`,
    `fn filter_even(nums: Vec<i32>) -> Vec<i32> {\n    nums.into_iter().filter(|&n| n % 2 == 0).collect()\n}`,
    `enum Color {\n    Red,\n    Green,\n    Blue,\n}`,
    `fn bubble_sort(arr: &mut [i32]) {\n    let n = arr.len();\n    for i in 0..n {\n        for j in 0..n-i-1 {\n            if arr[j] > arr[j+1] {\n                arr.swap(j, j+1);\n            }\n        }\n    }\n}`,
    `fn contains(arr: &[String], target: &str) -> bool {\n    arr.iter().any(|s| s == target)\n}`,
  ],
  php: [
    `function sum($a, $b) {\n    return $a + $b;\n}`,
    `function isPalindrome($str) {\n    return $str === strrev($str);\n}`,
    `class Person {\n    public $name;\n    public $age;\n    public function __construct($name, $age) {\n        $this->name = $name;\n        $this->age = $age;\n    }\n}`,
    `function factorial($n) {\n    if ($n == 0) return 1;\n    return $n * factorial($n - 1);\n}`,
    `function filterEven($numbers) {\n    return array_filter($numbers, function($n) {\n        return $n % 2 == 0;\n    });\n}`,
    `function reverseString($str) {\n    return strrev($str);\n}`,
    `function findMax($arr) {\n    return max($arr);\n}`,
    `function bubbleSort(&$arr) {\n    $n = count($arr);\n    for ($i = 0; $i < $n; $i++) {\n        for ($j = 0; $j < $n - $i - 1; $j++) {\n            if ($arr[$j] > $arr[$j + 1]) {\n                $temp = $arr[$j];\n                $arr[$j] = $arr[$j + 1];\n                $arr[$j + 1] = $temp;\n            }\n        }\n    }\n}`,
    `function validateEmail($email) {\n    return filter_var($email, FILTER_VALIDATE_EMAIL);\n}`,
    `function countVowels($str) {\n    return preg_match_all('/[aeiou]/i', $str);\n}`,
  ],
  ruby: [
    `def sum(a, b)\n  a + b\nend`,
    `def is_palindrome(str)\n  str == str.reverse\nend`,
    `class Person\n  attr_accessor :name, :age\n  def initialize(name, age)\n    @name = name\n    @age = age\n  end\nend`,
    `def factorial(n)\n  return 1 if n == 0\n  n * factorial(n - 1)\nend`,
    `def filter_even(numbers)\n  numbers.select { |n| n.even? }\nend`,
    `def reverse_string(str)\n  str.reverse\nend`,
    `def find_max(arr)\n  arr.max\nend`,
    `def bubble_sort(arr)\n  n = arr.length\n  n.times do |i|\n    (n - i - 1).times do |j|\n      if arr[j] > arr[j + 1]\n        arr[j], arr[j + 1] = arr[j + 1], arr[j]\n      end\n    end\n  end\n  arr\nend`,
    `def count_vowels(str)\n  str.count('aeiouAEIOU')\nend`,
    `def remove_duplicates(arr)\n  arr.uniq\nend`,
  ],
  swift: [
    `func sum(_ a: Int, _ b: Int) -> Int {\n    return a + b\n}`,
    `func isPalindrome(_ str: String) -> Bool {\n    return str == String(str.reversed())\n}`,
    `class Person {\n    var name: String\n    var age: Int\n    init(name: String, age: Int) {\n        self.name = name\n        self.age = age\n    }\n}`,
    `func factorial(_ n: Int) -> Int {\n    if n == 0 { return 1 }\n    return n * factorial(n - 1)\n}`,
    `func filterEven(_ numbers: [Int]) -> [Int] {\n    return numbers.filter { $0 % 2 == 0 }\n}`,
    `func reverseString(_ str: String) -> String {\n    return String(str.reversed())\n}`,
    `func findMax(_ arr: [Int]) -> Int? {\n    return arr.max()\n}`,
    `func bubbleSort(_ arr: inout [Int]) {\n    let n = arr.count\n    for i in 0..<n {\n        for j in 0..<(n-i-1) {\n            if arr[j] > arr[j+1] {\n                arr.swapAt(j, j+1)\n            }\n        }\n    }\n}`,
    `enum Color {\n    case red, green, blue\n}`,
    `func contains(_ arr: [String], _ target: String) -> Bool {\n    return arr.contains(target)\n}`,
  ],
  kotlin: [
    `fun sum(a: Int, b: Int): Int {\n    return a + b\n}`,
    `fun isPalindrome(str: String): Boolean {\n    return str == str.reversed()\n}`,
    `class Person(val name: String, val age: Int) {\n    fun greet() = "Hello, $name"\n}`,
    `fun factorial(n: Int): Int {\n    return if (n == 0) 1 else n * factorial(n - 1)\n}`,
    `fun filterEven(numbers: List<Int>): List<Int> {\n    return numbers.filter { it % 2 == 0 }\n}`,
    `fun reverseString(str: String): String {\n    return str.reversed()\n}`,
    `fun findMax(arr: IntArray): Int? {\n    return arr.maxOrNull()\n}`,
    `fun bubbleSort(arr: IntArray) {\n    val n = arr.size\n    for (i in 0 until n) {\n        for (j in 0 until n - i - 1) {\n            if (arr[j] > arr[j + 1]) {\n                val temp = arr[j]\n                arr[j] = arr[j + 1]\n                arr[j + 1] = temp\n            }\n        }\n    }\n}`,
    `data class User(val id: Int, val name: String)`,
    `fun contains(arr: List<String>, target: String): Boolean {\n    return arr.contains(target)\n}`,
  ],
};

// Track used samples to avoid immediate repetition
const usedSamples = new Set();
const MAX_HISTORY = 50;

function CodeInput({ code, setCode, language, setLanguage, onReview, onClear, isLoading }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (code.trim()) {
      onReview(code, language);
    }
  };

  const loadSample = () => {
    const languageSamples = CODE_SAMPLES[language] || CODE_SAMPLES.javascript;
    
    // Get available samples (not recently used)
    const availableSamples = languageSamples.filter((sample, idx) => {
      const key = `${language}-${idx}`;
      return !usedSamples.has(key);
    });
    
    // If all samples used, clear history
    if (availableSamples.length === 0) {
      usedSamples.clear();
      availableSamples.push(...languageSamples);
    }
    
    // Pick random sample from available ones
    const randomIndex = Math.floor(Math.random() * availableSamples.length);
    const selectedSample = availableSamples[randomIndex];
    
    // Mark as used
    const actualIndex = languageSamples.indexOf(selectedSample);
    const key = `${language}-${actualIndex}`;
    usedSamples.add(key);
    
    // Limit history size
    if (usedSamples.size > MAX_HISTORY) {
      const firstKey = usedSamples.values().next().value;
      usedSamples.delete(firstKey);
    }
    
    setCode(selectedSample);
  };

  return (
    <div className="code-input-section">
      <div className="section-header">
        <h2>Paste Your Code</h2>
        <div className="language-selector">
          <label htmlFor="language">Language:</label>
          <select
            id="language"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            disabled={isLoading}
          >
            {SUPPORTED_LANGUAGES.map((lang) => (
              <option key={lang.value} value={lang.value}>
                {lang.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <textarea
          className="code-textarea"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Paste your code here for AI analysis..."
          spellCheck="false"
          disabled={isLoading}
          rows={15}
        />

        <div className="button-group">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!code.trim() || isLoading}
          >
            {isLoading ? 'Analyzing...' : 'Review Code'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={loadSample}
            disabled={isLoading}
          >
            Load Sample
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={onClear}
            disabled={isLoading || !code}
          >
            Clear
          </button>
        </div>
      </form>
    </div>
  );
}

export default CodeInput;
