import { useParams, Link } from "react-router-dom";
import { users } from "../mockData";
import "../Admin.css";
import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";

const UserDetailPage = () => {
    const { id } = useParams();

    const user = users.find((item) => item.id === Number(id));

    if (!user) {
        return <h2>User not found</h2>;
    }

    return (
        <div className="admin-layout">
            <AdminSidebar />

            <div style={{ flex: 1 }}>
                <AdminHeader />

                <div className="admin-dashboard">
                    <Link to="/admin/users">← Back to Users</Link>

                    <h1>User Details</h1>

                    <div className="stat-card">
                        <p><strong>Name:</strong> {user.name}</p>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Role:</strong> {user.role}</p>
                        <p><strong>Status:</strong> {user.status}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDetailPage;