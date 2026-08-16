import { Outlet, Link } from "react-router-dom";

function Layout() {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "2rem 1rem" }}>
      <header
        style={{
          background: "rgba(20, 24, 48, 0.85)",
          border: "1px solid #2ec4b6",
          borderRadius: "16px",
          padding: "1rem 1.5rem",
          marginBottom: "1.5rem",
          boxShadow: "0 0 20px rgba(46, 196, 182, 0.15)",
        }}
      >
        <nav
          aria-label="Main navigation"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontWeight: 700, color: "#4ecca3", fontSize: "1.1rem" }}>
            Rick &amp; Morty
          </span>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <Link to="/">Home</Link>
            <Link to="/list">List</Link>
            <Link to="/form">Form</Link>
          </div>
        </nav>
      </header>
      <main
        style={{
          background: "rgba(20, 24, 48, 0.85)",
          border: "1px solid rgba(78, 204, 163, 0.3)",
          borderRadius: "16px",
          padding: "1.5rem",
          boxShadow: "0 0 30px rgba(78, 204, 163, 0.1)",
        }}
      >
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;