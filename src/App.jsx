import { useEffect, useState } from "react";
import "./App.css";
import { getTopStories } from "./lib/hn";

function App() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadStories = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTopStories();
      console.log(data);
      setStories(data);
    } catch (error) {
      setError("Failed to load stories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStories();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <div className="text-center">
          <div className="loader mb-4"></div>
          <p className="text-lg">Loading top stories...</p>
        </div>
      </div>
    );
  }
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <div className="text-center">
          <p className="text-lg text-red-500">{error}</p>
          <button
            onClick={loadStories}
            className="mt-4 px-6 py-2 bg-orange-600 hover:bg-orange-700 rounded-lg font-medium transition"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-gray-900 text-white py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent">
            HN Mood Board
          </h1>
          <p className="text-gray-400">Top 30 stories • Refresh to update</p>
        </div>

        <div className="flex justify-center mb-8">
          <button
            onClick={loadStories}
            className="px-8 py-3 bg-orange-600 hover:bg-orange-700 rounded-lg font-medium transition"
          >
            Refresh Stories
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stories.map((story) => {
            // Helper to get sentiment classes
            const getSentimentClasses = (type) => {
              switch (type) {
                case "positive":
                  return {
                    border: "border-green-500/70",
                    text: "text-green-400",
                    badge: "bg-green-900/50 text-green-300",
                  };
                case "negative":
                  return {
                    border: "border-red-500/70",
                    text: "text-red-400",
                    badge: "bg-red-900/50 text-red-300",
                  };
                default: // neutral or missing
                  return {
                    border: "border-gray-600",
                    text: "text-gray-400",
                    badge: "bg-gray-700 text-gray-400",
                  };
              }
            };

            const sentimentType = story.sentiment || "neutral";
            const sentimentClasses = getSentimentClasses(sentimentType);
            const scoreSize = Math.min(48, 24 + story.score / 10); // Scale 24-48px based on score

            return (
              <div
                key={story.id}
                className={`
                  bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition-all 
                  border-2 shadow-lg hover:shadow-xl transform hover:scale-105
                  ${sentimentClasses.border}
                `}
              >
                <div className="flex justify-between items-start mb-4">
                  <span
                    className={`font-bold ${sentimentClasses.text}`}
                    style={{ fontSize: `${scoreSize}px` }}
                  >
                    {story.score}
                  </span>
                  <span
                    className={`
                    text-xs px-2 py-1 rounded-full font-medium
                    ${sentimentClasses.badge}
                  `}
                  >
                    {sentimentType}
                  </span>
                </div>

                <h3 className="text-lg font-medium mb-3 line-clamp-3 leading-tight">
                  {story.url ? (
                    <a
                      href={story.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-orange-400 transition"
                    >
                      {story.title}
                    </a>
                  ) : (
                    <span>{story.title}</span>
                  )}
                </h3>

                <div className="text-xs text-gray-500 mt-4">
                  by <span className="text-gray-400">{story.by}</span> •{" "}
                  {story.descendants || 0} comments
                </div>
              </div>
            );
          })}
        </div>

        <footer className="text-center mt-16 text-gray-600 text-sm">
          Built in a weekend to stay sharp • {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  );
}

export default App;
