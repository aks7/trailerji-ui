import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const fetchTrailers = async () => {
    const { data } = await axios.get("/api/trailers/public/latest?limit=20");
    return data;
};

const Home = () => {
    const [trailers, setTrailers] = useState([]);

    useEffect(() => {
        fetchTrailers().then(setTrailers);
    }, []);

    return (
        <section>
            <h2>Latest Official Movie Trailers</h2>
            <div className="trailer-grid">
                {trailers.map((trailer) => (
                    <Link
                        key={trailer.videoId}
                        to={`/trailer/${trailer.videoId}`}
                        className="trailer-card"
                    >
                        <img src={trailer.thumbnailUrl} alt={trailer.title} />
                        <div>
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
