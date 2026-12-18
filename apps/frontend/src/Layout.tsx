
import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <header>
        <h1>Pixell River Financial</h1>

        <nav style={{ display: "flex", gap: "20px" }}>
          <NavLink to="/employees">
            Employees
          </NavLink>

          <NavLink to="/organization">
            Organization
          </NavLink>
        </nav>
      </header>

      <hr />

      <Outlet />

      <hr />

      <footer>
        <p>Pixell River Financial</p>
      </footer>
    </>
  );
}
