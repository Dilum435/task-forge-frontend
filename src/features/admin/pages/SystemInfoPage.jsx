import React from "react";
import "../Admin.css";
import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";
import { systemInfo } from "../mockData";

const SystemInfoPage = () => {
    return (
        <div style={{ display: "flex" }}>
            <AdminSidebar />

            <div style={{ flex: 1 }}>
                <AdminHeader />

                <div className="admin-dashboard">
                    <h1>System Configuration</h1>
                    <p>Manage TaskForge system settings.</p>

                    <div className="stat-card">
                        <h3>System Name: {systemInfo.systemName}</h3>
                        <p>Version: {systemInfo.version}</p>
                        <p>Status: {systemInfo.status}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SystemInfoPage;