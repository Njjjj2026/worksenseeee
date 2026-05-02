const tabs = ["overview","performance","work","contact","career","activity"];

export default function ProfileTabs({ tab, setTab }: any) {
  return (
    <div className="flex border-b border-white/10">
      {tabs.map(t => (
        <button
          key={t}
          onClick={()=>setTab(t)}
          className={`flex-1 py-3 capitalize ${
            tab===t
            ? "text-white border-b-2 border-indigo-500"
            : "text-zinc-500 hover:text-white"
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}