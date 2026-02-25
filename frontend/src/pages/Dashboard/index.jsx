import { Link } from 'react-router-dom';

export default function Dashboard() {
    // Mock Data
    const learningPaths = [
        {
            id: "1",
            subject: "Quantum Computing",
            progress: 35,
            lastActive: "2 hours ago",
            nextTopic: "Superposition & Entanglement",
            totalTopics: 12,
            completedTopics: 4
        },
        {
            id: "2",
            subject: "Advanced React Patterns",
            progress: 80,
            lastActive: "1 day ago",
            nextTopic: "Custom Hooks for State Managers",
            totalTopics: 8,
            completedTopics: 6
        }
    ];

    return (
        <div className="flex-1 animate-fade-in w-full max-w-5xl mx-auto py-8">
            <div className="flex justify-between items-end mb-10">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">My Dashboard</h1>
                    <p className="text-text-secondary">Track your personalized learning journeys.</p>
                </div>
                <Link to="/onboarding" className="btn-primary shadow-lg shadow-primary/30">
                    <span className="mr-2 text-xl">+</span> New Learning Path
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {learningPaths.map((path, idx) => (
                    <div key={path.id} className={`glass-card p-6 rounded-2xl relative overflow-hidden group hover:-translate-y-1 transition-all duration-300 animate-fade-in animate-delay-${(idx + 1) * 100}`}>
                        {/* Dynamic visual flair */}
                        <div className={`absolute -right-10 -top-10 w-32 h-32 rounded-full blur-3xl opacity-20 transition-all duration-500 group-hover:scale-150 ${idx % 2 === 0 ? 'bg-primary' : 'bg-secondary'}`} />

                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{path.subject}</h3>
                                <span className="text-xs bg-surface-light px-2 py-1 rounded text-text-secondary">
                                    Active {path.lastActive}
                                </span>
                            </div>

                            {/* Progress Bar */}
                            <div className="mb-6">
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-text-secondary">Overall Progress</span>
                                    <span className="text-white font-medium">{path.progress}%</span>
                                </div>
                                <div className="w-full h-2 bg-surface-light rounded-full overflow-hidden">
                                    <div
                                        className={`h-full bg-gradient-to-r ${idx % 2 === 0 ? 'from-primary to-indigo-400' : 'from-secondary to-emerald-400'} rounded-full transition-all duration-1000 ease-out`}
                                        style={{ width: `${path.progress}%` }}
                                    ></div>
                                </div>
                                <div className="mt-2 text-xs text-text-secondary flex justify-between">
                                    <span>{path.completedTopics} of {path.totalTopics} topics completed</span>
                                </div>
                            </div>

                            <div className="flex flex-col gap-2 pt-4 border-t border-border mt-auto">
                                <p className="text-sm text-text-secondary">Up next:</p>
                                <div className="flex justify-between items-center">
                                    <p className="text-white font-medium truncate w-3/4">{path.nextTopic}</p>
                                    <Link to={`/path/${path.id}`} className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm transition font-medium backdrop-blur-sm">
                                        Resume
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Empty State / Add New Card */}
                <Link
                    to="/onboarding"
                    className="border-2 border-dashed border-border hover:border-primary/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center transition-all duration-300 hover:bg-surface/30 group min-h-[250px]"
                >
                    <div className="w-16 h-16 rounded-full bg-surface-light flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                        <svg className="w-8 h-8 text-text-secondary group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">Ready to learn something new?</h3>
                    <p className="text-sm text-text-secondary max-w-xs">Upload a textbook and generate a personalized syllabus instantly.</p>
                </Link>
            </div>
        </div>
    );
}
