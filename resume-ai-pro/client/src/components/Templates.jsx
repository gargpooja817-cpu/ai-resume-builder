import "./Templates.css";
import { motion } from "framer-motion";

const templates = [
  {
    title: "Modern",
    color: "#0d6efd",
  },
  {
    title: "Professional",
    color: "#6f42c1",
  },
  {
    title: "Creative",
    color: "#20c997",
  },
];

function Templates() {
  return (
    <section className="templates">

      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Choose Your Resume Template
      </motion.h2>

      <p>
        Pick from beautifully designed ATS-friendly resume templates.
      </p>

      <div className="template-grid">

        {templates.map((item, index) => (

          <motion.div
            key={index}
            className="template-card"
            whileHover={{
              y: -12,
              scale: 1.03
            }}
          >

            <div
              className="template-preview"
              style={{ background: item.color }}
            >
              Resume
            </div>

            <h3>{item.title}</h3>

            <button>
              Preview
            </button>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Templates;