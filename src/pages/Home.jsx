import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const categoryTitles = {
  hollywood: "Hollywood Trailers",
  bollywood: "Bollywood Trailers",
};

const Home = () => {
  const { category } = useParams();
  const [trailers, setTrailers] = useState([]);

  useEffect(() => {
    axios
      .get("/api/trailers/public/cached/latest?limit=20")
      .then((res) => setTrailers(res.data));
  }, []);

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
    </section>
  );
};

export default Home;
