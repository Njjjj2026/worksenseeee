export default function UserTyping({ user }: { user: string }) {
  return (
    <div className="text-xs text-zinc-400 italic px-2">
      {user} is typing...
    </div>
  );
}
