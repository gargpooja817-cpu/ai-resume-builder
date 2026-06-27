import "./Dashboard.css";
import { motion } from "framer-motion";

function Dashboard() {
  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <div className="sidebar">

        <h2>ResumeAI</h2>

        <ul>
          <li>📊 Overview</li>
          <li>📝 Create Resume</li>
          <li>📁 My Resumes</li>
          <li>🤖 AI Tools</li>
          <li>⚙️ Settings</li>
        </ul>

      </div>

      {/* MAIN AREA */}
      <div className="main">

        <div className="topbar">
          <h1>Dashboard</h1>

          <button>Create Resume</button>
        </div>

        {/* CARDS */}
        <div className="cards">

          <motion.div className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h3>Resumes</h3>
            <p>3 Created</p>
          </motion.div>

          <motion.div className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h3>ATS Score</h3>
            <p>Avg 87%</p>
          </motion.div>

          <motion.div className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h3>AI Uses</h3>
            <p>12 Prompts</p>
          </motion.div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;