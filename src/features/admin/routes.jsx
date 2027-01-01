import { Routes, Route } from "react-router-dom";

import DashboardPage from "./pages/DashboardPage";
import UsersPage from "./pages/UsersPage";
import SystemInfoPage from "./pages/SystemInfoPage";
import ActivityLogsPage from "./pages/ActivityLogsPage";
import ProjectsPage from "./pages/ProjectPage";

const AdminRoutes = () => {
    return (
        <Routes>
            <Route index element={<DashboardPage />} />
            <Route path="users" element={<UsersPage />} />
            <Route path="config" element={<SystemInfoPage />} />
            <Route path="logs" element={<ActivityLogsPage />} />
            <Route path="projects" element={<ProjectsPage />} />
        </Routes>
    );
};

export default AdminRoutes;