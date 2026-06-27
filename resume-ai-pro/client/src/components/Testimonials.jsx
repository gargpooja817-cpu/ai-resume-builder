import "./Testimonials.css";
import { motion } from "framer-motion";

function Testimonials() {

  const data = [
    {
      name: "Aman Verma",
      role: "Software Engineer",
      text: "This AI Resume Builder helped me get 3 interview calls in just one week!",
    },
    {
      name: "Priya Sharma",
      role: "UI/UX Designer",
      text: "The templates are super clean and ATS score feature is insane.",
    },
    {
      name: "Rohit Singh",
      role: "Student",
      text: "I created my first professional resume in 10 minutes. Super easy!",
    }
  ];

  return (
    <section className="testimonials">

      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        What Users Say
      </motion.h2>

      <div className="testimonial-grid">

        {data.map((item, index) => (
          <motion.div
            key={index}
            className="testimonial-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            viewport={{ once: true }}
          >

            <div className="avatar"></div>

            <p>"{item.text}"</p>

            <h4>{item.name}</h4>

            <span>{item.role}</span>

          </motion.div>
        ))}

      </div>

    </section>
  );
}

export default Testimonials;
