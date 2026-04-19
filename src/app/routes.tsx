import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Submit } from "./pages/Submit";
import { Schedule } from "./pages/Schedule";
import { Profile } from "./pages/Profile";
import { StudyDashboard } from "./pages/StudyDashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "schedule", element: <Schedule /> },
      { path: "study", element: <StudyDashboard /> },
      { path: "submit", element: <Submit /> },
      { path: "profile", element: <Profile /> },
    ],
  },
]);
