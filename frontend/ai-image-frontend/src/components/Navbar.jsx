import { useNavigate } from "react-router-dom";

export default function Navbar({ username }) {
  const navigate = useNavigate();

  return (
    <div className="flex justify-between items-center bg-white shadow-md p-4 px-8">
      <h1
        className="text-2xl font-bold text-indigo-600 cursor-pointer"
        onClick={() => navigate("/")}
      >
        🧠 AI Image Generator
      </h1>
      <div className="flex items-center space-x-4">
        <p className="font-medium text-gray-700">👤 {username}</p>
        <button
          onClick={() => navigate("/")}
          className="bg-indigo-600 text-white px-4 py-1 rounded-md hover:bg-indigo-700"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
