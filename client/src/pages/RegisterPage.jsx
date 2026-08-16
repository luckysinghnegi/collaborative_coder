import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { registerUser } from "../api/AuthApi.js";

const LINES = [
  [
    { t: "const ", c: "text-cyan-300" },
    { t: "user", c: "" },
    { t: " = ", c: "text-slate-500" },
    { t: "welcome", c: "text-emerald-300" },
    { t: "(", c: "text-slate-500" },
    { t: "'friend'", c: "text-amber-200" },
    { t: ")", c: "text-slate-500" },
    { t: ";", c: "text-slate-500" },
  ],
  [{ t: "", c: "" }],
  [
    { t: "export ", c: "text-cyan-300" },
    { t: "function ", c: "text-cyan-300" },
    { t: "welcome", c: "text-emerald-300" },
    { t: "(name) {", c: "text-slate-500" },
  ],
  [
    { t: "  return ", c: "text-cyan-300" },
    { t: "`Hey ${name}, jump in →`", c: "text-amber-200" },
  ],
  [{ t: "}", c: "text-slate-500" }],
];

const CURSOR_TAGS = [
  { afterLine: 0, name: "maya.k", color: "bg-amber-200 text-slate-900" },
  { afterLine: 3, name: "theo", color: "bg-violet-300 text-slate-900" },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function useTypingSequence() {
  // renderedLines[i] = array of { t, c } tokens fully/partially typed for line i
  const [renderedLines, setRenderedLines] = useState([]);
  const [activeLine, setActiveLine] = useState(-1);
  const [tags, setTags] = useState([]); // indices of CURSOR_TAGS currently shown
  const cancelled = useRef(false);

  useEffect(() => {
    cancelled.current = false;

    async function run() {
      while (!cancelled.current) {
        setRenderedLines([]);
        setTags([]);

        for (let i = 0; i < LINES.length; i++) {
          if (cancelled.current) return;
          setActiveLine(i);
          setRenderedLines((prev) => [...prev, []]);

          for (let tIdx = 0; tIdx < LINES[i].length; tIdx++) {
            const token = LINES[i][tIdx];
            let typed = "";
            for (const ch of token.t) {
              if (cancelled.current) return;
              typed += ch;
              const snapshot = typed;
              setRenderedLines((prev) => {
                const copy = prev.map((line) => [...line]);
                copy[i][tIdx] = { t: snapshot, c: token.c };
                return copy;
              });
              await sleep(14 + Math.random() * 20);
            }
          }

          const tagInfo = CURSOR_TAGS.find((tg) => tg.afterLine === i);
          if (tagInfo) {
            await sleep(200);
            setTags((prev) => [...prev, tagInfo]);
            await sleep(300);
          }
          await sleep(120);
        }

        setActiveLine(-1);
        await sleep(2600);
      }
    }

    run();
    return () => {
      cancelled.current = true;
    };
  }, []);

  return { renderedLines, activeLine, tags };
}

export default function RegisterPage() {
  const { renderedLines, activeLine, tags } = useTypingSequence();
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleRegistration = async (e) => {
    e.preventDefault();
    if (!userDetails.email && !userDetails.email && !userDetails.password) {
      toast.error("Please fill the all field to procide");
    }

    try {
      const response = await registerUser({
        userName: userDetails.name,
        email: userDetails.email,
        password: userDetails.password,
      });
      console.log("response");

      toast.success(response.data);

      // Clear form
      setUserDetails({
        name: "",
        email: "",
        password: "",
      });
      navigate('/login')
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message || "Something went wrong");
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#0b0e14] text-slate-100 font-sans">
      {/* LEFT: live editor scene */}
      <div className="flex-[1.15] relative border-b md:border-b-0 md:border-r border-[#1c2333] px-8 py-14 md:px-20 md:py-20 flex flex-col items-center justify-center bg-[#0f1420] overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(circle at 15% 20%, rgba(125,211,252,0.08), transparent 45%), radial-gradient(circle at 85% 80%, rgba(179,157,219,0.08), transparent 45%)",
          }}
        />

        <div className="relative flex items-center gap-2.5 font-mono font-bold text-[15px] tracking-wide mb-14 md:absolute md:top-16 md:left-20 md:mb-0">
          <span className="w-2.25 h-2.25 rounded-full bg-cyan-300 shadow-[0_0_12px_var(--color-cyan-300)] animate-pulse" />
          braid
        </div>

        <div className="relative bg-[#0a0d15] border border-[#1c2333] rounded-[10px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] overflow-hidden w-full max-w-140">
          <div className="flex items-center gap-2 px-3.5 py-2.5 bg-[#0d1119] border-b border-[#1c2333]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            <span className="ml-2 font-mono text-xs text-slate-500">
              welcome.js — shared with 2 others
            </span>
          </div>

          <div className="px-5 py-6 font-mono text-[13.5px] leading-loose min-h-52.5">
            {renderedLines.map((tokens, i) => (
              <div key={i}>
                <span className="text-slate-600 w-5.5 inline-block select-none">
                  {i + 1}
                </span>
                {tokens.map((tok, tIdx) => (
                  <span key={tIdx} className={tok?.c || ""}>
                    {tok?.t}
                  </span>
                ))}
                {activeLine === i && (
                  <span className="inline-block w-0.5 h-3.75 -mb-0.75 bg-cyan-300 animate-[blink_1s_step-end_infinite]" />
                )}
                {tags
                  .filter((tag) => tag.afterLine === i)
                  .map((tag) => (
                    <span
                      key={tag.id}
                      className={`inline-flex items-center gap-1 -translate-y-px ml-0.5 px-2 py-0.5 rounded rounded-bl-none text-[10.5px] font-semibold whitespace-nowrap ${tag.color}`}
                    >
                      {tag.name}
                    </span>
                  ))}
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex gap-2.5 mt-6 items-center justify-center flex-wrap w-full max-w-140">
          <span className="flex items-center gap-1.5 font-mono text-xs text-slate-400 bg-white/3 border border-[#1c2333] px-2.5 py-1.5 rounded-full">
            <i className="w-1.75 h-1.75 rounded-full bg-amber-200 inline-block" />
            maya.k — editing line 4
          </span>
          <span className="flex items-center gap-1.5 font-mono text-xs text-slate-400 bg-white/3 border border-[#1c2333] px-2.5 py-1.5 rounded-full">
            <i className="w-1.75 h-1.75 rounded-full bg-violet-300 inline-block" />
            theo — viewing
          </span>
        </div>

        <div className="relative pt-14 max-w-115 text-center">
          <h1 className="font-mono text-2xl leading-[1.4] font-semibold mb-3 tracking-tight">
            Code together,
            <br />
            <span className="text-cyan-300">in the same line,</span>
            <br />
            at the same time.
          </h1>
          <p className="text-slate-400 text-[14.5px] leading-relaxed">
            Real-time cursors, live typing, zero merge conflicts. Braid is the
            editor built for pairs, teams, and everyone in between.
          </p>
        </div>
      </div>

      {/* RIGHT: form */}
      <div className="flex-1 flex items-center justify-center px-8 py-14 md:px-16 lg:px-24">
        <div className="w-full max-w-130 animate-[rise_0.6s_cubic-bezier(0.2,0.7,0.2,1)_0.15s_both]">
          <h2 className="font-mono text-[28px] md:text-[32px] font-semibold mb-2">
            Create your account
          </h2>
          <p className="text-slate-400 text-[15px] mb-10">
            Already on Braid?{" "}
            <Link to="/login" className="text-cyan-300 hover:underline">
              Log in
            </Link>
          </p>

          <form onSubmit={handleRegistration} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-semibold tracking-wide uppercase text-slate-400 mb-2 font-mono"
              >
                Full name
              </label>
              <input
                id="name"
                type="text"
                value={userDetails.name}
                onChange={(e) =>
                  setUserDetails({
                    ...userDetails,
                    name: e.target.value,
                  })
                }
                placeholder="Ada Lovelace"
                autoComplete="name"
                className="w-full bg-[#0e131f] border border-[#1c2333] text-slate-100 text-[15px] px-4 py-3.5 rounded-lg outline-none placeholder:text-slate-600 hover:border-slate-600 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-300/15 focus:bg-[#0c1018] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold tracking-wide uppercase text-slate-400 mb-2 font-mono"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={userDetails.email}
                onChange={(e) =>
                  setUserDetails({
                    ...userDetails,
                    email: e.target.value,
                  })
                }
                placeholder="ada@example.com"
                autoComplete="email"
                className="w-full bg-[#0e131f] border border-[#1c2333] text-slate-100 text-[15px] px-4 py-3.5 rounded-lg outline-none placeholder:text-slate-600 hover:border-slate-600 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-300/15 focus:bg-[#0c1018] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold tracking-wide uppercase text-slate-400 mb-2 font-mono"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                value={userDetails.password}
                onChange={(e) =>
                  setUserDetails({
                    ...userDetails,
                    password: e.target.value,
                  })
                }
                placeholder="••••••••••"
                autoComplete="new-password"
                className="w-full bg-[#0e131f] border border-[#1c2333] text-slate-100 text-[15px] px-4 py-3.5 rounded-lg outline-none placeholder:text-slate-600 hover:border-slate-600 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-300/15 focus:bg-[#0c1018] transition-colors"
              />
              <div className="text-xs text-slate-500 mt-2">
                At least 8 characters, one number.
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-4 rounded-lg bg-cyan-300 text-slate-900 font-semibold text-[15.5px] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(125,211,252,0.45)] active:translate-y-0 transition-transform"
            >
              Start coding — it's free
            </button>
          </form>

          <div className="flex items-center gap-3 my-8 text-slate-600 text-xs font-mono">
            <div className="flex-1 h-px bg-[#1c2333]" />
            or continue with
            <div className="flex-1 h-px bg-[#1c2333]" />
          </div>

          <button className="w-full py-3.5 px-4 rounded-lg border border-[#1c2333] text-slate-100 text-[15px] flex items-center justify-center gap-2 hover:border-slate-600 hover:bg-white/2 transition-colors">
            <svg viewBox="0 0 24 24" className="w-4.5 h-4.5">
              <path
                fill="#8892a6"
                d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.5v-1.75c-2.78.62-3.37-1.36-3.37-1.36-.46-1.2-1.11-1.53-1.11-1.53-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.36 1.12 2.94.85.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.9-1.33 2.74-1.05 2.74-1.05.56 1.41.21 2.46.1 2.72.65.72 1.03 1.63 1.03 2.75 0 3.94-2.35 4.8-4.58 5.06.36.32.68.94.68 1.9v2.82c0 .28.18.61.69.5A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2z"
              />
            </svg>
            GitHub
          </button>

          <p className="text-center text-slate-600 text-[11.5px] mt-6 leading-relaxed">
            By signing up, you agree to Braid's{" "}
            <a href="#" className="text-slate-400 hover:text-slate-300">
              Terms
            </a>{" "}
            and{" "}
            <a href="#" className="text-slate-400 hover:text-slate-300">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
