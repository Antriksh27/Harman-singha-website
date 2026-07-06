"use client";

import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import HeroVideoPlayer from "@/components/HeroVideoPlayer";
import FilmTimeline from "@/components/FilmTimeline";
import OverlayMenu from "@/components/OverlayMenu";
import { projects } from "@/data/projects";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [activeOverlay, setActiveOverlay] = useState<"work" | "story" | "contact" | null>(null);
  const [loadStage, setLoadStage] = useState(0);
  const [isIdle, setIsIdle] = useState(false);

  useEffect(() => {
    // Two-beat opening: wordmark breathes in, then timeline appears
    const t1 = setTimeout(() => setLoadStage(2), 400);  // Wordmark fades in
    const t2 = setTimeout(() => setLoadStage(4), 1200); // Timeline appears

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    // Prevent going idle if an overlay menu is open
    if (activeOverlay) {
      setIsIdle(false);
      return;
    }

    let timeoutId: NodeJS.Timeout;

    const resetTimer = () => {
      setIsIdle(false);
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsIdle(true);
      }, 8000); // 8 seconds of inactivity
    };

    const events = ["mousemove", "mousedown", "keydown", "touchstart"];

    // Initialize timer
    resetTimer();

    events.forEach((event) => {
      window.addEventListener(event, resetTimer);
    });

    return () => {
      clearTimeout(timeoutId);
      events.forEach((event) => {
        window.removeEventListener(event, resetTimer);
      });
    };
  }, [activeOverlay]);

  const handleIndexChange = (index: number) => {
    setCurrentIndex(index);
    setProgress(0);
  };

  const toggleOverlay = (type: "work" | "story" | "contact") => {
    setActiveOverlay((prev) => (prev === type ? null : type));
  };

  return (
    <main className={`homepage stage-${loadStage} ${activeOverlay ? "has-active-overlay" : ""} ${isIdle ? "is-idle" : ""}`}>
      {/* 2-3% Opacity animated film grain */}
      <div className="film-grain" />

      {/* Subtle cinematic vignette */}
      <div className="vignette" />

      <Navigation 
        onWorkClick={() => toggleOverlay("work")}
        onStoryClick={() => toggleOverlay("story")}
        onContactClick={() => toggleOverlay("contact")}
        activeOverlay={activeOverlay}
      />

      <HeroVideoPlayer
        projects={projects}
        currentIndex={currentIndex}
        onIndexChange={handleIndexChange}
        onProgress={setProgress}
      />

      <FilmTimeline
        projects={projects}
        currentIndex={currentIndex}
        progress={progress}
        onIndexChange={handleIndexChange}
      />

      <OverlayMenu 
        activeOverlay={activeOverlay} 
        onClose={() => setActiveOverlay(null)}
      />
    </main>
  );
}
