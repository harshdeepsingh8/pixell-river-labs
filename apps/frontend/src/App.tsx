
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useInRouterContext
} from "react-router-dom";

import Layout from "./Layout";
import EmployeesLab from "./EmployeesLab";
import Organization from "./Organization";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route
          index
          element={<Navigate to="/employees" replace />}
        />

        <Route
          path="employees"
          element={<EmployeesLab />}
        />

        <Route
          path="organization"
          element={<Organization />}
        />
      </Route>
    </Routes>
  );
}

export default function App() {
  const hasRouter = useInRouterContext();

  return hasRouter ? (
    <AppRoutes />
  ) : (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
