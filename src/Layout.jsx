import { Outlet, Link } from "react-router-dom";

function Layout() {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "1rem" }}>
      <header>
        <nav aria-label="Main navigation">
          <Link to="/" style={{ marginRight: "1rem" }}>Home</Link>
          <Link to="/list" style={{ marginRight: "1rem" }}>List</Link>
          <Link to="/form">Form</Link>
        </nav>
      </header>
      <hr />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;