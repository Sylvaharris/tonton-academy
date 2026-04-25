"use client";

import React, { useState } from "react";
import InputField from "./InputField";
import SelectField from "./SelectField";
import UserCard from "./UserCard";
import SuccessAlert from "./SuccessAlert";
import { FaPaperPlane, FaEye, FaEyeSlash } from "react-icons/fa";

const RegisterForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
    password: "",
    confirmPassword: "",
  });

  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.course ||
      !form.password ||
      !form.confirmPassword
    ) {
      setError("All fields are required.");
      setSuccess(false);
      return;
    }

    if (!form.email.includes("@")) {
      setError("Please enter a valid email.");
      setSuccess(false);
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      setSuccess(false);
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      setSuccess(false);
      return;
    }

    setUsers([...users, form]);

    setForm({
      name: "",
      email: "",
      course: "",
      password: "",
      confirmPassword: "",
    });

    setError("");
    setSuccess(true);
  };

  return (
    <section className="px-4 sm:px-6 md:px-10 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* FORM */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-8 shadow-xl">
          <h2 className="text-2xl font-bold mb-6">Register Here</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <InputField
              label="Full Name"
              type="text"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
            />

            <InputField
              label="Email Address"
              type="email"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
            />

            <SelectField
              value={form.course}
              onChange={(e) => handleChange("course", e.target.value)}
            />

            {/* PASSWORD */}
            <div className="flex flex-col gap-2">
              <label className="text-sm text-slate-300">Password</label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => handleChange("password", e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 pr-12 outline-none focus:border-sky-400"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="flex flex-col gap-2">
              <label className="text-sm text-slate-300">Confirm Password</label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={form.confirmPassword}
                  onChange={(e) =>
                    handleChange("confirmPassword", e.target.value)
                  }
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 pr-12 outline-none focus:border-sky-400"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-red-400 text-sm font-medium">{error}</p>
            )}

            {success && <SuccessAlert />}

            <button className="w-full bg-sky-500 hover:bg-sky-600 transition rounded-xl py-3 font-bold flex items-center justify-center gap-2">
              <FaPaperPlane />
              Submit Registration
            </button>
          </form>
        </div>

        {/* USERS */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Submitted Students</h2>

          <div className="space-y-4">
            {users.length === 0 ? (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-400">
                No submissions yet.
              </div>
            ) : (
              users.map((user, index) => <UserCard key={index} user={user} />)
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegisterForm;
