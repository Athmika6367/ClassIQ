import React, { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:8000/api/edu-chatbot";

function ChatbotPage() {
    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([]);

    const sendMessage = async () => {
        if (!question.trim()) return;
        const userMsg = { type: "user", text: question };
        setMessages((prev) => [...prev, userMsg]);

        try {
            const res = await axios.post(API_URL, { question });
            const botMsg = { type: "bot", text: res.data.answer };
            setMessages((prev) => [...prev, botMsg]);
        } catch (err) {
            setMessages((prev) => [...prev, { type: "bot", text: "Error fetching answer." }]);
        }
        setQuestion("");
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") sendMessage();
    };

    return (
        <div style={{ maxWidth: 600, margin: "2rem auto", padding: 24 }}>
            <h2>ClassIQ Educational Chatbot</h2>
            <div style={{ minHeight: 200, border: "1px solid #ddd", borderRadius: 8, padding: 16, marginBottom: 16 }}>
                {messages.map((msg, idx) => (
                    <div key={idx} style={{ margin: "8px 0", textAlign: msg.type === "user" ? "right" : "left" }}>
                        <b>{msg.type === "user" ? "You" : "Bot"}:</b> {msg.text}
                    </div>
                ))}
            </div>
            <input
                type="text"
                value={question}
                onChange={e => setQuestion(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask your education question…"
                style={{ width: "80%", padding: 8, marginRight: 8 }}
            />
            <button onClick={sendMessage} style={{ padding: "8px 16px" }}>Send</button>
        </div>
    );
}
export default ChatbotPage;
