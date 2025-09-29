import React, { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  setDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
} from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import LiquidChrome from "./LiquidChrome";

export default function Fundraising() {
  const { role, user } = useAuth();
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState(null);
  const [form, setForm] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCampaigns();
  }, []);

  async function fetchCampaigns() {
    setLoading(true);
    try {
      const q = query(collection(db, "fundraising"));
      const snap = await getDocs(q);
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setCampaigns(list);
    } catch (err) {
      console.error("Error fetching campaigns:", err);
      setError("Failed to fetch campaigns.");
    } finally {
      setLoading(false);
    }
  }

  function handleFormChange(e) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  async function handleSaveCampaign(e) {
    e.preventDefault();
    setError("");

    if (!user || role !== "admin") {
      setError("Only admins can manage campaigns.");
      return;
    }

    if (!form.title || !form.goal || !form.deadline) {
      setError("Title, Goal, and Deadline are required.");
      return;
    }

    try {
      if (editingCampaign) {
        await updateDoc(doc(db, "fundraising", editingCampaign.id), form);
      } else {
        const id = Date.now().toString();
        await setDoc(doc(db, "fundraising", id), {
          ...form,
          createdAt: new Date().toISOString(),
          createdBy: user.uid,
        });
      }

      await fetchCampaigns();
      setShowModal(false);
      setForm({});
      setEditingCampaign(null);
    } catch (err) {
      console.error(err);
      setError("Failed to save campaign.");
    }
  }

  async function handleDeleteCampaign(id) {
    if (!window.confirm("Are you sure you want to delete this campaign?")) return;
    try {
      await deleteDoc(doc(db, "fundraising", id));
      await fetchCampaigns();
    } catch (err) {
      console.error(err);
      setError("Failed to delete campaign.");
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-transparent">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full"
        />
        <p className="ml-4 text-white">Loading campaigns...</p>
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
      <div className="relative z-10 min-h-screen bg-transparent">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-100/20 backdrop-blur-md border border-red-400/50 text-red-200 px-4 py-3 rounded-lg mb-6"
            >
              <strong>Error: </strong>{error}
              <button
                onClick={fetchCampaigns}
                className="ml-4 bg-red-600/80 text-white px-3 py-1 rounded text-sm hover:bg-red-700/80 transition-colors"
              >
                Retry
              </button>
            </motion.div>
          )}

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-5xl font-bold mb-4 drop-shadow-2xl">
              <span className="bg-gradient-to-br from-red-500 to-blue-500 bg-clip-text text-transparent animate-gradient-x">
                Fundraising Campaigns
              </span>
            </h1>
            <p className="text-gray-200 text-lg max-w-2xl mx-auto backdrop-blur-sm bg-black/10 rounded-xl p-4">
              Support our community by contributing to active fundraising campaigns.
            </p>
          </motion.div>

          {role === "admin" && (
            <motion.button
              className="bg-green-600/80 text-white px-4 py-2 rounded-lg mb-6 hover:bg-green-700/80 transition-colors backdrop-blur-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setEditingCampaign(null);
                setForm({});
                setShowModal(true);
              }}
            >
              + Add Campaign
            </motion.button>
          )}

          <motion.div
            className="bg-black/20 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden border border-black/20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <table className="min-w-full">
              <thead className="bg-black/30 backdrop-blur-md">
                <tr>
                  <th className="p-4 text-left text-white font-semibold">Title</th>
                  <th className="p-4 text-left text-white font-semibold">Purpose</th>
                  <th className="p-4 text-left text-white font-semibold">Goal</th>
                  <th className="p-4 text-left text-white font-semibold">Raised</th>
                  <th className="p-4 text-left text-white font-semibold">Deadline</th>
                  <th className="p-4 text-left text-white font-semibold">Created At</th>
                  <th className="p-4 text-left text-white font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {campaigns.map((c) => (
                    <motion.tr
                      key={c.id}
                      className="border-b border-black/10 hover:bg-black/10 transition-colors"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.4 }}
                    >
                      <td className="p-4 text-white">{c.title}</td>
                      <td className="p-4 text-gray-200">{c.purpose}</td>
                      <td className="p-4 text-gray-200">{c.goal}</td>
                      <td className="p-4 text-gray-200">{c.raised || 0}</td>
                      <td className="p-4 text-gray-200">{c.deadline}</td>
                      <td className="p-4 text-gray-200">
                        {new Date(c.createdAt).toLocaleDateString()}
                      </td>
                      <td className="p-4 flex gap-2">
                        {role === "admin" && (
                          <>
                            <motion.button
                              className="bg-yellow-500/80 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600/80 backdrop-blur-sm"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => {
                                setEditingCampaign(c);
                                setForm(c);
                                setShowModal(true);
                              }}
                            >
                              Edit
                            </motion.button>
                            <motion.button
                              className="bg-red-600/80 text-white px-3 py-1 rounded text-sm hover:bg-red-700/80 backdrop-blur-sm"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleDeleteCampaign(c.id)}
                            >
                              Delete
                            </motion.button>
                          </>
                        )}
                        <motion.button
                          className="bg-blue-600/80 text-white px-3 py-1 rounded text-sm hover:bg-blue-700/80 backdrop-blur-sm"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() =>
                            (window.location.href = `/payments?campaignId=${c.id}`)
                          }
                        >
                          Donate
                        </motion.button>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </motion.div>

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
                  className="bg-black/20 backdrop-blur-lg rounded-2xl shadow-2xl w-full max-w-md border border-black/30"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="p-6">
                    <h2 className="text-xl font-bold mb-4 text-white">
                      {editingCampaign ? "Edit Campaign" : "Add Campaign"}
                    </h2>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-1 text-gray-200">Title *</label>
                        <input
                          name="title"
                          value={form.title || ""}
                          placeholder="Enter title"
                          onChange={handleFormChange}
                          className="w-full p-3 border border-black/30 rounded-lg bg-black/20 backdrop-blur-sm text-white placeholder-gray-300"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1 text-gray-200">Purpose</label>
                        <input
                          name="purpose"
                          value={form.purpose || ""}
                          placeholder="Enter purpose"
                          onChange={handleFormChange}
                          className="w-full p-3 border border-black/30 rounded-lg bg-black/20 backdrop-blur-sm text-white placeholder-gray-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1 text-gray-200">Goal *</label>
                        <input
                          name="goal"
                          value={form.goal || ""}
                          placeholder="Enter goal amount"
                          onChange={handleFormChange}
                          className="w-full p-3 border border-black/30 rounded-lg bg-black/20 backdrop-blur-sm text-white placeholder-gray-300"
                          type="number"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1 text-gray-200">Raised</label>
                        <input
                          name="raised"
                          value={form.raised || ""}
                          placeholder="Enter raised amount"
                          onChange={handleFormChange}
                          className="w-full p-3 border border-black/30 rounded-lg bg-black/20 backdrop-blur-sm text-white placeholder-gray-300"
                          type="number"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1 text-gray-200">Deadline *</label>
                        <input
                          type="date"
                          name="deadline"
                          value={form.deadline || ""}
                          onChange={handleFormChange}
                          className="w-full p-3 border border-black/30 rounded-lg bg-black/20 backdrop-blur-sm text-white"
                          required
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="mt-4 p-3 bg-red-500/20 text-red-200 rounded backdrop-blur-sm">
                        {error}
                      </div>
                    )}

                    <div className="flex gap-3 mt-6">
                      <motion.button
                        className="flex-1 py-2 border border-black/30 text-white rounded-lg hover:bg-black/10 transition-colors backdrop-blur-sm"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowModal(false)}
                      >
                        Cancel
                      </motion.button>
                      <motion.button
                        className="flex-1 py-2 bg-blue-600/80 text-white rounded-lg hover:bg-blue-700/80 transition-colors backdrop-blur-sm"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleSaveCampaign}
                      >
                        Save
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}