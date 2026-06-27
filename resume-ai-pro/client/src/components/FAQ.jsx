import "./FAQ.css";
import { useState } from "react";
import { motion } from "framer-motion";

function FAQ() {

  const [active, setActive] = useState(null);

  const data = [
    {
      q: "Is this resume builder free?",
      a: "Yes, you can create basic resumes for free. Premium templates and AI features will be added later."
    },
    {
      q: "Is my resume ATS friendly?",
      a: "Yes, all resumes are designed to pass Applicant Tracking Systems (ATS)."
    },
    {
      q: "Can I download PDF resume?",
      a: "Yes, you will be able to download high-quality PDF resumes instantly."
    },
    {
      q: "Will AI help me write content?",
      a: "Yes, Gemini AI will generate summaries, skills, and experience content."
    }
  ];

  return (
    <section className="faq">

      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Frequently Asked Questions
      </motion.h2>

      <div className="faq-container">

        {data.map((item, index) => (
          <div
            key={index}
            className="faq-item"
            onClick={() => setActive(active === index ? null : index)}
          >

            <div className="faq-question">
              {item.q}
              <span>{active === index ? "-" : "+"}</span>
            </div>

            <div className={`faq-answer ${active === index ? "show" : ""}`}>
              {item.a}
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default FAQ;