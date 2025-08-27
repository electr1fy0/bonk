import { useEffect } from "react";
import { useState, useRef } from "react";

export default function Bonk() {
  const wsRef = useRef(null);

  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);

  useEffect(() => {
    const ip = "localhost"; // for readers: this might not work for multiple devices. i had to hardcode my ip here
    const ws = new WebSocket(`ws://${ip}:8080`);
    wsRef.current = ws;
    ws.onopen = () => console.log("Connected");
    ws.onclose = () => console.log("Disconnected");

    ws.onmessage = (e) => {
      setChats((prev) => [...prev, e.data]);
    };
  }, []);

  function sendMessage() {
    if (message.trim() === "") return;
    wsRef.current.send(message);
    setMessage("");
  }

  return (
    <div className="bg-neutral-950 h-screen flex flex-col text-neutral-50">
      <header className="border-b border-neutral-800 px-6 py-3 flex items-center justify-between">
        <h1 className="text-lg font-semibold tracking-tight">Bonk</h1>
        {/* <span className="text-xs text-neutral-400">Connected</span>*/}
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {chats.map((chat, idx) => {
          return (
            <div
              key={idx}
              className="max-w-xl rounded-2xl px-4 py-2 bg-neutral-900/80 text-neutral-100 shadow-sm border border-neutral-800"
            >
              {chat}
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-2 p-4 border-t border-neutral-800 bg-neutral-950">
        <input
          type="text"
          placeholder="What is it that you truly desire?..."
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
          }}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          className="flex-1 rounded-xl bg-neutral-900 text-neutral-100 placeholder-neutral-500 px-4 py-2 border border-neutral-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={sendMessage}
          className="px-4 py-2 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-500 transition shadow-sm"
        >
          Send
        </button>
      </div>
    </div>
  );
}
