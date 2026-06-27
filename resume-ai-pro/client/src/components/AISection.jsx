import "./AISection.css";
import { motion } from "framer-motion";

function AISection() {
  return (
    <section className="ai-section">

      <motion.div
        className="ai-left"
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <span className="badge">🤖 AI Powered</span>

        <h2>
          Build a Professional Resume
          <br />
          in Minutes with AI
        </h2>

        <p>
          Let AI generate summaries, improve your experience, suggest
          professional skills and create ATS-friendly resumes instantly.
        </p>

        <button className="ai-btn">
          Try AI Builder
        </button>
      </motion.div>

      <motion.div
        className="ai-right"
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="chat-card">

          <div className="chat user">
            Generate my resume summary
          </div>

          <div className="chat ai">
            ✨ Creating a professional summary...
          </div>

          <div className="typing">
            <span></span>
            <span></span>
            <span></span>
          </div>

        </div>

        <div className="resume-preview">

          <div className="resume-header"></div>

          <div className="resume-line long"></div>
          <div className="resume-line"></div>
          <div className="resume-line"></div>

          <div className="resume-box"></div>

          <div className="resume-line"></div>
          <div className="resume-line short"></div>

        </div>

      </motion.div>

    </section>
  );
}

export default AISection;