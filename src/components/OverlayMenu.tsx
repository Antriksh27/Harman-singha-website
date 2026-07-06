"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import { storyChapters } from "@/data/story";
import { journalEntries, JournalEntry } from "@/data/journal";

interface OverlayMenuProps {
  activeOverlay: "work" | "story" | "contact" | null;
  onClose: () => void;
}

export default function OverlayMenu({ activeOverlay, onClose }: OverlayMenuProps) {
  const [selectedWorkCategory, setSelectedWorkCategory] = useState<string>("Series");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  
  const [storySubView, setStorySubView] = useState<"chapters" | "journal">("chapters");
  const [selectedJournal, setSelectedJournal] = useState<JournalEntry | null>(null);

  if (!activeOverlay) return null;

  // Filter projects by category/platform context
  const getFilteredProjects = () => {
    if (selectedWorkCategory === "Series") {
      return projects.filter(p => p.platform === "Prime Video" || p.platform === "Sony LIV");
    }
    if (selectedWorkCategory === "Film") {
      return projects.filter(p => p.platform === "ZEE5");
    }
    if (selectedWorkCategory === "Upcoming") {
      return projects.filter(p => p.platform === "Coming Soon");
    }
    return []; // Commercials/Music Videos/Hosting placeholders
  };

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert(`Copied: ${text}`);
  };

  return (
    <div className={`overlay-panel active`}>
      {/* Semi-transparent dark backplate */}
      <div className="overlay-backplate" onClick={onClose} />

      {/* Main panel container */}
      <div className="overlay-body">
        {/* Universal Close Pill */}
        <button className="overlay-close pill-btn chapter-navigation" onClick={() => {
          if (selectedProject) setSelectedProject(null);
          else if (selectedJournal) setSelectedJournal(null);
          else onClose();
        }}>
          {selectedProject || selectedJournal ? "Back" : "Close"}
        </button>

        {/* WORK OVERLAY */}
        {activeOverlay === "work" && (
          <div className="overlay-content work-view">
            {!selectedProject ? (
              <>
                {/* Categories Tab Selector */}
                <div className="work-categories">
                  {["Film", "Series", "Commercials", "Music Videos", "Hosting", "Upcoming"].map((cat) => (
                    <button
                      key={cat}
                      className={`category-tab chapter-navigation ${selectedWorkCategory === cat ? "active" : ""}`}
                      onClick={() => setSelectedWorkCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Projects Grid list */}
                <div className="work-grid">
                  {getFilteredProjects().length > 0 ? (
                    getFilteredProjects().map((project) => (
                      <div
                        key={project.id}
                        className="work-card"
                        onClick={() => setSelectedProject(project)}
                      >
                        <div className="work-card-info">
                          <span className="num chapter-meta">0{project.id}</span>
                          <h3 className="work-title chapter-title">{project.title}</h3>
                          <p className="work-platform chapter-meta">{project.platform}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="empty-message chapter-intro">ARCHIVE PREPARING...</p>
                  )}
                </div>
              </>
            ) : (
              /* Single Editorial Case Study */
              <div className="case-study animate-fade">
                <div className="case-study-header">
                  <span className="num chapter-meta">0{selectedProject.id}</span>
                  <h2 className="case-title chapter-title">{selectedProject.title}</h2>
                  <p className="case-subtitle chapter-meta">{selectedProject.platform} &mdash; {selectedProject.role}</p>
                </div>
                <div className="case-study-grid">
                  <div className="case-synopsis">
                    <h4 className="section-label chapter-navigation">Synopsis</h4>
                    <p className="chapter-intro">
                      An editorial overview showcasing Harman Singha's lead performance. A character shaped by discipline, routine, and preparation. This production demonstrates precision, creative consistency, and Acclaimed performance metrics.
                    </p>
                    <div className="case-story-block">
                      <h4 className="section-label chapter-navigation">Behind the Role</h4>
                      <p className="chapter-intro">
                        The preparation involved weeks of containment. Restraining personal vertical rhythms to inhabit the quiet space of the character.
                      </p>
                    </div>
                  </div>
                  <div className="case-credits">
                    <h4 className="section-label chapter-navigation">Credits</h4>
                    <div className="credits-list chapter-navigation">
                      <div className="credit-row"><span className="role-lbl">Role</span><span>{selectedProject.role}</span></div>
                      <div className="credit-row"><span className="role-lbl">Platform</span><span>{selectedProject.platform}</span></div>
                      <div className="credit-row"><span className="role-lbl">Director</span><span>Editorial Team</span></div>
                      <div className="credit-row"><span className="role-lbl">Year</span><span>2026</span></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STORY OVERLAY */}
        {activeOverlay === "story" && (
          <div className="overlay-content story-view">
            {/* Story vs Journal Submenu Tabs */}
            <div className="story-nav">
              <button
                className={`story-nav-tab chapter-navigation ${storySubView === "chapters" ? "active" : ""}`}
                onClick={() => {
                  setStorySubView("chapters");
                  setSelectedJournal(null);
                }}
              >
                Story
              </button>
              <button
                className={`story-nav-tab chapter-navigation ${storySubView === "journal" ? "active" : ""}`}
                onClick={() => setStorySubView("journal")}
              >
                Journal
              </button>
            </div>

            {storySubView === "chapters" && (
              /* Horizontal Scrolling Editorial Chapters */
              <div className="chapters-slider">
                {storyChapters.map((chapter) => (
                  <div key={chapter.id} className="chapter-slide">
                    <span className="chapter-num chapter-meta">{chapter.number}</span>
                    <h3 className="chapter-title">{chapter.title}</h3>
                    <p className="chapter-desc chapter-intro">{chapter.text}</p>
                  </div>
                ))}
              </div>
            )}

            {storySubView === "journal" && !selectedJournal && (
              /* Journal Article list */
              <div className="journal-list animate-fade">
                {journalEntries.map((entry) => (
                  <div
                    key={entry.slug}
                    className="journal-row"
                    onClick={() => setSelectedJournal(entry)}
                  >
                    <span className="journal-date chapter-meta">{entry.date}</span>
                    <h3 className="journal-title chapter-title">{entry.title}</h3>
                    <p className="journal-excerpt chapter-intro">{entry.excerpt}</p>
                  </div>
                ))}
              </div>
            )}

            {storySubView === "journal" && selectedJournal && (
              /* Single Journal Editorial Reader */
              <div className="journal-reader animate-fade">
                <div className="reader-header">
                  <span className="journal-date chapter-meta">{selectedJournal.date}</span>
                  <h2 className="reader-title chapter-title">{selectedJournal.title}</h2>
                </div>
                <div className="reader-body chapter-intro">
                  <p className="reader-excerpt">{selectedJournal.excerpt}</p>
                  <p className="reader-content">{selectedJournal.content}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* CONTACT OVERLAY */}
        {activeOverlay === "contact" && (
          <div className="overlay-content contact-view">
            <div className="contact-grid">
              <div className="contact-grid-item">
                <h4 className="section-label chapter-navigation">Management</h4>
                <p className="contact-value" onClick={() => handleCopyToClipboard("management@harmansingha.com")}>
                  management@harmansingha.com
                </p>
              </div>
              <div className="contact-grid-item">
                <h4 className="section-label chapter-navigation">Casting</h4>
                <p className="contact-value" onClick={() => handleCopyToClipboard("casting@harmansingha.com")}>
                  casting@harmansingha.com
                </p>
              </div>
              <div className="contact-grid-item">
                <h4 className="section-label chapter-navigation">Brand Collaborations</h4>
                <p className="contact-value" onClick={() => handleCopyToClipboard("brands@harmansingha.com")}>
                  brands@harmansingha.com
                </p>
              </div>
              <div className="contact-grid-item">
                <h4 className="section-label chapter-navigation">Press</h4>
                <p className="contact-value" onClick={() => handleCopyToClipboard("press@harmansingha.com")}>
                  press@harmansingha.com
                </p>
              </div>
              <div className="contact-grid-item">
                <h4 className="section-label chapter-navigation">General Enquiries</h4>
                <p className="contact-value" onClick={() => handleCopyToClipboard("hello@harmansingha.com")}>
                  hello@harmansingha.com
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
