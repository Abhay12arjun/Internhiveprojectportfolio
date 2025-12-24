import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  return (
    <div>
      <Navbar />
      <div style={styles.main}>
        <Sidebar />
        <div style={styles.content}>{children}</div>
      </div>
    </div>
  );
};

const styles = {
  main: {
    display: "flex",
  },
  content: {
    flex: 1,
    padding: "20px",
    background: "#f8fafc",
    minHeight: "100vh",
  },
};

export default Layout;
