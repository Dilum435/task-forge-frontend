import { Routes, Route } from "react-router-dom";
import UserDetailPage from "./pages/UserDetailPage";

import DashboardPage from "./pages/DashboardPage";
import UsersPage from "./pages/UsersPage";
import SystemInfoPage from "./pages/SystemInfoPage";
import ActivityLogsPage from "./pages/ActivityLogsPage";
import ProjectsPage from "./pages/ProjectPage";

const AdminRoutes = () => {
    return (
        <Routes>
            <Route path="/admin" element={<DashboardPage />} />
            <Route path="/admin/users" element={<UsersPage />} />
            <Route path="/admin/users/:id" element={<UserDetailPage />} />
            <Route path="/admin/config" element={<SystemInfoPage />} />
            <Route path="/admin/logs" element={<ActivityLogsPage />} />
            <Route path="/admin/projects" element={<ProjectsPage />} />

        </Routes>
    );
};

export default AdminRoutes;