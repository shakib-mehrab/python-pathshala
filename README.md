# পাইথন পাঠশালা

ক্লাস ৭-৮ এর স্টুডেন্টদের জন্য বাংলায় Python শেখার ইন্টারঅ্যাক্টিভ সাইট। গল্প → শেখো → নিজে কোড লেখো → জমা দাও।

## চালানো

```powershell
pnpm install
```
```powershell
pnpm dev
```
তারপর খোলো: http://localhost:3010

## কী আছে

- ৮টা অধ্যায় (print থেকে try/except), ২৬টা লেসন
- ৪টা প্রজেক্ট: ক্যালকুলেটর, সংখ্যা ধরো খেলা, রেজাল্ট কার্ড (GPA), পকেট মানি হিসাব
- প্রজেক্ট শেষে ইংরেজি সার্টিফিকেট (PNG), নিজের `.py` কোড, আর LinkedIn পোস্টের লেখা
- ইমেইল/পাসওয়ার্ড লগইন, আর প্রগ্রেস MongoDB তে সেভ হয়
- ডার্ক মোড (উপরের চাঁদ/সূর্য বাটন)
- Python ব্রাউজারেই চলে (Pyodide)

## ডেটাবেস (MongoDB Atlas)

লগইন আর প্রগ্রেস সেভ হয় MongoDB তে, `/api` ফোল্ডারের ছোট সার্ভার ফাংশন দিয়ে (Vercel এ নিজে থেকেই চলে, লোকালি `pnpm dev` এর ভেতরেই চলে)।

লোকালি চালাতে `.env.example` কপি করে `.env.local` নাম দাও, আর মানগুলো বসাও:

| নাম | কী |
|---|---|
| `MONGODB_URI` | Atlas → Connect → Drivers থেকে connection string (পাসওয়ার্ডসহ) |
| `MONGODB_DB` | ডেটাবেসের নাম, যেমন `python_pathshala` |
| `AUTH_SECRET` | লম্বা যেকোনো random লেখা (লগইন কুকি সাইন করতে) |

`.env.local` কখনো GitHub এ যায় না (`.gitignore` এ আছে)।

ডেটাবেসের key না থাকলে সাইট লগইন ছাড়াই চলবে, প্রগ্রেস শুধু ওই ব্রাউজারে থাকবে।

## Vercel এ ডিপ্লয়

1. Vercel → **Add New → Project** → এই GitHub রিপো ইমপোর্ট করো (Framework: Vite)
2. **Environment Variables** এ উপরের ৩টা মান বসাও (`AUTH_SECRET` এর জন্য নতুন একটা random লেখা দেওয়াই ভালো)
3. **Deploy** চাপো
4. MongoDB Atlas → **Network Access** এ `0.0.0.0/0` (Allow access from anywhere) যোগ করো, কারণ Vercel এর সার্ভারের IP ঠিক থাকে না

## অভিভাবকদের জন্য

- সব লেসন খোলা দেখতে: লিংকের শেষে `?unlock` দাও
- সব লেসনের উত্তর ঠিক আছে কিনা যাচাই: `/#/selftest`
- লেসন লেখা বা বদলানো: `src/content/` ফোল্ডারে (`basics.ts`, `more.ts`, `projects.ts`)
