import "./ATS.css";
import { motion } from "framer-motion";

function ATS() {
  return (
    <section className="ats">

      <motion.div
        className="ats-left"
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <h2>Check Your ATS Score Instantly</h2>

        <p>
          Analyze your resume with our AI-powered ATS checker and
          receive actionable suggestions to improve your chances of
          getting shortlisted.
        </p>

        <button>Analyze Resume</button>

      </motion.div>

      <motion.div
        className="ats-right"
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >

        <div className="score-circle">

          <h1>92%</h1>

          <span>ATS Score</span>

        </div>

        <div className="analysis-card">

          <div className="good">
            ✔ Keywords Optimized
          </div>

          <div className="good">
            ✔ Formatting Passed
          </div>

          <div className="warning">
            ⚠ Add More Projects
          </div>

          <div className="warning">
            ⚠ Improve Skills Section
          </div>

        </div>

      </motion.div>

    </section>
  );
}

export default ATS;