import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const TrailerSuggestions = ({ currentVideoId }) => {
  const [trailers, setTrailers] = useState([]);

  useEffect(() => {
    axios
      .get("/api/trailers/public/cached/latest?limit=15")
      .then((res) => setTrailers(res.data.content || res.data));
  }, []);

  const filtered = trailers.filter((t) => t.videoId !== currentVideoId);

  return (
    <aside className="suggestions">
      <h3 className="suggestions-heading">Up Next</h3>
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
