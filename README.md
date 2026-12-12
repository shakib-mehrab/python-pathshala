# পাইথন পাঠশালা 🐍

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
- ইমেইল/পাসওয়ার্ড লগইন, আর প্রগ্রেস Firebase এ সেভ হয়
- ডার্ক মোড (উপরের 🌙 বাটন)
- Python ব্রাউজারেই চলে (Pyodide)

## Firebase সেটআপ

Firebase এর key না দিলেও সাইট চলবে, তখন লগইন থাকবে না আর প্রগ্রেস শুধু ওই ব্রাউজারে সেভ হবে।

1. https://console.firebase.google.com এ নতুন প্রজেক্ট খোলো
2. **Build → Authentication → Get started → Email/Password** চালু করো
3. **Build → Firestore Database → Create database** (production mode)
4. Firestore এর **Rules** ট্যাবে এই প্রজেক্টের `firestore.rules` ফাইলের লেখাটা বসিয়ে **Publish** করো
5. **Project settings → Your apps → Web (`</>`)** দিয়ে একটা ওয়েব অ্যাপ বানাও, তারপর `firebaseConfig` এর মানগুলো কপি করো
6. লোকালি চালাতে: `.env.example` কপি করে `.env.local` নাম দাও, মানগুলো বসাও, তারপর `pnpm dev` আবার চালাও

| `.env.local` এ | `firebaseConfig` এ |
|---|---|
| `VITE_FIREBASE_API_KEY` | `apiKey` |
| `VITE_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `VITE_FIREBASE_PROJECT_ID` | `projectId` |
| `VITE_FIREBASE_STORAGE_BUCKET` | `storageBucket` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` |
| `VITE_FIREBASE_APP_ID` | `appId` |

## Vercel এ ডিপ্লয়

1. Vercel → **Add New → Project** → এই GitHub রিপো ইমপোর্ট করো (Framework: Vite, নিজে থেকেই ধরবে)
2. **Environment Variables** এ উপরের ৬টা `VITE_FIREBASE_*` মান বসাও
3. **Deploy** চাপো
4. Firebase → **Authentication → Settings → Authorized domains** এ Vercel এর ডোমেইন (যেমন `python-pathshala.vercel.app`) যোগ করো

## অভিভাবকদের জন্য

- সব লেসন খোলা দেখতে: লিংকের শেষে `?unlock` দাও
- সব লেসনের উত্তর ঠিক আছে কিনা যাচাই: `/#/selftest`
- লেসন লেখা বা বদলানো: `src/content/` ফোল্ডারে (`basics.ts`, `more.ts`, `projects.ts`)
