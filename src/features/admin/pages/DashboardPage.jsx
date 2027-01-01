import React from "react";
import "../Admin.css";
import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";
import StatCard from "../components/StatCard";

const DashboardPage = () => {
    return (
        <div style={{ display: "flex" }}>
            <AdminSidebar />

            <div style={{ flex: 1 }}>
                <AdminHeader />

                <div className="admin-dashboard">
                    <h1>Admin Dashboard</h1>
                    <p>Welcome to the TaskForge Admin Panel.</p>

                    <div className="dashboard-stats">
                        <StatCard title="Total Users" value="0" />
                        <StatCard title="Total Projects" value="0" />
                        <StatCard title="Active Tasks" value="0" />
                        <StatCard title="Completed Tasks" value="0" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;