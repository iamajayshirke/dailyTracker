import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { logout } from "../../store/slices/authSlice";
import {
  User,
  Mail,
  Briefcase,
  Video,
  Github,
  LogOut,
  Save,
} from "lucide-react";

export function Profile() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 800);
  };

  const handleSignOut = () => {
    dispatch(logout());
  };

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar p-6 lg:p-10 w-full h-full flex flex-col items-center">
      <div className="w-full max-w-3xl">
        {/* Page Title */}
        <div className="mb-8 flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Profile & Settings
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              Manage your personal details and app preferences.
            </p>
          </div>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 hover:bg-rose-100 dark:hover:bg-rose-500/20 transition-colors"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>

        {/* Profile Form */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm overflow-hidden mb-6">
          <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50">
            <div className="flex items-center gap-5">
              <div className="h-20 w-20 rounded-full bg-indigo-100 dark:bg-indigo-500/20 border-4 border-white dark:border-zinc-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400 text-2xl font-bold uppercase shadow-sm">
                {user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.name || "User"}
                    className="h-full w-full object-cover rounded-full group-hover:grayscale-0 transition-all"
                    referrerPolicy="no-referrer" // Important for Google images to load
                  />
                ) : (
                  user?.name?.[0] || "U"
                )}
              </div>
              <div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                  {user?.name || "User"}
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  {user?.role || "Member"}
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField
              icon={<User size={16} />}
              label="Full Name"
              defaultValue={user?.name || ""}
            />
            <InputField
              icon={<Mail size={16} />}
              label="Email Address"
              defaultValue={user?.email || ""}
              type="email"
            />
            <InputField
              icon={<Briefcase size={16} />}
              label="Job Title / Role"
              defaultValue={user?.role || ""}
            />
            <InputField
              icon={<Video size={16} />}
              label="YouTube Channel Name"
              defaultValue="Alex Dev Logs"
            />
            <InputField
              icon={<Github size={16} />}
              label="GitHub Username"
              defaultValue="alex-dev"
            />
          </div>

          <div className="p-6 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 flex justify-end">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-sm disabled:opacity-70"
            >
              <Save size={16} />
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>

        {/* Preferences Section (Visual Mock) */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm p-6">
          <h3 className="font-semibold text-zinc-900 dark:text-white mb-4">
            Notification Preferences
          </h3>
          <div className="space-y-4">
            <ToggleRow
              label="Daily Schedule Reminders"
              desc="Get notified about your next scheduled activity."
              active={true}
            />
            <ToggleRow
              label="Study Streak Warnings"
              desc="Alert me if I'm about to lose my DSA practice streak."
              active={true}
            />
            <ToggleRow
              label="Sleep Tracking Summary"
              desc="Weekly report on sleep consistency and health."
              active={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function InputField({
  icon,
  label,
  defaultValue,
  type = "text",
}: {
  icon: React.ReactNode;
  label: string;
  defaultValue: string;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
        <span className="text-zinc-400">{icon}</span>
        {label}
      </label>
      <input
        type={type}
        defaultValue={defaultValue}
        className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-2.5 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-sm"
      />
    </div>
  );
}

function ToggleRow({
  label,
  desc,
  active,
}: {
  label: string;
  desc: string;
  active: boolean;
}) {
  const [isOn, setIsOn] = useState(active);
  return (
    <div className="flex items-center justify-between py-2">
      <div>
        <div className="text-sm font-medium text-zinc-900 dark:text-white">
          {label}
        </div>
        <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
          {desc}
        </div>
      </div>
      <button
        onClick={() => setIsOn(!isOn)}
        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${isOn ? "bg-indigo-600" : "bg-zinc-200 dark:bg-zinc-700"}`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${isOn ? "translate-x-4" : "translate-x-1"}`}
        />
      </button>
    </div>
  );
}
