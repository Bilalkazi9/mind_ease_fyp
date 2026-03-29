import { Link } from "react-router-dom";
import { FiArrowLeft, FiEdit3, FiChevronRight } from "react-icons/fi";
import { QUIZ_HISTORY } from "../constants/mockData";

function QuizHistory() {
  return (
    <div className="container animate-fade-in" style={{ maxWidth: "800px" }}>
      <header className="profile-header animate-slide-up" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 className="profile-title">Assessment History</h1>
          <p className="mood-subtitle">Review your past self-assessments.</p>
        </div>
        <Link to="/quiz" className="btn btn-outline"><FiArrowLeft /> Back to Quiz</Link>
      </header>

      <div className="animate-slide-up animate-stagger-1" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        {QUIZ_HISTORY.map((quiz) => {
          // Dynamic styling based on score
          let color = "var(--primary)";
          if (quiz.score > 3 && quiz.score <= 8) color = "#f59e0b"; // Warning
          if (quiz.score > 8) color = "#ef4444"; // Danger

          return (
            <div key={quiz.id} className="glass-card glass-card-hoverable" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--border-light)", paddingBottom: "16px" }}>
                <div>
                  <h3 style={{ fontSize: "1.4rem", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "8px" }}>
                    <FiEdit3 style={{ color: "var(--text-light)" }}/> {quiz.date}
                  </h3>
                  <span style={{ fontSize: "0.95rem", color: "var(--text-secondary)" }}>Total Score: {quiz.score}/12</span>
                </div>
                <div 
                  className="badge" 
                  style={{ background: `${color}20`, color: color, fontSize: "1.1rem", padding: "8px 24px" }}
                >
                  {quiz.level}
                </div>
              </div>

              <div>
                <strong style={{ display: "block", marginBottom: "8px", color: "var(--text-primary)" }}>Past Recommendation:</strong>
                <p style={{ color: "var(--text-secondary)", lineHeight: 1.6, background: "var(--bg-primary)", padding: "16px", borderRadius: "12px", borderLeft: `4px solid ${color}` }}>
                  {quiz.recommendation}
                </p>
              </div>

              <div style={{ alignSelf: "flex-end", marginTop: "8px" }}>
                <Link to="/resources" className="read-more" style={{ color: "var(--primary)", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "8px" }}>
                  View Related Resources <FiChevronRight />
                </Link>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
}

export default QuizHistory;
