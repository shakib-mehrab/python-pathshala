import { py, type Chapter } from "./types";

const FIX7 = "import random\nrandom.randint = lambda a, b: 7";

// ---------------- Project 1: Calculator ----------------
const calcStep1 = py`
  a = float(input("প্রথম সংখ্যা: "))
  b = float(input("দ্বিতীয় সংখ্যা: "))
  print(f"যোগফল: {a + b}")
`;
const calcStep2 = py`
  a = float(input("প্রথম সংখ্যা: "))
  b = float(input("দ্বিতীয় সংখ্যা: "))
  op = input("কোন কাজ? (+ - * /): ")

  if op == "+":
      print(f"ফলাফল: {a + b}")
  elif op == "-":
      print(f"ফলাফল: {a - b}")
  elif op == "*":
      print(f"ফলাফল: {a * b}")
  elif op == "/":
      print(f"ফলাফল: {a / b}")
`;
const calcStep3 = py`
  # পাইবট ক্যালকুলেটর 🧮
  a = float(input("প্রথম সংখ্যা: "))
  b = float(input("দ্বিতীয় সংখ্যা: "))
  op = input("কোন কাজ? (+ - * /): ")

  if op == "+":
      print(f"ফলাফল: {a + b}")
  elif op == "-":
      print(f"ফলাফল: {a - b}")
  elif op == "*":
      print(f"ফলাফল: {a * b}")
  elif op == "/":
      if b == 0:
          print("শূন্য দিয়ে ভাগ করা যায় না!")
      else:
          print(f"ফলাফল: {a / b}")
  else:
      print("এই চিহ্ন চিনি না")
`;

export const p1: Chapter = {
  id: "p1",
  kind: "project",
  emoji: "🧮",
  title: "প্রজেক্ট ১: ক্যালকুলেটর",
  desc: "যোগ, বিয়োগ, গুণ, ভাগ — সব পারে এমন ক্যালকুলেটর",
  project: { name: "পাইবট ক্যালকুলেটর", nameEn: "Calculator", skills: ["input()", "float()", "if / elif / else", "অপারেটর"], skillsEn: ["user input", "type conversion", "if / elif / else", "arithmetic operators"] },
  lessons: [
    {
      id: "p1-1",
      title: "কী কী লাগবে?",
      story: "{name}, এবার আসল কাজ! আমাকে একটা ক্যালকুলেটর বানিয়ে দাও 🧮। শুরুর আগে চলো দেখি কী কী লাগবে।",
      learn: [
        { t: "p", text: "একটা ক্যালকুলেটর ৩টা কাজ করে:" },
        { t: "list", items: ["ইউজারের কাছ থেকে দুইটা সংখ্যা নেয় → `input()`", "কোন কাজ করবে জানতে চায় (+ - * /) → `input()`", "সেই অনুযায়ী হিসাব করে দেখায় → `if / elif`"] },
        { t: "p", text: "সবগুলো তুমি আগেই শিখেছো! আজ শুধু জোড়া লাগাবো। প্রথম ধাপ: দুইটা সংখ্যা নেওয়া।" },
        { t: "tip", text: "দশমিক সংখ্যাও (যেমন 2.5) যেন চলে, তাই `int()` এর বদলে `float()` ব্যবহার করবো।" },
      ],
      task: [
        "`a` তে প্রথম সংখ্যা নাও: `প্রথম সংখ্যা: `",
        "`b` তে দ্বিতীয় সংখ্যা নাও: `দ্বিতীয় সংখ্যা: `",
        "দুটোই `float()` দিয়ে সংখ্যা বানাও",
        "দেখাও: `যোগফল: <a + b>`",
      ],
      starter: "# ধাপ ১: দুইটা সংখ্যা নাও\n",
      solution: calcStep1,
      hints: ["a = float(input(\"প্রথম সংখ্যা: \"))", "print(f\"যোগফল: {a + b}\")"],
      tests: [
        { inputs: ["5", "3"], check: py`
            assert "float(" in _code, "float() দিয়ে সংখ্যা বানাও।"
            assert "যোগফল: 8.0" in _out, "5 আর 3 দিলে দেখানোর কথা: যোগফল: 8.0"
          ` },
        { inputs: ["2.5", "1.5"], check: py`assert "যোগফল: 4.0" in _out, "2.5 আর 1.5 দিলে দেখানোর কথা: যোগফল: 4.0"` },
      ],
    },
    {
      id: "p1-2",
      title: "চার রকম হিসাব",
      story: "শুধু যোগ পারলে তো হবে না! বিয়োগ, গুণ, ভাগও লাগবে ➕➖✖️➗",
      learn: [
        { t: "p", text: "এবার ইউজার বলবে কোন কাজ করবে। চিহ্নটা দেখে `if / elif` দিয়ে ঠিক হিসাবটা করবো।" },
        { t: "code", code: py`
          if op == "+":
              print(f"ফলাফল: {a + b}")
          elif op == "-":
              print(f"ফলাফল: {a - b}")
        ` },
        { t: "tip", text: "চিহ্নটা লেখা, তাই কোটেশন দিয়ে তুলনা করো: `op == \"*\"`" },
      ],
      task: [
        "`op` তে চিহ্ন নেওয়া আছে",
        "`if / elif` দিয়ে ৪টা কাজই করো: `+ - * /`",
        "দেখাও: `ফলাফল: <উত্তর>`",
      ],
      starter: py`
        a = float(input("প্রথম সংখ্যা: "))
        b = float(input("দ্বিতীয় সংখ্যা: "))
        op = input("কোন কাজ? (+ - * /): ")

        # এখানে if / elif লেখো
      `,
      solution: calcStep2,
      hints: ["উদাহরণে + আর - আছে। একই ভাবে * আর / যোগ করো।"],
      tests: [
        ["+", "9.0"], ["-", "3.0"], ["*", "18.0"], ["/", "2.0"],
      ].map(([op, ans]) => ({
        inputs: ["6", "3", op],
        check: `assert "ফলাফল: ${ans}" in _out, "6 আর 3, চিহ্ন ${op} দিলে দেখানোর কথা: ফলাফল: ${ans}"`,
      })),
    },
    {
      id: "p1-3",
      title: "ভুল ঠেকানো",
      story: "এক দুষ্টু বন্ধু 5 কে 0 দিয়ে ভাগ করতে বলল, আর আমি ক্র্যাশ করলাম 💥। আমাকে বাঁচাও!",
      learn: [
        { t: "p", text: "ভালো প্রোগ্রাম ভুল ইনপুটেও ভেঙে পড়ে না।" },
        { t: "list", items: ["ভাগের সময় `b` যদি 0 হয় → দেখাও `শূন্য দিয়ে ভাগ করা যায় না!`", "চিহ্ন যদি + - * / কোনোটাই না হয় → দেখাও `এই চিহ্ন চিনি না`"] },
        { t: "code", code: py`
          elif op == "/":
              if b == 0:
                  print("শূন্য দিয়ে ভাগ করা যায় না!")
              else:
                  print(f"ফলাফল: {a / b}")
        ` },
        { t: "tip", text: "if এর ভেতরেও if লেখা যায়। শুধু আরো ৪টা স্পেস ভেতরে সরাতে হয়।" },
      ],
      task: [
        "ভাগের সময় `b == 0` হলে দেখাও: `শূন্য দিয়ে ভাগ করা যায় না!`",
        "সবার শেষে `else` দিয়ে দেখাও: `এই চিহ্ন চিনি না`",
        "জমা দাও — ক্যালকুলেটর রেডি! 🎉",
      ],
      starter: calcStep2,
      solution: calcStep3,
      hints: ["ভাগের অংশটা উদাহরণের মতো বদলাও।", "একদম শেষে, if/elif এর সমান লাইনে: else:"],
      tests: [
        { inputs: ["5", "0", "/"], check: py`assert "শূন্য দিয়ে ভাগ করা যায় না" in _out, "5 কে 0 দিয়ে ভাগ করতে দিলে দেখানোর কথা: শূন্য দিয়ে ভাগ করা যায় না!"` },
        { inputs: ["5", "2", "%"], check: py`assert "এই চিহ্ন চিনি না" in _out, "% চিহ্ন দিলে দেখানোর কথা: এই চিহ্ন চিনি না"` },
        { inputs: ["5", "2", "*"], check: py`assert "ফলাফল: 10.0" in _out and "চিনি না" not in _out, "5 * 2 দিলে শুধু ফলাফল: 10.0 দেখানোর কথা।"` },
        { inputs: ["9", "3", "/"], check: py`assert "ফলাফল: 3.0" in _out, "9 / 3 দিলে দেখানোর কথা: ফলাফল: 3.0"` },
      ],
    },
  ],
};

// ---------------- Project 2: Guess the number ----------------
const guess1 = py`
  import random

  secret = random.randint(1, 20)
  guess = int(input("অনুমান করো: "))

  if guess == secret:
      print("ঠিক ধরেছো! 🎉")
  elif guess < secret:
      print("আরো বড় বলো")
  else:
      print("আরো ছোট বলো")
`;
const guess2 = py`
  import random

  secret = random.randint(1, 20)

  while True:
      guess = int(input("অনুমান করো: "))
      if guess == secret:
          print("ঠিক ধরেছো! 🎉")
          break
      elif guess < secret:
          print("আরো বড় বলো")
      else:
          print("আরো ছোট বলো")
`;
const guess3 = py`
  # সংখ্যা ধরো খেলা 🎯
  import random

  secret = random.randint(1, 20)
  tries = 0
  print("আমি 1 থেকে 20 এর মধ্যে একটা সংখ্যা ভেবেছি!")

  while True:
      guess = int(input("অনুমান করো: "))
      tries += 1
      if guess == secret:
          print(f"ঠিক ধরেছো! 🎉 তুমি {tries} বারে পারলে")
          break
      elif guess < secret:
          print("আরো বড় বলো")
      else:
          print("আরো ছোট বলো")
`;

export const p2: Chapter = {
  id: "p2",
  kind: "project",
  emoji: "🎯",
  title: "প্রজেক্ট ২: সংখ্যা ধরো খেলা",
  desc: "কম্পিউটার একটা সংখ্যা ভাববে, তুমি ধরবে!",
  project: { name: "সংখ্যা ধরো খেলা", nameEn: "Number Guessing Game", skills: ["random মডিউল", "while লুপ", "break", "if / elif / else"], skillsEn: ["the random module", "while loops", "break", "conditionals"] },
  lessons: [
    {
      id: "p2-1",
      title: "গোপন সংখ্যা",
      story: "চলো একটা খেলা বানাই! 🎯 আমি মনে মনে 1 থেকে 20 এর মধ্যে একটা সংখ্যা ভাববো, তুমি ধরবে।",
      learn: [
        { t: "p", text: "খেলাটার জন্য লাগবে:" },
        { t: "list", items: ["কম্পিউটার নিজে একটা সংখ্যা বাছবে → `random`", "ইউজার অনুমান করবে → `input()`", "বড় না ছোট বলে দেবে → `if / elif`", "না পারা পর্যন্ত বারবার → `while` লুপ"] },
        { t: "p", text: "নতুন জিনিস: `random`। এটা Python এর একটা **মডিউল** — আগে থেকে বানানো টুলের বাক্স। `import` দিয়ে আনতে হয়।" },
        { t: "code", code: py`
          import random
          print(random.randint(1, 6))
        `, run: true },
        { t: "tip", text: "`random.randint(1, 6)` প্রতিবার 1 থেকে 6 এর মধ্যে যেকোনো একটা সংখ্যা দেয় — লুডুর ছক্কার মতো 🎲। কয়েকবার চালিয়ে দেখো!" },
      ],
      task: [
        "`random` import করো",
        "`secret` এ 1 থেকে 20 এর একটা র‍্যান্ডম সংখ্যা রাখো",
        "`guess` এ অনুমান নাও: `অনুমান করো: ` (int)",
        "সমান হলে `ঠিক ধরেছো! 🎉`, ছোট হলে `আরো বড় বলো`, বড় হলে `আরো ছোট বলো`",
      ],
      starter: "# ধাপ ১: গোপন সংখ্যা\n",
      solution: guess1,
      hints: ["secret = random.randint(1, 20)", "guess ছোট হলে মানে secret বড় — তাই বলবে 'আরো বড় বলো'।"],
      tests: [
        { pre: FIX7, inputs: ["7"], check: py`
            assert "randint" in _code, "random.randint() দিয়ে সংখ্যা বাছো।"
            assert "ঠিক ধরেছো" in _out, "গোপন সংখ্যা ধরে ফেললে দেখানোর কথা: ঠিক ধরেছো! 🎉"
          ` },
        { pre: FIX7, inputs: ["3"], check: py`assert "আরো বড় বলো" in _out, "অনুমান ছোট হলে দেখানোর কথা: আরো বড় বলো"` },
        { pre: FIX7, inputs: ["15"], check: py`assert "আরো ছোট বলো" in _out, "অনুমান বড় হলে দেখানোর কথা: আরো ছোট বলো"` },
      ],
    },
    {
      id: "p2-2",
      title: "বারবার চেষ্টা",
      story: "একবারেই কি কেউ পারে? 😅 না পারা পর্যন্ত আমাকে বারবার জিজ্ঞেস করতে হবে।",
      learn: [
        { t: "p", text: "যতক্ষণ ঠিক না হয়, ততক্ষণ চলবে — এর জন্য `while True:` আর `break` দারুণ।" },
        { t: "code", code: py`
          while True:
              guess = int(input("অনুমান করো: "))
              if guess == secret:
                  print("ঠিক ধরেছো! 🎉")
                  break
              ...
        ` },
        { t: "tip", text: "input নেওয়া আর if/elif — সবকিছু লুপের ভেতরে (৪টা স্পেস সরিয়ে) রাখতে হবে।" },
      ],
      task: [
        "অনুমান নেওয়া থেকে শেষ পর্যন্ত সব `while True:` এর ভেতরে নাও",
        "ঠিক হলে `break` দিয়ে লুপ থামাও",
      ],
      starter: guess1,
      solution: guess2,
      hints: ["guess = ... লাইনের উপরে while True: লেখো, তারপর নিচের সব লাইন ৪ স্পেস সরাও।", "ঠিক ধরেছো এর পরের লাইনে break"],
      tests: [
        { pre: FIX7, inputs: ["3", "15", "7"], check: py`
            assert "while" in _code and "break" in _code, "while True: আর break ব্যবহার করো।"
            assert _out.count("অনুমান করো") == 3, "ঠিক না হওয়া পর্যন্ত বারবার জিজ্ঞেস করার কথা।"
            assert "আরো বড় বলো" in _out and "আরো ছোট বলো" in _out and "ঠিক ধরেছো" in _out, "৩ বারে বড়, ছোট, তারপর ঠিক — সবগুলো দেখানোর কথা।"
          ` },
        { pre: FIX7, inputs: ["7"], check: py`assert _out.count("অনুমান করো") == 1, "প্রথমবারেই ঠিক হলে আর জিজ্ঞেস করবে না।"` },
      ],
    },
    {
      id: "p2-3",
      title: "কয় বারে পারলে?",
      story: "আমি জানতে চাই তুমি কয় বারে পারলে! 🏆 কম বারে পারলে তুমি চ্যাম্পিয়ন।",
      learn: [
        { t: "p", text: "গুনতে একটা বাক্স নাও, শুরুতে 0। প্রতিবার অনুমানের পর 1 বাড়াও।" },
        { t: "code", code: py`
          tries = 0
          tries = tries + 1   # এখন 1
          tries += 1          # এখন 2 (ছোট করে লেখা)
          print(tries)
        `, run: true },
      ],
      task: [
        "লুপের আগে `tries = 0`",
        "প্রতিবার অনুমান নেওয়ার পর `tries += 1`",
        "ঠিক হলে দেখাও: `ঠিক ধরেছো! 🎉 তুমি <tries> বারে পারলে`",
      ],
      starter: guess2,
      solution: guess3,
      hints: ["tries += 1 লাইনটা guess = ... এর ঠিক নিচে, লুপের ভেতরে।", "print(f\"ঠিক ধরেছো! 🎉 তুমি {tries} বারে পারলে\")"],
      tests: [
        { pre: FIX7, inputs: ["10", "2", "5", "7"], check: py`assert "4 বারে পারলে" in _out, "৪ বার অনুমান করলে দেখানোর কথা: তুমি 4 বারে পারলে"` },
        { pre: FIX7, inputs: ["7"], check: py`assert "1 বারে পারলে" in _out, "প্রথমবারেই পারলে দেখানোর কথা: তুমি 1 বারে পারলে"` },
      ],
    },
  ],
};

// ---------------- Project 3: Result card ----------------
const pointFn = py`
  def get_point(marks):
      if marks >= 80:
          return 5.0
      elif marks >= 70:
          return 4.0
      elif marks >= 60:
          return 3.5
      elif marks >= 50:
          return 3.0
      elif marks >= 40:
          return 2.0
      elif marks >= 33:
          return 1.0
      else:
          return 0.0
`;
const marksDict = py`
  marks = {
      "বাংলা": 85,
      "ইংরেজি": 72,
      "গণিত": 95,
      "বিজ্ঞান": 64,
      "ধর্ম": 78,
  }
`;
const result2 = `${pointFn}\n\n\n${marksDict}\n\nfor subject, mark in marks.items():\n    print(f"{subject}: {mark} (পয়েন্ট {get_point(mark)})")`;
const gpaPart = py`
  total = 0
  failed = False

  for subject, mark in marks.items():
      point = get_point(mark)
      print(f"{subject}: {mark} (পয়েন্ট {point})")
      total += point
      if point == 0:
          failed = True

  if failed:
      print("রেজাল্ট: ফেল")
  else:
      gpa = total / len(marks)
      print(f"GPA: {gpa:.2f}")
`;
const result3 = `${pointFn}\n\n\n${marksDict}\n\n${gpaPart}`;
const subjectsPart = py`
  subjects = ["বাংলা", "ইংরেজি", "গণিত", "বিজ্ঞান", "ধর্ম"]
  marks = {}
`;
const result4 = `# রেজাল্ট কার্ড মেকার 📝\n${pointFn}\n\n\n${subjectsPart}\nfor s in subjects:\n    marks[s] = int(input(f"{s} এর নম্বর: "))\n\nprint("------ রেজাল্ট কার্ড ------")\n${gpaPart}`;

export const p3: Chapter = {
  id: "p3",
  kind: "project",
  emoji: "📝",
  title: "প্রজেক্ট ৩: রেজাল্ট কার্ড",
  desc: "নম্বর দিলেই গ্রেড পয়েন্ট আর GPA বের করে দেবে",
  project: { name: "রেজাল্ট কার্ড মেকার", nameEn: "GPA Result Card Maker", skills: ["ফাংশন", "ডিকশনারি", "লুপ", "if / elif"], skillsEn: ["functions", "dictionaries", "loops", "conditionals"] },
  lessons: [
    {
      id: "p3-1",
      title: "গ্রেড পয়েন্ট ফাংশন",
      story: "স্কুলের স্যার আমাকে দায়িত্ব দিয়েছেন: সবার রেজাল্ট কার্ড বানাতে হবে 📝। হাতে হিসাব করলে ভুল হবে, তাই প্রোগ্রাম লিখি!",
      learn: [
        { t: "p", text: "রেজাল্ট কার্ডের জন্য লাগবে:" },
        { t: "list", items: ["নম্বর থেকে গ্রেড পয়েন্ট বের করার ফাংশন → `def` + `return`", "বিষয় আর নম্বর একসাথে রাখা → ডিকশনারি", "সব বিষয় একটা একটা দেখা → `for` লুপ", "GPA = সব পয়েন্টের গড়"] },
        { t: "p", text: "প্রথমে ফাংশন। নম্বর দিলে পয়েন্ট `return` করবে:" },
        { t: "list", items: ["80+ → 5.0, 70+ → 4.0, 60+ → 3.5", "50+ → 3.0, 40+ → 2.0, 33+ → 1.0", "তার নিচে → 0.0"] },
      ],
      task: [
        "`get_point(marks)` ফাংশনটা শেষ করো",
        "নম্বর অনুযায়ী উপরের পয়েন্ট `return` করো",
      ],
      starter: py`
        def get_point(marks):
            if marks >= 80:
                return 5.0
            # বাকিগুলো elif দিয়ে লেখো


        print(get_point(85))
        print(get_point(45))
      `,
      solution: `${pointFn}\n\n\nprint(get_point(85))\nprint(get_point(45))`,
      hints: ["elif marks >= 70:\n    return 4.0", "সবার শেষে else:\n    return 0.0"],
      tests: [
        {
          check: py`
            assert "get_point" in globals() and callable(get_point), "get_point নামে ফাংশন লাগবে।"
            cases = [(95, 5.0), (80, 5.0), (75, 4.0), (60, 3.5), (55, 3.0), (40, 2.0), (33, 1.0), (32, 0.0), (5, 0.0)]
            for m, p in cases:
                got = get_point(m)
                assert got == p, f"get_point({m}) এর উত্তর {p} হওয়ার কথা, কিন্তু পেলাম {got}"
          `,
        },
      ],
    },
    {
      id: "p3-2",
      title: "বিষয়ের তালিকা",
      story: "এবার বিষয়গুলো সাজাই। প্রতিটা বিষয়ের পাশে নম্বর আর পয়েন্ট দেখাবো 📋",
      learn: [
        { t: "p", text: "বিষয় আর নম্বর জোড়ায় জোড়ায় রাখতে ডিকশনারি সবচেয়ে ভালো।" },
        { t: "code", code: py`
          marks = {"বাংলা": 85, "গণিত": 92}
          for subject, mark in marks.items():
              print(subject, mark)
        `, run: true },
      ],
      task: [
        "`marks` ডিকশনারিতে ৫টা বিষয় দেওয়া আছে",
        "লুপ দিয়ে প্রতিটা বিষয়ের জন্য দেখাও: `বাংলা: 85 (পয়েন্ট 5.0)`",
      ],
      starter: `${pointFn}\n\n\n${marksDict}\n\n# for লুপ লেখো\n`,
      solution: result2,
      hints: ["for subject, mark in marks.items():", "পয়েন্ট পেতে: get_point(mark)"],
      tests: [
        {
          check: py`
            assert "items()" in _code, ".items() দিয়ে লুপ চালাও।"
            for s, m in marks.items():
                line = f"{s}: {m} (পয়েন্ট {get_point(m)})"
                assert line in _lines, "এই লাইনটা পাইনি: " + line
          `,
        },
      ],
    },
    {
      id: "p3-3",
      title: "GPA বের করা",
      story: "আসল জিনিস বাকি — GPA! 🏆 সব পয়েন্ট যোগ করে বিষয়ের সংখ্যা দিয়ে ভাগ।",
      learn: [
        { t: "p", text: "নিয়ম: কোনো বিষয়ে ফেল (পয়েন্ট 0) করলে পুরো রেজাল্ট ফেল।" },
        { t: "code", code: py`
          total = 0
          for subject, mark in marks.items():
              total += get_point(mark)
          gpa = total / len(marks)
          print(f"GPA: {gpa:.2f}")
        ` },
        { t: "tip", text: "`{gpa:.2f}` মানে দশমিকের পর ২ ঘর দেখাও। যেমন 4.3 দেখাবে 4.30" },
      ],
      task: [
        "লুপে প্রতিটা পয়েন্ট `total` এ যোগ করো",
        "কোনো পয়েন্ট 0 হলে `failed = True` করো",
        "লুপের পর: ফেল হলে দেখাও `রেজাল্ট: ফেল`",
        "না হলে `gpa = total / len(marks)` আর দেখাও `GPA: <দুই ঘর দশমিকে>`",
      ],
      starter: `${pointFn}\n\n\n${marksDict}\n\n${py`
        total = 0
        failed = False

        for subject, mark in marks.items():
            point = get_point(mark)
            print(f"{subject}: {mark} (পয়েন্ট {point})")
            # এখানে total আর failed ঠিক করো

        # এখানে GPA দেখাও
      `}`,
      solution: result3,
      hints: ["লুপের ভেতরে: total += point", "if point == 0:\n    failed = True", "লুপের বাইরে: if failed: ... else: ..."],
      tests: [
        {
          check: py`
            assert "failed" in _code, "failed বাক্স ব্যবহার করো।"
            pts = [get_point(m) for m in marks.values()]
            if 0 in pts:
                assert "রেজাল্ট: ফেল" in _out, "কোনো বিষয়ে ফেল থাকলে দেখানোর কথা: রেজাল্ট: ফেল"
            else:
                want = f"GPA: {sum(pts) / len(pts):.2f}"
                assert want in _out, "দেখানোর কথা: " + want
          `,
        },
      ],
    },
    {
      id: "p3-4",
      title: "নিজের রেজাল্ট কার্ড",
      story: "শেষ ধাপ! নম্বর আর কোডে লেখা থাকবে না — যে কেউ নিজের নম্বর দিয়ে রেজাল্ট কার্ড বানাতে পারবে 🎓",
      learn: [
        { t: "p", text: "বিষয়ের নামগুলো একটা লিস্টে রাখি। লুপ চালিয়ে প্রতিটার নম্বর `input()` দিয়ে নিই, আর ডিকশনারিতে ভরি।" },
        { t: "code", code: py`
          subjects = ["বাংলা", "গণিত"]
          marks = {}
          for s in subjects:
              marks[s] = int(input(f"{s} এর নম্বর: "))
          print(marks)
        `, run: true },
      ],
      task: [
        "পুরনো `marks = {...}` এর জায়গায় এখন `subjects` লিস্ট আর খালি `marks = {}` আছে",
        "লুপ দিয়ে প্রতিটা বিষয়ের নম্বর নাও: `বাংলা এর নম্বর: `",
        "নম্বরগুলো `marks` এ রাখো — বাকি GPA এর কোড আগের মতোই",
      ],
      starter: `${pointFn}\n\n\n${subjectsPart}\n# এখানে লুপ দিয়ে নম্বর নাও\n\n${gpaPart}`,
      solution: result4,
      hints: ["for s in subjects:", "    marks[s] = int(input(f\"{s} এর নম্বর: \"))"],
      tests: [
        { inputs: ["85", "72", "95", "64", "78"], check: py`
            assert len(marks) == 5, "৫টা বিষয়ের নম্বরই marks এ থাকার কথা।"
            assert "GPA: 4.30" in _out, "85, 72, 95, 64, 78 দিলে দেখানোর কথা: GPA: 4.30"
          ` },
        { inputs: ["90", "20", "80", "80", "80"], check: py`assert "রেজাল্ট: ফেল" in _out, "একটায় 20 পেলে দেখানোর কথা: রেজাল্ট: ফেল"` },
        { inputs: ["80", "80", "80", "80", "80"], check: py`assert "GPA: 5.00" in _out, "সবগুলোতে 80 দিলে দেখানোর কথা: GPA: 5.00"` },
      ],
    },
  ],
};

// ---------------- Project 4: Pocket money ----------------
const money1 = py`
  expenses = []

  while True:
      item = input("কী কিনলে? (শেষ হলে 'শেষ' লেখো): ")
      if item == "শেষ":
          break
      amount = int(input("কত টাকা? "))
      expenses.append({"item": item, "amount": amount})

  print(f"মোট {len(expenses)}টা খরচ লেখা হলো")
`;
const money2 = py`
  def total_spent(expenses):
      total = 0
      for e in expenses:
          total += e["amount"]
      return total


  pocket = int(input("এই মাসে কত টাকা পেলে? "))
  expenses = []

  while True:
      item = input("কী কিনলে? (শেষ হলে 'শেষ' লেখো): ")
      if item == "শেষ":
          break
      amount = int(input("কত টাকা? "))
      expenses.append({"item": item, "amount": amount})

  print(f"মোট {len(expenses)}টা খরচ লেখা হলো")
  spent = total_spent(expenses)
  left = pocket - spent
  print(f"মোট খরচ: {spent} টাকা")
  print(f"বাকি আছে: {left} টাকা")
  if left < 0:
      print("সাবধান! বাজেটের বেশি খরচ হয়ে গেছে ⚠️")
`;
const money3 = py`
  # পকেট মানি হিসাব 💰
  def total_spent(expenses):
      total = 0
      for e in expenses:
          total += e["amount"]
      return total


  pocket = int(input("এই মাসে কত টাকা পেলে? "))
  expenses = []

  while True:
      item = input("কী কিনলে? (শেষ হলে 'শেষ' লেখো): ")
      if item == "শেষ":
          break
      try:
          amount = int(input("কত টাকা? "))
      except ValueError:
          print("শুধু সংখ্যা লেখো!")
          continue
      expenses.append({"item": item, "amount": amount})

  print(f"মোট {len(expenses)}টা খরচ লেখা হলো")
  spent = total_spent(expenses)
  left = pocket - spent
  print(f"মোট খরচ: {spent} টাকা")
  print(f"বাকি আছে: {left} টাকা")
  if left < 0:
      print("সাবধান! বাজেটের বেশি খরচ হয়ে গেছে ⚠️")

  if expenses:
      biggest = expenses[0]
      for e in expenses:
          if e["amount"] > biggest["amount"]:
              biggest = e
      print(f"সবচেয়ে বড় খরচ: {biggest['item']} ({biggest['amount']} টাকা)")
`;

export const p4: Chapter = {
  id: "p4",
  kind: "project",
  emoji: "💰",
  title: "প্রজেক্ট ৪: পকেট মানি হিসাব",
  desc: "কোথায় কত টাকা খরচ হলো — সব হিসাব রাখার অ্যাপ",
  project: { name: "পকেট মানি হিসাব", nameEn: "Pocket Money Tracker", skills: ["লিস্ট ও ডিকশনারি", "while লুপ", "ফাংশন", "try / except"], skillsEn: ["lists & dictionaries", "while loops", "functions", "error handling"] },
  lessons: [
    {
      id: "p4-1",
      title: "খরচ লিখে রাখা",
      story: "প্রতি মাসে টাকা পাই, কিন্তু মাস শেষে বুঝি না কোথায় গেল! 💸 চলো একটা খরচের খাতা বানাই।",
      learn: [
        { t: "p", text: "এই অ্যাপের জন্য লাগবে:" },
        { t: "list", items: ["প্রতিটা খরচ (জিনিস + টাকা) → ডিকশনারি", "সব খরচ একসাথে → লিস্ট", "'শেষ' না বলা পর্যন্ত খরচ নেওয়া → `while True` + `break`", "সব খরচ যোগ করা → ফাংশন", "ভুল ইনপুটে ক্র্যাশ ঠেকানো → `try / except`"] },
        { t: "p", text: "লিস্টের ভেতরে ডিকশনারিও রাখা যায়:" },
        { t: "code", code: py`
          expenses = []
          expenses.append({"item": "চিপস", "amount": 20})
          expenses.append({"item": "কলম", "amount": 10})
          print(len(expenses))
          print(expenses[0]["item"])
        `, run: true },
      ],
      task: [
        "`expenses = []` দিয়ে খালি লিস্ট বানাও",
        "`while True:` লুপে জিজ্ঞেস করো: `কী কিনলে? (শেষ হলে 'শেষ' লেখো): `",
        "উত্তর `শেষ` হলে `break`",
        "না হলে টাকা নাও: `কত টাকা? ` (int), আর ডিকশনারি বানিয়ে `append` করো",
        "লুপের পর দেখাও: `মোট <সংখ্যা>টা খরচ লেখা হলো`",
      ],
      starter: "# খরচের খাতা\n",
      solution: money1,
      hints: ["expenses.append({\"item\": item, \"amount\": amount})", "কয়টা খরচ: len(expenses)"],
      tests: [
        { inputs: ["চিপস", "20", "কলম", "10", "শেষ"], check: py`
            assert isinstance(expenses, list) and len(expenses) == 2, "২টা খরচ দিলে expenses লিস্টে ২টা জিনিস থাকার কথা।"
            assert expenses[0].get("item") == "চিপস" and expenses[0].get("amount") == 20, "প্রতিটা খরচ এরকম ডিকশনারি হবে: {\"item\": item, \"amount\": amount}"
            assert "মোট 2টা খরচ লেখা হলো" in _out, "দেখানোর কথা: মোট 2টা খরচ লেখা হলো"
          ` },
        { inputs: ["শেষ"], check: py`assert "মোট 0টা খরচ লেখা হলো" in _out, "সাথে সাথে 'শেষ' দিলে দেখানোর কথা: মোট 0টা খরচ লেখা হলো"` },
      ],
    },
    {
      id: "p4-2",
      title: "কত টাকা বাকি?",
      story: "এবার হিসাব! মাসে কত পেলাম, কত খরচ করলাম, কত বাকি? 🧾",
      learn: [
        { t: "p", text: "একটা ফাংশন বানাই যেটা সব খরচ যোগ করে ফেরত দেয়:" },
        { t: "code", code: py`
          def total_spent(expenses):
              total = 0
              for e in expenses:
                  total += e["amount"]
              return total
        ` },
      ],
      task: [
        "একদম শুরুতে জিজ্ঞেস করো: `এই মাসে কত টাকা পেলে? ` → `pocket` (int)",
        "উপরের `total_spent()` ফাংশনটা বানাও",
        "শেষে দেখাও: `মোট খরচ: <টাকা> টাকা` আর `বাকি আছে: <টাকা> টাকা`",
        "বাকি 0 এর কম হলে দেখাও: `সাবধান! বাজেটের বেশি খরচ হয়ে গেছে ⚠️`",
      ],
      starter: money1,
      solution: money2,
      hints: ["ফাংশনটা একদম উপরে লেখো।", "left = pocket - total_spent(expenses)", "if left < 0:"],
      tests: [
        { inputs: ["500", "চিপস", "20", "বই", "150", "শেষ"], check: py`
            assert "total_spent" in globals(), "total_spent নামে ফাংশন বানাও।"
            assert total_spent([{"item": "x", "amount": 5}, {"item": "y", "amount": 7}]) == 12, "total_spent() সব amount যোগ করে return করবে।"
            assert "মোট খরচ: 170 টাকা" in _out, "দেখানোর কথা: মোট খরচ: 170 টাকা"
            assert "বাকি আছে: 330 টাকা" in _out, "দেখানোর কথা: বাকি আছে: 330 টাকা"
            assert "সাবধান" not in _out, "টাকা বাকি থাকলে সাবধান দেখাবে না।"
          ` },
        { inputs: ["100", "জুতা", "300", "শেষ"], check: py`
            assert "বাকি আছে: -200 টাকা" in _out, "দেখানোর কথা: বাকি আছে: -200 টাকা"
            assert "সাবধান! বাজেটের বেশি খরচ হয়ে গেছে" in _out, "বাজেটের বেশি খরচ হলে সাবধান করো।"
          ` },
      ],
    },
    {
      id: "p4-3",
      title: "ভুল ঠেকানো আর সবচেয়ে বড় খরচ",
      story: "বন্ধু টাকার জায়গায় লিখেছে 'বিশ' — আর প্রোগ্রাম ক্র্যাশ! 😱 সাথে জানতে চাই সবচেয়ে বেশি টাকা কোথায় গেল।",
      learn: [
        { t: "code", code: py`
          try:
              amount = int(input("কত টাকা? "))
          except ValueError:
              print("শুধু সংখ্যা লেখো!")
              continue
        ` },
        { t: "tip", text: "`continue` লুপের বাকি অংশ বাদ দিয়ে আবার উপর থেকে শুরু করে।" },
        { t: "p", text: "সবচেয়ে বড় খরচ খুঁজতে প্রতিটার সাথে তুলনা করি:" },
        { t: "code", code: py`
          biggest = expenses[0]
          for e in expenses:
              if e["amount"] > biggest["amount"]:
                  biggest = e
        ` },
      ],
      task: [
        "টাকা নেওয়ার লাইনটা `try / except` এ রাখো",
        "ভুল হলে দেখাও `শুধু সংখ্যা লেখো!` আর `continue`",
        "খরচ থাকলে একদম শেষে দেখাও: `সবচেয়ে বড় খরচ: <জিনিস> (<টাকা> টাকা)`",
      ],
      starter: money2,
      solution: money3,
      hints: ["লুপের ভেতরের amount = ... লাইনটা উদাহরণের মতো try/except দিয়ে মোড়াও।", "if expenses: দিয়ে চেক করো লিস্ট খালি কিনা।", "print(f\"সবচেয়ে বড় খরচ: {biggest['item']} ({biggest['amount']} টাকা)\")"],
      tests: [
        { inputs: ["500", "চিপস", "বিশ", "চিপস", "20", "বই", "150", "শেষ"], check: py`
            assert "শুধু সংখ্যা লেখো!" in _out, "টাকার জায়গায় 'বিশ' দিলে দেখানোর কথা: শুধু সংখ্যা লেখো!"
            assert "মোট খরচ: 170 টাকা" in _out, "ভুলটা বাদ দিয়ে মোট খরচ 170 টাকা হওয়ার কথা।"
            assert "সবচেয়ে বড় খরচ: বই (150 টাকা)" in _out, "দেখানোর কথা: সবচেয়ে বড় খরচ: বই (150 টাকা)"
          ` },
        { inputs: ["300", "শেষ"], check: py`
            assert "বাকি আছে: 300 টাকা" in _out, "কোনো খরচ না থাকলেও ক্র্যাশ করবে না।"
            assert "সবচেয়ে বড় খরচ" not in _out, "কোনো খরচ না থাকলে সবচেয়ে বড় খরচ দেখাবে না।"
          ` },
      ],
    },
  ],
};
