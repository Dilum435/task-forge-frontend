import React from "react";
import "../Admin.css";
import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";

const ProjectsPage = () => {
    return (
        <div style={{ display: "flex" }}>
            <AdminSidebar />

            <div style={{ flex: 1 }}>
                <AdminHeader />

                <div className="admin-dashboard">
                    <h1>Projects Management</h1>
                    <p>Monitor and manage all TaskForge projects.</p>

                    <div className="stat-card">
                        <h3>All Projects</h3>

                        <table>
                            <thead>
                                <tr>
                                    <th>Project Name</th>
                                    <th>Owner</th>
                                    <th>Status</th>
                                    <th>Created Date</th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr>
                                    <td>TaskForge Development</td>
                                    <td>John Doe</td>
                                    <td>Active</td>
                                    <td>2026-12-20</td>
                                </tr>
                                <tr>
                                    <td>University Management</td>
                                    <td>Jane Smith</td>
                                    <td>Completed</td>
                                    <td>2026-12-15</td>
                                </tr>
                                <tr>
                                    <td>Research Project</td>
                                    <td>Michael Brown</td>
                                    <td>Pending</td>
                                    <td>2026-12-10</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectsPage;