"use client";

type Props = {
  save: () => void;
  remove: () => void;
  loading: boolean;
};

export default function SaveBar({ save, remove, loading }: Props) {
  return (
    <div className="border-t border-white/10 bg-[#0b0f1a] p-4 flex items-center justify-between">

      {/* Left side */}
      <button
        onClick={remove}
        className="text-red-400 hover:text-red-300 transition text-sm"
      >
        Delete Employee
      </button>

      {/* Right side */}
      <div className="flex gap-3">

        <button
          onClick={() => location.reload()}
          className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 text-sm"
        >
          Discard
        </button>

        <button
          onClick={save}
          disabled={loading}
          className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium transition"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>

      </div>
    </div>
  );
}