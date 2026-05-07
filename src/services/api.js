import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getUsers = () => API.get("/users");
export const getUser = (id) => API.get(`/users/${id}`);
export const addUser = (data) => API.post("/users", data, {
  headers: { "Content-Type": "multipart/form-data" }
});
export const updateUser = (id, data) => API.put(`/users/${id}`, data, {
  headers: { "Content-Type": "multipart/form-data" }
});
export const deleteUser = (id) => API.delete(`/users/${id}`);
