import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../services/api";
import { Link } from "react-router-dom";

const ListPage = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [openDropdown, setOpenDropdown] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await deleteUser(id);
        fetchUsers();
        setOpenDropdown(null);
      } catch (error) {
        console.error("Error deleting user:", error);
        alert("Failed to delete user");
      }
    }
  };

  const filteredUsers = users.filter((u) => {
    const fullName = `${u.firstName || ""} ${u.lastName || ""}`.toLowerCase();
    const email = (u.email || "").toLowerCase();
    const searchTerm = search.toLowerCase();
    return fullName.includes(searchTerm) || email.includes(searchTerm);
  });

  // Close dropdown when clicking outside
  useEffect(() => {
    const closeDropdown = () => setOpenDropdown(null);
    window.addEventListener("click", closeDropdown);
    return () => window.removeEventListener("click", closeDropdown);
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Top Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <div className="flex gap-2 w-full md:w-auto">
            <input
              type="text"
              placeholder="Search by name or email"
              className="border px-4 py-2 rounded-lg w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-red-500"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="bg-red-700 text-white px-6 py-2 rounded-lg hover:bg-red-800 transition">
              Search
            </button>
          </div>

          <div className="flex gap-3 w-full md:w-auto">
            <Link
              to="/add"
              className="bg-red-700 text-white px-6 py-2 rounded-lg hover:bg-red-800 transition text-center flex-1 md:flex-none"
            >
              + Add User
            </Link>
            <button className="bg-red-700 text-white px-6 py-2 rounded-lg hover:bg-red-800 transition text-center flex-1 md:flex-none">
              Export to CSV
            </button>
          </div>
        </div>

        {/* Project Name */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight uppercase border-b-4 border-red-700 inline-block pb-2">
            Library
          </h1>
        </div>

        {/* Table Container */}
        <div className="bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-center">
              <thead className="bg-gray-800 text-white uppercase text-xs tracking-wider">
                <tr>
                  <th className="p-4">ID</th>
                  <th className="p-4">Profile</th>
                  <th className="p-4 text-left">FullName</th>
                  <th className="p-4 text-left">Email</th>
                  <th className="p-4">Mobile</th>
                  <th className="p-4">Gender</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user, index) => (
                    <tr
                      key={user._id || index}
                      className="hover:bg-red-50/50 transition-colors"
                    >
                      <td className="p-4 font-bold text-gray-500">
                        {index + 1}
                      </td>
                      <td className="p-4">
                        <div className="w-12 h-12 rounded-full bg-gray-100 mx-auto overflow-hidden border-2 border-white shadow-md flex items-center justify-center">
                          {user.profile ? (
                            <img
                              src={`http://localhost:5000${user.profile}`}
                              className="w-full h-full object-cover"
                              alt="Profile"
                            />
                          ) : (
                            <span className="text-xl">👤</span>
                          )}
                        </div>
                      </td>
                      <td className="p-4 text-left font-bold text-gray-900">
                        {user.firstName} {user.lastName}
                      </td>
                      <td className="p-4 text-left text-gray-600 font-medium">
                        {user.email}
                      </td>
                      <td className="p-4 text-gray-700 font-semibold">
                        {user.mobile || "N/A"}
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold ${user.gender === "Male" ? "bg-blue-100 text-blue-700" : user.gender === "Female" ? "bg-pink-100 text-pink-700" : "bg-gray-100 text-gray-700"}`}
                        >
                          {user.gender || "N/A"}
                        </span>
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm ${
                            user.status === "Active"
                              ? "bg-green-500"
                              : "bg-red-500"
                          }`}
                        >
                          {user.status || "Active"}
                        </span>
                      </td>
                      <td className="p-4 relative">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenDropdown(
                              openDropdown === user._id ? null : user._id,
                            );
                          }}
                          className="text-2xl text-gray-400 hover:text-red-700 focus:outline-none p-1 transition-colors"
                        >
                          ⋮
                        </button>

                        {/* Dropdown Menu */}
                        {openDropdown === user._id && (
                          <div className="absolute right-4 mt-2 w-36 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 py-2 overflow-hidden animate-in fade-in zoom-in duration-200">
                            <Link
                              to={`/view/${user._id}`}
                              className="flex items-center px-4 py-2 text-gray-700 hover:bg-red-50 hover:text-red-700 transition-colors"
                            >
                              <span className="mr-3 text-lg">👁</span>{" "}
                              <span className="font-semibold">View Details</span>
                            </Link>
                            <Link
                              to={`/edit/${user._id}`}
                              className="flex items-center px-4 py-2 text-gray-700 hover:bg-red-50 hover:text-red-700 transition-colors"
                            >
                              <span className="mr-3 text-lg">✏️</span>{" "}
                              <span className="font-semibold">Edit User</span>
                            </Link>
                            <div className="border-t border-gray-100 my-1"></div>
                            <button
                              onClick={() => handleDelete(user._id)}
                              className="flex items-center w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
                            >
                              <span className="mr-3 text-lg">🗑</span>{" "}
                              <span className="font-bold">Delete User</span>
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="8"
                      className="p-16 text-gray-400 italic text-xl font-medium bg-gray-50/50"
                    >
                      No users found in the system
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

export default ListPage;
