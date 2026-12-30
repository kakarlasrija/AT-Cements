import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send } from "lucide-react";
import "./ChatAssistant.css";

const QUICK_TOPICS = [
  { label: "Wholesale rates", query: "What are your wholesale rates and discounts?" },
  { label: "OPC 53 vs PPC", query: "What is the difference between OPC 53 and PPC?" },
  { label: "Terminals", query: "Where do you deliver from?" },
  { label: "How to order", query: "How can I place a bulk order?" },
];

export default function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "AT Cements dispatch desk assistant. Ask about cement grades, wholesale tiers, terminals, or placing an order.",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    if (endRef.current) {
      endRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const getResponse = (query) => {
    const q = query.toLowerCase();

    if (q.includes("price") || q.includes("wholesale") || q.includes("discount") || q.includes("rate") || q.includes("cost")) {
      return "We quote mill-direct pricing with no broker markups. Orders reaching ₹20,000 qualify for free dispatch within 150 km. Volume tiers apply at 200 bags (2%) and 500 bags (5%).";
    }
    if (q.includes("grade") || q.includes("opc") || q.includes("ppc") || q.includes("white") || q.includes("53")) {
      return "OPC 53 (IS 12269): High early strength for beams, slabs, and RCC columns.\nPPC (IS 1489): Fly-ash blend for foundations, masonry, and lower heat of hydration.\nPSC (IS 455): Slag cement suited for coastal and sulphate-exposed pours.\nWhite Masonry (IS 8042): Exposed architectural finishes and precast work.";
    }
    if (q.includes("deliver") || q.includes("location") || q.includes("terminal") || q.includes("shipping") || q.includes("hyderabad") || q.includes("vizag") || q.includes("chennai")) {
      return "We dispatch from three terminals: Hyderabad Bulk Terminal (3.5 MTPA), Vizag Coastal Grinding Unit (2.0 MTPA), and Chennai Clinker Deposit (1.5 MTPA).";
    }
    if (q.includes("order") || q.includes("buy") || q.includes("place") || q.includes("checkout")) {
      return "Sign in, select your grade and bag count from the catalog, and complete site delivery details in Checkout. Supported methods include COD, card, net banking, and UPI.";
    }
    if (q.includes("status") || q.includes("track")) {
      return "Open the Order receipt link in the footer after placing an order to review your logged dispatch details.";
    }
    return "Ask about OPC 53 vs PPC grades, terminal locations, wholesale rates, or how to schedule a bulk delivery.";
  };

  const handleSend = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [...prev, { id: Date.now(), sender: "user", text: trimmed, time: now }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "bot",
          text: getResponse(trimmed),
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
      setIsTyping(false);
    }, 450);
  };

  return (
    <div className="desk-widget">
      {isOpen && (
        <div className="desk-panel" role="dialog" aria-label="Dispatch desk assistant">
          <div className="desk-panel__head">
            <div>
              <div className="desk-panel__title">Dispatch assistant</div>
              <div className="desk-panel__sub mono">
                <span className="desk-dot" />
                Grades · rates · terminals
              </div>
            </div>
            <button
              type="button"
              className="desk-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
            >
              <X size={16} strokeWidth={1.6} />
            </button>
          </div>

          <div className="desk-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`desk-msg desk-msg--${msg.sender}`}>
                <div className="desk-msg__bubble">
                  {msg.text.split("\n").map((line, idx) => (
                    <React.Fragment key={idx}>
                      {line}
                      {idx < msg.text.split("\n").length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </div>
                <span className="desk-msg__time mono">{msg.time}</span>
              </div>
            ))}
            {isTyping && (
              <div className="desk-msg desk-msg--bot">
                <div className="desk-msg__bubble mono">Checking...</div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="desk-topics">
            {QUICK_TOPICS.map((t) => (
              <button
                key={t.label}
                type="button"
                className="desk-topic-btn"
                onClick={() => handleSend(t.query)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <form
            className="desk-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
          >
            <input
              type="text"
              placeholder="Ask about grades or dispatch"
              aria-label="Message dispatch assistant"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" disabled={!input.trim()} aria-label="Send message">
              <Send size={15} strokeWidth={1.6} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="desk-toggle"
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? "Close dispatch assistant" : "Open dispatch assistant"}
      >
        {isOpen ? <X size={18} strokeWidth={1.6} /> : <MessageSquare size={18} strokeWidth={1.6} />}
        <span>{isOpen ? "Close" : "Help desk"}</span>
      </button>
    </div>
  );
}
