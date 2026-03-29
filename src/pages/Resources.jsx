import { Link } from "react-router-dom";
import { FiClock, FiArrowRight } from "react-icons/fi";
import { RESOURCES } from "../constants/mockData";
import "./Resources.css";

function Resources() {
  return (
    <div className="resources-container animate-fade-in">
      <header className="resources-header animate-slide-up">
        <h1 className="resources-title">Wellness Resources</h1>
        <p className="mood-subtitle">Explore articles, guides, and tips to support your mental journey.</p>
      </header>

      <div className="resources-grid">
        {RESOURCES.map((resource, idx) => (
          <Link
            to={`/resources/${resource.id}`}
            key={resource.id}
            className={`glass-card resource-card glass-card-hoverable animate-pop-in animate-stagger-${idx + 1}`}
          >
            <div className="resource-image-wrapper">
              <span className="resource-category">{resource.category}</span>
              <img src={resource.image} alt={resource.title} className="resource-image" />
            </div>

            <div className="resource-content">
              <h2 className="resource-title">{resource.title}</h2>

              <div className="resource-meta">
                <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <FiClock /> {resource.readTime}
                </span>
                <span className="read-more">
                  Read <FiArrowRight />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Resources;
