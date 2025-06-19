import React, { useState } from "react";
import PosterImage from "../assets/images/boyplay.jpg";

const HeroVideo = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    const videoElement = document.getElementById('hero-video');
    if (videoElement) {
      if (isPlaying) {
        videoElement.pause();
      } else {
        videoElement.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="relative w-full h-screen bg-orange-100 overflow-hidden">
      {/* Video Container */}
      <div className="relative z-20 flex justify-center items-center h-full px-4">
        <div className="relative w-full max-w-full aspect-video rounded-xl overflow-hidden shadow-lg">
          <video
            id="hero-video"
            className="w-full h-full object-cover"
            poster={PosterImage}
            controls={isPlaying}
            preload="metadata"
          >
            <source src="/your-video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Play Button Overlay */}
          {!isPlaying && (
            <div
              onClick={togglePlay}
              className="absolute inset-0 bg-black/30 flex items-center justify-center cursor-pointer transition duration-300"
            >
              <div className="w-20 h-20 bg-white bg-opacity-80 rounded-full flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-black"
                >
                  <polygon points="5 3 19 12 5 21" />
                </svg>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroVideo;
