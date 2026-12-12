import { py, type Chapter } from "./types";

export const ch5: Chapter = {
  id: "c5",
  kind: "learn",
  emoji: "📋",
  title: "লিস্ট",
  desc: "এক বাক্সে অনেক জিনিস — লিস্ট বানানো, যোগ করা, ঘুরে দেখা",
  lessons: [
    {
      id: "c5-1",
      title: "লিস্ট বানানো",
      story: "আমার অনেক বন্ধু! 👫 প্রত্যেকের জন্য আলাদা বাক্স বানালে তো ঘর ভরে যাবে।",
      learn: [
        { t: "p", text: "**লিস্ট** হলো এক বাক্সে অনেক জিনিস, পরপর সাজানো। `[ ]` দিয়ে বানাই, কমা দিয়ে আলাদা করি।" },
        { t: "code", code: py`
          friends = ["রাফি", "মিম", "তানভীর"]
          print(friends[0])
          print(friends[2])
          print(len(friends))
        `, run: true },
        { t: "list", items: ["গোনা শুরু হয় **0** থেকে: প্রথমটা `[0]`", "`[-1]` মানে একদম শেষেরটা", "`len()` বলে লিস্টে কয়টা জিনিস আছে"] },
      ],
      quiz: {
        q: "`colors = [\"লাল\", \"নীল\", \"সবুজ\"]` হলে `colors[1]` কী?",
        options: ["লাল", "নীল", "সবুজ"],
        answer: 1,
        explain: "গোনা 0 থেকে: লাল = 0, নীল = 1, সবুজ = 2।",
      },
      task: [
        "`fruits` লিস্টে ৪টা ফলের নাম রাখো",
        "প্রথম ফলটা print করো",
        "শেষ ফলটা print করো (`[-1]` দিয়ে)",
        "কয়টা ফল আছে `len()` দিয়ে দেখাও",
      ],
      starter: "",
      solution: py`
        fruits = ["আম", "কাঁঠাল", "লিচু", "কলা"]
        print(fruits[0])
        print(fruits[-1])
        print(len(fruits))
      `,
      hints: ["fruits = [\"আম\", \"কাঁঠাল\", \"লিচু\", \"কলা\"]", "print(fruits[0]), print(fruits[-1]), print(len(fruits))"],
      tests: [
        {
          check: py`
            assert "fruits" in globals() and isinstance(fruits, list), "fruits নামে একটা লিস্ট বানাও: [ ] দিয়ে।"
            assert len(fruits) >= 4, "লিস্টে অন্তত ৪টা ফল রাখো।"
            assert "[-1]" in _code, "শেষ ফলের জন্য [-1] ব্যবহার করো।"
            assert len(_lines) >= 3, "৩টা লাইন দেখানোর কথা।"
            assert _lines[0] == str(fruits[0]), "প্রথম লাইনে প্রথম ফলটা আসবে।"
            assert _lines[1] == str(fruits[-1]), "দ্বিতীয় লাইনে শেষ ফলটা আসবে।"
            assert _lines[2] == str(len(fruits)), "তৃতীয় লাইনে ফলের সংখ্যা আসবে।"
          `,
        },
      ],
    },
    {
      id: "c5-2",
      title: "append আর লিস্টে লুপ",
      story: "বাজারে যাবো 🛒! একটা বাজারের লিস্ট বানাই, পরে দরকার মতো জিনিস যোগ করবো।",
      learn: [
        { t: "p", text: "`append()` দিয়ে লিস্টের শেষে নতুন জিনিস যোগ হয়।" },
        { t: "code", code: py`
          items = ["চাল", "ডাল"]
          items.append("ডিম")
          print(items)
        `, run: true },
        { t: "p", text: "`for` দিয়ে লিস্টের প্রতিটা জিনিস একটা একটা করে পাওয়া যায়:" },
        { t: "code", code: py`
          items = ["চাল", "ডাল", "ডিম"]
          for item in items:
              print("কিনতে হবে:", item)
        `, run: true },
      ],
      task: [
        "`bazar` লিস্টে আছে চাল আর ডাল",
        "`append()` দিয়ে `ডিম` আর `আলু` যোগ করো",
        "`for` লুপ দিয়ে প্রতিটা দেখাও এভাবে: `✓ চাল`",
      ],
      starter: py`
        bazar = ["চাল", "ডাল"]
      `,
      solution: py`
        bazar = ["চাল", "ডাল"]
        bazar.append("ডিম")
        bazar.append("আলু")
        for item in bazar:
            print(f"✓ {item}")
      `,
      hints: ["bazar.append(\"ডিম\")", "for item in bazar:\n    print(f\"✓ {item}\")"],
      tests: [
        {
          check: py`
            assert "append" in _code, "append() দিয়ে যোগ করো।"
            assert bazar == ["চাল", "ডাল", "ডিম", "আলু"], "শেষে লিস্ট হবে: চাল, ডাল, ডিম, আলু"
            assert "for" in _code, "for লুপ ব্যবহার করো।"
            for item in bazar:
                assert f"✓ {item}" in _lines, f"এই লাইনটা পাইনি: ✓ {item}"
          `,
        },
      ],
    },
    {
      id: "c5-3",
      title: "sum, max, min",
      story: "এই মাসে আমি ৫টা পরীক্ষা দিয়েছি 📊। মোট কত, গড় কত, সবচেয়ে বেশি কত — বের করতে চাই।",
      learn: [
        { t: "list", items: ["`sum(list)` — সব যোগ করে", "`max(list)` — সবচেয়ে বড়টা দেয়", "`min(list)` — সবচেয়ে ছোটটা দেয়"] },
        { t: "code", code: py`
          nums = [4, 9, 2]
          print(sum(nums))
          print(max(nums))
          print(min(nums))
        `, run: true },
      ],
      task: [
        "`scores` লিস্ট দেওয়া আছে",
        "`total` এ যোগফল রাখো",
        "`average` এ গড় রাখো (যোগফল ÷ কয়টা)",
        "`best` এ সবচেয়ে বেশি নম্বর রাখো",
        "তিনটাই print করো",
      ],
      starter: py`
        scores = [78, 92, 65, 88, 81]
      `,
      solution: py`
        scores = [78, 92, 65, 88, 81]
        total = sum(scores)
        average = total / len(scores)
        best = max(scores)
        print(total)
        print(average)
        print(best)
      `,
      hints: ["total = sum(scores)", "average = total / len(scores)"],
      tests: [
        {
          check: py`
            for v in ["total", "average", "best"]:
                assert v in globals(), v + " নামে বাক্স পাইনি।"
            assert total == sum(scores), "total ঠিক হয়নি। sum(scores) লেখো।"
            assert abs(average - sum(scores) / len(scores)) < 0.01, "average ঠিক হয়নি। total / len(scores) লেখো।"
            assert best == max(scores), "best ঠিক হয়নি। max(scores) লেখো।"
            assert "sum(" in _code and "max(" in _code, "নিজে হিসাব না করে sum() আর max() ব্যবহার করো।"
            assert str(total) in _out and str(best) in _out and str(average) in _out, "তিনটাই print করো।"
          `,
        },
      ],
    },
  ],
};

export const ch6: Chapter = {
  id: "c6",
  kind: "learn",
  emoji: "🧩",
  title: "ফাংশন",
  desc: "নিজের কমান্ড বানানো — def, প্যারামিটার, return",
  lessons: [
    {
      id: "c6-1",
      title: "def — নিজের কমান্ড",
      story: "প্রতিদিন সকালে আমাকে একই শুভেচ্ছা দিতে হয় 🌅। বারবার একই লাইন লিখতে বিরক্ত লাগে!",
      learn: [
        { t: "p", text: "**ফাংশন** হলো নিজের বানানো কমান্ড। একবার `def` দিয়ে বানাও, তারপর যতবার খুশি নাম ধরে ডাকো।" },
        { t: "code", code: py`
          def hello():
              print("শুভ সকাল!")
              print("দিনটা ভালো কাটুক")

          hello()
          hello()
        `, run: true },
        { t: "list", items: ["`def` এর পর নাম, তারপর `()` আর `:`", "ভেতরের লাইন ৪ স্পেস সরানো", "ডাকার সময় নামের পর `()` দিতে ভুলো না"] },
      ],
      task: [
        "`cheer` নামে একটা ফাংশন বানাও, যেটা দেখায়: `সাবাশ! 👏` আর `চালিয়ে যাও!`",
        "ফাংশনটা ৩ বার ডাকো",
      ],
      starter: "",
      solution: py`
        def cheer():
            print("সাবাশ! 👏")
            print("চালিয়ে যাও!")

        cheer()
        cheer()
        cheer()
      `,
      hints: ["def cheer():", "নিচে ৩ বার: cheer()"],
      tests: [
        {
          check: py`
            assert "def cheer" in _code, "def cheer(): দিয়ে ফাংশন বানাও।"
            assert _out.count("সাবাশ") == 3, "সাবাশ ৩ বার দেখানোর কথা। ফাংশনটা ৩ বার ডেকেছো?"
            assert _out.count("চালিয়ে যাও") == 3, "চালিয়ে যাও ৩ বার দেখানোর কথা।"
          `,
        },
      ],
    },
    {
      id: "c6-2",
      title: "প্যারামিটার — ফাংশনে জিনিস পাঠানো",
      story: "সবাইকে একই কথা বললে হবে না। প্রত্যেককে নাম ধরে জন্মদিনের শুভেচ্ছা দিতে চাই 🎂",
      learn: [
        { t: "p", text: "ফাংশনের ব্র্যাকেটে একটা বাক্সের নাম দিলে, ডাকার সময় সেখানে জিনিস পাঠানো যায়। একে বলে **প্যারামিটার**।" },
        { t: "code", code: py`
          def greet(name):
              print(f"হ্যালো {name}!")

          greet("রাফি")
          greet("মিম")
        `, run: true },
      ],
      task: [
        "`birthday(name)` ফাংশন বানাও",
        "সেটা দেখাবে: `শুভ জন্মদিন <name>! 🎂`",
        "দুইজন আলাদা মানুষের নাম দিয়ে ডাকো",
      ],
      starter: "",
      solution: py`
        def birthday(name):
            print(f"শুভ জন্মদিন {name}! 🎂")

        birthday("আম্মু")
        birthday("রাফি")
      `,
      hints: ["def birthday(name):", "birthday(\"আম্মু\")"],
      tests: [
        {
          check: py`
            assert "birthday" in globals() and callable(birthday), "birthday নামে ফাংশন বানাও।"
            assert "শুভ জন্মদিন টেস্ট!" in _capture(birthday, "টেস্ট"), "birthday(\"টেস্ট\") দিলে দেখানোর কথা: শুভ জন্মদিন টেস্ট! 🎂"
            assert _out.count("শুভ জন্মদিন") >= 2, "দুইজনের নাম দিয়ে ফাংশনটা ২ বার ডাকো।"
          `,
        },
      ],
    },
    {
      id: "c6-3",
      title: "return — উত্তর ফেরত দেওয়া",
      story: "হিসাব করে উত্তরটা আমার হাতে দাও, আমি পরে কাজে লাগাবো 🎁",
      learn: [
        { t: "p", text: "`print()` শুধু স্ক্রিনে দেখায়। `return` উত্তরটা ফেরত দেয় — সেটা বাক্সে রেখে পরে ব্যবহার করা যায়।" },
        { t: "code", code: py`
          def double(n):
              return n * 2

          x = double(5)
          print(x + 1)
        `, run: true },
      ],
      quiz: {
        q: "`return` আর `print` এর পার্থক্য কী?",
        options: ["কোনো পার্থক্য নেই", "return উত্তর ফেরত দেয়, print শুধু দেখায়", "print উত্তর ফেরত দেয়"],
        answer: 1,
        explain: "return করা উত্তর বাক্সে রাখা যায়, অংকে ব্যবহার করা যায়।",
      },
      task: [
        "`area(length, width)` ফাংশন বানাও যেটা ক্ষেত্রফল (length × width) `return` করে",
        "`area(5, 3)` এর উত্তর print করো",
      ],
      starter: "",
      solution: py`
        def area(length, width):
            return length * width

        print(area(5, 3))
      `,
      hints: ["দুইটা প্যারামিটার কমা দিয়ে: def area(length, width):", "return length * width"],
      tests: [
        {
          check: py`
            assert "area" in globals() and callable(area), "area নামে ফাংশন বানাও।"
            assert "return" in _code, "উত্তরটা return করো।"
            assert area(5, 3) == 15, "area(5, 3) এর উত্তর 15 হওয়ার কথা।"
            assert area(2, 7) == 14, "area(2, 7) এর উত্তর 14 হওয়ার কথা।"
            assert "15" in _lines, "area(5, 3) এর উত্তর print করো।"
          `,
        },
      ],
    },
  ],
};

export const ch7: Chapter = {
  id: "c7",
  kind: "learn",
  emoji: "📖",
  title: "ডিকশনারি",
  desc: "নাম আর মান জোড়ায় জোড়ায় রাখা",
  lessons: [
    {
      id: "c7-1",
      title: "ডিকশনারি বানানো",
      story: "আমার বন্ধু রাফির সব তথ্য একসাথে রাখতে চাই — নাম, ক্লাস, প্রিয় খেলা 📇",
      learn: [
        { t: "p", text: "**ডিকশনারি** জিনিস রাখে জোড়ায় জোড়ায়: একটা **key** (নাম) আর তার **value** (মান)। ঠিক অভিধানের মতো — শব্দ দেখে অর্থ খোঁজা।" },
        { t: "code", code: py`
          student = {"name": "রাফি", "class": 7}
          print(student["name"])
          student["game"] = "ক্রিকেট"
          print(student)
        `, run: true },
        { t: "list", items: ["`{ }` দিয়ে বানাই: `key: value`", "`student[\"name\"]` দিয়ে মান বের করি", "`student[\"game\"] = ...` দিয়ে নতুন জিনিস যোগ করি"] },
      ],
      task: [
        "`me` নামে ডিকশনারি বানাও, তিনটা key: `name`, `class`, `school`",
        "`me[\"name\"]` print করো",
        "নতুন key `hobby` যোগ করো",
      ],
      starter: "",
      solution: py`
        me = {"name": "রাফি", "class": 8, "school": "আইডিয়াল স্কুল"}
        print(me["name"])
        me["hobby"] = "ফুটবল"
      `,
      hints: ["me = {\"name\": \"...\", \"class\": 8, \"school\": \"...\"}", "me[\"hobby\"] = \"ফুটবল\""],
      tests: [
        {
          check: py`
            assert "me" in globals() and isinstance(me, dict), "me নামে ডিকশনারি বানাও: { } দিয়ে।"
            for k in ["name", "class", "school"]:
                assert k in me, "me তে " + k + " key টা পাইনি।"
            assert "hobby" in me, "নতুন key hobby যোগ করো: me[\"hobby\"] = ..."
            assert str(me["name"]) in _out, "me[\"name\"] print করো।"
          `,
        },
      ],
    },
    {
      id: "c7-2",
      title: "ডিকশনারিতে লুপ",
      story: "আমি একটা চায়ের দোকান খুলেছি ☕! মেনু আর দাম সুন্দর করে দেখাতে চাই।",
      learn: [
        { t: "code", code: py`
          prices = {"চা": 10, "সিঙ্গারা": 15}
          for item, price in prices.items():
              print(f"{item} - {price} টাকা")
        `, run: true },
        { t: "tip", text: "`.items()` প্রতিবার একটা key আর তার value দুটোই দেয়।" },
      ],
      task: [
        "`menu` ডিকশনারি দেওয়া আছে",
        "প্রথমে `কফি` যোগ করো, দাম 30",
        "তারপর লুপ দিয়ে দেখাও এভাবে: `চা - 10 টাকা`",
      ],
      starter: py`
        menu = {"চা": 10, "সিঙ্গারা": 15, "পুরি": 5}
      `,
      solution: py`
        menu = {"চা": 10, "সিঙ্গারা": 15, "পুরি": 5}
        menu["কফি"] = 30
        for item, price in menu.items():
            print(f"{item} - {price} টাকা")
      `,
      hints: ["menu[\"কফি\"] = 30", "উদাহরণের লুপটাই, শুধু prices এর জায়গায় menu।"],
      tests: [
        {
          check: py`
            assert menu.get("কফি") == 30, "menu তে কফি যোগ করো, দাম 30।"
            assert "items()" in _code, ".items() দিয়ে লুপ চালাও।"
            for k, v in menu.items():
                assert f"{k} - {v} টাকা" in _lines, f"এই লাইনটা পাইনি: {k} - {v} টাকা"
          `,
        },
      ],
    },
  ],
};

export const ch8: Chapter = {
  id: "c8",
  kind: "learn",
  emoji: "✨",
  title: "আরো কিছু জাদু",
  desc: "ভুল সামলানো আর লেখা নিয়ে খেলা",
  lessons: [
    {
      id: "c8-1",
      title: "try / except — ভুল সামলানো",
      story: "কেউ বয়স জিজ্ঞেস করতেই লিখল 'বারো' 😅 — আর আমি সাথে সাথে ক্র্যাশ! ভদ্রভাবে বলা উচিত ছিল।",
      learn: [
        { t: "p", text: "`try` এর ভেতরে ভুল হলে প্রোগ্রাম ভেঙে না পড়ে `except` এর কোড চলে।" },
        { t: "code", code: py`
          try:
              n = int(input("একটা সংখ্যা: "))
              print(n * 2)
          except ValueError:
              print("এটা তো সংখ্যা না!")
        `, run: true },
        { t: "tip", text: "`ValueError` হলো ভুলটার নাম — int() যখন সংখ্যা ছাড়া অন্য কিছু পায়।" },
      ],
      task: [
        "`try` এর ভেতরে বয়স নাও: `বয়স কত? ` (int)",
        "আর দেখাও: `ঠিক আছে, তোমার বয়স <age>`",
        "`except ValueError:` এ দেখাও: `দয়া করে সংখ্যায় লেখো`",
      ],
      starter: "",
      solution: py`
        try:
            age = int(input("বয়স কত? "))
            print(f"ঠিক আছে, তোমার বয়স {age}")
        except ValueError:
            print("দয়া করে সংখ্যায় লেখো")
      `,
      hints: ["উদাহরণের মতোই সাজাও।"],
      tests: [
        { inputs: ["12"], check: py`assert "ঠিক আছে, তোমার বয়স 12" in _out, "12 দিলে দেখানোর কথা: ঠিক আছে, তোমার বয়স 12"` },
        { inputs: ["বারো"], check: py`
            assert "try" in _code and "except" in _code, "try আর except ব্যবহার করো।"
            assert "দয়া করে সংখ্যায় লেখো" in _out, "'বারো' দিলে দেখানোর কথা: দয়া করে সংখ্যায় লেখো"
          ` },
      ],
    },
    {
      id: "c8-2",
      title: "লেখা নিয়ে খেলা",
      story: "কেউ নাম লেখে 'rafi', কেউ 'RAFI', কেউ '  Rafi  ' 🙄 — আমি সবগুলো একই রকম সুন্দর করে দেখাতে চাই।",
      learn: [
        { t: "list", items: ["`.upper()` — সব বড় হাতের: RAFI", "`.lower()` — সব ছোট হাতের: rafi", "`.title()` — প্রথম অক্ষর বড়: Rafi", "`.strip()` — দুই পাশের বাড়তি স্পেস মুছে দেয়", "`len()` — কয়টা অক্ষর"] },
        { t: "code", code: py`
          name = "  rAfI  "
          print(name.strip().title())
          print(len("python"))
        `, run: true },
      ],
      task: [
        "ইংরেজিতে নাম নাও: `Your name: `",
        "`.strip().title()` দিয়ে সুন্দর করে `clean` এ রাখো",
        "দেখাও: `Welcome, <clean>!`",
        "তারপর দেখাও: `তোমার নামে <অক্ষর সংখ্যা>টা অক্ষর`",
      ],
      starter: "",
      solution: py`
        name = input("Your name: ")
        clean = name.strip().title()
        print(f"Welcome, {clean}!")
        print(f"তোমার নামে {len(clean)}টা অক্ষর")
      `,
      hints: ["clean = name.strip().title()", "অক্ষর গুনতে len(clean)"],
      tests: [
        { inputs: ["  rAFi  "], check: py`
            assert "Welcome, Rafi!" in _out, "'  rAFi  ' দিলে দেখানোর কথা: Welcome, Rafi!"
            assert "তোমার নামে 4টা অক্ষর" in _out, "Rafi তে 4টা অক্ষর — স্পেস বাদ দিয়ে গুনতে হবে।"
          ` },
        { inputs: ["mim"], check: py`assert "Welcome, Mim!" in _out and "তোমার নামে 3টা অক্ষর" in _out, "'mim' দিলে: Welcome, Mim! আর 3টা অক্ষর"` },
      ],
    },
  ],
};
