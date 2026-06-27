import "./Login.css";
import { motion } from "framer-motion";

function Login() {
  return (
    <div className="auth">

      <motion.div
        className="auth-box"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
      >

        <h2>Welcome Back 👋</h2>
        <p>Login to continue building resumes</p>

        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button>Login</button>

        <span>
          Don't have an account? <a href="/signup">Signup</a>
        </span>

      </motion.div>

    </div>
  );
}

export default Login;
