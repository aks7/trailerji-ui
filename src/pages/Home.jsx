import React, { useEffect, useRef, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import ErrorDisplay from "../components/ErrorDisplay";

const SIZE = 20;

const categoryTitles = {
  hollywood: "Hollywood Trailers",
  bollywood: "Bollywood Trailers",
};

const Home = () => {
  const { category } = useParams();
  const [trailers, setTrailers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState(null);
  const pageRef = useRef(0);
  const sentinelRef = useRef(null);

  const fetchTrailers = useCallback(async (pageNum) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(
        `/api/trailers/public/cached/latest?page=${pageNum}&size=${SIZE}`
      );
      const data = res.data.content;
      setTrailers((prev) => [...prev, ...data]);
      if (data.length < SIZE) setHasMore(false);
    } catch (err) {
      if (pageNum === 0) {
        if (err.response && err.response.status >= 500) {
          setError({ type: "error", title: "Server Error", message: "The trailer service is temporarily unavailable. Please try again later." });
        } else if (!err.response) {
          setError({ type: "offline", title: "Connection Error", message: "Could not reach the server. Please check your internet connection." });
        } else {
          setError({ type: "error", title: "Something Went Wrong", message: "Could not load trailers. Please try again." });
        }
      } else {
        setHasMore(false);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setTrailers([]);
    pageRef.current = 0;
    setHasMore(true);
    setError(null);
    fetchTrailers(0);
  }, [fetchTrailers]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading && !error) {
          const next = pageRef.current + 1;
          pageRef.current = next;
          fetchTrailers(next);
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, loading, error, fetchTrailers]);

  const title = category
    ? categoryTitles[category] || "Trailers"
    : "Latest Official Movie Trailers";

  if (error && trailers.length === 0) {
    return (
      <section className="home-page">
        <h2 className="home-title">{title}</h2>
        <ErrorDisplay
          type={error.type}
          title={error.title}
          message={error.message}
          onRetry={() => { pageRef.current = 0; fetchTrailers(0); }}
        />
      </section>
    );
  }

  return (
    <section className="home-page">
      <h2 className="home-title">{title}</h2>
      <div className="trailer-grid">
        {trailers.map((trailer) => (
          <Link
            key={trailer.videoId}
            to={`/trailer/${trailer.videoId}`}
            className="trailer-card"
          >
            <img src={trailer.thumbnailUrl} alt={trailer.title} />
            <div className="trailer-card-info">
              <h3>{trailer.title}</h3>
              <p>{trailer.channelTitle}</p>
              <span>{trailer.publishedAt}</span>
            </div>
          </Link>
        ))}
      </div>
      {loading && <div className="home-loading">Loading more trailers...</div>}
      {!hasMore && trailers.length > 0 && <div className="home-end">You've reached the end</div>}
      <div ref={sentinelRef} className="home-sentinel" />
    </section>
  );
};

export default Home;
