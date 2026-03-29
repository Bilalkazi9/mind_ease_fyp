import { useState } from "react";
import { Link } from "react-router-dom";
import { MOOD_HISTORY } from "../constants/mockData";
import { FiCheck } from "react-icons/fi";
import "./Mood.css";

const MOODS = [
  { label: "Awful", emoji: "😣", level: 2, color: "#ef4444" },
  { label: "Sad", emoji: "😥", level: 4, color: "#8b5cf6" },
  { label: "Okay", emoji: "😐", level: 6, color: "#f59e0b" },
  { label: "Good", emoji: "🙂", level: 8, color: "#3b82f6" },
  { label: "Great", emoji: "🤩", level: 10, color: "#10b981" },
];

function Mood() {
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSave = () => {
    if (!selectedMood) return;
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSelectedMood(null);
      setNote("");
      // Add success toast logic here
    }, 1000);
  };

  return (
    <div className="mood-container animate-fade-in">
      <header className="mood-header animate-slide-up" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 className="mood-title">How are you feeling?</h1>
          <p className="mood-subtitle">Track your emotions to understand your mental well-being.</p>
        </div>
        <Link to="/mood/history" className="btn btn-outline" style={{ background: "var(--glass-bg)" }}>
           View History
        </Link>
      </header>

      {/* Mood Selector Card */}
      <div className="glass-card mood-selector-card animate-pop-in animate-stagger-1">
        <div className="emoji-container">
          {MOODS.map((mood) => {
            let state = "default";
            if (selectedMood?.label === mood.label) state = "active";
            else if (selectedMood) state = "muted";

            return (
              <button
                key={mood.label}
                className="mood-emoji-btn"
                data-state={state}
                onClick={() => setSelectedMood(mood)}
              >
                <span className="emoji">{mood.emoji}</span>
                <span className="emoji-label">{mood.label}</span>
              </button>
            );
          })}
        </div>

        {selectedMood && (
          <div className="mood-note animate-slide-up">
            <div className="form-group">
              <input
                type="text"
                placeholder="Add a quick note (optional)"
                className="form-input"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
            <button
              className="btn btn-primary w-full mt-2"
              onClick={handleSave}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving..." : <><FiCheck /> Save Mood Log</>}
            </button>
          </div>
        )}
      </div>

      {/* History Timeline */}
      <div className="glass-card history-section animate-slide-up animate-stagger-2">
        <h2 className="history-title">Recent History</h2>

        <div className="timeline">
          {/* Map through history backwards for newest first */}
          {[...MOOD_HISTORY].reverse().slice(0, 5).map((log, index) => {
            // Find corresponding emoji for the log
            const moodData = MOODS.find(m => m.label === log.mood) || MOODS[2];

            return (
              <div
                key={index}
                className={`timeline-item animate-fade-in animate-stagger-${min(index + 3, 5)}`}
                data-mood={log.mood}
              >
                <div className="timeline-dot">{moodData.emoji}</div>
                <div className="timeline-content">
                  <div className="timeline-date">{log.date}</div>
                  <div className="timeline-mood">{log.mood}</div>
                </div>
                <div className="badge badge-info" style={{ opacity: 0.7 }}>
                  Lvl {log.level}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Helper for class staging
function min(a, b) {
  return a < b ? a : b;
}

export default Mood;
