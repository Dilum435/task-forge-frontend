import { users } from "../mockData";
import { Link } from "react-router-dom";

const UserTable = () => {
    return (
        <div className="user-table">
            <h2>Registered Users</h2>

            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>
                                <Link to={`/admin/users/${user.id}`}>
                                    {user.name}
                                </Link>
                            </td>
                            <td>{user.email}</td>
                            <td>{user.role}</td>
                            <td>{user.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default UserTable;