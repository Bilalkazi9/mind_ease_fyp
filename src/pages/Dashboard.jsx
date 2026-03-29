import { Link } from "react-router-dom";
import { FiActivity, FiSmile, FiMessageSquare, FiCalendar, FiChevronRight } from "react-icons/fi";
import { FaHeartbeat } from "react-icons/fa";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { MOOD_HISTORY } from "../constants/mockData";
import "./Dashboard.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

function Dashboard() {
  const chartData = {
    labels: MOOD_HISTORY.map((log) => log.date),
    datasets: [
      {
        fill: true,
        label: "Mood Level",
        data: MOOD_HISTORY.map((log) => log.level),
        borderColor: "#10b981",
        backgroundColor: "rgba(16, 185, 129, 0.15)",
        tension: 0.4,
        pointBackgroundColor: "#10b981",
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: "#10b981",
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#0f172a",
        padding: 12,
        titleFont: { family: "DM Sans" },
        bodyFont: { family: "DM Sans" },
      },
    },
    scales: {
      y: { min: 0, max: 10, ticks: { stepSize: 2 } },
      x: { grid: { display: false } },
    },
  };

  return (
    <div className="animate-fade-in">
      <header className="dashboard-header animate-slide-up">
        <h1 className="welcome-title">Welcome Back, Bilal 👋</h1>
        <p className="welcome-subtitle">Here's your mental health overview for this week.</p>
      </header>

      {/* Summary Cards */}
      <section className="summary-grid">
        <div className="glass-card stat-card glass-card-hoverable animate-pop-in animate-stagger-1">
          <div className="stat-card-header">
            <span className="stat-label">Mood Logs</span>
            <div className="stat-icon icon-blue"><FiSmile /></div>
          </div>
          <div className="stat-value">12</div>
          <div className="badge badge-info">This Month</div>
        </div>

        <div className="glass-card stat-card glass-card-hoverable animate-pop-in animate-stagger-2">
          <div className="stat-card-header">
            <span className="stat-label">Avg Wellness</span>
            <div className="stat-icon icon-green"><FaHeartbeat /></div>
          </div>
          <div className="stat-value">85%</div>
          <div className="badge badge-success">+5% from last week</div>
        </div>

        <div className="glass-card stat-card glass-card-hoverable animate-pop-in animate-stagger-3">
          <div className="stat-card-header">
            <span className="stat-label">Appointments</span>
            <div className="stat-icon icon-orange"><FiCalendar /></div>
          </div>
          <div className="stat-value">1</div>
          <div className="badge badge-warning">Upcoming</div>
        </div>
      </section>

      {/* Main Grid: Chart & Actions */}
      <div className="dashboard-grid">
        {/* Chart Section */}
        <div className="glass-card chart-section animate-slide-up animate-stagger-2">
          <div className="section-header">
            <h2 className="section-title">Weekly Mood Trend</h2>
            <Link to="/mood" className="btn btn-outline" style={{ padding: "6px 16px", fontSize: "0.85rem" }}>
              View History <FiChevronRight />
            </Link>
          </div>
          <div className="chart-container">
            <Line options={chartOptions} data={chartData} />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass-card actions-section animate-slide-up animate-stagger-3">
          <h2 className="section-title">Quick Actions</h2>

          <Link to="/mood">
            <button className="quick-action-btn">
              <div className="quick-action-icon"><FiSmile /></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "1.05rem", color: "var(--text-primary)" }}>Log Mood</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)", fontWeight: 400 }}>Record how you feel today</div>
              </div>
              <FiChevronRight style={{ color: "var(--text-light)" }} />
            </button>
          </Link>

          <Link to="/quiz">
            <button className="quick-action-btn">
              <div className="quick-action-icon" style={{ background: "#fef3c7", color: "#d97706" }}><FiActivity /></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "1.05rem", color: "var(--text-primary)" }}>Take Fast Quiz</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)", fontWeight: 400 }}>Check your anxiety levels</div>
              </div>
              <FiChevronRight style={{ color: "var(--text-light)" }} />
            </button>
          </Link>

          <Link to="/chat">
            <button className="quick-action-btn">
              <div className="quick-action-icon" style={{ background: "#e0e7ff", color: "#4f46e5" }}><FiMessageSquare /></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "1.05rem", color: "var(--text-primary)" }}>AI Support Chat</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)", fontWeight: 400 }}>Talk about your day</div>
              </div>
              <FiChevronRight style={{ color: "var(--text-light)" }} />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
