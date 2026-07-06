"use client";

import { useState, useEffect, useRef } from "react";

interface NavColumnProps {
  label: string;
  items: string[];
  isActive: boolean;
  isOpen: boolean;
  isTouchDevice: boolean;
  align?: "left" | "right";
  onEnter: () => void;
  onLeave: () => void;
  onTap: () => void;
  onItemClick: () => void;
}

function NavColumn({
  label, items, isActive, isOpen,
  isTouchDevice, align = "left", onEnter, onLeave, onTap, onItemClick,
}: NavColumnProps) {
  const hoverProps = { onMouseEnter: onEnter, onMouseLeave: onLeave };

  return (
    <div className={`nav-column align-${align}`} {...hoverProps}>
      <button
        className={`nav-link${isActive ? " active" : ""}`}
        onClick={isTouchDevice ? onTap : onItemClick}
      >
        {label}
      </button>
      <div className={`nav-submenu${isOpen ? " visible" : ""}`}>
        {items.map((sub) => (
          <button key={sub} className="nav-submenu-item" onClick={onItemClick}>
            {sub}
          </button>
        ))}
      </div>
    </div>
  );
}

const NAV_DATA = [
  {
    key: "work" as const,
    label: "Work",
    items: ["Film", "Series", "Commercials", "Hosting", "Upcoming"],
  },
  {
    key: "story" as const,
    label: "Story",
    items: ["Origins", "The Craft", "Journal", "Press"],
  },
  {
    key: "contact" as const,
    label: "Contact",
    items: [
      "Representation",
      "Casting",
      "Brand Collaborations",
      "Media",
      "General Enquiries",
    ],
  },
];

interface NavigationProps {
  onWorkClick: () => void;
  onStoryClick: () => void;
  onContactClick: () => void;
  activeOverlay: "work" | "story" | "contact" | null;
}

export default function Navigation({
  onWorkClick,
  onStoryClick,
  onContactClick,
  activeOverlay,
}: NavigationProps) {
  const [hovered, setHovered] = useState<"work" | "story" | "contact" | null>(null);
  const [tapped, setTapped]   = useState<"work" | "story" | "contact" | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsTouchDevice(
      typeof window !== "undefined" &&
        ("ontouchstart" in window || navigator.maxTouchPoints > 0)
    );
  }, []);

  // Close mobile submenu when tapping outside the header
  useEffect(() => {
    if (!isTouchDevice) return;
    function handleOutside(e: TouchEvent | MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setTapped(null);
      }
    }
    document.addEventListener("touchstart", handleOutside);
    document.addEventListener("mousedown", handleOutside);
    return () => {
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("mousedown", handleOutside);
    };
  }, [isTouchDevice]);

  const handlers = {
    work: onWorkClick,
    story: onStoryClick,
    contact: onContactClick,
  };

  function handleTap(key: "work" | "story" | "contact") {
    setTapped((prev) => (prev === key ? null : key));
  }

  function isOpen(key: "work" | "story" | "contact") {
    return tapped === key || hovered === key;
  }

  return (
    <header className="page-header" ref={headerRef}>
      <div className="header-container">

        {/* Wordmark — centred absolutely on desktop, static full-width on mobile */}
        <a
          href="/"
          className="chapter-wordmark"
          onClick={(e) => { e.preventDefault(); window.location.reload(); }}
        >
          HARMAN SINGHA
        </a>

        {/*
          nav-row:
          - Desktop → display:contents (invisible wrapper, children act as
            direct flex items of header-container, giving the space-between split)
          - Mobile  → display:flex + space-evenly, with nav-left/nav-right also
            becoming display:contents, so WORK · STORY · CONTACT are all equal
            direct siblings — perfectly even spacing
        */}
        <div className="nav-row">
          <div className="chapter-navigation nav-left">
            {NAV_DATA.slice(0, 2).map((item) => (
              <NavColumn
                key={item.key}
                label={item.label}
                items={item.items}
                isActive={activeOverlay === item.key}
                isOpen={isOpen(item.key)}
                isTouchDevice={isTouchDevice}
                onEnter={() => setHovered(item.key)}
                onLeave={() => setHovered(null)}
                onTap={() => handleTap(item.key)}
                onItemClick={handlers[item.key]}
              />
            ))}
          </div>

          <div className="chapter-navigation nav-right">
            <NavColumn
              label={NAV_DATA[2].label}
              items={NAV_DATA[2].items}
              isActive={activeOverlay === "contact"}
              isOpen={isOpen("contact")}
              isTouchDevice={isTouchDevice}
              align="right"
              onEnter={() => setHovered("contact")}
              onLeave={() => setHovered(null)}
              onTap={() => handleTap("contact")}
              onItemClick={onContactClick}
            />
          </div>
        </div>

      </div>
    </header>
  );
}
