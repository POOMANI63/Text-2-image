import { useNavigate } from "react-router-dom";

export default function Intro() {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-br from-green-300 to-yellow-900 text-white">
      <h1 className="text-5xl font-bold mb-6">AI Image Generator</h1>
      <p className="text-lg mb-8">Turn your imagination into art using AI ✨</p>
      <div className="flex space-x-6">
        <button
          onClick={() => navigate("/login")}
          className="bg-white text-indigo-600 px-6 py-2 rounded-lg shadow-md hover:bg-gray-200"
        >
          Login
        </button>
        <button
          onClick={() => navigate("/register")}
          className="bg-orange-500 text-white px-6 py-2 rounded-lg shadow-md hover:bg-indigo-800"
        >
          Register
        </button>
      </div>
    </div>
  );
}
