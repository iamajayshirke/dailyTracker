import { ArrowRight, Code2, Clock, CheckCircle2, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useAppDispatch } from "../../store/hooks";
import { setUser } from "../../store/slices/authSlice";
import { db, signInWithGoogle } from "../../config/firebase";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";

export function Landing() {
  const dispatch = useAppDispatch();
  const { theme, setTheme } = useTheme();

  const handleSignIn = async () => {
    try {
      const result = await signInWithGoogle();
      const user = result.user;

      const userData = {
      uid: user.uid,
      name: user.displayName,
      email: user.email,
      photoURL: user.photoURL,
      lastLogin: serverTimestamp(), // Records the active session
    };

    // 2. Sync to Firestore (Update or Create)
    // Path: /users/{uid}
    const userRef = doc(db, "users", user.uid);
    await setDoc(userRef, userData, { merge: true });


      dispatch(setUser({
        name: user.displayName,
        email: user.email,
        uid: user.uid, // Store the UID for Firestore queries
        photoURL: user.photoURL,
      }));
    } catch (error) {
      console.error("Auth Failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white font-sans transition-colors duration-300 flex flex-col">
      {/* Header */}
      <header className="flex h-20 items-center justify-between px-6 lg:px-12 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-bold text-xl shadow-lg shadow-indigo-600/20">
            C
          </div>
          <h1 className="text-xl font-bold tracking-tight">Core</h1>
        </div>
        <div className="flex items-center gap-6">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white rounded-md transition-colors"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button 
            onClick={handleSignIn}
            className="font-medium text-sm text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            Log in
          </button>
          <button 
            onClick={handleSignIn}
            className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-colors"
          >
            Get Started
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20 max-w-5xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-sm font-medium mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          New: Advanced 30-Day Scheduling
        </div>
        
        <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-6 leading-[1.1]">
          Master your time,<br className="hidden sm:block" /> code, and life.
        </h1>
        
        <p className="text-lg lg:text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mb-10 leading-relaxed">
          The ultimate system for high performers. Track your DSA progress, schedule your office hours, perfectly time your YouTube edits, and optimize your sleep—all in one unified tracker.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={handleSignIn}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full text-base font-semibold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20"
          >
            Enter Dashboard <ArrowRight size={18} />
          </button>
          <button className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
            View Live Demo
          </button>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 text-left w-full">
          <FeatureCard 
            icon={<Clock size={24} className="text-amber-500" />}
            title="30-Day Scheduling"
            desc="Plan your perfect routine days in advance. Allocate precise hours for work, gym, and side-hustles."
          />
          <FeatureCard 
            icon={<Code2 size={24} className="text-indigo-500" />}
            title="Algorithm Tracker"
            desc="Log submissions, complexities, and maintain your coding streak with beautiful GitHub-style matrices."
          />
          <FeatureCard 
            icon={<CheckCircle2 size={24} className="text-emerald-500" />}
            title="Activity Balancing"
            desc="Ensure you never overwork. Visually balance office work, YouTube editing, and your 8 hours of sleep."
          />
        </div>
      </main>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 flex flex-col gap-4">
      <div className="h-12 w-12 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center shadow-sm">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">{title}</h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
