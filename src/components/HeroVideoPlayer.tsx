"use client";

import { useEffect, useRef, useState } from "react";
import { Project } from "@/data/projects";
import VideoControls from "./VideoControls";

interface HeroVideoPlayerProps {
  projects: Project[];
  currentIndex: number;
  onIndexChange: (index: number) => void;
  onProgress: (progress: number) => void;
}

export default function HeroVideoPlayer({
  projects,
  currentIndex,
  onIndexChange,
  onProgress,
}: HeroVideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);

  // Handle switching video play/pause states
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === currentIndex) {
        // Reset to start without calling load() — load() forces a full
        // network reload and causes a black frame / rebuffering delay.
        video.currentTime = 0;

        const doPlay = () => {
          const playPromise = video.play();
          if (playPromise !== undefined) {
            playPromise
              .then(() => setIsPlaying(true))
              .catch((error) => {
                console.warn("Autoplay blocked or interrupted:", error);
              });
          }
        };

        // If the video has enough data, play immediately; otherwise wait.
        if (video.readyState >= 3) {
          doPlay();
        } else {
          const onCanPlay = () => {
            video.removeEventListener("canplay", onCanPlay);
            doPlay();
          };
          video.addEventListener("canplay", onCanPlay);
        }
      } else {
        video.pause();
        // Reset non-active videos so they're ready to play from the start next time
        video.currentTime = 0;
      }
    });
  }, [currentIndex]);

  // Hook up event listeners for the active video
  useEffect(() => {
    const video = videoRefs.current[currentIndex];
    if (!video) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => {
      // Hold the last frame for 500ms — cinematic breathing moment between reels
      setTimeout(() => {
        const nextIndex = (currentIndex + 1) % projects.length;
        onIndexChange(nextIndex);
      }, 500);
    };

    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);
    video.addEventListener("ended", handleEnded);

    return () => {
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("ended", handleEnded);
    };
  }, [currentIndex, onIndexChange, projects.length]);

  // Keep track of active video play progress
  useEffect(() => {
    const video = videoRefs.current[currentIndex];
    if (!video) return;

    const tick = () => {
      if (video.duration) {
        onProgress((video.currentTime / video.duration) * 100);
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [currentIndex, onProgress]);

  const togglePlay = () => {
    const video = videoRefs.current[currentIndex];
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    videoRefs.current.forEach((video) => {
      if (!video) return;
      video.muted = !video.muted;
    });
    setIsMuted((prev) => !prev);
  };

  return (
    <>
      <div className="home_slider">
        <div className="splide home-splide">
          <div className="splide__track">
            <ul className="splide__list">
              {projects.map((project, index) => (
                <li key={project.id} className="splide__slide">
                  <video
                    ref={(el) => {
                      videoRefs.current[index] = el;
                    }}
                    preload="auto" /* Force eager buffering */
                    className="media-item"
                    poster={project.poster}
                    muted={isMuted}
                    playsInline
                    src={project.video}
                    style={{
                      opacity: index === currentIndex ? 1 : 0,
                      transition: "opacity 900ms cubic-bezier(.22,.61,.36,1)", /* matching art direction easing */
                      zIndex: index === currentIndex ? 2 : 1,
                    }}
                  />
                </li>
              ))}
            </ul>
          </div>

          <div className="overlay"></div>
        </div>
      </div>

      <VideoControls
        isPlaying={isPlaying}
        isMuted={isMuted}
        onTogglePlay={togglePlay}
        onToggleMute={toggleMute}
      />
    </>
  );
}
