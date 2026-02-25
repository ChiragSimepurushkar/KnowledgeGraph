import { useState, useContext } from 'react';
import { MyContext } from '../../App';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
    const context = useContext(MyContext);
    const navigate = useNavigate();
    // Mock Data
    const [user, setUser] = useState({
        name: 'Jane Doe',
        email: 'jane@example.com',
        avatar: 'https://ui-avatars.com/api/?name=Jane+Doe&background=0D8ABC&color=fff',
        role: 'Learner',
        status: 'Active'
    });

    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({ name: user.name, email: user.email });

    const handleUpdate = (e) => {
        e.preventDefault();
        setUser({ ...user, ...formData });
        setIsEditing(false);
        context.openAlertBox('success', 'Profile updated successfully!');
    };

    const handleLogout = () => {
        context.setIsLogin(false);
        localStorage.removeItem('accesstoken');
        context.openAlertBox('success', 'Logged out successfully');
        navigate('/login');
    };

    return (
        <div className="flex-1 animate-fade-in w-full max-w-4xl mx-auto py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">My Profile</h1>
                <p className="text-text-secondary">Manage your account settings and personal information.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="glass-card p-6 rounded-2xl flex flex-col items-center relative overflow-hidden h-fit">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-surface mb-4 relative z-10 shadow-lg">
                        <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                    </div>
                    <h2 className="text-xl font-bold text-white z-10">{user.name}</h2>
                    <p className="text-primary font-medium mb-4 z-10">{user.role}</p>

                    <div className="w-full space-y-2 relative z-10 hidden md:block mt-4 pt-4 border-t border-border">
                        <button
                            className="w-full text-left px-4 py-2 rounded-lg bg-primary text-white font-medium"
                        >Personal Info</button>
                        <button
                            className="w-full text-left px-4 py-2 rounded-lg text-text-secondary hover:bg-surface hover:text-white transition"
                        >Security & Passwords</button>
                        <button
                            onClick={handleLogout}
                            className="w-full text-left px-4 py-2 rounded-lg text-error hover:bg-error/10 hover:text-error transition"
                        >Log Out</button>
                    </div>
                </div>

                <div className="md:col-span-2">
                    <div className="glass-card p-8 rounded-2xl relative">
                        <div className="flex justify-between items-center border-b border-border pb-4 mb-6">
                            <h3 className="text-xl font-bold text-white">Personal Information</h3>
                            {!isEditing ? (
                                <button onClick={() => setIsEditing(true)} className="text-primary hover:text-white transition text-sm font-medium">
                                    Edit Profile
                                </button>
                            ) : (
                                <button onClick={() => setIsEditing(false)} className="text-text-secondary hover:text-white transition text-sm font-medium">
                                    Cancel
                                </button>
                            )}
                        </div>

                        {!isEditing ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                                <div>
                                    <p className="text-sm text-text-secondary mb-1">Full Name</p>
                                    <p className="text-white font-medium">{user.name}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-text-secondary mb-1">Email Address</p>
                                    <p className="text-white font-medium">{user.email}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-text-secondary mb-1">Account Role</p>
                                    <p className="text-white font-medium">{user.role}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-text-secondary mb-1">Status</p>
                                    <span className="inline-block px-3 py-1 bg-success/20 text-success rounded-full text-xs font-bold">
                                        {user.status}
                                    </span>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleUpdate} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-text-secondary">Full Name</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 text-text-secondary">Email Address</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                                <div className="flex gap-4 pt-4">
                                    <button type="submit" className="btn-primary">Save Changes</button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
