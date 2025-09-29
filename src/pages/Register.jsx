import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import LiquidChrome from "./LiquidChrome";

export default function Register() {
  const [role, setRole] = useState("");
  const [formData, setFormData] = useState({});
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { email, password, ...extra } = formData;
      if (role !== "alumni") {
        extra.company = "-";
        extra.batch = "-";
      }
      if (role !== "student") {
        extra.location = "-";
        extra.profession = "Student";
      }
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      await setDoc(doc(db, "users", user.uid), {
        role,
        email,
        ...extra,
      });
      navigate("/directory");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen relative bg-transparent">
      {/* LiquidChrome Background */}
      <div className="fixed inset-0 z-0">
        <LiquidChrome
          baseColor={[0.05, 0.05, 0.1]}
          speed={0.3}
          amplitude={0.5}
          frequencyX={2.5}
          frequencyY={2.5}
          interactive={true}
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen">
        <AnimatePresence mode="wait">
          {!role ? (
            // Role Selection Screen
            <motion.div
              key="role-selection"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.5 }}
              className="bg-black/20 backdrop-blur-md rounded-2xl shadow-2xl p-10 text-center border border-black/20"
            >
              <h1 className="text-3xl font-bold text-white mb-8 drop-shadow-md">
                Register As
              </h1>
              <div className="space-y-4 w-64">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setRole("admin")}
                  className="w-full py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold rounded-lg shadow hover:from-red-600 hover:to-pink-600 transition backdrop-blur-sm"
                >
                  College Admin
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setRole("alumni")}
                  className="w-full py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold rounded-lg shadow hover:from-red-600 hover:to-pink-600 transition backdrop-blur-sm"
                >
                  Recruiters
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setRole("student")}
                  className="w-full py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white font-semibold rounded-lg shadow hover:from-green-600 hover:to-teal-600 transition backdrop-blur-sm"
                >
                  Student
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setRole("alumni")}
                  className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg shadow hover:from-blue-600 hover:to-purple-600 transition backdrop-blur-sm"
                >
                  Alumni
                </motion.button>
                <a className="block mt-6 text-sm text-blue-300 hover:text-blue-100 transition" href="/">
                  Back to Home
                </a>
              </div>
            </motion.div>
          ) : (
            // Registration Form Screen
            <motion.div
              key="form-screen"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-lg bg-black/20 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-black/20"
            >
              <h1 className="text-2xl font-bold text-white mb-6 text-center drop-shadow-md">
                {role.charAt(0).toUpperCase() + role.slice(1)} Registration
              </h1>
              <form onSubmit={handleRegister} className="space-y-4">
                {/* Common fields */}
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-200">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    onChange={handleChange}
                    required
                    className="w-full p-3 rounded-lg border border-black/30 bg-black/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-200">Date of Birth *</label>
                  <input
                    type="date"
                    name="dob"
                    placeholder="Date of Birth"
                    onChange={handleChange}
                    required
                    className="w-full p-3 rounded-lg border border-black/30 bg-black/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-200">Email *</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                    required
                    className="w-full p-3 rounded-lg border border-black/30 bg-black/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-200">Password *</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    required
                    className="w-full p-3 rounded-lg border border-black/30 bg-black/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                  />
                </div>
                {/* Alumni-only fields */}
                {role === "alumni" && (
                  <>
                    <div>
                      <label className="block text-sm font-medium mb-1 text-gray-200">Graduation Year *</label>
                      <input
                        type="text"
                        name="graduateYear"
                        placeholder="Graduation Year"
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-lg border border-black/30 bg-black/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1 text-gray-200">College Name *</label>
                      <input
                        type="text"
                        name="collegeName"
                        placeholder="College Name"
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-lg border border-black/30 bg-black/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1 text-gray-200">Batch *</label>
                      <input
                        type="text"
                        name="batch"
                        placeholder="Batch (e.g. CSE-2018)"
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-lg border border-black/30 bg-black/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1 text-gray-200">Profession *</label>
                      <input
                        type="text"
                        name="profession"
                        placeholder="Profession"
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-lg border border-black/30 bg-black/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1 text-gray-200">Company *</label>
                      <input
                        type="text"
                        name="company"
                        placeholder="Company"
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-lg border border-black/30 bg-black/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1 text-gray-200">Location *</label>
                      <input
                        type="text"
                        name="location"
                        placeholder="Location"
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-lg border border-black/30 bg-black/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                      />
                    </div>
                  </>
                )}
                {/* Admin-only field */}
                {role === "admin" && (
                  <>
                    <div>
                      <label className="block text-sm font-medium mb-1 text-gray-200">Employee ID *</label>
                      <input
                        type="text"
                        name="employeeId"
                        placeholder="Employee ID"
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-lg border border-black/30 bg-black/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1 text-gray-200">Profession *</label>
                      <input
                        type="text"
                        name="profession"
                        placeholder="Profession"
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-lg border border-black/30 bg-black/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                      />
                    </div>
                  </>
                )}
                {/* Student-only fields */}
                {role === "student" && (
                  <>
                    <div>
                      <label className="block text-sm font-medium mb-1 text-gray-200">Registration No *</label>
                      <input
                        type="text"
                        name="registrationNo"
                        placeholder="Registration No"
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-lg border border-black/30 bg-black/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1 text-gray-200">Batch *</label>
                      <input
                        type="text"
                        name="batch"
                        placeholder="Batch (e.g. CSE-2022)"
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-lg border border-black/30 bg-black/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1 text-gray-200">Year to Graduate *</label>
                      <input
                        type="text"
                        name="yearToGraduate"
                        placeholder="Year to Graduate"
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-lg border border-black/30 bg-black/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1 text-gray-200">Profession *</label>
                      <input
                        type="text"
                        name="profession"
                        value="Student"
                        readOnly
                        placeholder="Profession"
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-lg border border-black/30 bg-gray-500/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1 text-gray-200">College Name *</label>
                      <input
                        type="text"
                        name="collegeName"
                        placeholder="College Name"
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-lg border border-black/30 bg-black/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1 text-gray-200">Location *</label>
                      <input
                        type="text"
                        name="location"
                        placeholder="Location"
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-lg border border-black/30 bg-black/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                      />
                    </div>
                  </>
                )}
                {error && <p className="text-red-400 text-sm bg-red-500/20 backdrop-blur-sm p-3 rounded-lg">{error}</p>}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow hover:from-blue-700 hover:to-purple-700 transition backdrop-blur-sm"
                >
                  Register
                </motion.button>
              </form>
              <button
                className="mt-6 text-sm text-blue-300 hover:text-blue-100 transition"
                onClick={() => setRole("")}
              >
                ← Back to Role Selection
              </button>
              <a className="block mt-6 text-sm text-blue-300 hover:text-blue-100 transition" href="/">
                  ←Back to login
                </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}