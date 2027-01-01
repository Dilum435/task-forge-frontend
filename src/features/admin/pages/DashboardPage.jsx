
import "../Admin.css";
import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";
import StatCard from "../components/StatCard";
import { dashboardStats } from "../mockData";

const DashboardPage = () => {
    return (
        <div className="admin-layout">
            <AdminSidebar />

            <div style={{ flex: 1 }}>
                <AdminHeader />

                <div className="admin-dashboard">
                    <h1>Admin Dashboard</h1>
                    <p>Welcome to the TaskForge Admin Panel.</p>

                    <div className="dashboard-stats">
                        <StatCard title="Total Users" value={dashboardStats.totalUsers} />
                        <StatCard title="Total Projects" value={dashboardStats.totalProjects} />
                        <StatCard title="Active Tasks" value={dashboardStats.activeTasks} />
                        <StatCard title="Completed Tasks" value={dashboardStats.completedTasks} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;