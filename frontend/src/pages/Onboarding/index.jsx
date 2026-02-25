import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { MyContext } from '../../App';

export default function Onboarding() {
    const [subject, setSubject] = useState('');
    const [baseline, setBaseline] = useState('Beginner');
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const context = useContext(MyContext);

    const handleGenerate = (e) => {
        e.preventDefault();
        if (!subject || !file) {
            context.openAlertBox('error', 'Subject and Textbook are required.');
            return;
        }
        setLoading(true);

        // Mock Generation
        setTimeout(() => {
            context.openAlertBox('success', 'Syllabus Generated Successfully!');
            navigate('/path/new'); // Routing to a mock new syllabus
            setLoading(false);
        }, 2500);
    };

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-4">
            <div className="text-center mb-10 animate-fade-in">
                <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-4">
                    Start Your Journey
                </h1>
                <p className="text-lg text-text-secondary max-w-xl mx-auto">
                    Tell us what you want to learn, upload your study material, and let AI build your perfect syllabus.
                </p>
            </div>

            <div className="glass-card w-full max-w-2xl p-8 md:p-10 rounded-3xl relative overflow-hidden animate-fade-in animate-delay-100 shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-[100px] opacity-20 pointers-events-none" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary rounded-full blur-[100px] opacity-20 pointers-events-none" />

                <form onSubmit={handleGenerate} className="space-y-8 relative z-10">

                    {/* Step 1: Subject */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-bold text-sm">1</span>
                            <label className="text-lg font-semibold text-white">What are you learning?</label>
                        </div>
                        <input
                            type="text"
                            placeholder="e.g., Quantum Computing, React Advanced Patterns..."
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            className="w-full text-lg p-4 bg-surface/50 border-surface focus:border-primary transition-colors"
                        />
                    </div>

                    {/* Step 2: Textbook Upload */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-secondary/20 text-secondary font-bold text-sm">2</span>
                            <label className="text-lg font-semibold text-white">Upload your source material</label>
                        </div>

                        <div className="border-2 border-dashed border-border rounded-xl p-8 text-center transition-all hover:border-primary/50 hover:bg-surface/30 cursor-pointer">
                            <input
                                type="file"
                                onChange={(e) => setFile(e.target.files[0])}
                                className="hidden"
                                id="file-upload"
                                accept=".pdf,.txt,.md"
                            />
                            <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
                                <div className="w-16 h-16 rounded-full bg-surface-light flex items-center justify-center mb-4 transition-transform hover:scale-110">
                                    <svg className="w-8 h-8 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                    </svg>
                                </div>
                                {file ? (
                                    <div className="text-success font-medium flex items-center gap-2">
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                        {file.name}
                                    </div>
                                ) : (
                                    <>
                                        <span className="text-white font-medium mb-1 drop-shadow-md">Click to upload or drag and drop</span>
                                        <span className="text-sm text-text-secondary">PDF, TXT, or Markdown (Max 50MB)</span>
                                    </>
                                )}
                            </label>
                        </div>
                    </div>

                    {/* Step 3: Baseline Knowledge */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 font-bold text-sm">3</span>
                            <label className="text-lg font-semibold text-white">Current Knowledge Level</label>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
                                <button
                                    key={level}
                                    type="button"
                                    onClick={() => setBaseline(level)}
                                    className={`p-4 rounded-xl border ${baseline === level
                                            ? 'border-primary bg-primary/20 text-white'
                                            : 'border-border bg-surface/50 text-text-secondary hover:border-text-secondary'
                                        } transition-all font-medium text-center`}
                                >
                                    {level}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary py-4 text-xl mt-8 shadow-lg shadow-primary/30"
                    >
                        {loading ? (
                            <span className="flex justify-center items-center">
                                <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Processing Material...
                            </span>
                        ) : "Generate Personalized Syllabus"}
                    </button>
                </form>
            </div>
        </div>
    );
}
