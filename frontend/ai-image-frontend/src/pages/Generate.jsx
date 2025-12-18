import React, { useState, useEffect, useRef } from "react";

export default function Generate() {
  const [prompt, setPrompt] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [username, setUsername] = useState("User");
  const chatEndRef = useRef(null);

  // 🧠 Get logged-in user info
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const userId = storedUser?.id;

  // 🚨 Redirect to login if no user
  useEffect(() => {
    if (!storedUser) {
      window.location.href = "/login";
    } else {
      fetchUsername();
    }
  }, []);

  // ✅ Fetch username from backend using user_id
  const fetchUsername = async () => {
    try {
      const res = await fetch(`http://localhost:8000/user/${userId}`);
      if (res.ok) {
        const data = await res.json();
        setUsername(data.username || "User");
      }
    } catch (err) {
      console.error("Failed to fetch username:", err);
    }
  };

  // 🪄 Scroll chat to bottom when new message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  // 📜 Fetch existing history for this user
  useEffect(() => {
    const fetchHistory = async () => {
      if (!userId) return;
      try {
        const response = await fetch(`http://localhost:8000/history/${userId}`);
        if (response.ok) {
          const data = await response.json();
          const formatted = data
            .map((item) => [
              { sender: "user", text: item.prompt },
              {
                sender: "ai",
                type: "image",
                content: `http://localhost:8000/${item.image_path}`,
              },
            ])
            .flat();
          setChatHistory(formatted);
        }
      } catch (err) {
        console.error("Failed to fetch history:", err);
      }
    };
    fetchHistory();
  }, [userId]);

  // 🧾 Save generated image in DB
  const saveToHistoryDB = async (prompt, imagePath) => {
    try {
      await fetch("http://localhost:8000/save_history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: userId, prompt, image_path: imagePath }),
      });
    } catch (err) {
      console.error("Failed to save history:", err);
    }
  };

  // 🧠 Generate Image
  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    if (!userId) {
      alert("Please login again!");
      return;
    }

    setChatHistory((prev) => [...prev, { sender: "user", text: prompt }]);
    setPrompt("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8000/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: userId, prompt }),
      });

      const data = await response.json();
      setLoading(false);

      if (response.ok) {
        const imageUrl = `http://localhost:8000/${data.image_path}`;
        setChatHistory((prev) => [
          ...prev,
          { sender: "ai", type: "image", content: imageUrl },
        ]);
        await saveToHistoryDB(prompt, data.image_path);
      } else {
        setChatHistory((prev) => [
          ...prev,
          { sender: "ai", text: data.detail || "Failed to generate image" },
        ]);
      }
    } catch (error) {
      setLoading(false);
      setChatHistory((prev) => [
        ...prev,
        { sender: "ai", text: "Server not available. Try again later." },
      ]);
    }
  };

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* 🌟 Navbar */}
      <nav className="w-full bg-white shadow-md py-4 px-6 flex justify-between items-center fixed top-0 z-10">
        <h1 className="text-2xl font-bold text-blue-600">AI Image Generator</h1>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-full transition"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
              alt="Profile"
              className="w-8 h-8 rounded-full"
            />
            <span className="font-medium text-gray-700"></span>
          </button>

          {showDropdown && (
            <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg overflow-hidden border border-gray-100 z-50">
              <a
                href="/history"
                className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
              >
                History
              </a>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-700"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* 🗨️ Chat Section */}
      <div className="flex-1 mt-20 mb-24 overflow-y-auto p-4">
        <div className="max-w-2xl mx-auto space-y-4">
          {chatHistory.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`p-3 rounded-2xl max-w-xs shadow-sm ${
                  msg.sender === "user"
                    ? "bg-blue-600 text-white rounded-br-none"
                    : "bg-white text-gray-800 rounded-bl-none"
                }`}
              >
                {msg.type === "image" ? (
                  <img
                    src={msg.content}
                    alt="Generated"
                    className="rounded-xl max-w-xs border border-gray-200"
                  />
                ) : (
                  <p>{msg.text}</p>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="p-3 bg-white rounded-2xl shadow-sm text-gray-500 italic">
                Generating image...
              </div>
            </div>
          )}
          <div ref={chatEndRef}></div>
        </div>
      </div>

      {/* ✍️ Input box (fixed bottom like ChatGPT) */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 py-4 px-6">
        <div className="max-w-2xl mx-auto flex gap-2">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Type your image prompt..."
            rows="1"
            className="flex-1 resize-none border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
          ></textarea>
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg transition duration-200"
          >
            {loading ? "..." : "Generate"}
          </button>
        </div>
      </div>
    </div>
  );
}
