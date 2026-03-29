import { Line } from "react-chartjs-2";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiActivity } from "react-icons/fi";
import { MOOD_HISTORY } from "../constants/mockData";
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
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler, Legend);

function MoodHistory() {
  const chartData = {
    labels: MOOD_HISTORY.map(data => data.date),
    datasets: [{
      label: 'Mood Level (1-Awful to 5-Great)',
      data: MOOD_HISTORY.map(data => data.level),
      borderColor: 'rgba(16, 185, 129, 1)',
      backgroundColor: 'rgba(16, 185, 129, 0.1)',
      borderWidth: 3,
      fill: true,
      tension: 0.4,
      pointBackgroundColor: 'rgba(16, 185, 129, 1)',
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
      pointRadius: 4,
      pointHoverRadius: 6
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        padding: 12,
        titleFont: { family: "'Outfit', sans-serif", size: 14 },
        bodyFont: { family: "'DM Sans', sans-serif", size: 14 },
        callbacks: {
          label: (context) => ` Level: ${context.parsed.y} / 10`
        }
      }
    },
    scales: {
      y: { min: 0, max: 10, display: true, ticks: { stepSize: 2, color: '#94a3b8' }, grid: { color: 'rgba(226, 232, 240, 0.5)' } },
      x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
    }
  };

  return (
    <div className="container animate-fade-in" style={{ maxWidth: "1000px" }}>
      <header className="profile-header animate-slide-up" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 className="profile-title">Mood History</h1>
          <p className="mood-subtitle">Your comprehensive 30-day emotional check-in.</p>
        </div>
        <Link to="/mood" className="btn btn-outline"><FiArrowLeft /> Back to Tracker</Link>
      </header>

      <div className="glass-card animate-pop-in" style={{ height: "400px", padding: "24px", marginBottom: "40px" }}>
        <h3 className="section-title" style={{ display: "flex", alignItems: "center", gap: "8px", borderBottom: "none", marginBottom: "16px" }}>
          <FiActivity /> 30-Day Trend
        </h3>
        <div style={{ height: "300px" }}>
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>

      <div className="glass-card animate-slide-up animate-stagger-2" style={{ padding: "32px" }}>
        <h3 className="section-title" style={{ marginBottom: "24px" }}>Detailed Logs</h3>
        
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {[...MOOD_HISTORY].reverse().map((entry, idx) => (
            <div key={idx} style={{ 
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "16px", borderRadius: "12px", background: "var(--bg-primary)",
              border: "1px solid var(--border)"
            }}>
              <div>
                <strong style={{ fontSize: "1.1rem", display: "block", color: "var(--text-primary)" }}>{entry.date} at 8:00 PM</strong>
                <span style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>{entry.note}</span>
              </div>
              <div 
                className={`badge badge-${entry.level > 3 ? 'success' : entry.level === 3 ? 'warning' : 'danger'}`}
                style={{ fontSize: "1rem", padding: "8px 16px" }}
              >
                {entry.mood} ({entry.level}/5)
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MoodHistory;
