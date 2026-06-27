import "./Signup.css";
import { motion } from "framer-motion";

function Signup() {
  return (
    <div className="auth">

      <motion.div
        className="auth-box"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
      >

        <h2>Create Account 🚀</h2>
        <p>Start building your AI-powered resume</p>

        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button>Sign Up</button>

        <span>
          Already have an account? <a href="/login">Login</a>
        </span>

      </motion.div>

    </div>
  );
}

export default Signup;
