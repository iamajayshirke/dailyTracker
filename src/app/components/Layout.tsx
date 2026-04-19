import { LayoutGrid, Code2, Trophy, Settings, Sun, Moon, User as UserIcon, Calendar, BookOpen } from "lucide-react";
import { Link, Outlet, useLocation } from "react-router";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useAppSelector } from "../../store/hooks";

export function Layout() {
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const user = useAppSelector((state) => state.auth.user);
  useEffect(() => setMounted(true), []);

  return (
    <div className="flex flex-col h-screen w-full bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-white font-sans overflow-hidden transition-colors duration-300">
      {/* Top Header */}
      <header className="flex h-16 items-center justify-between border-b border-zinc-200 dark:border-zinc-800 px-4 lg:px-6 bg-white dark:bg-zinc-900 flex-shrink-0 z-20 transition-colors duration-300">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 bg-indigo-600 text-white rounded-lg flex items-center justify-center font-bold text-sm shadow-sm shadow-indigo-600/20">
            D
          </div>
          <h1 className="text-lg font-semibold tracking-tight">
            Daily Tracker
          </h1>
        </div>
        <div className="flex items-center gap-4">
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              title="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}
          <Link to="/profile" title="Profile">
            <div className="h-8 w-8 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center overflow-hidden hover:ring-2 hover:ring-indigo-500/50 transition-all cursor-pointer">
              {user?.photoURL ? (
          <img 
            src={user.photoURL} 
            alt={user.name || "User"} 
            className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all"
            referrerPolicy="no-referrer" // Important for Google images to load
          />
        ) : (
          <UserIcon size={18} className="text-zinc-500 dark:text-zinc-400" />
        )}
            </div>
          </Link>
        </div>
      </header>

      {/* Main App Body */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar */}
        <aside className="w-16 lg:w-20 flex-shrink-0 flex flex-col items-center border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 py-6 space-y-4 z-10 transition-colors duration-300">
          <NavIcon to="/" icon={<LayoutGrid size={22} strokeWidth={2} />} active={location.pathname === "/"} title="Dashboard" />
          <NavIcon to="/schedule" icon={<Calendar size={22} strokeWidth={2} />} active={location.pathname === "/schedule"} title="Schedule & Activities" />
          <NavIcon to="/study" icon={<BookOpen size={22} strokeWidth={2} />} active={location.pathname === "/study"} title="Study & Knowledge Hub" />
          <NavIcon to="/submit" icon={<Code2 size={22} strokeWidth={2} />} active={location.pathname === "/submit"} title="Submit Code" />
          <div className="w-8 h-px bg-zinc-200 dark:bg-zinc-800 my-2" />
          <NavIcon to="#" icon={<Trophy size={22} strokeWidth={2} />} active={false} title="Achievements" />
          <div className="mt-auto pb-2">
            <NavIcon to="/profile" icon={<Settings size={22} strokeWidth={2} />} active={location.pathname === "/profile"} title="Settings & Profile" />
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 overflow-hidden relative flex flex-col bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function NavIcon({ to, icon, active, title }: { to: string, icon: React.ReactNode, active: boolean, title: string }) {
  return (
    <Link
      to={to}
      className={`p-3 rounded-xl transition-all duration-200 flex items-center justify-center ${
        active
          ? "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
          : "text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white"
      }`}
      title={title}
    >
      {icon}
    </Link>
  );
}
