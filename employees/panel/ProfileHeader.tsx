"use client";

type Props = {
  profile: any;
  editing: boolean;
  setEditing: (v: boolean) => void;
  onClose: () => void;
  onOpenEmployee?: (id: number) => void;
};

export default function ProfileHeader({
  profile,
  editing,
  setEditing,
  onClose,
  onOpenEmployee
}: Props) {

  function openManager() {
    if (!onOpenEmployee) return;
    if (!profile?.manager_id) return;

    const id = Number(profile.manager_id);
    if (!Number.isFinite(id)) return;

    onOpenEmployee(id);
  }

  return (
    <div className="p-6 border-b border-white/10 bg-gradient-to-b from-[#0f1629] to-[#0b0f1a]">

      {/* TOP BAR */}
      <div className="flex justify-between mb-4">
        <button
          onClick={onClose}
          className="text-zinc-400 hover:text-white transition"
        >
          Close
        </button>

        <button
          onClick={() => setEditing(!editing)}
          className="text-indigo-400 hover:text-indigo-300 transition"
        >
          {editing ? "Cancel" : "Edit"}
        </button>
      </div>

      {/* PROFILE */}
      <div className="flex gap-4 items-center">

        {/* AVATAR */}
        <img
          src={profile?.profile_photo || "/avatar.png"}
          alt={profile?.name || "avatar"}
          className="w-20 h-20 rounded-full border border-white/20 object-cover bg-white/5"
          onError={(e:any)=>{e.currentTarget.src="/avatar.png"}}
        />

        {/* INFO */}
        <div className="space-y-1">
          <div className="text-2xl font-bold">{profile?.name || "Unknown"}</div>

          <div className="text-zinc-400">
            {profile?.role || "—"} · {profile?.department || "—"}
          </div>

          {/* MANAGER LINK */}
          {profile?.manager_id && (
            <button
              type="button"
              onClick={openManager}
              className="
                text-sm text-indigo-400 hover:text-indigo-300 hover:underline
                cursor-pointer transition
              "
            >
              View Manager Profile →
            </button>
          )}
          <div className="text-zinc-500 text-sm">
            Joined {profile?.joining_date || "—"}
          </div>
        </div>
      </div>
    </div>
  );


}