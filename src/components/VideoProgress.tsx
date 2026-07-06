"use client";

interface VideoProgressProps {
  progress: number;
  isActive: boolean;
}

export default function VideoProgress({
  progress,
  isActive,
}: VideoProgressProps) {
  return (
    <div className="video-progress">
      <div
        className="video-progress-bar"
        style={{
          transform: `scaleX(${progress / 100})`,
          transformOrigin: "left",
          transition: "transform 0.1s linear",
        }}
      ></div>
    </div>
  );
}
