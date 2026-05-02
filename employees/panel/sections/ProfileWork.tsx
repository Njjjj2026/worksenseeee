export default function SaveBar({ save, remove, loading }: any) {
  return (
    <div className="p-4 border-t border-white/10 flex justify-between bg-[#0b0f1a]">
      <button onClick={remove} className="text-red-400">Delete</button>
      <button onClick={save} className="bg-indigo-600 px-5 py-2 rounded-xl">
        {loading ? "Saving..." : "Save Changes"}
      </button>
    </div>
  );
}