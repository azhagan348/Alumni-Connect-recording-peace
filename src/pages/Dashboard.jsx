// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Calendar, 
  TrendingUp, 
  MessageSquare, 
  Users, 
  Bell,
  ExternalLink,
  Clock,
  MapPin,
  Building,
  Target
} from "lucide-react";
import LiquidChrome from "./LiquidChrome";

export default function Dashboard() {
  const { user, role } = useAuth();
  const [loading, setLoading] = useState(true);
  const [recentData, setRecentData] = useState({
    events: [],
    fundraising: [],
    announcements: [],
    opportunities: []
  });

  useEffect(() => {
    if (user && (role === "student" || role === "alumni" || role === "admin")) {
      fetchRecentData();
    }
  }, [user, role]);

  const fetchRecentData = async () => {
    try {
      setLoading(true);

      // Fetch latest events
      const eventsQuery = query(
        collection(db, "events"),
        orderBy("date", "desc"),
        limit(5)
      );
      const eventsSnapshot = await getDocs(eventsQuery);
      const events = eventsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        type: 'event'
      }));

      // Fetch latest fundraising campaigns
      const fundraisingQuery = query(
        collection(db, "fundraising"),
        orderBy("createdAt", "desc"),
        limit(5)
      );
      const fundraisingSnapshot = await getDocs(fundraisingQuery);
      const fundraising = fundraisingSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        type: 'fundraising'
      }));

      // Fetch latest announcements
      const announcementsQuery = query(
        collection(db, "notifications"),
        orderBy("createdAt", "desc"),
        limit(5)
      );
      const announcementsSnapshot = await getDocs(announcementsQuery);
      const announcements = announcementsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        type: 'announcement'
      }));

      // Fetch latest opportunities (internships/jobs)
      const opportunitiesQuery = query(
        collection(db, "internships"),
        orderBy("createdAt", "desc"),
        limit(5)
      );
      const opportunitiesSnapshot = await getDocs(opportunitiesQuery);
      const opportunities = opportunitiesSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        type: 'opportunity'
      }));

      setRecentData({
        events,
        fundraising,
        announcements,
        opportunities
      });
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'event': return <Calendar className="w-5 h-5" />;
      case 'fundraising': return <TrendingUp className="w-5 h-5" />;
      case 'announcement': return <Bell className="w-5 h-5" />;
      case 'opportunity': return <Target className="w-5 h-5" />;
      default: return <Bell className="w-5 h-5" />;
    }
  };

  const getColor = (type) => {
    switch (type) {
      case 'event': return 'from-blue-500 to-cyan-500';
      case 'fundraising': return 'from-green-500 to-emerald-500';
      case 'announcement': return 'from-purple-500 to-pink-500';
      case 'opportunity': return 'from-orange-500 to-red-500';
      default: return 'from-gray-500 to-gray-700';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No date';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getTimeAgo = (timestamp) => {
    if (!timestamp) return 'Recently';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
    return formatDate(timestamp);
  };

  if (!user || (role !== "student" && role !== "alumni " && role !== "admin")) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-transparent">
        <div className="text-center">
          <p className="text-white text-lg">Access denied. This page is for students and alumni only.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen relative bg-transparent">
        <div className="fixed inset-0 z-0">
          <LiquidChrome />
        </div>
        <div className="relative z-10 min-h-screen flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full"
          />
          <p className="ml-4 text-white">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  // Combine all data for the activity feed
  const allActivities = [
    ...recentData.events.map(item => ({ ...item, category: 'Events' })),
    ...recentData.fundraising.map(item => ({ ...item, category: 'Fundraising' })),
    ...recentData.announcements.map(item => ({ ...item, category: 'Announcements' })),
    ...recentData.opportunities.map(item => ({ ...item, category: 'Opportunities' }))
  ].sort((a, b) => {
    const dateA = a.createdAt || a.date;
    const dateB = b.createdAt || b.date;
    return new Date(dateB) - new Date(dateA);
  }).slice(0, 10); // Show latest 10 activities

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
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-5xl font-bold mb-4 drop-shadow-2xl">
              <span className="bg-gradient-to-br from-red-500 to-blue-500 bg-clip-text text-transparent animate-gradient-x">
                Welcome to Your Dashboard
              </span>
            </h1>
            <p className="text-gray-200 text-lg max-w-2xl mx-auto backdrop-blur-sm bg-black/10 rounded-xl p-4">
              Stay updated with the latest events, opportunities, and announcements from our community.
            </p>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8"
          >
            {[
              { count: recentData.events.length, label: 'Upcoming Events', icon: Calendar, color: 'blue' },
              { count: recentData.fundraising.length, label: 'Active Campaigns', icon: TrendingUp, color: 'green' },
              { count: recentData.opportunities.length, label: 'New Opportunities', icon: Target, color: 'blue' },
              { count: recentData.announcements.length, label: 'Announcements', icon: Bell, color: 'green' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-black/20 backdrop-blur-md rounded-2xl p-6 text-center border border-black/20 hover:shadow-2xl transition-all duration-300"
              >
                <stat.icon className={`w-8 h-8 mx-auto mb-3 text-${stat.color}-400`} />
                <div className="text-2xl font-bold text-white mb-1">{stat.count}</div>
                <div className="text-gray-200 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Activity Feed */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2"
            >
              <div className="bg-black/20 backdrop-blur-md rounded-2xl shadow-2xl p-6 border border-black/20">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <MessageSquare className="w-6 h-6 text-blue-400" />
                  Recent Activity Feed
                </h2>

                <div className="space-y-4">
                  <AnimatePresence>
                    {allActivities.map((activity, index) => (
                      <motion.div
                        key={`${activity.type}-${activity.id}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ x: 5 }}
                        className="bg-black/10 backdrop-blur-sm rounded-xl p-4 border border-black/20 hover:border-white/20 transition-all duration-300"
                      >
                        <div className="flex items-start gap-4">
                          <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${getColor(activity.type)} flex items-center justify-center flex-shrink-0`}>
                            {getIcon(activity.type)}
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-white font-medium truncate">
                                {activity.title || activity.subject}
                              </span>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${getColor(activity.type)}`}>
                                {activity.category}
                              </span>
                            </div>
                            
                            <p className="text-gray-200 text-sm mb-2 line-clamp-2">
                              {activity.description || activity.body || activity.purpose}
                            </p>
                            
                            <div className="flex items-center gap-4 text-xs text-gray-300">
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {getTimeAgo(activity.createdAt || activity.date)}
                              </div>
                              
                              {activity.location && (
                                <div className="flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {activity.location}
                                </div>
                              )}
                              
                              {activity.company && (
                                <div className="flex items-center gap-1">
                                  <Building className="w-3 h-3" />
                                  {activity.company}
                                </div>
                              )}
                            </div>
                          </div>
                          
                          <ExternalLink className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" />
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {allActivities.length === 0 && (
                    <div className="text-center py-8 text-gray-200">
                      <MessageSquare className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                      <p>No recent activity yet.</p>
                      <p className="text-sm">Check back later for updates!</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Sidebar - Quick Links */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              {/* Upcoming Events */}
              <div className="bg-black/20 backdrop-blur-md rounded-2xl shadow-2xl p-6 border border-black/20">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-400" />
                  Upcoming Events
                </h3>
                <div className="space-y-3">
                  {recentData.events.slice(0, 3).map((event) => (
                    <div key={event.id} className="bg-black/10 rounded-lg p-3 border border-black/20">
                      <div className="text-white font-medium text-sm mb-1">{event.title}</div>
                      <div className="text-gray-200 text-xs flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(event.date)}
                      </div>
                      {event.location && (
                        <div className="text-gray-200 text-xs flex items-center gap-1 mt-1">
                          <MapPin className="w-3 h-3" />
                          {event.location}
                        </div>
                      )}
                    </div>
                  ))}
                  {recentData.events.length === 0 && (
                    <p className="text-gray-200 text-sm text-center py-2">No upcoming events</p>
                  )}
                </div>
              </div>

              {/* Active Fundraising */}
              <div className="bg-black/20 backdrop-blur-md rounded-2xl shadow-2xl p-6 border border-black/20">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-400" />
                  Active Campaigns
                </h3>
                <div className="space-y-3">
                  {recentData.fundraising.slice(0, 3).map((campaign) => (
                    <div key={campaign.id} className="bg-black/10 rounded-lg p-3 border border-black/20">
                      <div className="text-white font-medium text-sm mb-1">{campaign.title}</div>
                      <div className="text-gray-200 text-xs">
                        Goal: {campaign.goal}
                      </div>
                      {campaign.raised && (
                        <div className="text-green-400 text-xs">
                          Raised: {campaign.raised}
                        </div>
                      )}
                    </div>
                  ))}
                  {recentData.fundraising.length === 0 && (
                    <p className="text-gray-200 text-sm text-center py-2">No active campaigns</p>
                  )}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-black/20 backdrop-blur-md rounded-2xl shadow-2xl p-6 border border-black/20">
                <h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <button 
                  onClick={() => window.location.href = '/events'}
                  className="w-full text-left p-3 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg transition-colors text-white text-sm">
                    View All Events
                  </button>
                  <button 
                  onClick={() => window.location.href = '/opportunities'}
                  className="w-full text-left p-3 bg-green-500/20 hover:bg-green-500/30 rounded-lg transition-colors text-white text-sm">
                    Explore Opportunities
                  </button>
                  <button
                   onClick={() => window.location.href = '/announcements'}
                     className="w-full text-left p-3 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg transition-colors text-white text-sm">
                    Check Announcements
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}