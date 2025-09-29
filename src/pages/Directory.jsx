// Directory.jsx
import React, { useEffect, useState } from "react";
import { collection, getDocs, query, where, setDoc, doc, deleteDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, User, Mail, MapPin, Briefcase, GraduationCap } from "lucide-react";
import LiquidChrome from "./LiquidChrome";

export default function Directory() {
  const { role, user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("all");
  const [selectedProfession, setSelectedProfession] = useState("");
  const [selectedCollege, setSelectedCollege] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedCompany, setSelectedCompany] = useState("");
  const [sortBy, setSortBy] = useState({ field: "name", dir: "asc" });
  const [viewMode, setViewMode] = useState("grid"); // 'grid' or 'table'

  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [users, searchTerm, selectedRole, selectedProfession, selectedCollege, selectedLocation, selectedCompany, sortBy]);

  const fetchUsers = async () => {
    try {
      setError("");
      console.log("Fetching users...");
      
      const usersCollection = collection(db, "users");
      const querySnapshot = await getDocs(usersCollection);
      
      console.log("Total users in collection:", querySnapshot.size);
      
      if (querySnapshot.size === 0) {
        setError("No users found in the database");
        setUsers([]);
        return;
      }

      const allUsers = querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          name: data.displayName || data.name || "Unknown User",
          email: data.email || "No email",
          role: data.role || "alumni",
          profession: data.profession || data.position || data.job || "Not specified",
          college: data.college || data.collegeName || "Not specified",
          batch: data.batch || "-",
          gradYear: data.gradYear || data.graduateYear || data.yearToGraduate || "-",
          location: data.location || "Not specified",
          company: data.company || "Not specified",
        };
      });

      // Filter out current user
      const filteredUsers = allUsers.filter(u => u.uid !== currentUser?.uid && u.id !== currentUser?.uid);
      console.log("Filtered users (excluding current user):", filteredUsers);
      
      setUsers(filteredUsers);
      
    } catch (err) {
      console.error("Error fetching users:", err);
      setError(`Failed to fetch users: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const filterUsers = () => {
    let filtered = users.filter(user => {
      const searchLower = searchTerm.toLowerCase();
      return (
        user.name?.toLowerCase().includes(searchLower) ||
        user.email?.toLowerCase().includes(searchLower) ||
        user.profession?.toLowerCase().includes(searchLower) ||
        user.college?.toLowerCase().includes(searchLower) ||
        user.company?.toLowerCase().includes(searchLower) ||
        user.location?.toLowerCase().includes(searchLower)
      );
    });

    if (selectedRole !== "all") {
      filtered = filtered.filter(user => user.role === selectedRole);
    }
    if (selectedProfession) filtered = filtered.filter(user => user.profession === selectedProfession);
    if (selectedCollege) filtered = filtered.filter(user => user.college === selectedCollege);
    if (selectedLocation) filtered = filtered.filter(user => user.location === selectedLocation);
    if (selectedCompany) filtered = filtered.filter(user => user.company === selectedCompany);

    // Apply sorting
    if (sortBy.field) {
      filtered.sort((a, b) => {
        const aVal = a[sortBy.field]?.toString().toLowerCase() || "";
        const bVal = b[sortBy.field]?.toString().toLowerCase() || "";
        
        if (sortBy.dir === "asc") {
          return aVal.localeCompare(bVal);
        } else {
          return bVal.localeCompare(aVal);
        }
      });
    }

    setFilteredUsers(filtered);
  };

  const handleSort = (field) => {
    setSortBy(prev => ({
      field,
      dir: prev.field === field && prev.dir === "asc" ? "desc" : "asc"
    }));
  };

  const handleFormChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSaveUser = async (e) => {
    e.preventDefault();
    setError("");
    
    if (!currentUser || role !== "admin") {
      setError("Only admins can manage users.");
      return;
    }
    
    if (!form.name || !form.email || !form.role) {
      setError("Name, Email, and Role are required.");
      return;
    }

    try {
      if (editingUser) {
        await updateDoc(doc(db, "users", editingUser.id), {
          ...form,
          updatedAt: new Date().toISOString(),
        });
      } else {
        const id = Date.now().toString();
        await setDoc(doc(db, "users", id), {
          ...form,
          createdAt: new Date().toISOString(),
          uid: id,
        });
      }
      
      await fetchUsers();
      setShowModal(false);
      setForm({});
      setEditingUser(null);
    } catch (err) {
      console.error(err);
      setError("Failed to save user. Please try again.");
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    
    try {
      await deleteDoc(doc(db, "users", id));
      await fetchUsers();
    } catch (err) {
      console.error(err);
      alert("Failed to delete user. Please try again.");
    }
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedRole("all");
    setSelectedProfession("");
    setSelectedCollege("");
    setSelectedLocation("");
    setSelectedCompany("");
    setSortBy({ field: "name", dir: "asc" });
  };

  // Get unique values for filters
  const professions = [...new Set(users.map(u => u.profession).filter(Boolean))];
  const colleges = [...new Set(users.map(u => u.college).filter(Boolean))];
  const locations = [...new Set(users.map(u => u.location).filter(Boolean))];
  const companies = [...new Set(users.map(u => u.company).filter(Boolean))];

  const roleColors = {
    alumni: "bg-gradient-to-r from-purple-500 to-blue-500",
    student: "bg-gradient-to-r from-green-500 to-teal-500",
    admin: "bg-gradient-to-r from-red-500 to-pink-500"
  };

  const roleIcons = {
    alumni: <GraduationCap className="w-4 h-4" />,
    student: <User className="w-4 h-4" />,
    admin: <Briefcase className="w-4 h-4" />
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-transparent">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full"
        />
        <p className="ml-4 text-white">Loading users...</p>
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
                onClick={fetchUsers}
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
                Alumni Directory
              </span>
            </h1>
            <p className="text-gray-200 text-lg max-w-2xl mx-auto backdrop-blur-sm bg-black/10 rounded-xl p-4">
              Connect with fellow alumni and students. Find professionals in your field and expand your network.
            </p>
          </motion.div>

          {/* Enhanced Search and Filter Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-black/10 backdrop-blur-md rounded-2xl shadow-2xl p-6 mb-8 border border-black/20"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-300 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by name, email, company, or position..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-black/30 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 bg-black/20 backdrop-blur-sm text-white placeholder-gray-300"
                />
              </div>

              <div className="flex gap-4">
                <select
                  value={sortBy.field}
                  onChange={(e) => handleSort(e.target.value)}
                  className="flex-1 px-4 py-3 border border-black/30 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 bg-black/20 backdrop-blur-sm text-white"
                >
                  <option value="" className="bg-gray-800">Sort By</option>
                  <option value="name" className="bg-gray-800">Name</option>
                  <option value="email" className="bg-gray-800">Email</option>
                  <option value="role" className="bg-gray-800">Role</option>
                  <option value="profession" className="bg-gray-800">Profession</option>
                  <option value="college" className="bg-gray-800">College</option>
                  <option value="location" className="bg-gray-800">Location</option>
                  <option value="company" className="bg-gray-800">Company</option>
                </select>
                
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center px-4 bg-blue-600/80 text-white rounded-xl hover:bg-blue-700/80 transition-colors cursor-pointer backdrop-blur-sm">
                    {/* <Filter className="w-5 h-5" /> */}
                  </div>
                  {role === "admin" && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => { setEditingUser(null); setForm({}); setShowModal(true); }}
                      className="px-4 py-3 bg-green-600/80 text-white rounded-xl hover:bg-green-700/80 transition-colors flex items-center gap-2 backdrop-blur-sm"
                    >
                      <User className="w-4 h-4" />
                      Add Member
                    </motion.button>
                  )}
                </div>
              </div>
            </div>

            {/* Advanced Filters */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="px-3 py-2 border border-black/30 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent bg-black/20 backdrop-blur-sm text-white"
              >
                <option value="all" className="bg-gray-800">All Roles</option>
                <option value="alumni" className="bg-gray-800">Alumni</option>
                <option value="student" className="bg-gray-800">Students</option>
                <option value="admin" className="bg-gray-800">Admins</option>
              </select>

              <select
                value={selectedProfession}
                onChange={(e) => setSelectedProfession(e.target.value)}
                className="px-3 py-2 border border-black/30 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent bg-black/20 backdrop-blur-sm text-white"
              >
                <option value="" className="bg-gray-800">All Professions</option>
                {professions.map((prof, idx) => (
                  <option key={idx} value={prof} className="bg-gray-800">{prof}</option>
                ))}
              </select>

              <select
                value={selectedCollege}
                onChange={(e) => setSelectedCollege(e.target.value)}
                className="px-3 py-2 border border-black/30 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent bg-black/20 backdrop-blur-sm text-white"
              >
                <option value="" className="bg-gray-800">All Colleges</option>
                {colleges.map((college, idx) => (
                  <option key={idx} value={college} className="bg-gray-800">{college}</option>
                ))}
              </select>

              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="px-3 py-2 border border-black/30 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent bg-black/20 backdrop-blur-sm text-white"
              >
                <option value="" className="bg-gray-800">All Locations</option>
                {locations.map((location, idx) => (
                  <option key={idx} value={location} className="bg-gray-800">{location}</option>
                ))}
              </select>

              <select
                value={selectedCompany}
                onChange={(e) => setSelectedCompany(e.target.value)}
                className="px-3 py-2 border border-black/30 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent bg-black/20 backdrop-blur-sm text-white"
              >
                <option value="" className="bg-gray-800">All Companies</option>
                {companies.map((company, idx) => (
                  <option key={idx} value={company} className="bg-gray-800">{company}</option>
                ))}
              </select>
            </div>

            <div className="flex justify-between items-center mt-4">
              <button
                onClick={clearFilters}
                className="text-sm text-blue-300 hover:text-blue-100 flex items-center gap-1 transition-colors"
              >
                Clear all filters
              </button>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-black/10 backdrop-blur-sm rounded-lg p-1">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      viewMode === "grid" ? "bg-black/20 text-white shadow-md" : "text-gray-300 hover:text-white"
                    }`}
                  >
                    Grid
                  </button>
                  <button
                    onClick={() => setViewMode("table")}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      viewMode === "table" ? "bg-black/20 text-white shadow-md" : "text-gray-300 hover:text-white"
                    }`}
                  >
                    Table
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Results Count */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-6 bg-black/10 backdrop-blur-sm rounded-xl p-4 inline-block"
          >
            <p className="text-white text-lg font-medium drop-shadow-md">
              Showing {filteredUsers.length} of {users.length} members
              {users.length > 0 && ` (Database has ${users.length + 1} total including you)`}
            </p>
          </motion.div>

          {/* Content based on view mode */}
          {viewMode === "grid" ? (
            <GridView 
              users={filteredUsers} 
              role={role}
              roleColors={roleColors}
              roleIcons={roleIcons}
              onEdit={(user) => { setEditingUser(user); setForm(user); setShowModal(true); }}
              onDelete={handleDeleteUser}
            />
          ) : (
            <TableView 
              users={filteredUsers} 
              role={role}
              sortBy={sortBy}
              onSort={handleSort}
              onEdit={(user) => { setEditingUser(user); setForm(user); setShowModal(true); }}
              onDelete={handleDeleteUser}
              roleColors={roleColors}
            />
          )}

          {/* Empty State */}
          <AnimatePresence>
            {filteredUsers.length === 0 && !loading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center py-16 bg-black/10 backdrop-blur-sm rounded-2xl"
              >
                <User className="w-24 h-24 text-black/50 mx-auto mb-4 drop-shadow-lg" />
                <h3 className="text-2xl font-semibold text-white mb-2 drop-shadow-md">
                  {users.length === 0 ? 'No users in database' : 'No members found'}
                </h3>
                <p className="text-gray-200 text-lg drop-shadow-md">
                  {users.length === 0 
                    ? 'The users collection appears to be empty.' 
                    : 'Try adjusting your search or filter criteria'
                  }
                </p>
                <button 
                  onClick={fetchUsers}
                  className="mt-4 bg-blue-600/80 text-white px-6 py-2 rounded-lg hover:bg-blue-700/80 transition-colors backdrop-blur-sm"
                >
                  Refresh Data
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <UserModal
          editingUser={editingUser}
          form={form}
          error={error}
          onFormChange={handleFormChange}
          onSave={handleSaveUser}
          onClose={() => { setShowModal(false); setEditingUser(null); setForm({}); setError(""); }}
        />
      )}
    </div>
  );
}

// Grid View Component
function GridView({ users, role, roleColors, roleIcons, onEdit, onDelete }) {
  return (
    <motion.div
      layout
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-8"
    >
      <AnimatePresence>
        {users.map((user, index) => (
          <motion.div
            key={user.uid || user.id}
            layout
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.2 } }}
            className="bg-black/20 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-black/20"
          >
            <div className={`h-2 ${roleColors[user.role] || 'bg-gray-500'}`} />
            
            <div className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  {user.name?.charAt(0)?.toUpperCase() || user.email?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white drop-shadow-md">
                    {user.name || user.email?.split('@')[0] || 'User'}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium text-white shadow-lg ${roleColors[user.role] || 'bg-gray-500'}`}>
                      {roleIcons[user.role]}
                      {user.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'No Role'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-200">
                  <Mail className="w-4 h-4 flex-shrink-0 text-gray-300" />
                  <span className="text-sm truncate">{user.email || 'No email'}</span>
                </div>
                
                {user.company && (
                  <div className="flex items-center gap-3 text-gray-200">
                    <Briefcase className="w-4 h-4 flex-shrink-0 text-gray-300" />
                    <span className="text-sm">{user.company}</span>
                  </div>
                )}
                
                {user.profession && (
                  <div className="flex items-center gap-3 text-gray-200">
                    <User className="w-4 h-4 flex-shrink-0 text-gray-300" />
                    <span className="text-sm">{user.profession}</span>
                  </div>
                )}
                
                {user.location && (
                  <div className="flex items-center gap-3 text-gray-200">
                    <MapPin className="w-4 h-4 flex-shrink-0 text-gray-300" />
                    <span className="text-sm">{user.location}</span>
                  </div>
                )}
              </div>

              {role === "admin" && (
                <div className="flex gap-2 mt-6">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onEdit(user)}
                    className="flex-1 bg-yellow-500/80 text-white py-2 rounded-lg text-sm font-medium hover:bg-yellow-600/80 transition-colors duration-200 backdrop-blur-sm"
                  >
                    Edit
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onDelete(user.id)}
                    className="flex-1 bg-red-600/80 text-white py-2 rounded-lg text-sm font-medium hover:bg-red-700/80 transition-colors duration-200 backdrop-blur-sm"
                  >
                    Delete
                  </motion.button>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

// Table View Component
function TableView({ users, role, sortBy, onSort, onEdit, onDelete, roleColors }) {
  const SortIcon = ({ field }) => (
    <span className="ml-1">
      {sortBy.field === field ? (sortBy.dir === "asc" ? "↑" : "↓") : "↕"}
    </span>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-black/20 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden border border-black/20"
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-black/30 backdrop-blur-md">
            <tr>
              {["Name", "Email", "Role", "Profession", "College", "Location", "Company"].map((header) => (
                <th 
                  key={header}
                  className="p-4 text-left cursor-pointer hover:bg-black/40 transition-colors text-white font-semibold"
                  onClick={() => onSort(header.toLowerCase())}
                >
                  <div className="flex items-center gap-1">
                    {header}
                    <SortIcon field={header.toLowerCase()} />
                  </div>
                </th>
              ))}
              {role === "admin" && <th className="p-4 text-left text-white font-semibold">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <motion.tr
                key={user.uid || user.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-black/10 hover:bg-black/10 transition-colors"
              >
                <td className="p-4 text-white">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold shadow-md">
                      {user.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                    <span className="font-medium">{user.name}</span>
                  </div>
                </td>
                <td className="p-4 text-gray-200">{user.email}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium text-white shadow-md ${roleColors[user.role] || 'bg-gray-500'}`}>
                    {user.role}
                  </span>
                </td>
                <td className="p-4 text-gray-200">{user.profession || "-"}</td>
                <td className="p-4 text-gray-200">{user.college || "-"}</td>
                <td className="p-4 text-gray-200">{user.location || "-"}</td>
                <td className="p-4 text-gray-200">{user.company || "-"}</td>
                {role === "admin" && (
                  <td className="p-4">
                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onEdit(user)}
                        className="bg-yellow-500/80 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600/80 backdrop-blur-sm"
                      >
                        Edit
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onDelete(user.id)}
                        className="bg-red-600/80 text-white px-3 py-1 rounded text-sm hover:bg-red-700/80 backdrop-blur-sm"
                      >
                        Delete
                      </motion.button>
                    </div>
                  </td>
                )}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

// Modal Component
function UserModal({ editingUser, form, error, onFormChange, onSave, onClose }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-black/20 backdrop-blur-lg rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-hidden border border-black/30"
      >
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          <h2 className="text-xl font-bold mb-4 text-white">{editingUser ? "Edit User" : "Add User"}</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-200">Name *</label>
              <input
                name="name"
                value={form.name || ""}
                onChange={onFormChange}
                className="w-full p-3 border border-black/30 rounded-lg bg-black/20 backdrop-blur-sm text-white placeholder-gray-300"
                placeholder="Enter name"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-200">Email *</label>
              <input
                name="email"
                type="email"
                value={form.email || ""}
                onChange={onFormChange}
                className="w-full p-3 border border-black/30 rounded-lg bg-black/20 backdrop-blur-sm text-white placeholder-gray-300"
                placeholder="Enter email"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-200">Role *</label>
              <select
                name="role"
                value={form.role || ""}
                onChange={onFormChange}
                className="w-full p-3 border border-black/30 rounded-lg bg-black/20 backdrop-blur-sm text-white"
                required
              >
                <option value="" className="bg-gray-800">Select Role</option>
                <option value="student" className="bg-gray-800">Student</option>
                <option value="alumni" className="bg-gray-800">Alumni</option>
                <option value="admin" className="bg-gray-800">Admin</option>
              </select>
            </div>

            {["profession", "college", "location", "company", "batch", "gradYear"].map((field) => (
              <div key={field}>
                <label className="block text-sm font-medium mb-1 text-gray-200">
                  {field.charAt(0).toUpperCase() + field.slice(1)}
                </label>
                <input
                  name={field}
                  value={form[field] || ""}
                  onChange={onFormChange}
                  className="w-full p-3 border border-black/30 rounded-lg bg-black/20 backdrop-blur-sm text-white placeholder-gray-300"
                  placeholder={`Enter ${field}`}
                />
              </div>
            ))}
          </div>

          {error && <div className="mt-4 p-3 bg-red-500/20 text-red-200 rounded backdrop-blur-sm">{error}</div>}

          <div className="flex gap-3 mt-6">
            <button
              onClick={onClose}
              className="flex-1 py-2 border border-black/30 text-white rounded-lg hover:bg-black/10 transition-colors backdrop-blur-sm"
            >
              Cancel
            </button>
            <button
              onClick={onSave}
              className="flex-1 py-2 bg-blue-600/80 text-white rounded-lg hover:bg-blue-700/80 transition-colors backdrop-blur-sm"
            >
              {editingUser ? "Update" : "Add"}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}