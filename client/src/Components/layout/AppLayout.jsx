import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Nav"
import Sidebar from "./Sidebar";

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0b0e14] text-slate-100">
      <Navbar onToggleSidebar={() => setMobileOpen((v) => !v)} />
      <Sidebar
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((v) => !v)}
      />

      <main
        className={`min-h-[calc(100vh-4rem)] pt-16 transition-all duration-200 ${
          collapsed ? "md:pl-19" : "md:pl-64"
        }`}
      >
        <div className="p-6 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}