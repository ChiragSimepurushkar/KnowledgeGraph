import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MyContext } from '../../App';
import { postData } from '../../utils/api';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: Reset
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const context = useContext(MyContext);

    const handleSendOtp = async (e) => {
        e.preventDefault();
        if (!email) {
            context.openAlertBox('error', 'Provide an email address');
            return;
        }
        setLoading(true);
        try {
            const res = await postData('/api/user/forgot-password', { email });
            if (res.error) {
                context.openAlertBox('error', res.message);
            } else {
                context.openAlertBox('success', 'OTP Sent to email');
                setStep(2);
            }
        } catch (error) {
            context.openAlertBox('error', "Server error");
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        if (!otp) {
            context.openAlertBox('error', 'Provide OTP');
            return;
        }
        setLoading(true);
        try {
            const res = await postData('/api/user/verify-forgot-password-otp', { email, otp });
            if (res.error) {
                context.openAlertBox('error', res.message);
            } else {
                context.openAlertBox('success', 'OTP Verified');
                setStep(3);
            }
        } catch (error) {
            context.openAlertBox('error', "Server error");
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        if (!newPassword || newPassword.length < 6) {
            context.openAlertBox('error', 'Password must be at least 6 characters');
            return;
        }
        if (newPassword !== confirmPassword) {
            context.openAlertBox('error', 'Passwords do not match');
            return;
        }
        setLoading(true);
        try {
            const res = await postData('/api/user/reset-password', { email, newPassword, confirmPassword });
            if (res.error) {
                context.openAlertBox('error', res.message);
            } else {
                context.openAlertBox('success', 'Password reset successfully');
                navigate('/login');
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
                <h2 className="text-3xl font-bold mb-2 text-center text-white relative z-10">Forgot Password</h2>
                <p className="text-text-secondary text-center mb-8 relative z-10">Recover your account easily.</p>

                {step === 1 && (
                    <form onSubmit={handleSendOtp} className="space-y-4 relative z-10">
                        <div>
                            <label className="block text-sm font-medium mb-1 text-text-secondary">Registered Email</label>
                            <input
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <button type="submit" disabled={loading} className="btn-primary w-full py-3">
                            {loading ? "Sending..." : "Send Verification Code"}
                        </button>
                    </form>
                )}

                {step === 2 && (
                    <form onSubmit={handleVerifyOtp} className="space-y-4 relative z-10">
                        <div>
                            <label className="block text-sm font-medium mb-1 text-text-secondary">Enter OTP</label>
                            <input
                                type="text"
                                placeholder="123456"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                            />
                        </div>
                        <button type="submit" disabled={loading} className="btn-primary w-full py-3">
                            {loading ? "Verifying..." : "Verify OTP"}
                        </button>
                    </form>
                )}

                {step === 3 && (
                    <form onSubmit={handleResetPassword} className="space-y-4 relative z-10">
                        <div>
                            <label className="block text-sm font-medium mb-1 text-text-secondary">New Password</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-text-secondary">Confirm Password</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </div>
                        <button type="submit" disabled={loading} className="btn-primary w-full py-3">
                            {loading ? "Resetting..." : "Reset Password"}
                        </button>
                    </form>
                )}

                {step === 1 && (
                    <div className="mt-6 text-center text-sm text-text-secondary relative z-10">
                        Remembered? <Link to="/login" className="font-semibold text-primary hover:text-white transition">Log in here</Link>
                    </div>
                )}
            </div>
        </div>
    );
}
