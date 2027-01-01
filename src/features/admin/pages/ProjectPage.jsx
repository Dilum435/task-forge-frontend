import React from "react";
import "../Admin.css";
import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";
import { projects } from "../mockData";

const ProjectsPage = () => {
    const [search, setSearch] = React.useState("");
    const [statusFilter, setStatusFilter] = React.useState("All");



    const filteredProjects = projects.filter((project) =>
        project.name.toLowerCase().includes(search.toLowerCase()) &&
        (statusFilter === "All" || project.status === statusFilter)
    );
    return (
        <div className="admin-layout">
            <AdminSidebar />

            <div style={{ flex: 1 }}>
                <AdminHeader />

                <div className="admin-dashboard">
                    <h1>Projects Management</h1>
                    <p>Monitor and manage all TaskForge projects.</p>
                    <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
                        <input
                            type="text"
                            placeholder="Search projects..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            style={{ padding: "12px", flex: 1, borderRadius: "8px", border: "1px solid #ddd" }}
                        />

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ddd" }}
                        >
                            <option value="All">All Status</option>
                            <option value="Active">Active</option>
                            <option value="Completed">Completed</option>
                            <option value="Pending">Pending</option>
                        </select>
                    </div>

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
                                {filteredProjects.map((project) => (
                                    <tr key={project.id}>
                                        <td>{project.name}</td>
                                        <td>{project.owner}</td>
                                        <td>{project.status}</td>
                                        <td>{project.createdAt}</td>
                                    </tr>
                                ))}

                                {filteredProjects.length === 0 && (
                                    <tr>
                                        <td colSpan="4" style={{ textAlign: "center" }}>
                                            No projects found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectsPage;