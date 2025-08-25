// src/components/Login.js
import React, { useState } from "react";
import InputField from "./InputField";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {
    let error = "";
    switch (name) {
      case "username":
        if (!value) error = "Username is required";
        else if (
          !/^[a-zA-Z0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]+$/.test(value)
        )
          error = "Invalid username format";
        break;
      case "password":
        if (!value) error = "Password is required";
        else if (
          !/^[a-zA-Z0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]+$/.test(value)
        )
          error = "Invalid password format";
        else if (value === formData.username)
          error = "Password cannot be same as username";
        break;
      default:
        break;
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: validateField(name, value) });
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setErrors({ ...errors, [name]: validateField(name, value) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const err = validateField(key, formData[key]);
      if (err) newErrors[key] = err;
    });
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Login Successful ✅");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-teal-100">
      <div className="w-full max-w-lg bg-white shadow-lg rounded-md overflow-hidden">
        <div className="bg-teal-700 text-center py-6">
          <h2 className="text-2xl font-mono text-white">Login</h2>
          <p className="text-teal-100 text-sm mt-1">Sign in to continue</p>
        </div>
        <div className="p-8">
          <form onSubmit={handleSubmit}>
            <InputField
              label="USERNAME"
              name="username"
              value={formData.username}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.username}
              placeholder="Enter your username"
            />
            <InputField
              label="PASSWORD"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.password}
              placeholder="Enter your password"
            />
            <button
              type="submit"
              className="w-full py-2 mt-4 rounded-md bg-teal-700 text-white font-medium hover:bg-teal-800 transition"
            >
              LOGIN
            </button>
          </form>
          <div className="text-center mt-4">
            <span className="text-gray-600">Don’t have an account? </span>
            <button
              className="text-teal-700 font-medium hover:underline"
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
