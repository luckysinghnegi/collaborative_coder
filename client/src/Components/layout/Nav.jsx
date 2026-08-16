import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function Navbar({ onToggleSidebar }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const displayName = user?.userName || user?.name || user?.email || "User";

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleJoinRoom = ()=>{
    navigate("/join-room");
  }

  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="h-16 fixed top-0 left-0 right-0 z-30 bg-[#0f1420] border-b border-[#1c2333] flex items-center px-4 md:px-6 gap-4">
      {/* sidebar toggle (mobile) + logo */}
      <button
        onClick={onToggleSidebar}
        className="md:hidden text-slate-400 hover:text-slate-200 transition-colors"
        aria-label="Toggle sidebar"
      >
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5">
          <path
            d="M3 5h14M3 10h14M3 15h14"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <Link
        to="/dashboard"
        className="flex items-center gap-2.5 font-mono font-bold text-[15px] tracking-wide shrink-0"
      >
        <span className="w-[9px] h-[9px] rounded-full bg-cyan-300 shadow-[0_0_12px_theme(colors.cyan.300)]" />
        <span className="hidden sm:inline">braid</span>
      </Link>

      {/* search */}
      <div className="flex-1 max-w-md hidden sm:block">
        <div className="relative">
          <svg
            viewBox="0 0 20 20"
            fill="none"
            className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
          >
            <circle
              cx="9"
              cy="9"
              r="6"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M17 17l-3.5-3.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <input
            type="text"
            placeholder="Search rooms..."
            className="w-full bg-[#0b0e16] border border-[#1c2333] text-slate-100 text-[13.5px] pl-9 pr-3.5 py-2.5 rounded-lg outline-none placeholder:text-slate-600 hover:border-slate-600 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-300/15 transition-colors"
          />
        </div>
      </div>

      <div className="flex-1 sm:hidden" />

      {/* right side */}
      <div className="flex items-center gap-3 ml-auto">
        <button
          onClick={handleJoinRoom}
          className="hidden sm:flex items-center gap-1.5 bg-cyan-300 text-slate-900 text-[13.5px] font-semibold px-3.5 py-2 rounded-lg hover:-translate-y-0.5 hover:shadow-[0_10px_20px_-8px_rgba(125,211,252,0.45)] transition-transform"
        >
          <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
            <path
              d="M8 3v10M3 8h10"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          Join Room
        </button>

        <button
          className="relative text-slate-400 hover:text-slate-200 transition-colors"
          aria-label="Notifications"
        >
          <svg viewBox="0 0 20 20" fill="none" className="w-[19px] h-[19px]">
            <path
              d="M10 2.5c-2.5 0-4.2 1.9-4.2 4.5v2.4c0 .6-.2 1.2-.6 1.7l-.9 1.1c-.5.6-.1 1.6.7 1.6h9.9c.8 0 1.2-1 .7-1.6l-.9-1.1c-.4-.5-.6-1.1-.6-1.7V7c0-2.6-1.8-4.5-4.2-4.5Z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M8.2 16a1.8 1.8 0 0 0 3.6 0"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-coral-400 bg-[#ff7a7a]" />
        </button>

        {/* profile menu */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="w-8 h-8 rounded-full bg-[#1c2333] border border-[#2a3348] flex items-center justify-center text-[12px] font-semibold font-mono text-cyan-200 hover:border-cyan-300/50 transition-colors"
          >
            {initials}
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-[#0f1420] border border-[#1c2333] rounded-lg shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)] overflow-hidden animate-[rise_0.15s_ease_both]">
              <div className="px-4 py-3 border-b border-[#1c2333]">
                <p className="text-[13.5px] font-medium text-slate-100 truncate">
                  {displayName}
                </p>
                <p className="text-xs text-slate-500 truncate">{user?.email || ""}</p>
              </div>
              <Link
                to="/profile"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2.5 text-[13.5px] text-slate-300 hover:bg-white/[0.03] transition-colors"
              >
                Profile settings
              </Link>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  logout();
                  navigate("/login");
                }}
                className="w-full text-left px-4 py-2.5 text-[13.5px] text-[#ff7a7a] hover:bg-white/[0.03] transition-colors"
              >
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
