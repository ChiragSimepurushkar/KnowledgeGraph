import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MyContext } from '../../App';
import { postData } from '../../utils/api';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const context = useContext(MyContext);
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        if (!name || !email || !password) {
            context.openAlertBox("error", "Please provide all details");
            return;
        }
        setLoading(true);

        try {
            const res = await postData('/api/user/register', { name, email, password });

            if (res.error) {
                context.openAlertBox('error', res.message);
            } else {
                context.openAlertBox('success', 'OTP sent to your email. Please verify.');
                navigate('/verify', { state: { email } });
            }
        } catch (error) {
            context.openAlertBox('error', "Server error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex-1 flex justify-center items-center h-full">
            <div className="glass-card w-full max-w-md p-8 rounded-2xl animate-fade-in relative overflow-hidden">
                <div className="absolute top-0 left-[-10%] w-32 h-32 bg-secondary rounded-full blur-3xl opacity-20 pointers-events-none" />

                <h2 className="text-3xl font-bold mb-2 text-center text-white relative z-10">Create Account</h2>
                <p className="text-text-secondary text-center mb-8 relative z-10">Start your personalized learning journey.</p>

                <form onSubmit={handleRegister} className="space-y-4 relative z-10">
                    <div>
                        <label className="block text-sm font-medium mb-1 text-text-secondary">Full Name</label>
                        <input
                            type="text"
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 text-text-secondary">Email Address</label>
                        <input
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 text-text-secondary">Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full mt-4 py-3 text-lg"
                    >
                        {loading ? "Creating..." : "Sign Up"}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-text-secondary relative z-10">
                    Already have an account? <Link to="/login" className="font-semibold text-secondary hover:text-white transition">Log in</Link>
                </div>
            </div>
        </div>
    );
}
