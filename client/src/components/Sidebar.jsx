import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div style={styles.sidebar}>
      <h2>Portfolio</h2>

      <Link to="/dashboard/profile">Profile</Link>
      <Link to="/dashboard/skills">Skills</Link>
      <Link to="/dashboard/education">Education</Link>
      <Link to="/dashboard/projects">Projects</Link>
    </div>
  );
};

const styles = {
  sidebar: {
    width: "220px",
    background: "#0f172a",
    color: "#fff",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    minHeight: "100vh",
  },
};

export default Sidebar;
