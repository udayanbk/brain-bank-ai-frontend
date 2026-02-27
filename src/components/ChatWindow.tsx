import { useState, useRef, useEffect } from "react";
import { getToken } from "../utils/auth";


const ChatWindow = () => {
const [loggedIn, setLoggedIn] = useState(!!getToken());
  const [showRegister, setShowRegister] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);


  const bottomRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
  setLoggedIn(false);
  window.location.reload();
};

  const uploadPDF = async (file: File) => {
    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);

    await fetch("http://localhost:3000/docs/upload-pdf", {
      method: "POST",
      body: formData,
    });

    setUploading(false);
    alert("PDF uploaded successfully 🚀");
  };


  // auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input) return;

    setLoading(true);

    const userMsg = { role: "user", content: input };
    const aiMsg = { role: "ai", content: "" };

    setMessages((prev) => [...prev, userMsg, aiMsg]);

    const res = await fetch("http://localhost:3000/chat/stream", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      // body: JSON.stringify({ q: input }),
      body: JSON.stringify({
        q: input,
        history: messages,
      }),
    });

    const reader = res.body?.getReader();
    const decoder = new TextDecoder();

    let fullText = "";

    while (true) {
      const { value, done } = await reader!.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      fullText += chunk;

      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "ai",
          content: fullText,
        };
        return updated;
      });
    }

    setLoading(false);
    setInput("");
  };


  return (
      <div>
        <div
          style={{
            border: "2px dashed #aaa",
            padding: 20,
            marginBottom: 20,
            borderRadius: 10,
            textAlign: "center",
            background: "#fafafa",
          }}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const file = e.dataTransfer.files[0];
            if (file && file.type === "application/pdf") {
              uploadPDF(file);
            } else {
              alert("Please upload a PDF file");
            }
          }}
        >
          {uploading ? "Uploading PDF..." : "📄 Drag & Drop PDF here"}
        </div>
        <div
          style={{
            border: "1px solid #ccc",
            padding: 20,
            height: 500,
            overflowY: "auto",
            marginBottom: 10,
            borderRadius: 10,
          }}
        >
          {messages.map((m, i) => (
            <div
              key={i}
              style={{
                marginBottom: 12,
                textAlign: m.role === "user" ? "right" : "left",
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  padding: 12,
                  borderRadius: 12,
                  background: m.role === "user" ? "#007bff" : "#f1f1f1",
                  color: m.role === "user" ? "white" : "black",
                  maxWidth: "70%",
                }}
              >
                {m.content}
              </div>
            </div>
          ))}
  
          {loading && <div>🤖 AI is thinking...</div>}
  
          <div ref={bottomRef} />
        </div>
  
        <input
          style={{ width: "80%", padding: 12, borderRadius: 8 }}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything from your documents..."
        />
  
        <button
          onClick={sendMessage}
          style={{
            padding: 12,
            marginLeft: 10,
            borderRadius: 8,
            background: "black",
            color: "white",
          }}
        >
          Send
        </button>
      </div>
    )
}

export default ChatWindow;