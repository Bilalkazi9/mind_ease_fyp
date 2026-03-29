import { Link } from "react-router-dom";
import { FiArrowLeft, FiVideo, FiMapPin, FiCalendar, FiClock } from "react-icons/fi";
import { APPOINTMENT_HISTORY } from "../constants/mockData";

function AppointmentHistory() {
  const upcoming = APPOINTMENT_HISTORY.filter(appt => appt.status === "Upcoming");
  const past = APPOINTMENT_HISTORY.filter(appt => appt.status !== "Upcoming");

  const renderApptCard = (appt, isUpcoming) => (
    <div key={appt.id} className="glass-card" style={{ padding: "24px", display: "flex", alignItems: "center", gap: "24px", flexDirection: "row", marginBottom: "16px" }}>
      <img src={appt.avatar} alt={appt.therapistName} style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover", border: "3px solid var(--border)" }} />
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
          <h3 style={{ fontSize: "1.25rem", color: "var(--text-primary)", fontWeight: 700 }}>{appt.therapistName}</h3>
          <span className={`badge badge-${isUpcoming ? 'primary' : 'secondary'}`} style={{ backgroundColor: isUpcoming ? "var(--primary-light)" : "var(--bg-primary)", color: isUpcoming ? "var(--primary-hover)" : "var(--text-secondary)" }}>
            {appt.status}
          </span>
        </div>
        <div style={{ display: "flex", gap: "16px", color: "var(--text-secondary)", fontSize: "0.95rem", marginBottom: "16px" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><FiCalendar /> {appt.date}</span>
          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><FiClock /> {appt.time}</span>
          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            {appt.method.includes("In-person") ? <FiMapPin /> : <FiVideo />} {appt.method}
          </span>
        </div>
        
        {isUpcoming && (
          <div style={{ display: "flex", gap: "12px" }}>
            <button className="btn btn-primary" style={{ padding: "8px 16px", fontSize: "0.9rem" }}>
              <FiVideo /> Join Session
            </button>
            <button className="btn btn-outline" style={{ padding: "8px 16px", fontSize: "0.9rem" }}>
              Reschedule
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="container animate-fade-in" style={{ maxWidth: "900px" }}>
      <header className="profile-header animate-slide-up" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 className="profile-title">Your Appointments</h1>
          <p className="mood-subtitle">Manage upcoming sessions and review past visits.</p>
        </div>
        <Link to="/appointment" className="btn btn-outline"><FiArrowLeft /> Book New</Link>
      </header>

      <section className="animate-slide-up animate-stagger-1" style={{ marginBottom: "48px" }}>
        <h2 className="section-title" style={{ fontSize: "1.5rem", marginBottom: "24px", color: "var(--text-primary)" }}>Upcoming</h2>
        {upcoming.length > 0 ? upcoming.map(appt => renderApptCard(appt, true)) : <p style={{ color: "var(--text-secondary)" }}>No upcoming appointments scheduled.</p>}
      </section>

      <section className="animate-slide-up animate-stagger-2">
        <h2 className="section-title" style={{ fontSize: "1.5rem", marginBottom: "24px", color: "var(--text-primary)" }}>Past Visits</h2>
        {past.map(appt => renderApptCard(appt, false))}
      </section>
    </div>
  );
}

export default AppointmentHistory;
