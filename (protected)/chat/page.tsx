"use client";

import { useEffect, useRef, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import OnlineUsers from "@/components/chat/OnlineUsers";
import { connectChat } from "@/lib/ws";
import { useRouter } from "next/navigation";

/* ================= TYPES ================= */

type Reaction = {
  user: string;
  emoji: string;
};

type Msg = {
  id: number;
  sender: string;
  message?: string;
  file?: string;
  time?: string;
  reactions?: Reaction[];
};

/* ================= PAGE ================= */

export default function ChatPage() {

const router = useRouter();

  
  
  
  
  
  
  const [messages, setMessages] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [channel, setChannel] = useState("general");
  const [username, setUsername] = useState<string | null>(null);
  const [online, setOnline] = useState<string[]>([]);
  const [recording, setRecording] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const [typingUsers, setTypingUsers] = useState<Set<string>>(new Set());

  const ws = useRef<WebSocket | null>(null);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const fileInput = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const typingTimeout = useRef<NodeJS.Timeout | null>(null);
  const isTyping = useRef(false);





  /* ---------- LOAD USER ---------- */
  useEffect(() => {
    const stored = localStorage.getItem("username");
    if (stored) setUsername(stored);
  }, []);

  /* ---------- AUTOSCROLL ---------- */
  useEffect(() => {
    bottomRef.current?.scrollIntoView();
  }, [messages]);

  /* ---------- CONNECT SOCKET ---------- */
  useEffect(() => {
    if (!username) return;

    ws.current?.close();
    setMessages([]);

    const socket = connectChat(channel, username);
    ws.current = socket;

    socket.onmessage = (event) => {
      try {
        const packet = JSON.parse(event.data);

       if (packet.type === "typing") {
  setTypingUsers(prev => {
    const next = new Set(prev);

    const alreadyTyping = next.has(packet.user);

    if (packet.state === "start" && !alreadyTyping) {
      next.add(packet.user);
      return next;
    }

    if (packet.state === "stop" && alreadyTyping) {
      next.delete(packet.user);
      return next;
    }

    return prev; // ⭐ IMPORTANT: no state change
  });

  return;
}

    if (packet.type === "presence") {
  setOnline(prev => {
    const same =
      prev.length === packet.users.length &&
      prev.every((u, i) => u === packet.users[i]);

    return same ? prev : packet.users;
  });
  return;
}

        if (packet.type === "message" || packet.type === "file") {
          setMessages(prev => [...prev, packet.data]);
          return;
        }

        // ⭐ REACTION UPDATE
        if (packet.type === "reaction") {
          setMessages(prev =>
            prev.map(m =>
              m.id === packet.id
                ? { ...m, reactions: packet.reactions }
                : m
            )
          );
          return;
        }

      } catch {}
    };

    return () => socket.close();
  }, [channel, username]);

  /* ---------- SEND TEXT ---------- */
  function send() {
    if (!text.trim() || !ws.current || ws.current.readyState !== WebSocket.OPEN)
      return;

    ws.current.send(JSON.stringify({ text }));
    setText("");
  }
  function handleTyping(value: string) {
  if (!ws.current || ws.current.readyState !== WebSocket.OPEN) return;

  // user started typing
  if (!isTyping.current) {
    ws.current.send(JSON.stringify({ type: "typing", state: "start" }));
    isTyping.current = true;
  }

  // reset stop timer
  if (typingTimeout.current) clearTimeout(typingTimeout.current);

  typingTimeout.current = setTimeout(() => {
    ws.current?.send(JSON.stringify({ type: "typing", state: "stop" }));
    isTyping.current = false;
  }, 1200);
}

  /* ---------- REACTION ---------- */
  function react(messageId: number | string, emoji: string) {
    if (!ws.current || ws.current.readyState !== WebSocket.OPEN) return;

    ws.current.send(
      JSON.stringify({
        type: "reaction",
        id: Number(messageId),
        emoji
      })
    );
  }

  /* ---------- FILE UPLOAD ---------- */
  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !ws.current) return;

    const reader = new FileReader();
    reader.onload = () => {
      const arrayBuffer = reader.result as ArrayBuffer;
      ws.current?.send(arrayBuffer);
    };
    reader.readAsArrayBuffer(file);
  }

  /* ---------- VOICE RECORD ---------- */
  async function toggleRecording() {
    if (!recording) {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorder.current = recorder;

      recorder.ondataavailable = (e) => chunks.current.push(e.data);

      recorder.onstop = () => {
        const blob = new Blob(chunks.current, { type: "audio/webm" });
        chunks.current = [];
        blob.arrayBuffer().then(buffer => ws.current?.send(buffer));
      };

      recorder.start();
      setRecording(true);
    } else {
      mediaRecorder.current?.stop();
      setRecording(false);
    }
  }


function TypingIndicator({ users }: { users: string[] }) {
  if (!users.length) return null;

  const text =
    users.length === 1
      ? `${users[0]} is typing`
      : `${users.slice(0, 2).join(", ")} are typing`;

  return (
    <div className="px-4 py-2 text-sm text-purple-300 flex items-center gap-2">
      <span>{text}</span>

      <span className="flex gap-1">
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
      </span>
    </div>
  );
}

  /* ================= UI ================= */

return (
<AuthGuard>
<div className="flex h-full w-full bg-gradient-to-br from-[#0b0f1a] via-[#0f1629] to-[#070b14] text-zinc-200 overflow-hidden">

  {/* SIDEBAR */}
  <div className="w-60 p-4 flex flex-col bg-[#0a0e18] border-r border-white/5">
    <h2 className="text-xl font-semibold mb-4">Channels</h2>

    {["general","project","hr"].map(c => (
      <button
        key={c}
        onClick={()=>setChannel(c)}
        className={`px-3 py-2 rounded-lg mb-1 transition
        ${channel===c?"bg-indigo-600 text-white":"hover:bg-white/10 text-zinc-300"}`}
      >
        #{c}
      </button>
    ))}

    <div className="mt-auto pt-6">
      <OnlineUsers users={online} />
    </div>
  </div>


  {/* CHAT AREA */}
  <div className="flex-1 flex flex-col min-w-0 p-6">

    <h1 className="text-2xl font-semibold mb-4">#{channel}</h1>

    {/* MESSAGES */}
    <div className="flex-1 overflow-y-auto space-y-3 pr-2 min-h-0">

      {messages.map(m => {
        const mine = m.sender === username;
        const isAudio = m.file?.endsWith(".webm");

        const grouped = (m.reactions || []).reduce((acc: Record<string, number>, r) => {
          acc[r.emoji] = (acc[r.emoji] || 0) + 1;
          return acc;
        }, {});

        return (
          <div key={m.id} className={`flex ${mine?"justify-end":"justify-start"}`}>
            <div className={`${mine?"bg-indigo-600":"bg-white/10"} px-4 py-2 rounded-2xl max-w-[70%] relative group`}>

              {!mine && <div className="text-xs text-indigo-300">{m.sender}</div>}

              {m.message && <div>{m.message}</div>}

              {/* FILE */}
              {m.file && !isAudio && (
                <a href={`http://localhost:8000/uploads/${m.file}`} target="_blank"
                  className="text-blue-300 underline">
                  📎 Download file
                </a>
              )}

              {/* AUDIO */}
              {isAudio && (
                <audio controls className="mt-2">
                  <source src={`http://localhost:8000/uploads/${m.file}`} />
                </audio>
              )}

              {/* REACTIONS */}
              {Object.keys(grouped).length > 0 && (
                <div className="flex gap-2 mt-2 flex-wrap">
                  {Object.entries(grouped).map(([emoji,count]) => (
                    <button
                      key={emoji}
                      onClick={(e)=>{e.stopPropagation();react(m.id,emoji);}}
                      className="px-2 py-0.5 rounded-full bg-black/30 hover:bg-black/50 text-sm"
                    >
                      {emoji} {count}
                    </button>
                  ))}
                </div>
              )}

              {/* QUICK REACTION BAR */}
              <div className="absolute -bottom-8 left-2 opacity-0 group-hover:opacity-100 transition flex gap-1 bg-black/70 px-2 py-1 rounded-lg">
                {["👍","❤️","😂","🔥","👏"].map(emoji=>(
                  <button key={emoji}
                    onClick={(e)=>{e.preventDefault();e.stopPropagation();react(m.id,emoji);}}
                    className="hover:scale-125 transition">
                    {emoji}
                  </button>
                ))}
              </div>

              {m.time && <div className="text-[10px] opacity-60 text-right">{m.time}</div>}
            </div>
          </div>
        );
      })}

      <div ref={bottomRef}/>
    </div>


    {/* INPUT BAR */}
    <div className="shrink-0 pt-4 flex items-center gap-2 relative">

      {/* FILE */}
      <button onClick={() => fileInput.current?.click()}
        className="px-3 py-2 bg-white/10 rounded-lg hover:bg-white/20">
        📎
      </button>
      <input ref={fileInput} type="file" hidden onChange={handleFile} />

      {/* MIC */}
      <button onClick={toggleRecording}
        className={`px-3 py-2 rounded-lg ${recording?"bg-red-600":"bg-white/10 hover:bg-white/20"}`}>
        🎤
      </button>

      {/* EMOJI BUTTON */}
      <button onClick={()=>setShowEmoji(prev=>!prev)}
        className="px-3 py-2 bg-white/10 rounded-lg hover:bg-white/20">
        😊
      </button>

      {/* EMOJI PANEL */}
      {showEmoji && (
        <div className="absolute bottom-14 left-24 bg-[#0b1020] border border-white/10 rounded-xl p-3 grid grid-cols-8 gap-2 shadow-2xl z-50">
          {["😀","😂","😍","😎","😅","😭","😡","🤯","👍","👎","👏","🙏","🔥","❤️","💯","🎉","🚀","🤝","👀","😴","🤔","😇","🥳","😈"]
          .map(emoji=>(
            <button key={emoji}
              className="text-xl hover:scale-125 transition"
              onMouseDown={(e)=>e.preventDefault()}
              onClick={()=>{
                if(!inputRef.current) return;
                const start=inputRef.current.selectionStart??text.length;
                const end=inputRef.current.selectionEnd??text.length;
                setText(text.substring(0,start)+emoji+text.substring(end));
                requestAnimationFrame(()=>{
                  inputRef.current?.focus();
                  inputRef.current!.selectionStart=inputRef.current!.selectionEnd=start+emoji.length;
                });
              }}>
              {emoji}
            </button>
          ))}
        </div>
      )}


<TypingIndicator users={[...typingUsers].filter(u => u !== username)} />
      {/* TEXT */}
      {/* TEXT */}
<input
  ref={inputRef}
  className="flex-1 bg-[#0b1020] border border-white/10 rounded-xl px-4 py-3 outline-none"
  value={text}
  onChange={(e) => {
    setText(e.target.value);
    handleTyping(e.target.value);   // ⭐ add this
  }}
  onKeyDown={(e) => e.key === "Enter" && send()}
  placeholder="Type message..."
/>

      {/* SEND */}
      <button onClick={send}
        className="bg-indigo-600 px-6 py-3 rounded-xl hover:bg-indigo-500">
        Send
      </button>

    </div>

  </div>
</div>
</AuthGuard>
)};
