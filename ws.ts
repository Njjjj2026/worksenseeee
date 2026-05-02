export function connectChat(channel: string, username: string): WebSocket {
  const url = `ws://127.0.0.1:8000/ws/${encodeURIComponent(channel)}/${encodeURIComponent(username)}`;

  console.log("Connecting to:", url);

  const socket = new WebSocket(url);

  socket.onopen = () => console.log("WS connected");
  socket.onclose = () => console.log("WS closed");
  socket.onerror = (e) => console.error("WS error", e);

  return socket;
}

export function dmChannel(a: string, b: string): string {
  const users = [a.trim().toLowerCase(), b.trim().toLowerCase()].sort();
  return `dm_${users[0]}_${users[1]}`;
}
