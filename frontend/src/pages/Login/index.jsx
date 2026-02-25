import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MyContext } from '../../App';
import { postData } from '../../utils/api';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const context = useContext(MyContext);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            context.openAlertBox("error", "Please provide email and password");
            return;
        }
        setLoading(true);

        try {
            const res = await postData('/api/user/login', { email, password });

            if (res.error) {
                context.openAlertBox('error', res.message);
            } else {
                localStorage.setItem('accesstoken', res.data.accesstoken);
                if (res.data.refreshToken) localStorage.setItem('refreshToken', res.data.refreshToken);
                context.setIsLogin(true);
                context.openAlertBox('success', 'Logged in successfully!');
                navigate('/');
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
                <div className="absolute top-0 right-[-10%] w-32 h-32 bg-primary rounded-full blur-3xl opacity-20 pointers-events-none" />
                <div className="absolute bottom-0 left-[-10%] w-32 h-32 bg-secondary rounded-full blur-3xl opacity-20 pointers-events-none" />

                <h2 className="text-3xl font-bold mb-2 text-center text-white relative z-10">Welcome Back</h2>
                <p className="text-text-secondary text-center mb-8 relative z-10">Sign in to continue building your graph.</p>

                <form onSubmit={handleLogin} className="space-y-5 relative z-10">
                    <div>
                        <label className="block text-sm font-medium mb-1 text-text-secondary">Email Address</label>
                        <input
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full"
                        />
                    </div>
                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <label className="block text-sm font-medium text-text-secondary">Password</label>
                            <Link to="/forgot-password" className="text-xs text-primary hover:text-primary-hover transition">Forgot Password?</Link>
                        </div>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full mt-2 flex justify-center py-3 text-lg"
                    >
                        {loading ? (
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        ) : "Log In"}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-text-secondary relative z-10">
                    Don't have an account? <Link to="/register" className="font-semibold text-primary hover:text-white transition">Sign up</Link>
                </div>
            </div>
        </div>
    );
}
