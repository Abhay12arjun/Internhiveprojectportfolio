const Navbar = () => {
  return (
    <div style={styles.nav}>
      <h3>Student Dashboard</h3>
      <button style={styles.btn}>Logout</button>
    </div>
  );
};

const styles = {
  nav: {
    height: "60px",
    background: "#1e293b",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 20px",
  },
  btn: {
    padding: "6px 12px",
    cursor: "pointer",
  },
};

export default Navbar;
