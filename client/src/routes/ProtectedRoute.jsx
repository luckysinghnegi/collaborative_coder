import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

/**
 * Guards routes that require login. Use as a wrapper route:
 *
 *   <Route element={<ProtectedRoute />}>
 *     <Route element={<AppLayout />}>
 *       <Route path="/dashboard" element={<DashboardPage />} />
 *       <Route path="/editor/:roomId" element={<EditorPage />} />
 *       <Route path="/profile" element={<ProfilePage />} />
 *     </Route>
 *   </Route>
 *
 * - While auth state is loading (e.g. checking a token on refresh), shows a
 *   spinner instead of flashing the login page.
 * - If not authenticated, redirects to /login and remembers where the user
 *   was trying to go, so you can send them back after they log in.
 * - If authenticated, renders the nested route via <Outlet />.
 */
export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b0e14] flex items-center justify-center">
        <div className="flex items-center gap-3 text-slate-400 font-mono text-sm">
          <span className="w-4 h-4 border-2 border-slate-600 border-t-cyan-300 rounded-full animate-spin" />
          Checking session...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // `state` lets LoginPage redirect back to the page the user wanted after logging in:
    // const location = useLocation(); navigate(location.state?.from ?? "/dashboard")
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return <Outlet />;
}
