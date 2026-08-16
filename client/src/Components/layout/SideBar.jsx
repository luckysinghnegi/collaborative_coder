import { NavLink } from "react-router-dom";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Overview", icon: OverviewIcon },
  { to: "/dashboard/rooms", label: "My Rooms", icon: RoomsIcon },
  { to: "/dashboard/shared", label: "Shared with me", icon: SharedIcon },
];

const BOTTOM_ITEMS = [
  { to: "/profile", label: "Profile", icon: ProfileIcon },
  { to: "/settings", label: "Settings", icon: SettingsIcon },
];

/**
 * Left sidebar for authenticated pages. Collapsible on desktop (icon-only),
 * overlay drawer on mobile controlled by `open`/`onClose`.
 */
export default function Sidebar({ open, onClose, collapsed, onToggleCollapse }) {
  return (
    <>
      {/* mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-16 bottom-0 left-0 z-40 bg-[#0f1420] border-r border-[#1c2333]
          flex flex-col transition-all duration-200
          ${collapsed ? "md:w-[76px]" : "md:w-64"}
          w-64
          ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <SidebarLink key={item.to} item={item} collapsed={collapsed} onClick={onClose} />
          ))}
        </nav>

        <div className="px-3 py-5 border-t border-[#1c2333] space-y-1">
          {BOTTOM_ITEMS.map((item) => (
            <SidebarLink key={item.to} item={item} collapsed={collapsed} onClick={onClose} />
          ))}

          {/* collapse toggle (desktop only) */}
          <button
            onClick={onToggleCollapse}
            className="hidden md:flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-white/[0.03] transition-colors text-[13.5px]"
          >
            <svg
              viewBox="0 0 16 16"
              fill="none"
              className={`w-4 h-4 shrink-0 transition-transform ${collapsed ? "rotate-180" : ""}`}
            >
              <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {!collapsed && "Collapse"}
          </button>
        </div>
      </aside>
    </>
  );
}

function SidebarLink({ item, collapsed, onClick }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      onClick={onClick}
      end
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13.5px] transition-colors ${
          isActive
            ? "bg-cyan-300/10 text-cyan-200 border border-cyan-300/20"
            : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.03] border border-transparent"
        }`
      }
      title={collapsed ? item.label : undefined}
    >
      <Icon className="w-[18px] h-[18px] shrink-0" />
      {!collapsed && <span className="truncate">{item.label}</span>}
    </NavLink>
  );
}

function OverviewIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" {...props}>
      <rect x="3" y="3" width="6" height="6" rx="1.3" stroke="currentColor" strokeWidth="1.4" />
      <rect x="11" y="3" width="6" height="6" rx="1.3" stroke="currentColor" strokeWidth="1.4" />
      <rect x="3" y="11" width="6" height="6" rx="1.3" stroke="currentColor" strokeWidth="1.4" />
      <rect x="11" y="11" width="6" height="6" rx="1.3" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
function RoomsIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" {...props}>
      <path d="M3 6.5l7-3.5 7 3.5-7 3.5-7-3.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M3 6.5V14l7 3.5 7-3.5V6.5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}
function SharedIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" {...props}>
      <circle cx="6" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="14" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="10" cy="14" r="2.2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M7.6 7.4L9 12.2M12.4 7.4L11 12.2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
function ProfileIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" {...props}>
      <circle cx="10" cy="6.5" r="3" stroke="currentColor" strokeWidth="1.4" />
      <path d="M3.5 17c1-3.2 3.6-5 6.5-5s5.5 1.8 6.5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
function SettingsIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" {...props}>
      <circle cx="10" cy="10" r="2.6" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M10 3v1.6M10 15.4V17M17 10h-1.6M4.6 10H3M14.9 5.1l-1.1 1.1M6.2 13.7l-1.1 1.1M14.9 14.9l-1.1-1.1M6.2 6.2 5.1 5.1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}