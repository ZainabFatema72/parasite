import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
  e.preventDefault();

  if (email === "parasitemedicine@gmail.com" && password === "parasite@2026") {
    localStorage.setItem("admin_auth", "true");
    navigate("/dashboard");
  } else {
    setError("Invalid email or password");
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-gray-50 to-teal-50">
      <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-2xl w-full max-w-sm transform hover:scale-[1.01] transition duration-300 ease-in-out">

        <div className="flex justify-center mb-6">
          <div className="p-3 bg-teal-500 rounded-full shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3v-1m18-10v-1a3 3 0 00-3-3h-4m-7 0H6a3 3 0 00-3 3v1m18 10h-4m-7 0h-4" />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-3xl font-extrabold text-center mb-2 text-gray-800">
          Admin Sign In
        </h2>
        <p className="text-center text-teal-600 font-medium mb-8">
          Parasite Medicine Dashboard
        </p>

        <form onSubmit={handleLogin} className="space-y-6">

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              className="w-full px-4 py-2 border border-gray-300 rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition duration-150 ease-in-out"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-1">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="w-full px-4 py-2 border border-gray-300 rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition duration-150 ease-in-out"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="text-red-700 text-sm text-center bg-red-100 p-3 rounded-xl border border-red-300">
              {error}
            </div>
          )}

          {/* Login Button */}
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-lg text-base font-bold text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-500 focus:ring-opacity-50 transform hover:-translate-y-0.5 transition duration-200 ease-in-out"
          >
            Authenticate
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;