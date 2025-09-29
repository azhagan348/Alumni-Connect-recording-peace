import { motion } from "framer-motion";
import LiquidChrome from "./LiquidChrome";

export default function Achievement() {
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

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="text-center py-16 px-6">
          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-2xl"
          >
            Welcome to <span className="text-blue-300">AlumniConnect</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-4 text-lg text-gray-200 max-w-3xl mx-auto drop-shadow-md"
          >
            A modern platform built to strengthen the bond between graduates, students, 
            and institutions. Stay connected, network, and support the next generation 
            with ease.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.6 }}
            className="mt-6"
          >
            <a
              href="/directory"
              className="backdrop-blur-md bg-black/20 border border-black/30 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-black/30 transition duration-300"
            >
              Get Started
            </a>
          </motion.div>
        </section>

        {/* Info Card */}
        <section className="max-w-5xl mx-auto px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="backdrop-blur-md bg-black/10 border border-black/20 rounded-2xl shadow-2xl p-8 text-center"
          >
            <h2 className="text-2xl font-bold text-white mb-4">
              Why AlumniConnect?
            </h2>
            <p className="text-gray-200 leading-relaxed">
              AlumniConnect provides a vibrant space for networking, mentorship, 
              and collaboration, making it easier for alumni to stay engaged with 
              their alma mater while empowering students with valuable insights. 
              From career opportunities and knowledge sharing to event updates and 
              community building, AlumniConnect ensures that meaningful connections 
              last well beyond graduation.
            </p>
          </motion.div>
        </section>
      </div>
    </div>
  );
}