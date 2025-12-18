import { useState, useEffect } from "react";
import axios from "axios";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import PromptBox from "../components/PromptBox";
import ImageDisplay from "../components/ImageDisplay";

export default function Dashboard({ user }) {
  const [history, setHistory] = useState([]);
  const [imageUrl, setImageUrl] = useState(null);
  const [prompt, setPrompt] = useState("");

  const fetchHistory = async () => {
    const res = await axios.get(`http://localhost:8000/history/${user.id}`);
    setHistory(res.data);
  };

  const handleGenerate = async (promptText) => {
    setPrompt(promptText);
    const res = await axios.post("http://localhost:8000/generate", {
      user_id: user.id,
      prompt: promptText,
    });
    setImageUrl(res.data.image_path);
    fetchHistory();
  };

useEffect(() => {
  if (user && user.id) {
    fetchHistory();
  }
}, [user]);


  return (
    <div className="flex h-screen">
      <Sidebar history={history} onSelect={(item) => setImageUrl(item.image_path)} />
      <div className="flex-1 flex flex-col">
        <Header user={user} />
        <main className="flex-1 p-6 space-y-6 bg-gray-50">
          <ImageDisplay imageUrl={imageUrl} prompt={prompt} />
          <PromptBox onGenerate={handleGenerate} />
        </main>
      </div>
    </div>
  );
}
