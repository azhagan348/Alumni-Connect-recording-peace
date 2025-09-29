// LiquidChrome.jsx
import { motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const LiquidChrome = () => {
  const canvasRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);

    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Floating elements data
  const floatingElements = [
    { type: 'circle', size: 80, color: 'rgba(59, 130, 246, 0.1)', x: 10, y: 20 },
    { type: 'circle', size: 120, color: 'rgba(147, 51, 234, 0.08)', x: 80, y: 60 },
    { type: 'circle', size: 60, color: 'rgba(236, 72, 153, 0.1)', x: 40, y: 80 },
    { type: 'square', size: 100, color: 'rgba(34, 197, 94, 0.05)', x: 70, y: 30 },
    { type: 'triangle', size: 90, color: 'rgba(249, 115, 22, 0.07)', x: 20, y: 70 },
  ];

  // Alumni achievement icons (simplified representations)
  const achievementIcons = [
    { icon: '🎓', x: 15, y: 10 },
    { icon: '💼', x: 85, y: 15 },
    { icon: '🚀', x: 25, y: 85 },
    { icon: '🏆', x: 75, y: 80 },
    { icon: '🌍', x: 50, y: 50 },
  ];

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-gradient-to-t from-red-900 via-gray-900 to-black">
      {/* Animated Gradient Orbs */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            top: '10%',
            left: '10%'
          }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1.2, 1, 1.2],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            top: '60%',
            right: '10%'
          }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 60, 0],
            y: [0, -80, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            bottom: '20%',
            left: '20%'
          }}
        />
      </div>

      {/* Floating Geometric Shapes */}
      {floatingElements.map((element, index) => (
        <motion.div
          key={index}
          className="absolute"
          animate={{
            x: [0, 30, 0],
            y: [0, -40, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 15 + index * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.5
          }}
          style={{
            width: `${element.size}px`,
            height: `${element.size}px`,
            left: `${element.x}%`,
            top: `${element.y}%`,
            background: element.color,
            borderRadius: element.type === 'circle' ? '50%' : element.type === 'triangle' ? '50%' : '20%',
            clipPath: element.type === 'triangle' ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 'none'
          }}
        />
      ))}

      {/* Floating Achievement Icons */}
      {achievementIcons.map((item, index) => (
        <motion.div
          key={index}
          className="absolute text-2xl md:text-3xl opacity-20"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8 + index * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.3
          }}
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
          }}
        >
          {item.icon}
        </motion.div>
      ))}

      {/* Animated Connection Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-30">
        <motion.path
          d="M10,20 L90,30 L70,80 L30,90 Z"
          stroke="rgba(59, 130, 246, 0.3)"
          strokeWidth="1"
          fill="none"
          animate={{
            pathLength: [0, 1, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.path
          d="M80,10 L20,40 L60,90 L90,60 Z"
          stroke="rgba(147, 51, 234, 0.3)"
          strokeWidth="1"
          fill="none"
          animate={{
            pathLength: [0, 1, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 5
          }}
        />
      </svg>

      {/* Particle System */}
      <ParticleSystem count={30} />
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20">
        <div 
          className="w-full h-full opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>
    </div>
  );
};

// Particle System Component
const ParticleSystem = ({ count = 20 }) => {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 1,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5
  }));

  return (
    <>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-white/10"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: particle.delay
          }}
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
        />
      ))}
    </>
  );
};

export default LiquidChrome;