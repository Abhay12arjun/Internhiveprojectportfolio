import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

/* ================= STYLES (DECLARE FIRST) ================= */

const sidebarStyle = {
  width: "220px",
  backgroundColor: "#1e1e2f",
  color: "#fff",
  padding: "20px",
};

const navbarStyle = {
  height: "60px",
  backgroundColor: "#f4f4f4",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "0 20px",
  borderBottom: "1px solid #ddd",
};

const menuItem = (active) => ({
  padding: "10px",
  cursor: "pointer",
  backgroundColor: active ? "#343456" : "transparent",
  borderRadius: "4px",
  marginBottom: "5px",
});

const logoutBtn = {
  backgroundColor: "#ff4d4f",
  color: "#fff",
  border: "none",
  padding: "8px 14px",
  cursor: "pointer",
  borderRadius: "4px",
};

/* ================= DASHBOARD ================= */

const Dashboard = () => {
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("profile");

  // Protect Dashboard
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
    }
  }, [navigate]);

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      
      {/* SIDEBAR */}
      <aside style={sidebarStyle}>
        <h2>InternHive</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li style={menuItem(activePage === "profile")} onClick={() => setActivePage("profile")}>
            Profile
          </li>
          <li style={menuItem(activePage === "skills")} onClick={() => setActivePage("skills")}>
            Skills
          </li>
          <li style={menuItem(activePage === "education")} onClick={() => setActivePage("education")}>
            Education
          </li>
          <li style={menuItem(activePage === "projects")} onClick={() => setActivePage("projects")}>
            Projects
          </li>
        </ul>
      </aside>

      {/* MAIN SECTION */}
      <div style={{ flex: 1 }}>
        
        {/* NAVBAR */}
        <nav style={navbarStyle}>
          <h3>Dashboard</h3>
          <button
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/");
            }}
            style={logoutBtn}
          >
            Logout
          </button>
        </nav>

        {/* CONTENT */}
        <div style={{ padding: "30px" }}>
          {activePage === "profile" && <Profile />}
          {activePage === "skills" && <Skills />}
          {activePage === "education" && <Education />}
          {activePage === "projects" && <Projects />}
        </div>
      </div>
    </div>
  );
};

/* ================= PAGE COMPONENTS ================= */

const Profile = () => (
  <>
    <h1>Profile</h1>
    <p>Update your personal details.</p>
  </>
);

const Skills = () => (
  <>
    <h1>Skills</h1>
    <p>Add your skills here.</p>
  </>
);

const Education = () => (
  <>
    <h1>Education</h1>
    <p>Add your education details.</p>
  </>
);

const Projects = () => (
  <>
    <h1>Projects</h1>
    <p>Add your projects here.</p>
  </>
);

export default Dashboard;
