import { GoogleIcon } from "./GoogleIcon";

export function AuthScreen({ onSignIn }: { onSignIn: () => void }) {
  return (
    <div className="h-screen w-full flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-white p-6 font-sans transition-colors duration-300">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 md:p-10 flex flex-col items-center justify-center shadow-xl shadow-zinc-200/50 dark:shadow-none transition-colors duration-300">
        <div className="h-14 w-14 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-bold text-2xl mb-6 shadow-lg shadow-indigo-600/20">
          C
        </div>
        <h1 className="text-2xl font-bold tracking-tight mb-2">Welcome to Core</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-8 text-center">
          Sign in to track your DSA progress and master your algorithms.
        </p>

        <button
          onClick={onSignIn}
          className="flex w-full items-center justify-center space-x-3 border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-6 py-3.5 rounded-xl transition-all hover:bg-zinc-50 dark:hover:bg-zinc-700/50 shadow-sm font-medium hover:shadow-md"
        >
          <div className="flex h-5 w-5 items-center justify-center">
            <GoogleIcon className="h-full w-full" />
          </div>
          <span>Continue with Google</span>
        </button>
      </div>
    </div>
  );
}
