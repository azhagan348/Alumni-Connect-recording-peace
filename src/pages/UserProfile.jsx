import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import LiquidChrome from "./LiquidChrome";

// Custom SVG Icons (unchanged)
const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
  </svg>
);

const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
  </svg>
);

const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
  </svg>
);

const BriefcaseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
    <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
  </svg>
);

const BookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
    <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
  </svg>
);

const AwardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

const EditIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
);

const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
);

const LoaderIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 animate-spin" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
  </svg>
);

export default function UserProfile() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) fetchProfile();
  }, [user]);

  const fetchProfile = async () => {
    try {
      const docRef = doc(db, "users", user.uid);
      const snap = await getDoc(docRef);
      if (snap.exists()) {
        setFormData(snap.data());
      } else {
        setFormData({});
      }
    } catch (err) {
      console.error("Error fetching profile:", err);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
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
        <div className="relative z-10 min-h-screen flex items-center justify-center p-4 md:p-8">
          <div className="text-center p-8 bg-black/20 backdrop-blur-md rounded-2xl shadow-xl border border-black/20">
            <p className="text-lg text-white font-medium">Please log in to view profile.</p>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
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
        <div className="relative z-10 min-h-screen flex items-center justify-center p-4 md:p-8">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="mt-4 text-lg text-white font-medium">Loading profile...</p>
          </div>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const ref = doc(db, "users", user.uid);
      await updateDoc(ref, formData);
      setEditing(false);
      showNotification("Profile updated successfully!", "success");
    } catch (err) {
      console.error("Update failed:", err);
      showNotification("Failed to update profile. Please try again.", "error");
    } finally {
      setSaving(false);
    }
  };

  const showNotification = (message, type) => {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 flex items-center ${
      type === 'success' ? 'bg-green-500/80 backdrop-blur-md' : 'bg-red-500/80 backdrop-blur-md'
    } text-white font-medium`;
    notification.innerHTML = `
      <span>${message}</span>
      <button class="ml-4 text-white hover:text-gray-200">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
        </svg>
      </button>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  };

  const fields = [
    { key: "name", label: "Full Name", icon: <UserIcon /> },
    { key: "email", label: "Email", icon: <MailIcon /> },
    { key: "batch", label: "Batch", icon: <AwardIcon /> },
    { key: "college", label: "College", icon: <BookIcon /> },
    { key: "collegeName", label: "College Name", icon: <BookIcon /> },
    { key: "company", label: "Company", icon: <BriefcaseIcon /> },
    { key: "dob", label: "Date of Birth", icon: <CalendarIcon /> },
    { key: "gradYear", label: "Graduation Year", icon: <CalendarIcon /> },
    { key: "location", label: "Location", icon: <MapPinIcon /> },
    { key: "profession", label: "Profession", icon: <BriefcaseIcon /> },
    { key: "registrationNo", label: "Registration Number", icon: <AwardIcon /> },
    { key: "role", label: "Role", icon: <BriefcaseIcon /> },
    { key: "yearToGraduate", label: "Year to Graduate", icon: <CalendarIcon /> },
  ];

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
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-4xl"
        >
          <div className="bg-black/20 backdrop-blur-md shadow-xl rounded-3xl overflow-hidden border border-black/20">
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 md:p-8">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="flex items-center mb-4 md:mb-0">
                  <div className="w-16 h-16 rounded-full bg-black/20 flex items-center justify-center border-2 border-black/30">
                    <span className="text-2xl font-bold text-white">
                      {formData.name ? formData.name.charAt(0).toUpperCase() : "U"}
                    </span>
                  </div>
                  <div className="ml-4">
                    <h1 className="text-2xl md:text-3xl font-bold text-white">User Profile</h1>
                    <p className="text-indigo-100">Manage your personal information</p>
                  </div>
                </div>
                
                <div className="flex space-x-3">
                  {editing ? (
                    <>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleSave}
                        disabled={saving}
                        className="flex items-center px-5 py-2.5 bg-green-500/80 text-white rounded-xl font-medium hover:bg-green-600/80 transition-colors disabled:opacity-70 backdrop-blur-sm"
                      >
                        {saving ? (
                          <>
                            <LoaderIcon />
                            <span className="ml-2">Saving...</span>
                          </>
                        ) : (
                          <>
                            <CheckIcon />
                            <span className="ml-2">Save</span>
                          </>
                        )}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setEditing(false)}
                        className="flex items-center px-5 py-2.5 bg-gray-500/80 text-white rounded-xl font-medium hover:bg-gray-600/80 transition-colors backdrop-blur-sm"
                      >
                        <XIcon />
                        <span className="ml-2">Cancel</span>
                      </motion.button>
                    </>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setEditing(true)}
                      className="flex items-center px-5 py-2.5 bg-black/20 text-white rounded-xl font-medium hover:bg-black/30 transition-colors backdrop-blur-sm"
                    >
                      <EditIcon />
                      <span className="ml-2">Edit Profile</span>
                    </motion.button>
                  )}
                </div>
              </div>
            </div>
            
            {/* Profile Content */}
            <div className="p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {fields.map(({ key, label, icon }) => (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * fields.findIndex(f => f.key === key) }}
                    className="bg-black/10 backdrop-blur-md rounded-xl p-5 border border-black/20"
                  >
                    <div className="flex items-center mb-2">
                      <div className="mr-3">{icon}</div>
                      <label className="text-gray-200 font-medium">{label}</label>
                    </div>
                    {editing ? (
                      <input
                        type={key === "dob" ? "date" : "text"}
                        name={key}
                        value={formData[key] || ""}
                        onChange={handleChange}
                        className="w-full bg-black/20 border border-black/30 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent backdrop-blur-sm"
                        disabled={key === "email" || key === "id"}
                      />
                    ) : (
                      <p className="text-white bg-black/10 px-4 py-2.5 rounded-lg min-h-[42px] flex items-center backdrop-blur-sm">
                        {formData[key] || <span className="text-gray-400">Not set</span>}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
              
              {/* Stats Section */}
              <div className="mt-8 pt-6 border-t border-black/20">
                <h2 className="text-xl font-bold text-white mb-4">Profile Completion</h2>
                <div className="w-full bg-gray-200/20 rounded-full h-3 mb-2">
                  <div 
                    className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full" 
                    style={{ width: `${Math.min(100, (Object.values(formData).filter(v => v).length / fields.length) * 100)}%` }}
                  ></div>
                </div>
                <p className="text-gray-200 text-sm">
                  {Math.round((Object.values(formData).filter(v => v).length / fields.length) * 100)}% complete
                </p>
              </div>
            </div>
          </div>
          
          {/* Footer */}
          <div className="mt-6 text-center text-gray-200 text-sm">
            <p>© 2023 AlumniConnect. All rights reserved.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}