"use client";

import { useRef } from "react";
import { Project } from "@/data/projects";

interface FilmTimelineProps {
  projects: Project[];
  currentIndex: number;
  progress: number;
  onIndexChange: (index: number) => void;
}

export default function FilmTimeline({
  projects,
  currentIndex,
  progress,
  onIndexChange,
}: FilmTimelineProps) {
  // Swipe detection for mobile
  const touchStartX = useRef<number | null>(null);

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    const THRESHOLD = 40; // px
    if (dx < -THRESHOLD) {
      // Swipe left → next project
      onIndexChange((currentIndex + 1) % projects.length);
    } else if (dx > THRESHOLD) {
      // Swipe right → previous project
      onIndexChange((currentIndex - 1 + projects.length) % projects.length);
    }
  }

  return (
    <div
      className="pagination-container"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {projects.map((project, index) => {
        const isActive = currentIndex === index;
        const isNext = index === (currentIndex + 1) % projects.length;

        // Anticipation cue — at 90% the reel is about to change
        let itemOpacity: number | undefined;
        if (isActive) {
          if (progress >= 90) {
            const ratio = (progress - 90) / 10;
            itemOpacity = 1 - ratio * 0.3;
          } else {
            itemOpacity = 1;
          }
        } else if (isNext && progress >= 90) {
          const ratio = (progress - 90) / 10;
          itemOpacity = 0.45 + ratio * 0.4;
        }

        return (
          <div
            key={project.id}
            className={`pagination-item ${isActive ? "active" : ""}`}
            data-slide-index={index}
            onMouseEnter={() => onIndexChange(index)}
            onClick={() => onIndexChange(index)}
            style={{
              ...(itemOpacity !== undefined ? { opacity: itemOpacity } : {}),
              ["--underline-pace" as string]: `${project.underlinePace ?? 200}ms`,
              paddingLeft: project.opticalShift ?? "0rem",
            }}
          >
            <div className="progress-bar-bg" />
            <div
              className="progress-bar"
              style={{
                transform: isActive ? `scaleX(${progress / 100})` : "scaleX(0)",
                opacity: isActive ? 1 : 0,
                transition: isActive && progress > 0 ? "transform 100ms linear" : "none",
              }}
            />
            <div className="main-wrap">
              <div className="num">{String(index + 1).padStart(2, "0")}</div>
              <div className="wrap">
                <div className="work-name">
                  <span className="title-text">
                    {project.title}
                  </span>
                </div>
                <div className="chapter-meta">
                  {project.platform}
                  {project.year ? <span> &bull; {project.year}</span> : null}
                </div>
                <div className="view-project-label">View Project</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
