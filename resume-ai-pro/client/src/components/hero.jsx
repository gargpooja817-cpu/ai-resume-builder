import "./Hero.css";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Build Your Resume with
          <span> AI</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .3 }}
        >
          Create ATS Friendly resumes using Artificial Intelligence.
          Generate summaries, improve content and download beautiful
          professional resumes instantly.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity:0 }}
          animate={{ opacity:1 }}
          transition={{ delay:.5 }}
        >
          <button className="primary-btn">
            Get Started
          </button>

          <button className="secondary-btn">
            View Templates
          </button>

        </motion.div>

      </div>

      <motion.div
        className="hero-right"
        initial={{ opacity:0, x:100 }}
        animate={{ opacity:1, x:0 }}
        transition={{ duration:1 }}
      >

        <div className="resume-card">

            <div className="line big"></div>
            <div className="line"></div>
            <div className="line"></div>

            <div className="box"></div>

            <div className="line"></div>
            <div className="line"></div>

        </div>

      </motion.div>

    </section>
  );
}

export default Hero;