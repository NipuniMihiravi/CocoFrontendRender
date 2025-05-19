import React, { useEffect, useRef, useState } from 'react';
import './App.css';

const videos = [
  '/images/reel3.mp4',
  '/images/reel2.mp4'
];

const VideoGallery = () => {
  const [mainVideo, setMainVideo] = useState(videos[0]);
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.removeAttribute('src');
      videoRef.current.load();
      videoRef.current.src = mainVideo;
      videoRef.current.play().catch(e => {
        console.warn("Autoplay failed:", e);
      });
    }
  }, [mainVideo]);

  return (
    <div className="video-gallery">
      <header className="gallery-header">
        <h1>Cherished Moments with the Cocoloco Family</h1>
        <p>
          Celebrate the laughter, love, and unforgettable memories we've created together.
          These moments capture the true spirit of togetherness that defines the Cocoloco family —
          a bond built on joy, unity, and heartfelt connection.
        </p>
      </header>

      <div className="main-video-container">
        {videos.map((video, index) => (
          <video
            key={index}
            src={video}
            autoPlay
            loop
            muted
            playsInline
            controls
            className="main-video"
            style={{ marginBottom: '20px' }}
          />
        ))}
      </div>
    </div>
  );
};

export default VideoGallery;
