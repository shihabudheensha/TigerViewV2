import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { formatDateTime } from "../../../utils/dateUtils";
import { faPenToSquare, faTrash } from "@fortawesome/free-solid-svg-icons";
import type { User } from "../types";

interface UserTableProps {
    users: User[],
    isAdmin: boolean,
    onEdit: (userId: number) => void;
    onDelete: (user: User) => void;
}

export default function UserTable({
    users,
    isAdmin,
    onEdit,
    onDelete,
}: UserTableProps) {
    return (

        <div className="tv-table-wrapper">
            <table className="tv-table">
                <thead>
                    <tr>
                        <th>User</th>

                        <th>Email</th>

                        <th>Role</th>

                        <th>Last Login</th>

                        {isAdmin && (<th>Actions</th>)}
                    </tr>
                </thead>

                <tbody id="usersTable">

                    {users.map((user) => (

                        <tr
                            key={user.id}
                        >
                            <td data-label="User" className="tv-role-cell">
                                <div className="tv-role-info">
                                    <div className="tv-role-avatar">
                                        {user.firstName.charAt(0).toUpperCase()}
                                    </div>

                                    <div>
                                        <div className="tv-role-name" style={{ color: "var(--tv-text)" }}>
                                            {user.firstName + " " + user.lastName}
                                        </div>

                                        <div style={{
                                            color: "var(--tv-text-secondary)",
                                            fontSize: "10px",
                                            marginTop: "2px",
                                        }}>
                                            {user.roleName}
                                        </div>
                                    </div>
                                </div>
                            </td>


                            <td data-label="Email">{user.email}</td>

                            <td data-label="Role">
                                <span className="tv-status" style={{
                                    background: user.roleName == "Admin" ? "#eef5ff" : "#ecfdf5",
                                    color: user.roleName == "Admin" ? "#1769e0" : "#16a34a",
                                }}> {user.roleName} </span>
                            </td>


                            <td data-label="Last Login">{formatDateTime(user.lastLogin)}</td>

                            {
                                isAdmin && (

                                    <td data-label="Actions">
                                        <div className="tv-actions">
                                            <button
                                                type="button"
                                                className="tv-icon-btn tv-icon-btn-edit"
                                                title="Edit user"
                                                onClick={() => onEdit(user.id)}
                                            >
                                                <FontAwesomeIcon icon={faPenToSquare} />
                                            </button>

                                            <button
                                                type="button"
                                                className="tv-icon-btn tv-icon-btn-delete"
                                                title="Delete user"
                                                onClick={() => onDelete(user)}
                                            >
                                                <FontAwesomeIcon icon={faTrash} />
                                            </button>
                                        </div>
                                    </td>
                                )
                            }


                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
