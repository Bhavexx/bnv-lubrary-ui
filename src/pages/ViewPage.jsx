import { useEffect, useState } from "react";
import { getUser } from "../services/api";
import { useParams } from "react-router-dom";

const ViewPage = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    getUser(id).then((res) => setUser(res.data));
  }, [id]);

  if (!user) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white shadow-lg rounded-lg mt-10">
      <div className="flex flex-col items-center mb-6">
        <div className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center mb-4 border-2 border-red-700">
          {user.profile ? (
            <img
              src={`http://localhost:5000${user.profile}`}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-4xl">👤</span>
          )}
        </div>
        <h2 className="text-2xl font-bold text-gray-800">
          {user.firstName} {user.lastName}
        </h2>
        <span className="text-sm bg-red-100 text-red-700 px-3 py-1 rounded-full mt-2 font-semibold">
          {user.status || "Active"}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t pt-6">
        <div>
          <p className="text-gray-500 text-sm">Email Address</p>
          <p className="font-medium">{user.email}</p>
        </div>
        <div>
          <p className="text-gray-500 text-sm">Mobile Number</p>
          <p className="font-medium">{user.mobile || "N/A"}</p>
        </div>
        <div>
          <p className="text-gray-500 text-sm">Gender</p>
          <p className="font-medium">{user.gender || "N/A"}</p>
        </div>
        <div>
          <p className="text-gray-500 text-sm">Location</p>
          <p className="font-medium">{user.location || "N/A"}</p>
        </div>
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={() => window.history.back()}
          className="bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-900 transition"
        >
          Back to List
        </button>
      </div>
    </div>
  );
};

export default ViewPage;
