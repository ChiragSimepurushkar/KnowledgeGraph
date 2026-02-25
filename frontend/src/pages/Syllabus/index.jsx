import { useState } from 'react';
import ChatSidebar from '../../components/ChatSidebar';

export default function SyllabusView() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [currentTopic, setCurrentTopic] = useState(null);

    // Mock Data
    const path = {
        subject: "Quantum Computing",
        progress: 35,
        materials: [{ name: "Quantum_Mechanics_Vol1.pdf", type: "pdf" }]
    };

    const topics = [
        {
            id: 1,
            order: 1,
            title: "Introduction to Qubits",
            status: "Completed",
            description: "Understand the fundamental unit of quantum information.",
            resources: [{ title: "Chapter 1", type: "Textbook Excerpt" }]
        },
        {
            id: 2,
            order: 2,
            title: "Superposition & Entanglement",
            status: "In Progress",
            description: "Explore how particles can exist in multiple states and correlate instantaneously.",
            resources: [{ title: "Section 2.4", type: "Textbook Excerpt" }, { title: "Video Tutorial", type: "Video" }]
        },
        {
            id: 3,
            order: 3,
            title: "Quantum Gates and Circuits",
            status: "Locked",
            description: "Learn how to manipulate qubits using quantum logic gates.",
            resources: [{ title: "Chapter 3", type: "Textbook Excerpt" }]
        }
    ];

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Completed':
                return (
                    <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center text-success border border-success/30 shadow-[0_0_10px_rgba(16,185,129,0.3)]">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                );
            case 'In Progress':
                return (
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary border border-primary/30 shadow-[0_0_10px_rgba(79,70,229,0.3)] animate-pulse">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                );
            default:
                return (
                    <div className="w-8 h-8 rounded-full bg-surface-light flex items-center justify-center text-text-secondary border border-border">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                    </div>
                );
        }
    };

    const handleOpenChat = (topic) => {
        setCurrentTopic(topic);
        setIsSidebarOpen(true);
    };

    return (
        <div className="flex w-full relative">
            <div className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'md:mr-[400px]' : ''}`}>

                {/* Header Section */}
                <div className="glass-card p-6 md:p-8 rounded-2xl mb-8 relative overflow-hidden animate-fade-in shadow-xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-[80px] opacity-10 pointers-events-none" />

                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 relative z-10">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <span className="px-3 py-1 bg-surface-light border border-border rounded-full text-xs font-medium text-text-secondary tracking-wide">LEARNING PATH</span>
                                <span className="px-3 py-1 bg-primary/10 border border-primary/20 text-primary rounded-full text-xs font-bold">{path.progress}% Complete</span>
                            </div>
                            <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2 tracking-tight">{path.subject}</h1>
                            <div className="flex items-center gap-2 text-sm text-text-secondary">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                                Base Material: <span className="text-white hover:text-primary cursor-pointer transition-colors decoration-dashed underline underline-offset-4">{path.materials[0].name}</span>
                            </div>
                        </div>

                        <button
                            onClick={() => handleOpenChat(null)}
                            className="group flex gap-2 items-center px-5 py-3 bg-surface hover:bg-surface-light border border-border hover:border-text-secondary rounded-xl transition-all shadow-md hover:shadow-lg"
                        >
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary"></span>
                            </span>
                            <span className="font-medium text-white group-hover:text-secondary transition-colors">Ask General Question</span>
                        </button>
                    </div>
                </div>

                {/* Timeline View */}
                <div className="max-w-3xl space-y-6 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-border before:via-border/50 before:to-transparent">

                    {topics.map((topic, index) => (
                        <div key={topic.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group animate-fade-in" style={{ animationDelay: `${index * 150}ms` }}>

                            {/* Timeline dot */}
                            <div className="flex items-center justify-center w-8 h-8 rounded-full shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10 bg-background">
                                {getStatusIcon(topic.status)}
                            </div>

                            {/* Card */}
                            <div className={`w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] p-5 rounded-2xl border transition-all duration-300
                ${topic.status === 'Locked'
                                    ? 'bg-surface/30 border-border/50 opacity-60'
                                    : topic.status === 'In Progress'
                                        ? 'glass border-primary/30 shadow-[0_4px_20px_rgba(79,70,229,0.1)] -translate-y-1'
                                        : 'bg-surface border-border hover:border-text-secondary'}
              `}>
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs font-bold text-text-secondary"># {topic.order}</span>
                                        <h3 className={`text-lg font-bold ${topic.status === 'Locked' ? 'text-text-secondary' : 'text-white'}`}>
                                            {topic.title}
                                        </h3>
                                    </div>
                                </div>

                                <p className="text-sm text-text-secondary mb-4 line-clamp-2">{topic.description}</p>

                                {topic.status !== 'Locked' && (
                                    <div className="space-y-3 pt-3 border-t border-border/50">
                                        <div className="flex flex-wrap gap-2">
                                            {topic.resources.map((res, rIdx) => (
                                                <span key={rIdx} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-background border border-border text-text-secondary hover:text-white hover:border-text-secondary cursor-pointer transition-colors">
                                                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                                                    {res.title}
                                                </span>
                                            ))}
                                        </div>

                                        <button
                                            onClick={() => handleOpenChat(topic)}
                                            className="w-full mt-2 py-2 px-4 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white border border-primary/20 text-sm font-medium transition-all flex items-center justify-center gap-2 group/btn"
                                        >
                                            <svg className="w-4 h-4 group-hover/btn:animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                                            Study with AI Tutor
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <ChatSidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
                currentTopic={currentTopic}
            />
        </div>
    );
}
