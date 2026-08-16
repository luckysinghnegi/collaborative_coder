import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0b0e14] text-slate-100 font-sans">
      {/* nav */}
      <header className="flex items-center justify-between px-6 py-6 md:px-12 max-w-6xl mx-auto">
        <div className="flex items-center gap-2.5 font-mono font-bold text-[15px] tracking-wide">
          <span className="w-[9px] h-[9px] rounded-full bg-cyan-300 shadow-[0_0_12px_theme(colors.cyan.300)] animate-pulse" />
          braid
        </div>
        <div className="flex items-center gap-6">
          <Link
            to="/login"
            className="text-[13.5px] text-slate-300 hover:text-white transition-colors"
          >
            Log in
          </Link>
          <Link
            to="/register"
            className="text-[13.5px] font-semibold bg-cyan-300 text-slate-900 px-4 py-2 rounded-lg hover:-translate-y-0.5 hover:shadow-[0_10px_20px_-8px_rgba(125,211,252,0.45)] transition-transform"
          >
            Sign up free
          </Link>
        </div>
      </header>

      {/* hero */}
      <section className="max-w-4xl mx-auto text-center px-6 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 bg-white/[0.03] border border-[#1c2333] px-3 py-1.5 rounded-full mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" />
          214 developers editing live right now
        </div>

        <h1 className="font-mono text-[34px] sm:text-[46px] leading-[1.15] font-semibold tracking-tight mb-6">
          Code together,
          <br />
          <span className="text-cyan-300">in the same line,</span> at the same
          time.
        </h1>

        <p className="text-slate-400 text-[16px] leading-relaxed max-w-xl mx-auto mb-10">
          Real-time cursors, live typing, zero merge conflicts. Braid is the
          collaborative code editor built for pairs, teams, and interviews — no
          setup, just share a link.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/register"
            className="w-full sm:w-auto text-center bg-cyan-300 text-slate-900 font-semibold text-[15px] px-6 py-3.5 rounded-lg hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(125,211,252,0.45)] transition-transform"
          >
            Start coding — it's free
          </Link>
          <Link
            to="/login"
            className="w-full sm:w-auto text-center border border-[#1c2333] text-slate-100 font-medium text-[15px] px-6 py-3.5 rounded-lg hover:border-slate-600 hover:bg-white/[0.02] transition-colors"
          >
            I already have an account
          </Link>
        </div>
      </section>

      {/* mock editor preview */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        <div className="bg-[#0f1420] border border-[#1c2333] rounded-xl overflow-hidden shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
          <div className="flex items-center gap-2 px-4 py-3 bg-[#0d1119] border-b border-[#1c2333]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            <span className="ml-2 font-mono text-xs text-slate-500">
              welcome.js — shared with 2 others
            </span>
          </div>
          <div className="px-6 py-8 font-mono text-[13.5px] leading-[2] text-slate-300">
            <div>
              <span className="text-slate-600 w-6 inline-block">1</span>
              <span className="text-cyan-300">const </span>user
              <span className="text-slate-500"> = </span>
              <span className="text-emerald-300">welcome</span>
              <span className="text-slate-500">(</span>
              <span className="text-amber-200">'friend'</span>
              <span className="text-slate-500">);</span>
            </div>
            <div>
              <span className="text-slate-600 w-6 inline-block">2</span>
            </div>
            <div>
              <span className="text-slate-600 w-6 inline-block">3</span>
              <span className="text-cyan-300">export function </span>
              <span className="text-emerald-300">welcome</span>
              <span className="text-slate-500">(name) {"{"}</span>
            </div>
            <div>
              <span className="text-slate-600 w-6 inline-block">4</span>{" "}
              <span className="text-cyan-300">return </span>
              <span className="text-amber-200">
                `Hey ${"{name}"}, jump in →`
              </span>
            </div>
            <div>
              <span className="text-slate-600 w-6 inline-block">5</span>
              <span className="text-slate-500">{"}"}</span>
            </div>
          </div>
        </div>
      </section>

      {/* feature strip */}
      <section className="max-w-5xl mx-auto px-6 pb-24 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          {
            title: "Live cursors",
            desc: "See exactly where your teammates are typing, in real time.",
          },
          {
            title: "Instant rooms",
            desc: "Spin up a shareable room in one click — no install required.",
          },
          {
            title: "Built-in run",
            desc: "Execute code right in the browser and share the output.",
          },
        ].map((f) => (
          <div
            key={f.title}
            className="border border-[#1c2333] bg-[#0f1420] rounded-xl p-6"
          >
            <h3 className="font-mono text-[14.5px] font-semibold mb-2">
              {f.title}
            </h3>
            <p className="text-slate-400 text-[13.5px] leading-relaxed">
              {f.desc}
            </p>
          </div>
        ))}
      </section>

      <footer className="border-t border-[#1c2333] py-8 px-6 text-center text-slate-600 text-xs">
        © {new Date().getFullYear()} Braid. All rights reserved.
      </footer>
    </div>
  );
}
