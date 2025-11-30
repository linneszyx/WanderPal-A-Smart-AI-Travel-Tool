import React, { useState } from "react";
import api from "../lib/api";

export default function ChatBot() {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([]);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMsg = { sender: "user", text: input };
        setMessages(m => [...m, userMsg]);

        setInput("");

        try {
            const res = await api.chat.ask(input);
            const botMsg = { sender: "bot", text: res.data.reply };

            setMessages(m => [...m, botMsg]);
        } catch (err) {
            setMessages(m => [...m, { sender: "bot", text: "Error fetching AI response." }]);
        }
    };

    return (
        <>
            <button
                className="fixed bottom-6 right-6 bg-blue-600 text-white px-4 py-3 rounded-full shadow-xl"
                onClick={() => setOpen(!open)}
            >
                💬
            </button>

            {open && (
                <div className="fixed bottom-20 right-6 w-80 bg-white shadow-xl rounded-lg p-3">
                    <h2 className="font-bold text-lg">WanderPal AI Assistant</h2>

                    <div className="mt-3 h-64 overflow-y-auto border p-2 rounded bg-gray-50">
                        {messages.map((m, i) => (
                            <div key={i} className={m.sender === "user" ? "text-right" : "text-left"}>
                                <div
                                    className={`inline-block px-3 py-2 my-1 rounded-lg ${m.sender === "user" ? "bg-blue-500 text-white" : "bg-gray-200"
                                        }`}
                                >
                                    {m.text}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex mt-3">
                        <input
                            className="flex-1 border p-2 rounded"
                            placeholder="Ask something..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />
                        <button
                            onClick={sendMessage}
                            className="ml-2 bg-blue-600 text-white px-3 py-2 rounded"
                        >
                            ➤
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
