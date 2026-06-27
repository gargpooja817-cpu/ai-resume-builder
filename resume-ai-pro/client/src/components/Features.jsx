import "./Features.css";
import { motion } from "framer-motion";

const features = [
  {
    icon: "🤖",
    title: "AI Resume Generator",
    desc: "Generate professional resume content with AI in seconds."
  },
  {
    icon: "📄",
    title: "ATS Friendly",
    desc: "Create resumes that pass Applicant Tracking Systems."
  },
  {
    icon: "🎨",
    title: "Beautiful Templates",
    desc: "Choose from modern, clean and professional resume designs."
  },
  {
    icon: "⚡",
    title: "One Click PDF",
    desc: "Download high-quality PDF resumes instantly."
  },
  {
    icon: "💡",
    title: "AI Suggestions",
    desc: "Improve skills, projects and experience using AI."
  },
  {
    icon: "👀",
    title: "Live Preview",
    desc: "See every change in your resume in real time."
  }
];

function Features() {
  return (
    <section className="features">

      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Powerful Features
      </motion.h2>

      <div className="feature-grid">
        {features.map((item, index) => (
          <motion.div
            key={index}
            className="feature-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{
              y: -10,
              scale: 1.03
            }}
          >
            <div className="feature-icon">{item.icon}</div>

            <h3>{item.title}</h3>

            <p>{item.desc}</p>

          </motion.div>
        ))}
      </div>

    </section>
  );
}

export default Features;