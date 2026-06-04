import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import TrailerSuggestions from "../components/TrailerSuggestions";

const TrailerPlayer = () => {
  const { videoId } = useParams();
  const [trailer, setTrailer] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setTrailer(null);
    setNotFound(false);
    axios.get(`/api/trailers/public/${videoId}`).then((res) => {
      setTrailer(res.data);
    }).catch(() => {
      setNotFound(true);
    });
  }, [videoId]);

  if (notFound) return <div className="loading">Trailer not found</div>;
  if (!trailer) return <div className="loading">Loading...</div>;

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
