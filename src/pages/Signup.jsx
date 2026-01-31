import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ✅ dummy category (future use)
  const [category, setCategory] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // ✅ optional validation
    if (!category) {
      setError("Please select your life category");
      return;
    }

    const success = await signup(name, email, password);

    if (success) {
      console.log("Selected category (dummy):", category);
      navigate("/religious"); // keep your flow
    } else {
      setError("Signup failed. Try again.");
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.card}>
        <h2 style={styles.title}>📝 Sign Up</h2>

        {error && <p style={styles.error}>{error}</p>}

        {/* Name */}
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={styles.input}
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />

        {/* ✅ CATEGORY SELECT (DUMMY – FUTURE USE) */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={styles.input}
        >
          <option value="">Select your life category</option>
          <option value="student">🎓 Student</option>
          <option value="religious">🕉 Religious</option>
          <option value="working-age">💼 Working Age</option>
          <option value="old-age">👴 Old Age</option>
        </select>

        {/* Submit */}
        <button type="submit" style={styles.button}>
          Create Account
        </button>

        <p style={styles.text}>
          Already have an account?{" "}
          <Link to="/login" style={styles.link}>
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

/* styles unchanged */

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #22c55e, #16a34a)",
  },
  card: {
    width: "100%",
    maxWidth: "360px",
    background: "#ffffff",
    padding: "30px",
    borderRadius: "14px",
    boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  title: {
    textAlign: "center",
    marginBottom: "10px",
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
  },
  button: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#22c55e",
    color: "white",
    fontSize: "15px",
    cursor: "pointer",
  },
  text: {
    textAlign: "center",
    fontSize: "14px",
  },
  link: {
    color: "#16a34a",
    textDecoration: "none",
    fontWeight: "600",
  },
  error: {
    color: "#ef4444",
    fontSize: "14px",
    textAlign: "center",
  },
};
