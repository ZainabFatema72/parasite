import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // ✅ Remove extra spaces
    const enteredEmail = email.trim();
    const enteredPassword = password.trim();

    // ✅ Debug (optional - remove later)
    console.log("Email:", enteredEmail);
    console.log("Password:", enteredPassword);

    // ✅ Check credentials
    if (
      enteredEmail === "parasitemedicine@gmail.com" &&
      enteredPassword === "parasite@2026"
    ) {
      localStorage.setItem("admin", "true");
      navigate("/dashboard");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-[350px]">
        <h2 className="text-2xl font-bold text-center mb-4">
          Admin Sign In
        </h2>

        <form onSubmit={handleLogin}>
          {/* Email */}
          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-3 mb-4 border rounded-lg outline-none focus:ring-2 focus:ring-teal-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 mb-4 border rounded-lg outline-none focus:ring-2 focus:ring-teal-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-teal-600 hover:bg-teal-700 text-white p-3 rounded-lg transition"
          >
            Authenticate
          </button>
        </form>
      </div>
    </div>
  );
}