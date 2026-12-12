import { py, type Chapter } from "./types";

export const ch1: Chapter = {
  id: "c1",
  kind: "learn",
  emoji: "🐍",
  title: "হ্যালো পাইথন",
  desc: "Python কী, আর কম্পিউটারকে দিয়ে প্রথম কথা বলানো",
  lessons: [
    {
      id: "c1-1",
      title: "Python কী?",
      story: "হাই {name}! আমি পাইবট 🤖। আমার মাথাটা এখন একদম খালি। তুমি আমাকে Python দিয়ে সব শেখাবে। রাজি?",
      learn: [
        { t: "p", text: "**Python** হলো কম্পিউটারের সাথে কথা বলার একটা ভাষা। আমরা কথা বলি বাংলায়, আর কম্পিউটারকে কাজ বোঝাতে লিখি Python।" },
        { t: "list", items: ["YouTube আর Instagram চলে Python দিয়ে", "NASA রকেটের হিসাব করে Python দিয়ে", "ChatGPT এর মতো AI বানাতেও লাগে Python"] },
        { t: "p", text: "কম্পিউটারকে কিছু দেখাতে বলতে লিখি `print()`। ব্র্যাকেটের ভেতরে যা লিখবে, স্ক্রিনে তাই আসবে।" },
        { t: "code", code: `print("হ্যালো দুনিয়া!")`, run: true },
        { t: "tip", text: "লেখা সবসময় কোটেশন `\" \"` এর ভেতরে রাখতে হয়।" },
      ],
      task: [
        "ডানদিকে কোড লেখা আছে। **▶ চালাও** চাপো।",
        "নিচে নতুন লাইনে `print()` দিয়ে তোমার নাম দেখাও।",
        "তারপর **✓ জমা দাও** চাপো।",
      ],
      starter: py`
        print("হ্যালো দুনিয়া!")
      `,
      solution: py`
        print("হ্যালো দুনিয়া!")
        print("রাফি")
      `,
      hints: ["নতুন লাইনে লেখো: print(\"তোমার নাম\")"],
      tests: [
        {
          check: py`
            assert _code.count("print") >= 2, "নিচে আরেকটা print() লেখো।"
            assert len(_lines) >= 2, "দুইটা লাইন দেখানোর কথা।"
          `,
        },
      ],
    },
    {
      id: "c1-2",
      title: "print() দিয়ে কথা বলা",
      story: "দারুণ! এখন আমাকে নিজের পরিচয় দিতে শেখাও। কেউ দেখলে যেন বলতে পারি আমি কে।",
      learn: [
        { t: "p", text: "প্রতিটা `print()` নতুন এক লাইনে লেখে।" },
        { t: "code", code: py`
          print("লাইন ১")
          print("লাইন ২")
        `, run: true },
        { t: "p", text: "সংখ্যা লিখতে কোটেশন লাগে না। আর Python অংকও করতে পারে!" },
        { t: "code", code: py`
          print(5 + 3)
          print("5 + 3")
        `, run: true },
        { t: "tip", text: "কোটেশনের ভেতরে থাকলে সেটা শুধু লেখা। বাইরে থাকলে Python হিসাব করে।" },
      ],
      quiz: {
        q: "`print(\"2 + 2\")` চালালে কী দেখাবে?",
        options: ["4", "2 + 2", "ভুল দেখাবে"],
        answer: 1,
        explain: "কোটেশনের ভেতরে আছে, তাই এটা শুধু লেখা — হিসাব হয় না।",
      },
      task: [
        "প্রথম লাইনে দেখাও: `আমি পাইবট`",
        "দ্বিতীয় লাইনে দেখাও: `আমি অংক পারি`",
        "তৃতীয় লাইনে কোটেশন ছাড়া `12 + 8` এর যোগফল দেখাও",
      ],
      starter: "# এখানে লেখো\n",
      solution: py`
        print("আমি পাইবট")
        print("আমি অংক পারি")
        print(12 + 8)
      `,
      hints: ["৩টা print() লাগবে।", "শেষ লাইন: print(12 + 8) — কোটেশন ছাড়া।"],
      tests: [
        {
          check: py`
            assert len(_lines) >= 3, "৩টা লাইন দেখানোর কথা।"
            assert _lines[0] == "আমি পাইবট", "প্রথম লাইনে হুবহু আসবে: আমি পাইবট"
            assert _lines[1] == "আমি অংক পারি", "দ্বিতীয় লাইনে হুবহু আসবে: আমি অংক পারি"
            assert _lines[2] == "20", "তৃতীয় লাইনে 20 আসার কথা। কোটেশন ছাড়া print(12 + 8) লেখো।"
          `,
        },
      ],
    },
    {
      id: "c1-3",
      title: "কমেন্ট #",
      story: "উফ! কেউ আমার কোডে একটা পচা কথা ঢুকিয়ে দিয়েছে 😤। ওটা বন্ধ করো, কিন্তু মুছে ফেলো না।",
      learn: [
        { t: "p", text: "লাইনের শুরুতে `#` দিলে Python সেই লাইনটা পড়েই না। একে বলে **কমেন্ট**।" },
        { t: "code", code: py`
          # এটা একটা নোট, এটা চলবে না
          print("এটা চলবে")
        `, run: true },
        { t: "p", text: "কমেন্ট দিয়ে নিজের জন্য নোট লেখা যায়, অথবা কোনো লাইন কিছুক্ষণের জন্য বন্ধ রাখা যায়।" },
      ],
      task: [
        "`পচা কথা` লাইনটার শুরুতে `#` দাও।",
        "একদম উপরে `#` দিয়ে একটা নোট লেখো, যেমন: `# পাইবটের কোড`",
      ],
      starter: py`
        print("আমি ভালো রোবট")
        print("আমি পচা কথা বলি")
        print("আমি সবাইকে সাহায্য করি")
      `,
      solution: py`
        # পাইবটের কোড
        print("আমি ভালো রোবট")
        # print("আমি পচা কথা বলি")
        print("আমি সবাইকে সাহায্য করি")
      `,
      hints: ["দ্বিতীয় লাইনের একদম শুরুতে # বসাও।"],
      tests: [
        {
          check: py`
            assert "পচা" not in _out, "পচা কথার লাইনটা এখনো চলছে। ওই লাইনের শুরুতে # দাও।"
            assert "আমি ভালো রোবট" in _out and "সাহায্য" in _out, "ভালো লাইন দুটো বন্ধ কোরো না।"
            assert "পচা" in _code, "লাইনটা মুছে ফেলো না, শুধু # দিয়ে বন্ধ করো।"
            assert _code.strip().startswith("#"), "একদম প্রথম লাইনে # দিয়ে একটা নোট লেখো।"
          `,
        },
      ],
    },
  ],
};

export const ch2: Chapter = {
  id: "c2",
  kind: "learn",
  emoji: "📦",
  title: "ভেরিয়েবল আর ইনপুট",
  desc: "জিনিস মনে রাখার বাক্স, অংক, আর ইউজারের কাছে প্রশ্ন করা",
  lessons: [
    {
      id: "c2-1",
      title: "ভেরিয়েবল — নাম লেখা বাক্স",
      story: "আমি তো সবকিছু ভুলে যাই! 😵 কিছু মনে রাখার জন্য আমার কয়েকটা বাক্স লাগবে।",
      learn: [
        { t: "p", text: "**ভেরিয়েবল** হলো নাম লেখা একটা বাক্স। বাক্সে কিছু রেখে দিলে পরে নাম ধরে ডেকে বের করা যায়।" },
        { t: "code", code: py`
          name = "পাইবট"
          age = 1
          print(name)
          print(age)
        `, run: true },
        { t: "list", items: ["`=` মানে 'বাক্সে রাখো' (অংকের সমান না!)", "নামে স্পেস চলবে না: `my_name` ঠিক, `my name` ভুল", "বাক্সের নাম কোটেশন ছাড়া লেখো"] },
      ],
      quiz: {
        q: "`x = 5` লেখার পর `print(\"x\")` কী দেখাবে?",
        options: ["5", "x"],
        answer: 1,
        explain: "কোটেশন দিলে সেটা শুধু লেখা x। বাক্সের ভেতরের জিনিস চাইলে লেখো print(x)।",
      },
      task: [
        "`name` নামে একটা বাক্স বানাও, ভেতরে তোমার নাম রাখো",
        "`age` নামে বাক্সে তোমার বয়স রাখো (সংখ্যা, কোটেশন ছাড়া)",
        "দুটোই `print()` করো",
      ],
      starter: "# নিচে লেখো\n",
      solution: py`
        name = "রাফি"
        age = 13
        print(name)
        print(age)
      `,
      hints: ["name = \"তোমার নাম\"", "age = 13 — এখানে কোটেশন লাগবে না।", "print(name) আর print(age)"],
      tests: [
        {
          check: py`
            assert "name" in globals(), "name নামে কোনো বাক্স পাইনি।"
            assert isinstance(name, str), "name এর ভেতরে লেখা থাকবে, কোটেশনের ভেতরে।"
            assert "age" in globals(), "age নামে কোনো বাক্স পাইনি।"
            assert isinstance(age, int), "age এ সংখ্যা রাখো, কোটেশন ছাড়া। যেমন: age = 13"
            assert name in _out and str(age) in _out, "name আর age দুটোই print() করো।"
          `,
        },
      ],
    },
    {
      id: "c2-2",
      title: "সংখ্যা আর অংক",
      story: "আমার কাছে 25টা চকলেট আছে 🍫। 4 জন বন্ধুকে সমান ভাগ করে দিতে চাই। কে কয়টা পাবে?",
      learn: [
        { t: "list", items: ["`+` যোগ, `-` বিয়োগ", "`*` গুণ, `/` ভাগ", "`//` শুধু ভাগফল (দশমিক ছাড়া)", "`%` ভাগশেষ"] },
        { t: "code", code: py`
          print(7 / 2)
          print(7 // 2)
          print(7 % 2)
        `, run: true },
        { t: "tip", text: "7 কে 2 দিয়ে ভাগ করলে প্রত্যেকে পায় 3টা (`7 // 2`), বাকি থাকে 1টা (`7 % 2`)।" },
      ],
      task: [
        "`chocolates = 25` আর `friends = 4` দেওয়া আছে",
        "`each` বাক্সে রাখো প্রত্যেকে কয়টা পাবে (`//` দিয়ে)",
        "`left` বাক্সে রাখো কয়টা বাকি থাকবে (`%` দিয়ে)",
        "দুটোই print করো",
      ],
      starter: py`
        chocolates = 25
        friends = 4

        # each = ?
        # left = ?
      `,
      solution: py`
        chocolates = 25
        friends = 4

        each = chocolates // friends
        left = chocolates % friends
        print(each)
        print(left)
      `,
      hints: ["each = chocolates // friends", "left = chocolates % friends"],
      tests: [
        {
          check: py`
            assert "each" in globals(), "each নামে বাক্স বানাও।"
            assert "left" in globals(), "left নামে বাক্স বানাও।"
            assert each == chocolates // friends, "each ঠিক হয়নি। chocolates // friends লেখো।"
            assert left == chocolates % friends, "left ঠিক হয়নি। chocolates % friends লেখো।"
            assert "//" in _code and "%" in _code, "সংখ্যা নিজে বসিয়ো না, // আর % দিয়ে হিসাব করাও।"
            assert str(each) in _out and str(left) in _out, "each আর left দুটোই print করো।"
          `,
        },
      ],
    },
    {
      id: "c2-3",
      title: "f-string — লেখার ভেতর বাক্স",
      story: "আমি সবাইকে শুধু 'হ্যালো' বলি। কিন্তু নাম ধরে ডাকলে বেশি ভালো লাগে, তাই না? 😊",
      learn: [
        { t: "p", text: "লেখা আর বাক্স একসাথে দেখাতে কোটেশনের আগে `f` দাও, আর বাক্সের নামটা `{ }` এর ভেতরে রাখো।" },
        { t: "code", code: py`
          name = "মিম"
          print(f"হ্যালো {name}!")
        `, run: true },
        { t: "p", text: "একে বলে **f-string**। এক লাইনে অনেকগুলো বাক্সও বসানো যায়।" },
        { t: "code", code: py`
          name = "রাফি"
          age = 12
          print(f"{name} এর বয়স {age} বছর")
        `, run: true },
      ],
      task: [
        "`friend` বাক্সে তোমার এক বন্ধুর নাম রাখো",
        "f-string দিয়ে দেখাও: `হ্যালো <বন্ধুর নাম>, কেমন আছো?`",
      ],
      starter: py`
        friend = ""
      `,
      solution: py`
        friend = "তানভীর"
        print(f"হ্যালো {friend}, কেমন আছো?")
      `,
      hints: ["কোটেশনের আগে f দিতে ভুলো না: f\"...\"", "print(f\"হ্যালো {friend}, কেমন আছো?\")"],
      tests: [
        {
          check: py`
            assert "friend" in globals() and isinstance(friend, str) and friend.strip(), "friend বাক্সে একটা নাম রাখো।"
            assert ('f"' in _code) or ("f'" in _code), "f-string ব্যবহার করো: print(f\"...{friend}...\")"
            assert f"হ্যালো {friend}, কেমন আছো?" in _out, "লেখাটা হুবহু এরকম হবে: হ্যালো " + friend + ", কেমন আছো?"
          `,
        },
      ],
    },
    {
      id: "c2-4",
      title: "input() — প্রশ্ন করা",
      story: "আমি তো জানিই না কার সাথে কথা বলছি! 🤔 আগে প্রশ্ন করা শিখি।",
      learn: [
        { t: "p", text: "`input()` প্রোগ্রাম থামিয়ে ইউজারের কাছে উত্তর চায়। উত্তরটা একটা বাক্সে রেখে দিই।" },
        { t: "code", code: py`
          name = input("তোমার নাম কী? ")
          print(f"হাই {name}!")
        `, run: true },
        { t: "tip", text: "▶ চালাও চাপলে উপরে একটা ছোট বক্স আসবে। সেখানে উত্তর লিখে **OK** চাপো।" },
      ],
      task: [
        "`input()` দিয়ে জিজ্ঞেস করো: `তোমার প্রিয় খাবার কী? `",
        "উত্তরটা `food` বাক্সে রাখো",
        "দেখাও: `ওয়াও! আমিও <food> পছন্দ করি`",
      ],
      starter: "# food = input(...)\n",
      solution: py`
        food = input("তোমার প্রিয় খাবার কী? ")
        print(f"ওয়াও! আমিও {food} পছন্দ করি")
      `,
      hints: ["food = input(\"তোমার প্রিয় খাবার কী? \")", "তারপর f-string দিয়ে print করো।"],
      tests: [
        {
          inputs: ["বিরিয়ানি"],
          check: py`
            assert "input(" in _code, "input() দিয়ে প্রশ্ন করো।"
            assert "ওয়াও! আমিও বিরিয়ানি পছন্দ করি" in _out, "উত্তর 'বিরিয়ানি' দিলে দেখানোর কথা: ওয়াও! আমিও বিরিয়ানি পছন্দ করি"
          `,
        },
        {
          inputs: ["ফুচকা"],
          check: py`
            assert "ওয়াও! আমিও ফুচকা পছন্দ করি" in _out, "উত্তর 'ফুচকা' দিলে দেখানোর কথা: ওয়াও! আমিও ফুচকা পছন্দ করি"
          `,
        },
      ],
    },
    {
      id: "c2-5",
      title: "int() — লেখাকে সংখ্যা বানানো",
      story: "কেউ বলল তার বয়স 12। আমি হিসাব করলাম পরের বছর হবে... '121'?! 😵 কোথাও গড়বড় আছে।",
      learn: [
        { t: "p", text: "`input()` সবসময় **লেখা** দেয়, সংখ্যা না। তাই সেটা দিয়ে অংক করা যায় না।" },
        { t: "p", text: "লেখাকে সংখ্যা বানাতে `int()` দিয়ে মুড়িয়ে দাও।" },
        { t: "code", code: py`
          age = int(input("বয়স কত? "))
          print(age + 1)
        `, run: true },
        { t: "list", items: ["`int()` — পূর্ণ সংখ্যা: 5, 12, 100", "`float()` — দশমিক সংখ্যা: 2.5, 99.9", "`str()` — সংখ্যাকে লেখা বানায়"] },
      ],
      quiz: {
        q: "`\"5\" + \"5\"` এর উত্তর কী?",
        options: ["10", "55", "ভুল দেখাবে"],
        answer: 1,
        explain: "দুটোই লেখা, তাই পাশাপাশি জুড়ে 55 হয়ে যায়।",
      },
      task: [
        "জিজ্ঞেস করো: `তোমার বয়স কত? ` — উত্তর `int()` দিয়ে সংখ্যা বানিয়ে `age` এ রাখো",
        "দেখাও: `5 বছর পর তোমার বয়স হবে <age + 5>`",
      ],
      starter: "",
      solution: py`
        age = int(input("তোমার বয়স কত? "))
        print(f"5 বছর পর তোমার বয়স হবে {age + 5}")
      `,
      hints: ["age = int(input(\"তোমার বয়স কত? \"))", "{ } এর ভেতরে অংকও লেখা যায়: {age + 5}"],
      tests: [
        { inputs: ["12"], check: py`assert "5 বছর পর তোমার বয়স হবে 17" in _out, "বয়স 12 দিলে দেখানোর কথা: 5 বছর পর তোমার বয়স হবে 17"` },
        { inputs: ["8"], check: py`assert "5 বছর পর তোমার বয়স হবে 13" in _out, "বয়স 8 দিলে দেখানোর কথা: 5 বছর পর তোমার বয়স হবে 13"` },
      ],
    },
  ],
};

export const ch3: Chapter = {
  id: "c3",
  kind: "learn",
  emoji: "🔀",
  title: "সিদ্ধান্ত নেওয়া",
  desc: "True/False, if, else, elif — কম্পিউটারকে ভাবতে শেখানো",
  lessons: [
    {
      id: "c3-1",
      title: "True আর False",
      story: "এখন আমি ভাবতে শিখবো! 🧠 প্রথমে শিখি কোনটা সত্যি আর কোনটা মিথ্যা।",
      learn: [
        { t: "p", text: "তুলনা করলে Python উত্তর দেয় `True` (সত্য) অথবা `False` (মিথ্যা)।" },
        { t: "list", items: ["`==` সমান কিনা", "`!=` সমান না", "`>` বড়, `<` ছোট", "`>=` বড় বা সমান, `<=` ছোট বা সমান"] },
        { t: "code", code: py`
          print(10 > 5)
          print(3 == 4)
          print(7 != 2)
        `, run: true },
        { t: "tip", text: "`=` মানে বাক্সে রাখা, `==` মানে তুলনা করা। গুলিয়ে ফেলো না!" },
      ],
      quiz: {
        q: "`print(5 >= 5)` কী দেখাবে?",
        options: ["True", "False"],
        answer: 0,
        explain: "5 বড় না, কিন্তু সমান — তাই True।",
      },
      task: [
        "`marks = 45` দেওয়া আছে",
        "`passed` বাক্সে রাখো: marks কি 33 বা তার বেশি? (`>=` দিয়ে)",
        "`passed` print করো",
      ],
      starter: py`
        marks = 45
      `,
      solution: py`
        marks = 45
        passed = marks >= 33
        print(passed)
      `,
      hints: ["passed = marks >= 33"],
      tests: [
        {
          check: py`
            assert "passed" in globals(), "passed নামে বাক্স বানাও।"
            assert ">=" in _code, ">= দিয়ে তুলনা করো।"
            assert passed is True, "marks 45, তাই passed এ True আসার কথা।"
            assert "True" in _out, "passed print করো।"
          `,
        },
      ],
    },
    {
      id: "c3-2",
      title: "if আর else",
      story: "রেজাল্ট বের হয়েছে! 📄 আমি নম্বর দেখে বলতে চাই পাস না ফেল।",
      learn: [
        { t: "p", text: "`if` মানে 'যদি'। শর্ত সত্য হলে ভেতরের কাজটা হয়। না হলে `else` এর কাজটা হয়।" },
        { t: "code", code: py`
          marks = 70
          if marks >= 33:
              print("পাস! 🎉")
          else:
              print("ফেল 😢")
        `, run: true },
        { t: "list", items: ["`if` আর `else` এর শেষে কোলন `:` লাগে", "ভেতরের লাইন ৪টা স্পেস সরিয়ে লেখো", "`else` এর কোনো শর্ত লাগে না"] },
      ],
      task: [
        "নম্বর নাও: `কত নম্বর পেয়েছো? ` (int)",
        "33 বা বেশি হলে দেখাও `পাস`",
        "না হলে দেখাও `ফেল`",
      ],
      starter: py`
        marks = int(input("কত নম্বর পেয়েছো? "))
      `,
      solution: py`
        marks = int(input("কত নম্বর পেয়েছো? "))
        if marks >= 33:
            print("পাস")
        else:
            print("ফেল")
      `,
      hints: ["if marks >= 33:", "print এর লাইনটা ৪ স্পেস ভেতরে।"],
      tests: [
        { inputs: ["50"], check: py`assert "পাস" in _out and "ফেল" not in _out, "50 পেলে শুধু 'পাস' দেখানোর কথা।"` },
        { inputs: ["20"], check: py`assert "ফেল" in _out and "পাস" not in _out, "20 পেলে শুধু 'ফেল' দেখানোর কথা।"` },
        { inputs: ["33"], check: py`assert "পাস" in _out and "ফেল" not in _out, "ঠিক 33 পেলেও 'পাস'। >= ব্যবহার করেছো?"` },
      ],
    },
    {
      id: "c3-3",
      title: "elif — অনেকগুলো পথ",
      story: "শুধু পাস-ফেল না, আমি গ্রেডও বলতে চাই — A+, A, B... 🏅",
      learn: [
        { t: "p", text: "অনেকগুলো শর্ত থাকলে `elif` ব্যবহার করি। Python উপর থেকে একটা একটা দেখে, প্রথম যেটা সত্য সেটাই চালায়।" },
        { t: "code", code: py`
          temp = 30
          if temp >= 35:
              print("খুব গরম 🥵")
          elif temp >= 25:
              print("আরামদায়ক 😊")
          else:
              print("ঠান্ডা 🥶")
        `, run: true },
        { t: "tip", text: "বড় শর্তটা আগে লেখো। নাহলে 90 নম্বরও ছোট গ্রেড পেয়ে যাবে!" },
      ],
      task: [
        "নম্বর অনুযায়ী শুধু গ্রেডটা দেখাও:",
        "80+ → `A+`, 70+ → `A`, 60+ → `A-`, 50+ → `B`",
        "40+ → `C`, 33+ → `D`, তার নিচে → `F`",
      ],
      starter: py`
        marks = int(input("নম্বর কত? "))

        if marks >= 80:
            print("A+")
        # বাকিগুলো elif দিয়ে লেখো
      `,
      solution: py`
        marks = int(input("নম্বর কত? "))

        if marks >= 80:
            print("A+")
        elif marks >= 70:
            print("A")
        elif marks >= 60:
            print("A-")
        elif marks >= 50:
            print("B")
        elif marks >= 40:
            print("C")
        elif marks >= 33:
            print("D")
        else:
            print("F")
      `,
      hints: ["elif marks >= 70:\n    print(\"A\")", "সবার শেষে else: দিয়ে F"],
      tests: [
        ["85", "A+"], ["75", "A"], ["62", "A-"], ["51", "B"], ["40", "C"], ["33", "D"], ["12", "F"],
      ].map(([m, g]) => ({
        inputs: [m],
        check: `assert _lines and _lines[-1].endswith("${g}") and _lines[-1].split()[-1] == "${g}", "${m} নম্বর পেলে গ্রেড ${g} দেখানোর কথা।"`,
      })),
    },
    {
      id: "c3-4",
      title: "and, or — দুই শর্ত একসাথে",
      story: "আমার এক বন্ধু রোলার কোস্টারে উঠতে চায় 🎢। নিয়ম: বয়স 10 বা বেশি **আর** উচ্চতা 120 সেমি বা বেশি।",
      learn: [
        { t: "list", items: ["`and` — দুইটা শর্তই সত্য হতে হবে", "`or` — যেকোনো একটা সত্য হলেই চলবে", "`not` — উল্টে দেয়"] },
        { t: "code", code: py`
          age = 12
          has_ticket = True
          if age >= 10 and has_ticket:
              print("ঢুকতে পারো")
          else:
              print("ঢুকতে পারবে না")
        `, run: true },
      ],
      quiz: {
        q: "`True or False` এর উত্তর কী?",
        options: ["True", "False"],
        answer: 0,
        explain: "or এ একটা সত্য হলেই পুরোটা সত্য।",
      },
      task: [
        "বয়স নাও: `বয়স কত? ` (int)",
        "উচ্চতা নাও: `উচ্চতা কত সেমি? ` (int)",
        "দুটো শর্তই মিললে দেখাও `উঠতে পারো 🎢`",
        "না মিললে দেখাও `দুঃখিত, এখনো না`",
      ],
      starter: "",
      solution: py`
        age = int(input("বয়স কত? "))
        height = int(input("উচ্চতা কত সেমি? "))
        if age >= 10 and height >= 120:
            print("উঠতে পারো 🎢")
        else:
            print("দুঃখিত, এখনো না")
      `,
      hints: ["দুইটা input লাগবে, দুটোই int()", "if age >= 10 and height >= 120:"],
      tests: [
        { inputs: ["12", "130"], check: py`
            assert "and" in _code, "and দিয়ে দুইটা শর্ত জোড়া লাগাও।"
            assert "উঠতে পারো" in _out, "বয়স 12, উচ্চতা 130 হলে উঠতে পারবে।"
          ` },
        { inputs: ["12", "110"], check: py`assert "দুঃখিত" in _out and "উঠতে পারো" not in _out, "উচ্চতা 110 হলে উঠতে পারবে না।"` },
        { inputs: ["8", "130"], check: py`assert "দুঃখিত" in _out and "উঠতে পারো" not in _out, "বয়স 8 হলে উঠতে পারবে না।"` },
      ],
    },
  ],
};

export const ch4: Chapter = {
  id: "c4",
  kind: "learn",
  emoji: "🔁",
  title: "লুপ — বারবার করা",
  desc: "for, range, while, break — একই কাজ হাজার বার",
  lessons: [
    {
      id: "c4-1",
      title: "for আর range()",
      story: "স্যার শাস্তি দিয়েছেন: 'আমি আর দুষ্টুমি করবো না' 100 বার লিখতে হবে 😩। হাতে লিখলে তো সারাদিন লাগবে!",
      learn: [
        { t: "p", text: "`for` লুপ একই কাজ বারবার করে।" },
        { t: "code", code: py`
          for i in range(5):
              print("আমি আর দুষ্টুমি করবো না")
        `, run: true },
        { t: "p", text: "`range(5)` মানে 0, 1, 2, 3, 4 — মোট ৫ বার। প্রতিবার `i` তে নম্বরটা থাকে।" },
        { t: "code", code: py`
          for i in range(1, 6):
              print(i)
        `, run: true },
        { t: "tip", text: "`range(1, 6)` চলে 1 থেকে 5 পর্যন্ত। শেষ সংখ্যাটা বাদ যায়!" },
      ],
      quiz: {
        q: "`for i in range(3):` লুপটা কয়বার চলবে?",
        options: ["2 বার", "3 বার", "4 বার"],
        answer: 1,
        explain: "range(3) মানে 0, 1, 2 — মোট ৩ বার।",
      },
      task: ["`for` আর `range()` দিয়ে 1 থেকে 10 পর্যন্ত সংখ্যা দেখাও, প্রতি লাইনে একটা"],
      starter: "",
      solution: py`
        for i in range(1, 11):
            print(i)
      `,
      hints: ["range(1, 11) — কারণ শেষেরটা বাদ যায়।"],
      tests: [
        {
          check: py`
            assert "for" in _code, "for লুপ ব্যবহার করো।"
            assert _lines == [str(i) for i in range(1, 11)], "1 থেকে 10 পর্যন্ত, প্রতি লাইনে একটা সংখ্যা আসার কথা।"
          `,
        },
      ],
    },
    {
      id: "c4-2",
      title: "নামতা মেশিন",
      story: "ছোট ভাই নামতা মুখস্থ করতে পারছে না 📚। চলো আমি যেকোনো নামতা বানিয়ে দিই!",
      learn: [
        { t: "p", text: "লুপের ভেতরে `i` ব্যবহার করে প্রতিবার আলাদা কাজ করা যায়।" },
        { t: "code", code: py`
          n = 3
          for i in range(1, 4):
              print(f"{n} x {i} = {n * i}")
        `, run: true },
      ],
      task: [
        "একটা সংখ্যা নাও: `কোন নামতা? ` (int)",
        "1 থেকে 10 পর্যন্ত নামতা দেখাও, এভাবে: `5 x 1 = 5`",
      ],
      starter: "",
      solution: py`
        n = int(input("কোন নামতা? "))
        for i in range(1, 11):
            print(f"{n} x {i} = {n * i}")
      `,
      hints: ["উদাহরণের মতোই, শুধু n আসবে input থেকে আর range(1, 11)।"],
      tests: [
        { inputs: ["5"], check: py`
            for i in range(1, 11):
                assert f"5 x {i} = {5 * i}" in _lines, f"5 দিলে একটা লাইন থাকার কথা: 5 x {i} = {5 * i}"
          ` },
        { inputs: ["7"], check: py`
            for i in range(1, 11):
                assert f"7 x {i} = {7 * i}" in _lines, f"7 দিলে একটা লাইন থাকার কথা: 7 x {i} = {7 * i}"
          ` },
      ],
    },
    {
      id: "c4-3",
      title: "while — যতক্ষণ চলে",
      story: "রকেট উড়বে! 🚀 তার আগে কাউন্টডাউন: 10, 9, 8 ... 1",
      learn: [
        { t: "p", text: "`while` লুপ চলতেই থাকে, যতক্ষণ শর্তটা সত্য।" },
        { t: "code", code: py`
          n = 3
          while n > 0:
              print(n)
              n = n - 1
          print("শেষ!")
        `, run: true },
        { t: "tip", text: "লুপের ভেতরে `n` কমাতে ভুলে গেলে লুপ কখনো থামবে না!" },
      ],
      task: [
        "`count = 10` দেওয়া আছে",
        "`while` দিয়ে 10 থেকে 1 পর্যন্ত দেখাও",
        "শেষে দেখাও: `উড়াল! 🚀`",
      ],
      starter: py`
        count = 10
      `,
      solution: py`
        count = 10
        while count > 0:
            print(count)
            count = count - 1
        print("উড়াল! 🚀")
      `,
      hints: ["while count > 0:", "ভেতরে count = count - 1 দিতে ভুলো না।"],
      tests: [
        {
          check: py`
            assert "while" in _code, "while লুপ ব্যবহার করো।"
            assert _lines[:10] == [str(i) for i in range(10, 0, -1)], "প্রথমে 10 থেকে 1 পর্যন্ত, প্রতি লাইনে একটা।"
            assert len(_lines) == 11 and "উড়াল" in _lines[-1], "শেষ লাইনে আসবে: উড়াল! 🚀"
          `,
        },
      ],
    },
    {
      id: "c4-4",
      title: "break — লুপ থামানো",
      story: "আমার একটা গোপন দরজা আছে 🚪। সঠিক পাসওয়ার্ড না বলা পর্যন্ত খুলবে না!",
      learn: [
        { t: "p", text: "`while True:` এমন লুপ যেটা নিজে থেকে থামে না। থামাতে হয় `break` দিয়ে।" },
        { t: "code", code: py`
          while True:
              ans = input("2 + 2 = ? ")
              if ans == "4":
                  print("ঠিক!")
                  break
              print("আবার চেষ্টা করো")
        `, run: true },
      ],
      task: [
        "`while True:` লুপে জিজ্ঞেস করো: `পাসওয়ার্ড? `",
        "উত্তর `python` হলে দেখাও `দরজা খুলে গেল! 🚪` আর `break`",
        "না হলে দেখাও `ভুল পাসওয়ার্ড`",
      ],
      starter: "",
      solution: py`
        while True:
            password = input("পাসওয়ার্ড? ")
            if password == "python":
                print("দরজা খুলে গেল! 🚪")
                break
            print("ভুল পাসওয়ার্ড")
      `,
      hints: ["উদাহরণটা দেখো — প্রায় একই রকম।", "if password == \"python\":"],
      tests: [
        { inputs: ["abc", "123", "python"], check: py`
            assert "break" in _code, "break দিয়ে লুপ থামাও।"
            assert _out.count("ভুল পাসওয়ার্ড") == 2, "দুইবার ভুল দিলে দুইবার 'ভুল পাসওয়ার্ড' দেখানোর কথা।"
            assert "দরজা খুলে গেল" in _out, "python দিলে দরজা খোলার কথা।"
          ` },
        { inputs: ["python"], check: py`assert "দরজা খুলে গেল" in _out and "ভুল" not in _out, "প্রথমবারেই ঠিক দিলে সাথে সাথে দরজা খুলবে।"` },
      ],
    },
  ],
};
