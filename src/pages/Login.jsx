import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from 'react-icons/fi';
import logo from '../assets/logo.png';

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    // Hardcoded credentials for Compliance Officer
    const COMPLIANCE_OFFICER_EMAIL = "officer@datavista.com";
    const COMPLIANCE_OFFICER_PASSWORD = "compliance123";

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        // Check credentials
        if (email === COMPLIANCE_OFFICER_EMAIL && password === COMPLIANCE_OFFICER_PASSWORD) {
            // Store authentication in localStorage
            localStorage.setItem("isAuthenticated", "true");
            localStorage.setItem("userRole", "compliance-officer");
            localStorage.setItem("userEmail", email);

            // Redirect to dashboard
            navigate("/dashboard");
        } else {
            setError("Invalid email or password. Please try again.");
        }
    };

    return (
        <div className="relative flex items-center justify-center min-h-screen px-4 overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-700 to-pink-500">
            {/* Decorative Background Elements (hidden on mobile) */}
            <div className="absolute hidden left-10 bottom-10 opacity-20 md:block">
                <svg width="120" height="80">
                    <rect x="10" y="30" width="20" height="40" fill="#fff" />
                    <rect x="40" y="20" width="20" height="50" fill="#fff" />
                    <rect x="70" y="10" width="20" height="60" fill="#fff" />
                </svg>
            </div>
            <div className="absolute hidden right-10 top-10 opacity-20 md:block">
                <svg width="100" height="100">
                    <path d="M10 90 L50 10 L90 90" stroke="#fff" strokeWidth="2" fill="none" />
                </svg>
            </div>

            {/* Login Card */}
            <div className="w-full max-w-md p-6 bg-white shadow-2xl rounded-xl sm:max-w-lg sm:p-8 lg:p-10">
                {/* Logo */}
                <div className="flex items-center justify-center mb-6">
                    <img src={logo} alt="DataVista" className="h-14 w-auto" />
                </div>

                {/* Header */}
                <h2 className="mb-2 text-2xl font-bold text-center text-gray-800 sm:text-3xl lg:text-4xl">
                    Welcome Back
                </h2>
                <p className="mb-6 text-sm text-center text-gray-500 sm:text-base">
                    Please Login to your account
                </p>

                {/* Error Message */}
                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-700 text-center">{error}</p>
                    </div>
                )}


                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label htmlFor="email" className="block mb-1 text-sm text-gray-700 font-medium">
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@datavista.com"
                            className="w-full px-4 py-2 text-gray-800 placeholder-gray-400 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                            aria-label="Email Address"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block mb-1 text-sm text-gray-700 font-medium">
                            Password
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                className="w-full px-4 py-2 pr-10 text-gray-800 placeholder-gray-400 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                required
                                aria-label="Password"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 font-semibold text-white transition duration-300 bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                        Login
                    </button>
                </form>


            </div>
        </div>
    );
};

export default Login;
