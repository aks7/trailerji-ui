import React, { useState, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import TrailerSuggestions from "../components/TrailerSuggestions";
import ErrorDisplay from "../components/ErrorDisplay";

const TrailerPlayer = () => {
  const { videoId } = useParams();
  const [trailer, setTrailer] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadTrailer = useCallback(() => {
    setTrailer(null);
    setError(null);
    setLoading(true);
    axios.get(`/api/trailers/public/${videoId}`).then((res) => {
      setTrailer(res.data);
    }).catch((err) => {
      if (err.response && err.response.status === 404) {
        setError({ type: "not-found", title: "Trailer Not Found", message: "The trailer you're looking for doesn't exist or has been removed." });
      } else if (err.response && err.response.status >= 500) {
        setError({ type: "error", title: "Server Error", message: "The trailer service is temporarily unavailable. Please try again later." });
      } else if (!err.response) {
        setError({ type: "offline", title: "Connection Error", message: "Could not reach the server. Please check your internet connection." });
      } else {
        setError({ type: "error", title: "Something Went Wrong", message: "Could not load this trailer. Please try again." });
      }
    }).finally(() => {
      setLoading(false);
    });
  }, [videoId]);

  useEffect(() => {
    loadTrailer();
  }, [loadTrailer]);

  if (loading) return <div className="loading">Loading...</div>;

  if (error) {
    return (
      <ErrorDisplay
        type={error.type}
        title={error.title}
        message={error.message}
        onRetry={error.type !== "not-found" ? loadTrailer : undefined}
      />
    );
  }

  if (!trailer) return null;

  return (
    <div className="watch-page">
      <div className="watch-primary">
        <div className="video-player-wrapper">
          <iframe
            src={`https://www.youtube.com/embed/${trailer.videoId}`}
            title={trailer.title}
            allowFullScreen
            className="video-player"
          />
        </div>
        <div className="video-details">
          <h2 className="video-title">{trailer.title}</h2>
          <div className="video-meta">
            <span className="video-channel">{trailer.channelTitle}</span>
            <span className="video-date">{trailer.publishedAt}</span>
          </div>
          <p className="video-description">{trailer.description}</p>
        </div>
      </div>
      <div className="watch-secondary">
        <TrailerSuggestions currentVideoId={videoId} />
      </div>
    </div>
  );
};

export default TrailerPlayer;
