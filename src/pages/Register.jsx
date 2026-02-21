import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { authService } from "../api/services";

export default function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        first_name: "",
        last_name: "",
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (formData.password.length < 6) {
            setError("Parol kamida 6 ta belgidan iborat bo'lishi kerak.");
            return;
        }

        setLoading(true);
        try {
            await authService.register(formData);
            navigate("/login");
        } catch (err) {
            console.error(err);
            const data = err.response?.data;
            if (data) {
                const fieldErrors = Object.entries(data)
                    .map(([key, val]) => `${Array.isArray(val) ? val.join(", ") : val}`)
                    .join("\n");
                setError(fieldErrors || "Ro'yxatdan o'tishda xatolik yuz berdi.");
            } else {
                setError("Ro'yxatdan o'tishda xatolik yuz berdi.");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-secondary py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-soft">
                <div className="text-center">
                    <div className="mx-auto h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
                            <path d="M21 16V8C20.9996 7.64927 20.9044 7.30481 20.7231 6.99231C20.5418 6.67981 20.28 6.40907 19.962 6.205L12.962 2.205C12.668 2.03683 12.336 1.94824 12 1.94824C11.664 1.94824 11.332 2.03683 11.038 2.205L4.038 6.205C3.71997 6.40907 3.45819 6.67981 3.27688 6.99231C3.09556 7.30481 3.00036 7.64927 3 8V16C3.00036 16.3507 3.09556 16.6952 3.27688 17.0077C3.45819 17.3202 3.71997 17.5909 4.038 17.795L11.038 21.795C11.332 21.9632 11.664 22.0518 12 22.0518C12.336 22.0518 12.668 21.9632 12.962 21.795L19.962 17.795C20.28 17.5909 20.5418 17.3202 20.7231 17.0077C20.9044 16.6952 20.9996 16.3507 21 16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M3.27002 6.96002L12 12.01L20.73 6.96002" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M12 22.08V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    <h2 className="text-3xl font-bold text-dark">Ro'yxatdan o'tish</h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Akkauntingiz bormi? <Link to="/login" className="font-medium text-primary hover:text-primary-hover transition-colors">Tizimga kirish</Link>
                    </p>
                </div>
                <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 ml-1">Ism</label>
                            <input
                                name="first_name"
                                type="text"
                                placeholder="Abdulla"
                                className="w-full px-3 py-3 border border-gray-300 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-primary focus:border-primary text-sm"
                                value={formData.first_name}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 ml-1">Familiya</label>
                            <input
                                name="last_name"
                                type="text"
                                placeholder="Nishonov"
                                className="w-full px-3 py-3 border border-gray-300 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-primary focus:border-primary text-sm"
                                value={formData.last_name}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 ml-1">Foydalanuvchi nomi *</label>
                        <input
                            name="username"
                            type="text"
                            required
                            placeholder="username"
                            className="w-full px-3 py-3 border border-gray-300 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-primary focus:border-primary text-sm"
                            value={formData.username}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 ml-1">Email</label>
                        <input
                            name="email"
                            type="email"
                            placeholder="email@example.com"
                            className="w-full px-3 py-3 border border-gray-300 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-primary focus:border-primary text-sm"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 ml-1">Parol *</label>
                        <input
                            name="password"
                            type="password"
                            required
                            placeholder="Kamida 6 ta belgi"
                            className="w-full px-3 py-3 border border-gray-300 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-primary focus:border-primary text-sm"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>

                    {error && (
                        <div className="text-red-500 text-sm text-center font-medium bg-red-50 p-2 rounded-lg whitespace-pre-line">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all active:scale-95 shadow-lg hover:shadow-primary/30 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loading ? "Yuklanmoqda..." : "Ro'yxatdan o'tish"}
                    </button>
                </form>
            </div>
        </div>
    );
}
