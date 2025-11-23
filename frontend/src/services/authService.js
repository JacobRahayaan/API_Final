import axios from "axios";

const API_URL = "http://localhost:5000/api/auth/";

// Register function
const register = async (name, email, password) => {
  const res = await axios.post(API_URL + "register", {
    name,
    email,
    password,
  });

  // Simpan token ke localStorage jika ada
  if (res.data.token) {
    localStorage.setItem("token", res.data.token);
  }

  return res.data;
};

// Login function  
const login = async (email, password) => {
  const res = await axios.post(API_URL + "login", {
    email,
    password,
  });

  if (res.data.token) {
    localStorage.setItem("token", res.data.token);
  }

  return res.data;
};

const authService = {
  register,
  login,
};

export default authService;