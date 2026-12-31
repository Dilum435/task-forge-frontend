import React from "react";

const AdminSidebar = () => {
    return (
        <aside className="admin-sidebar">
            <h2>TaskForge</h2>

            <p className="sidebar-label">ADMIN MENU</p>

            <nav>
                <a href="/admin">Dashboard</a>
                <a href="/admin/users">User Management</a>
                <a href="/admin/projects">Projects</a>
                <a href="/admin/config">System Configuration</a>
                <a href="/admin/logs">Activity Logs</a>
            </nav>
        </aside>
    );
};

export default AdminSidebar;