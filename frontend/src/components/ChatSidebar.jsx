import { useState } from 'react';

export default function ChatSidebar({ isOpen, onClose, currentTopic }) {
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! I'm your AI tutor. Ask me anything about this topic or upload an excerpt.", sender: 'ai' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const newMsg = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, newMsg]);
        setInput('');

        // Mock AI reply
        setTimeout(() => {
            setMessages(prev => [
                ...prev,
                { id: Date.now() + 1, text: "I'm looking into that based on the textbook you uploaded. Here is a brief explanation: ... (RAG placeholder)", sender: 'ai' }
            ]);
        }, 1000);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-y-0 right-0 w-full md:w-[400px] z-50 glass border-l border-border shadow-2xl flex flex-col animate-fade-in sm:translate-x-0">
            <div className="p-4 border-b border-border flex justify-between items-center bg-surface/80">
                <div>
                    <h3 className="font-bold text-white flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                        AI Tutor
                    </h3>
                    <p className="text-xs text-text-secondary truncate max-w-[200px]">Topic: {currentTopic?.title || 'General'}</p>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-surface-light rounded-lg transition-colors text-text-secondary hover:text-white">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-background/50">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] rounded-2xl p-3 ${msg.sender === 'user'
                                ? 'bg-primary text-white rounded-tr-sm'
                                : 'bg-surface-light text-text-primary rounded-tl-sm border border-border'
                            }`}>
                            <p className="text-sm shadow-sm">{msg.text}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-4 border-t border-border bg-surface/80">
                <form onSubmit={handleSend} className="relative">
                    <input
                        type="text"
                        placeholder="Ask about this topic..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="w-full pr-12 bg-background border-surface text-sm"
                    />
                    <button
                        type="submit"
                        disabled={!input.trim()}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-primary hover:bg-primary-hover disabled:opacity-50 disabled:hover:bg-primary text-white rounded-md transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </button>
                </form>
                <p className="text-[10px] text-center text-text-secondary mt-2">
                    AI can make mistakes. Verify information from the source material.
                </p>
            </div>
        </div>
    );
}
