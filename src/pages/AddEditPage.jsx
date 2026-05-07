import { useEffect, useState } from "react";
import UserForm from "../components/UserForm";
import { addUser, getUser, updateUser } from "../services/api";
import { useNavigate, useParams } from "react-router-dom";

const AddEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (id) {
      getUser(id).then((res) => setUser(res.data));
    }
  }, [id]);

  const handleSubmit = async (data) => {
    try {
      console.log("Submitting data:", data);
      const formData = new FormData();
      Object.keys(data).forEach((key) => {
        if (key === "profile") {
          if (data[key] && data[key][0]) {
            formData.append("profile", data[key][0]);
          }
        } else if (data[key] !== undefined && data[key] !== null) {
          formData.append(key, data[key]);
        }
      });

      if (id) {
        await updateUser(id, formData);
      } else {
        await addUser(formData);
      }
      navigate("/");
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Failed to save user. Please check if the server is running.");
    }
  };

  if (id && !user) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <UserForm onSubmit={handleSubmit} defaultValues={user || {}} />
    </div>
  );
};

export default AddEditPage;
