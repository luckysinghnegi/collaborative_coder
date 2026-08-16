import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

export default function ProfilePage() {
  const { user } = useAuth();
  
  const [name, setName] = useState(user?.userName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [saved, setSaved] = useState(false);

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  function handleSave(e) {
    e.preventDefault();
    // Replace with a real call, e.g. authService.updateProfile({ name, email })
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="font-mono text-[22px] font-semibold tracking-tight mb-1">
        Profile settings
      </h1>
      <p className="text-slate-400 text-[13.5px] mb-8">
        Manage your account details.
      </p>

      {/* avatar + identity */}
      <div className="flex items-center gap-4 border border-[#1c2333] bg-[#0f1420] rounded-xl p-6 mb-6">
        <div className="w-16 h-16 rounded-full bg-[#1c2333] border border-[#2a3348] flex items-center justify-center text-lg font-semibold font-mono text-cyan-200 shrink-0">
          {initials}
        </div>
        <div className="min-w-0">
          <p className="text-[15px] font-medium text-slate-100 truncate">
            {name}
          </p>
          <p className="text-[13px] text-slate-500 truncate">{email}</p>
        </div>
      </div>

      {/* editable fields */}
      <form
        onSubmit={handleSave}
        className="border border-[#1c2333] bg-[#0f1420] rounded-xl p-6 space-y-5 mb-6"
      >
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
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-[#0b0e16] border border-[#1c2333] text-slate-100 text-[14.5px] px-3.5 py-3 rounded-lg outline-none hover:border-slate-600 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-300/15 transition-colors"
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
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-[#0b0e16] border border-[#1c2333] text-slate-100 text-[14.5px] px-3.5 py-3 rounded-lg outline-none hover:border-slate-600 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-300/15 transition-colors"
          />
        </div>

        <div className="flex items-center gap-3 pt-1">
          <button
            type="submit"
            className="bg-cyan-300 text-slate-900 font-semibold text-[13.5px] px-4 py-2.5 rounded-lg hover:-translate-y-0.5 hover:shadow-[0_10px_20px_-8px_rgba(125,211,252,0.45)] transition-transform"
          >
            Save changes
          </button>
          {saved && (
            <span className="text-[13px] text-emerald-300">Saved ✓</span>
          )}
        </div>
      </form>

      {/* danger zone */}
      <div className="border border-[#ff7a7a]/20 bg-[#ff7a7a]/[0.04] rounded-xl p-6">
        <h3 className="font-mono text-[14px] font-semibold text-[#ff7a7a] mb-1.5">
          Danger zone
        </h3>
        <p className="text-slate-400 text-[13px] mb-4">
          Permanently delete your account and all associated rooms. This can't
          be undone.
        </p>
        <button className="text-[13.5px] font-medium border border-[#ff7a7a]/30 text-[#ff7a7a] px-4 py-2 rounded-lg hover:bg-[#ff7a7a]/10 transition-colors">
          Delete account
        </button>
      </div>
    </div>
  );
}
