import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Student Portfolio Builder</h1>
      <p style={styles.description}>
        Create your professional portfolio and showcase your skills to the world.
      </p>

      <div style={styles.buttonGroup}>
        <button style={styles.loginBtn} onClick={() => navigate("/login")}>
          Login
        </button>
        <button style={styles.signupBtn} onClick={() => navigate("/signup")}>
          Signup
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f4f8",
    textAlign: "center",
    padding: "20px",
  },
  heading: {
    fontSize: "3rem",
    fontWeight: "bold",
    color: "#1e293b",
    marginBottom: "16px",
  },
  description: {
    fontSize: "1.25rem",
    color: "#475569",
    maxWidth: "600px",
    marginBottom: "40px",
  },
  buttonGroup: {
    display: "flex",
    gap: "24px",
  },
  loginBtn: {
    padding: "12px 32px",
    fontSize: "1.1rem",
    cursor: "pointer",
    backgroundColor: "transparent",
    color: "#4f46e5",
    border: "2px solid #4f46e5",
    borderRadius: "8px",
    transition: "all 0.3s",
  },
  signupBtn: {
    padding: "12px 32px",
    fontSize: "1.1rem",
    cursor: "pointer",
    backgroundColor: "#4f46e5",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    transition: "all 0.3s",
  },
};

export default Home;