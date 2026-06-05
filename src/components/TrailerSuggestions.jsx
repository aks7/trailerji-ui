import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import ErrorDisplay from "./ErrorDisplay";

const TrailerSuggestions = ({ currentVideoId }) => {
  const [trailers, setTrailers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSuggestions = () => {
    setLoading(true);
    setError(null);
    axios
      .get("/api/trailers/public/cached/latest?limit=15")
      .then((res) => setTrailers(res.data.content || res.data))
      .catch((err) => {
        if (err.response && err.response.status >= 500) {
          setError({ type: "error", title: "Server Error", message: "Suggestions are currently unavailable." });
        } else if (!err.response) {
          setError({ type: "offline", title: "Connection Error", message: "Could not load suggestions. Check your connection." });
        } else {
          setError({ type: "error", title: "Something Went Wrong", message: "Could not load suggestions." });
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchSuggestions();
  }, []);

  const filtered = trailers.filter((t) => t.videoId !== currentVideoId);

  return (
    <aside className="suggestions">
      <h3 className="suggestions-heading">Up Next</h3>
      {loading && <div className="loading">Loading suggestions...</div>}
      {error && (
        <ErrorDisplay
          type={error.type}
          title={error.title}
          message={error.message}
          onRetry={fetchSuggestions}
        />
      )}
      {!loading && !error && filtered.length === 0 && (
        <p style={{ color: "#aaa", fontSize: "14px" }}>No other trailers available.</p>
      )}
      {filtered.map((trailer) => (
        <Link
          key={trailer.videoId}
          to={`/trailer/${trailer.videoId}`}
          className="suggestion-card"
        >
          <img
            src={trailer.thumbnailUrl}
            alt={trailer.title}
            className="suggestion-thumb"
          />
          <div className="suggestion-info">
            <p className="suggestion-title">{trailer.title}</p>
            <p className="suggestion-channel">{trailer.channelTitle}</p>
          </div>
        </Link>
      ))}
    </aside>
  );
};

export default TrailerSuggestions;
