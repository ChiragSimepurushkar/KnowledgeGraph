import { useState, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MyContext } from '../../App';
import { postData } from '../../utils/api';

export default function Verify() {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [loading, setLoading] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const context = useContext(MyContext);

    const email = location.state?.email || "";

    const handleChange = (element, index) => {
        if (isNaN(element.value)) return false;
        setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
        if (element.nextSibling) {
            element.nextSibling.focus();
        }
    };

    const handleVerify = async (e) => {
        e.preventDefault();
        const otpString = otp.join('');
        if (otpString.length < 6) {
            context.openAlertBox("error", "Please enter a valid 6-digit OTP");
            return;
        }
        setLoading(true);

        try {
            const res = await postData('/api/user/verify-email', { email, otp: otpString });

            if (res.error) {
                context.openAlertBox('error', res.message);
            } else {
                context.openAlertBox('success', 'Email verified successfully! You can now log in.');
                navigate('/login');
            }
        } catch (error) {
            context.openAlertBox('error', "Server error");
        } finally {
            setLoading(false);
        }
    };

    if (!email) {
        return (
            <div className="flex-1 flex justify-center items-center">
                <div className="glass-card p-8 rounded-lg text-center">
                    <p className="text-error">Invalid access. Email not provided.</p>
                    <button onClick={() => navigate('/register')} className="btn-secondary mt-4">Go to Register</button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 flex justify-center items-center h-full">
            <div className="glass-card w-full max-w-md p-8 rounded-2xl animate-fade-in relative overflow-hidden">
                <div className="absolute top-0 right-[-10%] w-32 h-32 bg-primary rounded-full blur-3xl opacity-20 pointers-events-none" />

                <h2 className="text-3xl font-bold mb-2 text-center text-white relative z-10">Verify Email</h2>
                <p className="text-text-secondary text-center mb-8 relative z-10">
                    We sent a code to <span className="font-semibold text-white">{email}</span>
                </p>

                <form onSubmit={handleVerify} className="space-y-6 relative z-10">
                    <div className="flex justify-center gap-2">
                        {otp.map((data, index) => (
                            <input
                                key={index}
                                type="text"
                                maxLength="1"
                                value={data}
                                onChange={(e) => handleChange(e.target, index)}
                                onFocus={(e) => e.target.select()}
                                className="w-12 h-14 text-center text-xl font-bold rounded-lg border focus:ring-2 focus:ring-primary focus:border-transparent bg-surface-light border-border text-white"
                            />
                        ))}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full py-3 text-lg"
                    >
                        {loading ? "Verifying..." : "Verify OTP"}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-text-secondary relative z-10">
                    Didn't receive the code? <button className="font-semibold text-primary hover:text-white transition">Resend</button>
                </div>
            </div>
        </div>
    );
}
