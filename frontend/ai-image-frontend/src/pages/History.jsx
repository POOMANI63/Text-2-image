import React, { useEffect, useState } from "react";

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      window.location.href = "/";
      return;
    }

    const fetchHistory = async () => {
      try {
        const response = await fetch(`http://localhost:8000/history/${user.id}`);
        const data = await response.json();

        if (response.ok) {
          setHistory(data);
        } else {
          console.error("Error fetching history:", data.detail);
        }
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [user]);

  if (loading) return <p className="text-center mt-10 text-gray-500">Loading history...</p>;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">🕒 {user?.name}'s History</h1>

      {history.length === 0 ? (
        <p className="text-gray-600">No history found yet.</p>
      ) : (
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-2xl p-4 border border-gray-100 flex flex-col items-center"
            >
              <img
                src={item.image_url}
                alt={`Generated ${index}`}
                className="rounded-lg w-full h-48 object-cover mb-3"
              />
              <p className="text-gray-700 text-sm text-center">{item.prompt}</p>
              <p className="text-gray-400 text-xs mt-1">
                {new Date(item.created_at).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
