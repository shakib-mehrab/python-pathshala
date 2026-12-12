import { PYBOT_SRC } from "../components/Icons";
import { ArrowLeft, Check, Copy, Download, ExternalLink, FileCode2, Lock, Share2, Trophy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { course } from "../content/course";
import { setNameEn, useProgress } from "../lib/progress";
import { go } from "../lib/router";
import { TopBar } from "../components/TopBar";

const W = 1600;
const H = 1131; // A4 landscape ratio

const NAVY = "#1d2a5b";
const GOLD = "#b8892b";
const GOLD_LIGHT = "#e3c27a";
const INK = "#2a2f45";
const MUTED = "#6b6f85";

function loadBot(): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = PYBOT_SRC;
  });
}

type CertData = { name: string; project: string; skills: string[]; date: string; id: string };

function shortHash(s: string) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return (h >>> 0).toString(16).toUpperCase().padStart(8, "0").slice(0, 6);
}

function spaced(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, spacing: number) {
  ctx.letterSpacing = `${spacing}px`;
  ctx.fillText(text, x, y);
  ctx.letterSpacing = "0px";
}

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, lh: number) {
  const words = text.split(" ");
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, y);
      line = w;
      y += lh;
    } else line = test;
  }
  ctx.fillText(line, x, y);
}

function corner(ctx: CanvasRenderingContext2D, x: number, y: number, sx: number, sy: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sx, sy);
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 90);
  ctx.lineTo(0, 0);
  ctx.lineTo(90, 0);
  ctx.stroke();
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(14, 60);
  ctx.lineTo(14, 14);
  ctx.lineTo(60, 14);
  ctx.stroke();
  ctx.fillStyle = GOLD;
  ctx.beginPath();
  ctx.arc(14, 14, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function seal(ctx: CanvasRenderingContext2D, cx: number, cy: number, year: string, bot: HTMLImageElement | null) {
  // ribbons
  ctx.fillStyle = NAVY;
  for (const dx of [-38, 38]) {
    ctx.beginPath();
    ctx.moveTo(cx + dx - 26, cy + 40);
    ctx.lineTo(cx + dx + 26, cy + 40);
    ctx.lineTo(cx + dx + 26, cy + 150);
    ctx.lineTo(cx + dx, cy + 128);
    ctx.lineTo(cx + dx - 26, cy + 150);
    ctx.closePath();
    ctx.fill();
  }
  // scalloped gold edge
  ctx.fillStyle = GOLD;
  ctx.beginPath();
  const n = 36;
  for (let i = 0; i <= n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2;
    const r = i % 2 === 0 ? 92 : 84;
    ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  }
  ctx.fill();
  const g = ctx.createRadialGradient(cx - 20, cy - 20, 10, cx, cy, 80);
  g.addColorStop(0, "#f3dc9c");
  g.addColorStop(1, GOLD);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, 78, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#fff6dc";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 66, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = NAVY;
  ctx.textAlign = "center";
  if (bot) {
    ctx.beginPath();
    ctx.arc(cx, cy - 2, 34, 0, Math.PI * 2);
    ctx.fillStyle = "#fffaf0";
    ctx.fill();
    ctx.drawImage(bot, cx - 26, cy - 28, 52, 52);
    ctx.fillStyle = NAVY;
  }
  ctx.font = "600 13px Inter";
  spaced(ctx, "PATHSHALA", cx + 3, cy + 50, 3);
  ctx.font = "600 13px Inter";
  spaced(ctx, `★ ${year} ★`, cx + 2, cy - 44, 2);
}

function drawCert(c: HTMLCanvasElement, d: CertData, bot: HTMLImageElement | null) {
  const ctx = c.getContext("2d")!;
  ctx.clearRect(0, 0, W, H);

  // paper
  const bg = ctx.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, 1000);
  bg.addColorStop(0, "#fffefa");
  bg.addColorStop(1, "#f7f1e3");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // faint watermark
  ctx.save();
  ctx.globalAlpha = 0.05;
  ctx.fillStyle = NAVY;
  if (bot) ctx.drawImage(bot, W / 2 - 300, H / 2 - 330, 600, 600);
  ctx.restore();

  // frames
  ctx.strokeStyle = NAVY;
  ctx.lineWidth = 18;
  ctx.strokeRect(36, 36, W - 72, H - 72);
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(70, 70, W - 140, H - 140);
  ctx.lineWidth = 1;
  ctx.strokeRect(80, 80, W - 160, H - 160);
  corner(ctx, 96, 96, 1, 1);
  corner(ctx, W - 96, 96, -1, 1);
  corner(ctx, 96, H - 96, 1, -1);
  corner(ctx, W - 96, H - 96, -1, -1);

  ctx.textAlign = "center";

  // brand
  ctx.fillStyle = NAVY;
  ctx.font = "600 20px Inter";
  spaced(ctx, "PYTHON PATHSHALA", W / 2 + 4, 175, 8);
  ctx.fillStyle = GOLD;
  ctx.fillRect(W / 2 - 40, 195, 80, 2);

  // title
  ctx.fillStyle = NAVY;
  ctx.font = "700 104px 'Playfair Display'";
  ctx.fillText("Certificate", W / 2, 305);
  ctx.fillStyle = GOLD;
  ctx.font = "600 24px Inter";
  spaced(ctx, "OF PROJECT COMPLETION", W / 2 + 6, 352, 9);

  // recipient
  ctx.fillStyle = MUTED;
  ctx.font = "400 26px Inter";
  ctx.fillText("This certificate is proudly presented to", W / 2, 440);

  ctx.fillStyle = NAVY;
  let size = 92;
  ctx.font = `italic 600 ${size}px 'Playfair Display'`;
  while (ctx.measureText(d.name).width > 1000 && size > 48) {
    size -= 4;
    ctx.font = `italic 600 ${size}px 'Playfair Display'`;
  }
  ctx.fillText(d.name, W / 2, 545);
  const nw = Math.max(420, Math.min(ctx.measureText(d.name).width + 120, 1050));
  const lineGrad = ctx.createLinearGradient(W / 2 - nw / 2, 0, W / 2 + nw / 2, 0);
  lineGrad.addColorStop(0, "rgba(184,137,43,0)");
  lineGrad.addColorStop(0.5, GOLD);
  lineGrad.addColorStop(1, "rgba(184,137,43,0)");
  ctx.fillStyle = lineGrad;
  ctx.fillRect(W / 2 - nw / 2, 575, nw, 2.5);

  // project
  ctx.fillStyle = MUTED;
  ctx.font = "400 26px Inter";
  ctx.fillText("for designing and building the Python project", W / 2, 640);
  ctx.fillStyle = INK;
  ctx.font = "700 58px 'Playfair Display'";
  ctx.fillText(d.project, W / 2, 715);

  ctx.fillStyle = MUTED;
  ctx.font = "400 23px Inter";
  wrap(
    ctx,
    `Every line of code was written independently as part of the Python Pathshala beginner course. Skills applied: ${d.skills.join(", ")}.`,
    W / 2,
    775,
    1000,
    36,
  );

  // footer: date | seal | id
  const fy = 940;
  const col = (x: number, value: string, label: string, valueFont: string) => {
    ctx.fillStyle = INK;
    ctx.font = valueFont;
    ctx.fillText(value, x, fy - 14);
    ctx.fillStyle = GOLD_LIGHT;
    ctx.fillRect(x - 150, fy, 300, 1.5);
    ctx.fillStyle = MUTED;
    ctx.font = "500 16px Inter";
    spaced(ctx, label, x + 2, fy + 32, 3);
  };
  col(380, d.date, "DATE OF COMPLETION", "600 28px 'Playfair Display'");
  col(W - 380, d.id, "CERTIFICATE ID", "600 24px Inter");
  seal(ctx, W / 2, fy - 40, d.date.slice(-4), bot);
}

export function Certificate({ id }: { id: string }) {
  const p = useProgress();
  const ch = course.find((c) => c.id === id && c.kind === "project");
  const canvas = useRef<HTMLCanvasElement>(null);
  const [lang, setLang] = useState<"bn" | "en">("en");
  const [copied, setCopied] = useState(false);

  const isLatin = (s: string) => /^[\x20-\x7E]+$/.test(s.trim());
  const defaultEn = p.nameEn || (isLatin(p.name) ? p.name : "");
  const [nameEn, setLocalNameEn] = useState(defaultEn);

  const complete = !!ch?.lessons.every((l) => p.done[l.id]);
  const last = ch?.lessons[ch.lessons.length - 1];
  const finishedAt = last ? p.done[last.id]?.at ?? Date.now() : Date.now();
  const date = new Date(finishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const certId = ch ? `PP-${ch.id.toUpperCase()}-${shortHash(`${nameEn}|${ch.id}|${finishedAt}`)}` : "";

  useEffect(() => {
    if (!ch?.project || !canvas.current || !complete) return;
    const c = canvas.current;
    const data: CertData = {
      name: nameEn.trim() || "Your Name",
      project: ch.project.nameEn,
      skills: ch.project.skillsEn,
      date,
      id: certId,
    };
    Promise.all([
      document.fonts.load("700 104px 'Playfair Display'"),
      document.fonts.load("italic 600 92px 'Playfair Display'"),
      document.fonts.load("400 26px Inter"),
      document.fonts.load("600 26px Inter"),
    ])
      .catch(() => {})
      .then(() => loadBot())
      .then((bot) => drawCert(c, data, bot));
  }, [ch, nameEn, date, certId, complete]);

  if (!ch?.project || !last) {
    go("");
    return null;
  }
  if (!complete) {
    return (
      <div className="min-h-screen grid place-items-center p-6 text-center">
        <div className="card p-8 max-w-sm">
          <Lock className="size-12 mx-auto text-soft" />
          <p className="mt-3 text-lg font-semibold">প্রজেক্টের সব ধাপ শেষ করলে সার্টিফিকেট পাবে!</p>
          <button className="btn-blue mt-5" onClick={() => go("")}><ArrowLeft className="size-4" /> ফিরে যাও</button>
        </div>
      </div>
    );
  }

  const finalCode = p.code[last.id] ?? last.solution;
  const pj = ch.project;
  const nameMissing = !nameEn.trim();

  const post =
    lang === "bn"
      ? `Python দিয়ে আমার নতুন প্রজেক্ট: ${pj.name}\n\nআমি এখন Python প্রোগ্রামিং শিখছি। এই প্রজেক্টের পুরো কোড আমি নিজে লিখেছি। এখানে ব্যবহার করেছি ${pj.skills.join(", ")}।\n\nসামনে আরো প্রজেক্ট আসছে!\n\n#Python #Programming #LearnToCode #Bangladesh`
      : `I just finished a new Python project: ${pj.nameEn}\n\nI'm learning Python, and I wrote all of the code for this one myself. It uses ${pj.skillsEn.join(", ")}.\n\nMore projects coming soon!\n\n#Python #Programming #LearnToCode #Bangladesh`;

  function download(name: string, href: string) {
    const a = document.createElement("a");
    a.href = href;
    a.download = name;
    a.click();
  }

  const fileBase = pj.nameEn.toLowerCase().replace(/[^a-z0-9]+/g, "_");

  return (
    <div className="min-h-screen pb-16">
      <TopBar left={<button onClick={() => go("")} className="btn-ghost !px-3 !py-2 !rounded-xl text-sm"><ArrowLeft className="size-4" /> হোম</button>} />
      <main className="mx-auto max-w-4xl px-4 pt-6 space-y-6">
        <div className="text-center">
          <Trophy className="size-14 mx-auto text-sun" />
          <h1 className="text-3xl font-bold mt-2">অভিনন্দন, {p.name}!</h1>
          <p className="text-soft mt-1">তুমি "{pj.name}" বানিয়ে ফেলেছো। এবার সবাইকে দেখাও!</p>
        </div>

        <section className={`card p-5 ${nameMissing ? "border-sun" : ""}`}>
          <label className="block font-semibold mb-2">সার্টিফিকেটে তোমার নাম (ইংরেজিতে)</label>
          <input
            value={nameEn}
            onChange={(e) => setLocalNameEn(e.target.value)}
            onBlur={() => setNameEn(nameEn.trim())}
            placeholder="যেমন: Rafi Ahmed"
            className="w-full rounded-2xl border-2 border-line bg-surface px-4 py-3 text-lg outline-none focus:border-blue"
          />
        </section>

        <canvas ref={canvas} width={W} height={H} className="w-full rounded-2xl shadow-lg border-2 border-line bg-white" />

        <div className="grid sm:grid-cols-2 gap-3">
          <button
            className="btn-blue"
            disabled={nameMissing}
            onClick={() => {
              setNameEn(nameEn.trim());
              download(`certificate_${fileBase}.png`, canvas.current!.toDataURL("image/png"));
            }}
          >
            <Download className="size-5" /> সার্টিফিকেট ডাউনলোড
          </button>
          <button
            className="btn-ghost"
            onClick={() => download(`${fileBase}.py`, URL.createObjectURL(new Blob([finalCode], { type: "text/x-python" })))}
          >
            <FileCode2 className="size-5" /> আমার কোড ডাউনলোড (.py)
          </button>
        </div>
        {nameMissing && <p className="text-center text-sunink -mt-3">ডাউনলোডের আগে উপরে ইংরেজিতে নাম লেখো।</p>}

        <section className="card p-5">
          <div className="flex items-center justify-between gap-3 mb-3">
            <h2 className="font-bold text-lg"><span className="inline-flex items-center gap-2"><Share2 className="size-5" /> LinkedIn এ শেয়ার করো</span></h2>
            <div className="flex rounded-xl bg-surface2 p-1 text-sm font-semibold">
              {(["en", "bn"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-3 py-1 rounded-lg cursor-pointer ${lang === l ? "bg-surface shadow" : "text-soft"}`}
                >
                  {l === "bn" ? "বাংলা" : "English"}
                </button>
              ))}
            </div>
          </div>
          <pre className="whitespace-pre-wrap font-sans bg-surface2 rounded-2xl p-4 border-2 border-line leading-relaxed">{post}</pre>
          <ol className="text-soft text-[15px] mt-4 space-y-1">
            <li>১. সার্টিফিকেটের ছবি ডাউনলোড করো</li>
            <li>২. লেখাটা কপি করো</li>
            <li>৩. LinkedIn খুলে পোস্টে লেখা পেস্ট করো, আর ছবিটা যোগ করো</li>
          </ol>
          <div className="grid sm:grid-cols-2 gap-3 mt-4">
            <button
              className="btn-primary"
              onClick={async () => {
                await navigator.clipboard.writeText(post);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
            >
              {copied ? <><Check className="size-5" /> কপি হয়েছে!</> : <><Copy className="size-5" /> লেখা কপি করো</>}
            </button>
            <a className="btn-ghost" href="https://www.linkedin.com/feed/?shareActive=true" target="_blank" rel="noreferrer">
              LinkedIn খোলো <ExternalLink className="size-4" />
            </a>
          </div>
        </section>

        <section className="card p-5">
          <h2 className="font-bold text-lg mb-3"><span className="inline-flex items-center gap-2"><FileCode2 className="size-5" /> তোমার বানানো কোড</span></h2>
          <pre className="font-mono text-[14px] bg-[#1d2038] text-[#e9ebff] rounded-2xl p-4 overflow-x-auto">{finalCode}</pre>
        </section>
      </main>
    </div>
  );
}
