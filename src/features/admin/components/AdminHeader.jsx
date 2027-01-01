import React from "react";

const AdminHeader = () => {
    return (
        <header className="admin-header">
            <h2>Admin Panel</h2>

            <div className="admin-profile">
                <span>Admin</span>
                <div className="admin-avatar">A</div>
            </div>
        </header>
    );
};

export default AdminHeader;