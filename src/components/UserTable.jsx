import { Link } from "react-router-dom";

const UserTable = ({ users, onDelete }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border">
        <thead className="bg-orange-500 text-white">
          <tr>
            <th className="p-2">Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="text-center border-t">
              <td className="p-2">{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>

              <td className="space-x-2">
                <Link to={`/view/${user._id}`} className="text-blue-500">
                  View
                </Link>

                <Link to={`/edit/${user._id}`} className="text-green-500">
                  Edit
                </Link>

                <button
                  onClick={() => onDelete(user._id)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
