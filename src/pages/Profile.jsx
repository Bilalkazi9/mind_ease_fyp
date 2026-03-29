import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiUser, FiCamera, FiEdit3, FiSave, FiActivity, FiSmile, FiBookOpen, FiLogOut } from "react-icons/fi";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: "Bilal",
    lastName: "Qazi",
    email: "bilal@example.com",
    phone: "+1 234 567 890",
    dateOfBirth: "2002-05-15",
    bio: "Final year software engineering student."
  });

  const handleChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setIsEditing(false);
    // Simulate API save
  };

  return (
    <div className="profile-container animate-fade-in">
      <header className="profile-header animate-slide-up">
        <h1 className="profile-title">Your Profile</h1>
        <p className="mood-subtitle">Manage your personal information and preferences.</p>
      </header>

      {/* Cover and Avatar */}
      <div className="profile-cover animate-pop-in">
        <div className="avatar-wrapper">
          <img src="https://i.pravatar.cc/150?u=bilal" alt="Avatar" className="avatar-image" />
          <div className="avatar-edit-overlay">
            <FiCamera />
          </div>
        </div>
        <div className="profile-header-info">
          <h2 className="profile-name">{profileData.firstName} {profileData.lastName}</h2>
          <span className="profile-role">Basic Member</span>
        </div>
      </div>

      <div className="profile-layout-grid">
        {/* Personal Details Form */}
        <div className="glass-card settings-section animate-slide-up animate-stagger-1">
          <h3 className="section-title">
            <FiUser /> Personal Details
            <button 
              className={`btn ${isEditing ? 'btn-primary' : 'btn-outline'} ml-auto`}
              style={{ padding: "8px 16px", marginLeft: "auto", fontSize: "0.9rem" }}
              onClick={isEditing ? handleSave : () => setIsEditing(true)}
            >
              {isEditing ? <><FiSave /> Save</> : <><FiEdit3 /> Edit</>}
            </button>
          </h3>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">First Name</label>
              <input 
                name="firstName"
                type="text" 
                className="form-input" 
                value={profileData.firstName}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Last Name</label>
              <input 
                name="lastName"
                type="text" 
                className="form-input" 
                value={profileData.lastName}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input 
                name="email"
                type="email" 
                className="form-input" 
                value={profileData.email}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input 
                name="phone"
                type="tel" 
                className="form-input" 
                value={profileData.phone}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Bio</label>
            <textarea 
              name="bio"
              className="form-input" 
              rows="3"
              style={{ resize: "none" }}
              value={profileData.bio}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>
        </div>

        {/* Activity Summary Sidebar */}
        <div className="glass-card settings-section animate-slide-up animate-stagger-2">
          <h3 className="section-title"><FiActivity /> Your Journey</h3>
          
          <div className="activity-stat">
            <div className="act-icon act-blue"><FiSmile /></div>
            <div className="act-details">
              <h4>12 Mood Logs</h4>
              <p>You tracked 12 days this month.</p>
            </div>
          </div>

          <div className="activity-stat">
            <div className="act-icon act-orange"><FiActivity /></div>
            <div className="act-details">
              <h4>3 Quizzes Taken</h4>
              <p>Last taken: 2 days ago.</p>
            </div>
          </div>

          <div className="activity-stat" style={{ marginBottom: "32px" }}>
            <div className="act-icon act-green"><FiBookOpen /></div>
            <div className="act-details">
              <h4>4 Articles Read</h4>
              <p>You're investing in your mind.</p>
            </div>
          </div>

          <button 
            className="btn btn-outline w-full" 
            style={{ color: "var(--danger)", borderColor: "var(--danger)", marginTop: "auto" }}
            onClick={() => navigate("/")}
          >
            <FiLogOut /> Log Out
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
