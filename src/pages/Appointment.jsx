import { useState } from "react";
import { Link } from "react-router-dom";
import { FiCalendar, FiClock, FiStar, FiCheckCircle } from "react-icons/fi";
import { THERAPISTS } from "../constants/mockData";
import "./Appointment.css";

const MOCK_TIME_SLOTS = ["09:00 AM", "10:00 AM", "11:30 AM", "01:00 PM", "03:00 PM", "04:30 PM"];

function Appointment() {
  const [selectedTherapist, setSelectedTherapist] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("Zoom");
  const [isBooked, setIsBooked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleBooking = () => {
    if (!selectedDate || !selectedTime) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsBooked(true);
      // Wait a moment then scroll to top
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1500);
  };

  const cancelSelection = () => {
    setSelectedTherapist(null);
    setSelectedDate("");
    setSelectedTime("");
    setSelectedMethod("Zoom");
  };

  if (isBooked) {
    return (
      <div className="appointment-container animate-slide-up">
        <div className="glass-card confirmation-popup">
          <FiCheckCircle className="success-icon" />
          <h2 className="appointment-title">Booking Confirmed!</h2>
          <p className="mood-subtitle" style={{ marginBottom: 32 }}>
            Your appointment with {selectedTherapist.name} is scheduled for {selectedDate} at {selectedTime} via {selectedMethod}.
            A confirmation email has been sent.
          </p>
          <button className="btn btn-primary" onClick={() => setIsBooked(false) || cancelSelection()}>
            Done
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="appointment-container animate-fade-in">
      <header className="appointment-header animate-slide-up" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 className="appointment-title">Book a Therapist</h1>
          <p className="mood-subtitle">Find the right professional support for your mental health journey.</p>
        </div>
        <Link to="/appointment/history" className="btn btn-outline" style={{ background: "var(--glass-bg)" }}>
          <FiClock /> View History
        </Link>
      </header>

      <section className="therapist-grid">
        {THERAPISTS.map((therapist, idx) => (
          <div
            key={therapist.id}
            className={`glass-card therapist-card glass-card-hoverable animate-pop-in animate-stagger-${idx + 1}`}
            data-selected={selectedTherapist?.id === therapist.id}
          >
            <img src={therapist.avatar} alt={therapist.name} className="therapist-avatar" />
            <h3 className="therapist-name">{therapist.name}</h3>
            <span className="therapist-specialty">{therapist.specialty}</span>

            <div className="therapist-meta">
              <span className="meta-item"><FiStar style={{ color: "#f59e0b" }} /> {therapist.rating}</span>
              <span className="meta-item"><FiCalendar /> {therapist.availability}</span>
            </div>

            <button
              className={`btn w-full ${selectedTherapist?.id === therapist.id ? "btn-primary" : "btn-outline"}`}
              onClick={() => setSelectedTherapist(therapist)}
            >
              {selectedTherapist?.id === therapist.id ? "Selected" : "Select Therapist"}
            </button>
          </div>
        ))}
      </section>

      {/* Booking Form (Visible only if therapist is selected) */}
      {selectedTherapist && (
        <section className="glass-card booking-section animate-slide-up" id="booking-form">
          <h2 className="booking-title">Schedule with {selectedTherapist.name}</h2>

          <div className="booking-grid">
            {/* Date Selection */}
            <div className="form-group">
              <label className="form-label">Select Date</label>
              <input
                type="date"
                className="form-input"
                min={new Date().toISOString().split('T')[0]} // restrict past dates
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>

            {/* Time Selection */}
            <div className="form-group">
              <label className="form-label">Available Time Slots</label>
              <div className="time-slots">
                {MOCK_TIME_SLOTS.map((time, idx) => (
                  <button
                    key={time}
                    className={`time-btn ${selectedTime === time ? "selected" : ""}`}
                    disabled={!selectedDate || idx === 1 || idx === 4} // Randomly disable some for realism
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 32 }}>
            <label className="form-label">Meeting Method</label>
            <div style={{ display: "flex", gap: "16px", marginTop: "8px" }}>
              {["Zoom", "Google Meet", "In-person"].map(method => (
                <button
                  key={method}
                  className={`btn ${selectedMethod === method ? "btn-primary" : "btn-outline"}`}
                  onClick={() => setSelectedMethod(method)}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>

          <div className="booking-actions pt-4" style={{ borderTop: "1px solid var(--border)", paddingTop: 24 }}>
            <button className="btn btn-outline" onClick={cancelSelection} disabled={isLoading}>
              Cancel
            </button>
            <button
              className="btn btn-primary"
              onClick={handleBooking}
              disabled={!selectedDate || !selectedTime || isLoading}
            >
              {isLoading ? "Confirming..." : "Confirm Appointment"}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

export default Appointment;
