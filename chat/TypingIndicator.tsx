export default function TypingIndicator() {
  return (
    <div className="flex gap-1 px-3 py-2 bg-white/10 rounded-2xl w-fit">
      <Dot delay="0ms"/>
      <Dot delay="150ms"/>
      <Dot delay="300ms"/>
    </div>
  );
}

function Dot({ delay }: { delay: string }) {
  return (
    <span
      className="w-2 h-2 bg-zinc-300 rounded-full animate-bounce"
      style={{ animationDelay: delay }}
    />
  );
}
