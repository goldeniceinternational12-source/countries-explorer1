import { AlertTriangle, RefreshCw } from "lucide-react";

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-red-100 bg-white px-6 py-16 text-center dark:border-red-900/40 dark:bg-gray-800">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500 dark:bg-red-500/10">
        <AlertTriangle size={30} />
      </div>

      <h2 className="text-xl font-extrabold text-gray-900 dark:text-white">
        Something went wrong
      </h2>

      <p className="mt-3 max-w-md text-sm leading-6 text-gray-500 dark:text-gray-400">
        {message}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-6 flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
        >
          <RefreshCw size={17} />
          Try again
        </button>
      )}
    </div>
  );
}