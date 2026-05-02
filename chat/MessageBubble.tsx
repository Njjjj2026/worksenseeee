"use client";

type Props = {
  sender: string;
  message: string;
  me: string;
  time?: string;
};

export default function MessageBubble({ sender, message, me, time }: Props) {

  const isMe = sender === me;
  const isAI = sender === "HR Assistant";

  const avatar = sender.charAt(0).toUpperCase();

  return (
    <div className={`flex gap-3 ${isMe ? "justify-end" : "justify-start"}`}>

      {/* avatar left */}
      {!isMe && (
        <div className="w-8 h-8 rounded-full bg-indigo-500/80 flex items-center justify-center text-sm font-bold">
          {avatar}
        </div>
      )}

      <div className="max-w-[70%] group">

        {/* name + time */}
        {!isMe && (
          <div className="text-xs text-zinc-400 mb-1 flex gap-2">
            <span className="text-zinc-300 font-medium">{sender}</span>
            {time && <span>{time}</span>}
          </div>
        )}

        {/* bubble */}
        <div className={`
          px-4 py-3 rounded-2xl text-sm leading-relaxed transition
          ${isMe && "bg-indigo-600 text-white rounded-br-md"}
          ${!isMe && !isAI && "bg-white/10 rounded-bl-md hover:bg-white/15"}
          ${isAI && "bg-emerald-500/20 border border-emerald-400/40 rounded-bl-md"}
        `}>
          {message}
        </div>

      </div>

      {/* avatar right */}
      {isMe && (
        <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-bold">
          {avatar}
        </div>
      )}

    </div>
  );

}







