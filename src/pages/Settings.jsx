import { useState } from "react";
import { FiBell, FiLock, FiShield, FiDownload, FiTrash2 } from "react-icons/fi";
import "./Settings.css";

function Settings() {
  const [preferences, setPreferences] = useState({
    emailNotifs: true,
    pushNotifs: false,
    darkMode: false,
    dailyReminders: true
  });

  const handleToggle = (key) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="settings-container animate-fade-in">
      <header className="profile-header animate-slide-up">
        <h1 className="profile-title">Settings</h1>
        <p className="mood-subtitle">Control your application preferences.</p>
      </header>

      {/* Preferences Section */}
      <section className="glass-card settings-group animate-pop-in animate-stagger-1" style={{ padding: "32px" }}>
        <h3 className="section-title"><FiBell /> Notifications & Preferences</h3>
        
        <div className="settings-list">
          <div className="setting-item">
            <div className="setting-info">
              <h4>Email Notifications</h4>
              <p>Receive weekly summary reports and appointment reminders.</p>
            </div>
            <label className="ui-toggle">
              <input type="checkbox" checked={preferences.emailNotifs} onChange={() => handleToggle("emailNotifs")} />
              <span className="ui-toggle-slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h4>Push Notifications</h4>
              <p>Get instant alerts on your browser.</p>
            </div>
            <label className="ui-toggle">
              <input type="checkbox" checked={preferences.pushNotifs} onChange={() => handleToggle("pushNotifs")} />
              <span className="ui-toggle-slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h4>Daily Mood Reminder</h4>
              <p>Prompt me to log my mood at 8:00 PM every day.</p>
            </div>
            <label className="ui-toggle">
              <input type="checkbox" checked={preferences.dailyReminders} onChange={() => handleToggle("dailyReminders")} />
              <span className="ui-toggle-slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h4>Dark Mode</h4>
              <p>Switch to a darker theme for nighttime readability (Preview).</p>
            </div>
            <label className="ui-toggle">
              <input type="checkbox" checked={preferences.darkMode} onChange={() => handleToggle("darkMode")} />
              <span className="ui-toggle-slider"></span>
            </label>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="glass-card settings-group animate-pop-in animate-stagger-2" style={{ padding: "32px" }}>
        <h3 className="section-title"><FiLock /> Security & Password</h3>
        
        <div className="form-group" style={{ maxWidth: "400px" }}>
          <label className="form-label">Current Password</label>
          <input type="password" placeholder="••••••••" className="form-input" />
        </div>
        <div className="form-group" style={{ maxWidth: "400px" }}>
          <label className="form-label">New Password</label>
          <input type="password" placeholder="Create a new secure password" className="form-input" />
        </div>
        <button className="btn btn-primary" style={{ marginTop: "8px" }}>Update Password</button>
      </section>

      {/* Privacy / Danger Zone */}
      <section className="glass-card settings-group danger-zone animate-pop-in animate-stagger-3" style={{ padding: "32px" }}>
        <h3 className="section-title" style={{ borderColor: "#fecaca" }}><FiShield /> Privacy & Data</h3>
        
        <div className="settings-list">
          <div className="setting-item">
            <div className="setting-info">
              <h4>Download My Data</h4>
              <p>Get a copy of your chat history, mood logs, and quiz results.</p>
            </div>
            <button className="btn btn-outline"><FiDownload /> Export Data</button>
          </div>

          <div className="setting-item" style={{ borderBottom: "none" }}>
            <div className="setting-info">
              <h4 style={{ color: "#b91c1c" }}>Delete Account</h4>
              <p>Permanently remove your account and all associated data. This action cannot be undone.</p>
            </div>
            <button className="btn btn-danger"><FiTrash2 /> Delete Account</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Settings;
