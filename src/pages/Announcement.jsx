import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  query,
  orderBy,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import LiquidChrome from "./LiquidChrome";

export default function Announcements() {
  const { user, role, loading } = useAuth();
  const [messages, setMessages] = useState([]);
  const [form, setForm] = useState({ subject: "", body: "", targetRole: "all" });
  const [showModal, setShowModal] = useState(false);
  const [editingMessage, setEditingMessage] = useState(null);
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState("");

  // Fetch announcements
  const fetchMessages = async () => {
    try {
      const q = query(collection(db, "notifications"), orderBy("createdAt", "desc"));
      const snap = await getDocs(q);
      setMessages(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch (err) {
      console.error("Error fetching announcements:", err);
      setError("Failed to fetch announcements.");
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleFormChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.subject.trim() || !form.body.trim()) {
      setError("Subject and Body are required.");
      return;
    }
    if (!user || role !== "admin") {
      setError("Only admins can perform this action.");
      return;
    }
    setPosting(true);
    try {
      if (editingMessage) {
        await updateDoc(doc(db, "notifications", editingMessage.id), {
          ...form,
          updatedAt: serverTimestamp(),
        });
      } else {
        await addDoc(collection(db, "notifications"), {
          ...form,
          createdAt: serverTimestamp(),
        });
      }
      setForm({ subject: "", body: "", targetRole: "all" });
      setEditingMessage(null);
      setShowModal(false);
      fetchMessages();
    } catch (err) {
      console.error("Error saving announcement:", err);
      setError("Failed to save announcement.");
    }
    setPosting(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this announcement?")) return;
    try {
      await deleteDoc(doc(db, "notifications", id));
      fetchMessages();
    } catch (err) {
      console.error("Error deleting announcement:", err);
      setError("Failed to delete announcement.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-transparent">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full"
        />
        <p className="ml-4 text-white drop-shadow-md">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-transparent">
        <p className="text-center text-gray-200 text-lg drop-shadow-md">Login to view announcements.</p>
      </div>
    );
  }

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
      <motion.section
        className="relative z-10 grid gap-6 p-6 max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="bg-gradient-to-br from-red-500 to-blue-500 bg-clip-text text-transparent animate-gradient-xl font-extrabold text-4xl md:text-5xl drop-shadow-2xl">
          Announcements
        </h2>
        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-500/20 backdrop-blur-md border border-red-400/50 text-red-200 px-4 py-3 rounded-lg"
          >
            {error}
          </motion.div>
        )}
        {/* Admin Add Button */}
        {role === "admin" && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white/10 text-white px-4 py-2 rounded-lg shadow hover:from-blue-700 hover:to-purple-700 transition backdrop-blur-sm transparent border border-white/20 self-start"
            
            onClick={() => {
              setForm({ subject: "", body: "", targetRole: "all" });
              setEditingMessage(null);
              setShowModal(true);
            }}
          >
            + Add Announcement
          </motion.button>
        )}
        {/* Announcement List */}
        {messages.length === 0 ? (
          <p className="text-gray-200 text-lg drop-shadow-md">No announcements yet.</p>
        ) : (
          <motion.div layout className="grid gap-3">
            {messages.map((m) => (
              <motion.div
                key={m.id}
                className="p-4 rounded-2xl bg-black/20 backdrop-blur-md shadow-lg border border-black/20 hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="font-bold text-white text-lg">{m.subject}</h3>
                <p className="text-gray-200">{m.body}</p>
                <p className="text-xs text-gray-300 mt-2">
                  Target Role: {m.targetRole.charAt(0).toUpperCase() + m.targetRole.slice(1)} •{" "}
                  {m.createdAt?.toDate
                    ? m.createdAt.toDate().toLocaleString()
                    : "Just now"}
                </p>
                {/* Admin Edit/Delete */}
                {role === "admin" && (
                  <div className="flex gap-2 mt-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-yellow-500/80 text-white px-3 py-1 rounded-lg hover:bg-yellow-600/80 transition backdrop-blur-sm"
                      onClick={() => {
                        setEditingMessage(m);
                        setForm({
                          subject: m.subject,
                          body: m.body,
                          targetRole: m.targetRole,
                        });
                        setShowModal(true);
                      }}
                    >
                      Edit
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-red-600/80 text-white px-3 py-1 rounded-lg hover:bg-red-600/80 transition backdrop-blur-sm"
                      onClick={() => handleDelete(m.id)}
                    >
                      Delete
                    </motion.button>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
        {/* Add/Edit Modal */}
        <AnimatePresence>
          {showModal && (
            <motion.div
              className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50 p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-black/20 backdrop-blur-md p-6 rounded-2xl w-full max-w-md border border-black/30 shadow-2xl"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-lg font-bold mb-3 text-white drop-shadow-md">
                  {editingMessage ? "Edit Announcement" : "Add Announcement"}
                </h2>
                {error && <p className="text-red-400 mb-2 bg-red-500/20 backdrop-blur-sm p-2 rounded-lg">{error}</p>}
                <form onSubmit={handleSave} className="grid gap-3">
                  <div>
                    <label className="block text-sm font-medium mb-1 text-gray-200">Subject *</label>
                    <input
                      name="subject"
                      value={form.subject}
                      placeholder="Subject"
                      onChange={handleFormChange}
                      className="w-full p-3 border border-black/30 rounded-lg bg-black/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 text-gray-200">Body *</label>
                    <textarea
                      name="body"
                      value={form.body}
                      placeholder="Body"
                      onChange={handleFormChange}
                      className="w-full p-3 border border-black/30 rounded-lg bg-black/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                      rows="5"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 text-gray-200">Target Role *</label>
                    <select
                      name="targetRole"
                      value={form.targetRole}
                      onChange={handleFormChange}
                      className="w-full p-3 border border-black/30 rounded-lg bg-black/20 backdrop-blur-sm text-white focus:ring-2 focus:ring-blue-400 outline-none"
                    >
                      <option value="all" className="bg-gray-800">All</option>
                      <option value="admin" className="bg-gray-800">Admin</option>
                      <option value="student" className="bg-gray-800">Student</option>
                      <option value="alumni" className="bg-gray-800">Alumni</option>
                    </select>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <motion.button
                      type="submit"
                      className="flex-1 py-2 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg hover:from-green-700 hover:to-teal-700 transition backdrop-blur-sm"
                      disabled={posting}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {posting ? "Saving..." : "Save"}
                    </motion.button>
                    <motion.button
                      type="button"
                      className="flex-1 py-2 border border-black/30 text-white rounded-lg hover:bg-black/10 transition backdrop-blur-sm"
                      onClick={() => {
                        setShowModal(false);
                        setEditingMessage(null);
                        setError("");
                      }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Cancel
                    </motion.button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>
    </div>
  );
}