import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaHeartbeat } from "react-icons/fa";
import { FiUserPlus } from "react-icons/fi";
import "./Auth.css";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate register API call
    setTimeout(() => {
      setIsLoading(false);
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <div className="auth-wrapper">
      <div className="floating-shape shape-1"></div>
      <div className="floating-shape shape-2"></div>

      <div className="glass-card auth-card">
        <div className="auth-logo"><FaHeartbeat /></div>
        <h2 className="auth-title">Create Account</h2>
        <p className="auth-subtitle">Start prioritizing your mental health</p>

        <form className="auth-form animate-fade-in" onSubmit={handleSubmit}>
          <input
            type="text"
            required
            className="form-input"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            required
            className="form-input"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="tel"
            required
            className="form-input"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            type="password"
            required
            className="form-input"
            placeholder="Create Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="btn btn-primary w-full mt-4"
            disabled={isLoading || !email || !password || !name || !phone}
          >
            {isLoading ? "Creating..." : <>Sign Up <FiUserPlus /></>}
          </button>
        </form>

        <div className="auth-links animate-slide-up">
          Already have an account?
          <Link to="/" className="auth-link">Sign In</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
