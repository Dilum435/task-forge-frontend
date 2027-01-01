
import { NavLink } from "react-router-dom";

const AdminSidebar = () => {
    return (
        <aside className="admin-sidebar">
            <h2>TaskForge</h2>

            <p className="sidebar-label">ADMIN MENU</p>

            <nav>
                <NavLink to="/admin" end>Dashboard</NavLink>
                <NavLink to="/admin/users">User Management</NavLink>
                <NavLink to="/admin/projects">Projects</NavLink>
                <NavLink to="/admin/config">System Configuration</NavLink>
                <NavLink to="/admin/logs">Activity Logs</NavLink>
            </nav>
        </aside>
    );
};

export default AdminSidebar;