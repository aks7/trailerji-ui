import React, { useEffect, useRef, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const SIZE = 20;

const categoryTitles = {
  hollywood: "Hollywood Trailers",
  bollywood: "Bollywood Trailers",
};

const Home = () => {
  const { category } = useParams();
  const [trailers, setTrailers] = useState([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const sentinelRef = useRef(null);

  const fetchTrailers = useCallback(async (pageNum) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `/api/trailers/public/cached/latest?page=${pageNum}&size=${SIZE}`
      );
      const data = res.data.content;
      setTrailers((prev) => [...prev, ...data]);
      if (data.length < SIZE) setHasMore(false);
    } catch {
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setTrailers([]);
    setPage(0);
    setHasMore(true);
    fetchTrailers(0);
  }, [fetchTrailers]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          setPage((prev) => {
            const next = prev + 1;
            fetchTrailers(next);
            return next;
          });
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, loading, fetchTrailers]);

  const title = category
    ? categoryTitles[category] || "Trailers"
    : "Latest Official Movie Trailers";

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
      {!hasMore && <div className="home-end">You've reached the end</div>}
      <div ref={sentinelRef} className="home-sentinel" />
    </section>
  );
};

export default Home;
