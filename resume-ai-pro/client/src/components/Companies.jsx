import "./Companies.css";
import { motion } from "framer-motion";

function Companies() {
  const companies = [
    "Google",
    "Microsoft",
    "Amazon",
    "Meta",
    "Netflix",
    "Adobe",
  ];

  return (
    <section className="companies">

      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Trusted by Professionals Worldwide
      </motion.h2>

      <div className="company-container">
        {companies.map((company, index) => (
          <motion.div
            key={index}
            className="company-card"
            whileHover={{
              scale: 1.08,
              y: -5,
            }}
          >
            {company}
          </motion.div>
        ))}
      </div>

    </section>
  );
}

export default Companies;