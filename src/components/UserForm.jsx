import { useForm } from "react-hook-form";
import { useState } from "react";

const UserForm = ({ onSubmit, defaultValues = {} }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues, values: defaultValues });

  const [preview, setPreview] = useState(null);

  // Handle image preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="bg-white w-full max-w-4xl rounded-lg shadow-md p-6 mx-auto">
      <h2 className="text-center text-xl font-semibold mb-6">
        Register Your Details
      </h2>

      {/* 👇 Profile Upload with Preview */}
      <div className="flex flex-col items-center mb-6">
        <label className="cursor-pointer">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-gray-300">
            {preview ? (
              <img
                src={preview}
                alt="preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-200">
                👤
              </div>
            )}
          </div>

          <input
            type="file"
            accept="image/*"
            {...register("profile", { onChange: handleImageChange })}
            className="hidden"
          />
        </label>

        <p className="text-sm text-gray-500 mt-2">Click to upload profile</p>
      </div>

      {/* FORM GRID */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {/* First Name */}
        <div>
          <label className="text-sm">First name</label>
          <input
            {...register("firstName", { required: "First name required" })}
            placeholder="Enter FirstName"
            className="w-full border p-2 rounded mt-1"
          />
          {errors.firstName && (
            <p className="text-red-500 text-sm">{errors.firstName.message}</p>
          )}
        </div>

        {/* Last Name */}
        <div>
          <label className="text-sm">Last Name</label>
          <input
            {...register("lastName")}
            placeholder="Enter LastName"
            className="w-full border p-2 rounded mt-1"
          />
        </div>

        {/* Email */}
        <div>
          <label className="text-sm">Email address</label>
          <input
            {...register("email", { required: "Email required" })}
            placeholder="Enter Email"
            className="w-full border p-2 rounded mt-1"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>

        {/* Mobile */}
        <div>
          <label className="text-sm">Mobile</label>
          <input
            {...register("mobile", { required: "Mobile required" })}
            placeholder="Enter Mobile"
            className="w-full border p-2 rounded mt-1"
          />
          {errors.mobile && (
            <p className="text-red-500 text-sm">{errors.mobile.message}</p>
          )}
        </div>

        {/* Gender */}
        <div>
          <label className="text-sm block">Select Your Gender</label>
          <div className="flex gap-4 mt-1">
            <label>
              <input type="radio" value="Male" {...register("gender")} /> Male
            </label>
            <label>
              <input type="radio" value="Female" {...register("gender")} />{" "}
              Female
            </label>
          </div>
        </div>

        {/* Status */}
        <div>
          <label className="text-sm">Select Your Status</label>
          <select
            {...register("status")}
            className="w-full border p-2 rounded mt-1"
          >
            <option value="">Select...</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        {/* Location */}
        <div>
          <label className="text-sm">Enter Your Location</label>
          <input
            {...register("location")}
            placeholder="Enter Your Location"
            className="w-full border p-2 rounded mt-1"
          />
        </div>

        {/* Submit */}
        <div className="col-span-1 md:col-span-2">
          <button
            type="submit"
            className="w-full bg-red-700 text-white py-2 rounded mt-4 hover:bg-red-800 transition-colors"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserForm;
