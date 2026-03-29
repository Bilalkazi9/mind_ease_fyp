import { useState, useRef, useEffect } from "react";
import { FiSend, FiCpu } from "react-icons/fi";
import "./Chat.css";

function Chat() {
  const [messages, setMessages] = useState([
    { id: 1, sender: "ai", text: "Hi Bilal! I'm here to listen. How has your day been?" }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatBoxRef = useRef(null);

  // Auto-scroll to bottom on new message
  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputVal.trim()) return;

    // Add user message
    const newMsg = { id: Date.now(), sender: "user", text: inputVal };
    setMessages((prev) => [...prev, newMsg]);
    setInputVal("");
    setIsTyping(true);

    // Mock AI response
    setTimeout(() => {
      const aiReplies = [
        "That sounds like a lot to process. Remember to take it one step at a time.",
        "I hear you. It's completely valid to feel that way.",
        "That's wonderful to hear! Hold onto that positive feeling.",
        "Would you like to explore some breathing exercises right now?"
      ];
      const randomReply = aiReplies[Math.floor(Math.random() * aiReplies.length)];

      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: "ai", text: randomReply }
      ]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000); // 1.5s to 2.5s delay
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="chat-container animate-fade-in">
      {/* Header */}
      <header className="chat-header animate-slide-up">
        <div className="chat-avatar">
          <FiCpu />
        </div>
        <div>
          <h1 className="chat-title">Mind Ease AI</h1>
          <div className="chat-status">
            <span className="status-dot"></span> Online and ready to support
          </div>
        </div>
      </header>

      {/* Messages Area */}
      <div className="chat-box animate-pop-in animate-stagger-1" ref={chatBoxRef}>
        {messages.map((msg) => (
          <div key={msg.id} className={`message-wrapper ${msg.sender}`}>
            <div className="message-bubble">{msg.text}</div>
          </div>
        ))}
        {isTyping && (
          <div className="message-wrapper ai">
            <div className="message-bubble typing-indicator">
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="chat-input-area animate-slide-up animate-stagger-2">
        <input
          type="text"
          className="chat-input"
          placeholder="Type your message here..."
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={isTyping}
        />
        <button
          className="send-btn"
          onClick={handleSend}
          disabled={!inputVal.trim() || isTyping}
        >
          <FiSend />
        </button>
      </div>
    </div>
  );
}

export default Chat;
