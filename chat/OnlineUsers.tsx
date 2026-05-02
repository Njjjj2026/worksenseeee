export default function OnlineUsers({ users }: { users: string[] }) {
  return (
    <div>
      <h3 className="text-sm text-zinc-400 mb-2">ONLINE</h3>
      <div className="space-y-1">
        {users.map((u) => (
          <div key={u} className="text-sm flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400" />
            {u}
          </div>
        ))}
      </div>
    </div>
  );
}
