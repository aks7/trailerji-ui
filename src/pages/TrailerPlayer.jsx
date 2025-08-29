import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const TrailerPlayer = () => {
    const { videoId } = useParams();
    const [trailer, setTrailer] = useState(null);

    useEffect(() => {
        axios.get(`/api/trailers/public/latest?limit=50`).then((res) => {
            const found = res.data.find((t) => t.videoId === videoId);
            setTrailer(found);
        });
    }, [videoId]);

    if (!trailer) return <div>Loading...</div>;

    return (
        <div className="trailer-player">
            <h2>{trailer.title}</h2>
            <iframe
                width="800"
                height="450"
                src={`https://www.youtube.com/embed/${trailer.videoId}`}
                title={trailer.title}
                allowFullScreen
            />
            <div>
                <p><b>Channel:</b> {trailer.channelTitle}</p>
                <p>{trailer.description}</p>
            </div>
        </div>
    );
};

export default TrailerPlayer;
