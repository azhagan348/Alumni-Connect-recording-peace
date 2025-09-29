 import { motion } from "framer-motion";
import { Card } from "../components/ui/card";
import LiquidChrome from "./LiquidChrome"; // Import LiquidChrome

const Achievement = () => {
  const alumniAchievements = [
    {
      name: "Rahul Sharma",
      achievement: "Contributed to large-scale cloud solutions at Amazon",
      src: "src/assets/amazon.png",
      quote: "My education here prepared me for the challenges of working at a top tech company.",
      year: "2018",
    },
    {
      name: "Priya Verma",
      achievement: "Pursuing MS in AI at Stanford University",
      src: "src/assets/stanford.png",
      quote: "The research opportunities I got were invaluable for my academic journey.",
      year: "2019",
    },
    {
      name: "Arjun Nair",
      achievement: "Founded a Robotics Startup (AI Innovators Pvt Ltd.)",
      src: "src/assets/startup.png",
      quote: "The entrepreneurial ecosystem here helped me turn my ideas into reality.",
      year: "2017",
    },
    {
      name: "Sneha Patel",
      achievement: "Awarded 'Best Innovator 2024' at TCS",
      src: "src/assets/tcs.jpeg",
      quote: "The industry connections I made during my studies were crucial for my career.",
      year: "2020",
    },
  ];

  const companies = [
    { name: "TCS", src: "src/assets/tcs.jpeg" },
    { name: "Amazon", src: "src/assets/amazon.png" },
    { name: "Autodesk", src: "src/assets/autodesk.png" },
    { name: "Oracle", src: "src/assets/oracle.png" },
    { name: "State Street Corporation", src: "src/assets/state street.png" },
    { name: "Larsen & Toubro", src: "src/assets/L&T.png" },
  ];

  const testimonials = [
    {
      name: "Vikram Mehta",
      role: "Class of 2016, Senior Engineer at Google",
      quote: "The alumni network has been instrumental in my career growth. The connections I made here opened doors I never imagined possible.",
    },
    {
      name: "Ananya Reddy",
      role: "Class of 2019, Data Scientist at Microsoft",
      quote: "The practical exposure and industry collaborations during my studies gave me a competitive edge in the job market.",
    },
    {
      name: "Rajiv Kapoor",
      role: "Class of 2015, Founder of TechVentures",
      quote: "The mentorship and resources available to students are exceptional. They truly prepare you for real-world challenges.",
    },
  ];

  const stats = [
    { number: "5000+", label: "Alumni Network" },
    { number: "200+", label: "Company Partners" },
    { number: "95%", label: "Placement Rate" },
    { number: "50+", label: "Countries" },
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
      <motion.section
        className="relative z-10 min-h-screen bg-transparent py-16 px-4 md:px-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <motion.div
            className="text-center mb-16"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-2xl">
              Celebrating{" "}
              <span className="bg-gradient-to-br from-red-500 to-blue-500 bg-clip-text text-transparent animate-gradient-x">
                Alumni Success
              </span>
            </h1>
            <p className="text-lg text-gray-200 max-w-3xl mx-auto backdrop-blur-sm bg-black/10 rounded-xl p-4">
              Discover the remarkable achievements of our alumni who are making a difference across the globe
            </p>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="bg-black/20 backdrop-blur-md rounded-xl p-6 shadow-2xl text-center border border-white/20"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.3)" }}
              >
                <div className="text-3xl font-bold text-blue-400 mb-2">{stat.number}</div>
                <div className="text-gray-200">{stat.label}</div>
              </motion.div>
          ))}
        </motion.div>

        {/* Alumni Achievements */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <motion.div
            className="text-center mb-12"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 drop-shadow-md">
              Notable{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
                Alumni Achievements
              </span>
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {alumniAchievements.map((alum, index) => (
              <motion.div
                key={alum.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -10 }}
                className="h-full"
              >
                <Card className="p-6 h-full shadow-lg rounded-2xl bg-black/20 backdrop-blur-md hover:shadow-2xl transition-all duration-300 border border-white/20 flex flex-col">
                  <div className="flex flex-col items-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center mb-4 shadow-md">
                      <img
                        src={alum.src}
                        alt={alum.name}
                        className="h-10 w-10 object-contain"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "src/assets/fallback.png";
                        }}
                      />
                    </div>
                    <h3 className="text-xl font-bold text-white">{alum.name}</h3>
                    <div className="text-sm text-blue-400 font-medium">Class of {alum.year}</div>
                  </div>
                  <p className="text-gray-200 mb-4 flex-grow">{alum.achievement}</p>
                  <div className="mt-auto pt-4 border-t border-white/20">
                    <p className="text-sm text-gray-300 italic">"{alum.quote}"</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Alumni Placements */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <motion.div
            className="text-center mb-12"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 drop-shadow-md">
              Our Alumni Are{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
                Placed At
              </span>
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </motion.div>

          <div className="bg-black/20 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border.tests-white/20">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {companies.map((company, index) => (
                <motion.div
                  key={company.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.1 }}
                  className="flex items-center justify-center h-24"
                >
                  <div className="relative group">
                    <img
                      src={company.src}
                      alt={company.name}
                      className="max-h-16 max-w-full object-contain transition-all duration-300 grayscale group-hover:grayscale-0"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "src/assets/amazon.png";
                      }}
                    />
                    <div className="absolute inset-0 bg-black/10 flex items-center justify-center rounded-lg transition-all duration-300 group-hover:bg-black/20">
                      <span className="text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {company.name}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Testimonials Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <motion.div
            className="text-center mb-12"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 drop-shadow-md">
              Alumni{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
                Testimonials
              </span>
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -10 }}
              >
                <Card className="p-6 h-full shadow-lg rounded-2xl bg-black/20 backdrop-blur-md hover:shadow-2xl transition-all duration-300 border border-white/20">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-400 to-purple-500 flex items-center justify-center mr-4 shadow-md">
                      <span className="text-white font-bold">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-white">{testimonial.name}</h3>
                      <p className="text-sm text-gray-200">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-200 italic">"{testimonial.quote}"</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <div className="bg-black/20 backdrop-blur-md rounded-xl p-6 shadow-2xl text-center border border-white/20">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Join Our Alumni Network</h2>
            <p className="text-gray-200 max-w-2xl mx-auto mb-8">
              Connect with fellow alumni, mentor current students, and help shape the future of our institution.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Get Involved
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  </div>
  );
};

export default Achievement;