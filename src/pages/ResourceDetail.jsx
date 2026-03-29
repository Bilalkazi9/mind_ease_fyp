import { useParams, Link } from "react-router-dom";
import { FiArrowLeft, FiClock, FiShare2, FiBookmark } from "react-icons/fi";
import { RESOURCES } from "../constants/mockData";

function ResourceDetail() {
  const { id } = useParams();
  const article = RESOURCES.find(r => r.id === id);

  if (!article) {
    return (
      <div className="container animate-fade-in" style={{ textAlign: "center", padding: "100px 0" }}>
        <h2>Article not found</h2>
        <Link to="/resources" className="btn btn-primary" style={{ marginTop: "16px" }}>Back to Resources</Link>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ maxWidth: "800px", paddingBottom: "60px" }}>
      <Link to="/resources" style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "var(--text-secondary)", marginBottom: "32px", fontWeight: 600 }}>
        <FiArrowLeft /> Back to Library
      </Link>

      <div className="animate-slide-up">
        <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
          <span className="badge badge-success">{article.category}</span>
          <span style={{ color: "var(--text-light)", display: "flex", alignItems: "center", gap: "6px", fontSize: "0.9rem" }}>
            <FiClock /> {article.readTime}
          </span>
        </div>

        <h1 style={{ fontSize: "2.8rem", color: "var(--text-primary)", marginBottom: "32px", lineHeight: 1.2 }}>
          {article.title}
        </h1>

        <img 
          src={article.image} 
          alt={article.title} 
          style={{ width: "100%", height: "400px", objectFit: "cover", borderRadius: "16px", marginBottom: "40px", boxShadow: "var(--shadow-lg)" }} 
        />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--border)", paddingBottom: "24px", marginBottom: "40px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <img src="https://i.pravatar.cc/150?u=author" alt="Author" style={{ width: "48px", height: "48px", borderRadius: "50%" }} />
            <div>
              <strong style={{ display: "block", color: "var(--text-primary)" }}>MindEase Editorial</strong>
              <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>Published Nov 01, 2023</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: "12px" }}>
            <button className="btn-icon" style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)", color: "var(--text-secondary)" }}><FiShare2 /></button>
            <button className="btn-icon" style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)", color: "var(--text-secondary)" }}><FiBookmark /></button>
          </div>
        </div>

        {/* Content Render */}
        <div 
          style={{ fontSize: "1.1rem", lineHeight: 1.8, color: "var(--text-secondary)" }} 
          dangerouslySetInnerHTML={{ __html: article.content }} 
        />

        {/* Related Articles Hook */}
        <div style={{ marginTop: "60px", paddingTop: "40px", borderTop: "1px solid var(--border)" }}>
          <h3 style={{ fontSize: "1.5rem", marginBottom: "24px", color: "var(--text-primary)" }}>Keep reading</h3>
          <div className="resources-grid">
            {RESOURCES.filter(r => r.id !== article.id).slice(0, 2).map((r) => (
              <Link to={`/resources/${r.id}`} key={r.id} className="glass-card resource-card glass-card-hoverable">
                <div className="resource-image-wrapper" style={{ height: "140px" }}>
                  <img src={r.image} alt={r.title} className="resource-image" />
                </div>
                <div className="resource-content" style={{ padding: "16px" }}>
                  <h4 style={{ fontSize: "1rem", marginBottom: "8px", color: "var(--text-primary)" }}>{r.title}</h4>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-light)" }}>{r.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResourceDetail;
