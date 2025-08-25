import React, { useState } from "react";
import InputField from "./InputField";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    countryCode: "+91",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {
    let error = "";
    switch (name) {
      case "name":
        if (!value) error = "Name is required";
        else if (!/^[A-Za-z\s]+$/.test(value))
          error = "Name must contain alphabets only";
        break;
      case "username":
        if (!value) error = "Username is required";
        else if (
          !/^[a-zA-Z0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]+$/.test(value)
        )
          error =
            "Username can only contain alphanumeric and special characters";
        break;
      case "email":
        if (!value) error = "Email is required";
        else if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(value))
          error = "Only valid Gmail addresses are allowed";
        break;
      case "phone":
        if (!value) error = "Phone number is required";
        else if (!/^\d{10}$/.test(value))
          error = "Phone must be exactly 10 digits";
        break;
      case "password":
        if (!value) error = "Password is required";
        else if (
          !/^[a-zA-Z0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]+$/.test(value)
        )
          error = "Password can only contain alphanumeric and special characters";
        else if (value === formData.username)
          error = "Password cannot be same as username";
        break;
      case "confirmPassword":
        if (!value) error = "Confirm password is required";
        else if (value !== formData.password) error = "Passwords do not match";
        break;
      default:
        break;
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (errors[name]) {
      setErrors({ ...errors, [name]: validateField(name, value) });
    }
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
      alert("✅ Sign Up Successful!");
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-teal-100">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-md overflow-hidden">
        {/* Header */}
        <div className="bg-teal-700 text-center py-6">
          <h2 className="text-lg font-mono text-white">Create new Account</h2>
        </div>

        {/* Form */}
        <div className="p-8">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Name & Username */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                label="NAME"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.name}
                placeholder="Enter your name"
              />
              <InputField
                label="USERNAME"
                name="username"
                value={formData.username}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.username}
                placeholder="Choose a username"
              />
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                label="EMAIL"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.email}
                placeholder="example@gmail.com"
              />

              {/* Phone with Country Code */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">
                  PHONE
                </label>
                <div className="flex gap-2">
                  <select
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange}
                    className="border-b-2 border-gray-300 focus:border-teal-600 outline-none bg-transparent py-2 px-1"
                  >
                    <option value="+91">+91 (India)</option>
                    <option value="+1">+1 (USA)</option>
                    <option value="+44">+44 (UK)</option>
                    <option value="+61">+61 (Australia)</option>
                  </select>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="1234567890"
                    className={`flex-1 border-b-2 bg-transparent py-2 px-1 text-gray-700 focus:outline-none ${
                      errors.phone
                        ? "border-red-500"
                        : "border-gray-300 focus:border-teal-600"
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                )}
              </div>
            </div>

            {/* Passwords */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                label="NEW PASSWORD"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.password}
                placeholder="Create a password"
              />
              <InputField
                label="CONFIRM NEW PASSWORD"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.confirmPassword}
                placeholder="Confirm password"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-2 rounded-md bg-teal-700 text-white font-medium hover:bg-teal-800 transition"
            >
              SIGN UP
            </button>

            {/* Switch to Login */}
            <div className="text-center mt-4">
              <span className="text-gray-600">Already have an account? </span>
              <button
                type="button"
                className="text-teal-700 font-medium hover:underline"
                onClick={() => navigate("/")}
              >
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
