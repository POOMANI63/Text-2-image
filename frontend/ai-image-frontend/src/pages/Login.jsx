import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    // 👇 Log entered details before sending to backend
    console.log("Entered Email:", email);
    console.log("Entered Password:", password);

    try {
      const response = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      // 👇 Log backend response
      console.log("Server Response:", data);

      if (response.ok) {
        localStorage.setItem("user", JSON.stringify({ id: data.user_id }));
        console.log("User stored in localStorage:", localStorage.getItem("user"));
        alert("Login successful!");
        navigate("/generate"); // ✅ no page reload, logs remain visible
      } else {
        alert(data.detail || "Invalid email or password");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Server not available. Please try again later.");
    }
  };



  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-500 to-purple-700 text-white">
      <h1 className="text-4xl font-bold mb-6">Login</h1>
      <div className="bg-white text-gray-800 rounded-lg shadow-lg p-8 w-80">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
        />
        <button
          onClick={handleLogin}
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
        >
          Login
        </button>
        {/* console.log("login") */}
        {error && <p className="text-red-500 mt-3">{error}</p>}
        <p
          onClick={() => navigate("/register")}
          className="text-indigo-600 mt-4 text-center cursor-pointer hover:underline"
        >
          Don’t have an account? Register
        </p>
      </div>
    </div>
  );
}
