import React from "react";
import "../Admin.css";
import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";
import UserTable from "../components/UserTable";

const UsersPage = () => {
    return (
        <div style={{ display: "flex" }}>
            <AdminSidebar />

            <div style={{ flex: 1 }}>
                <AdminHeader />

                <div className="admin-dashboard">
                    <h1>User Management</h1>
                    <p>Manage all registered users in TaskForge.</p>

                    <UserTable />
                </div>
            </div>
        </div>
    );
};

export default UsersPage;