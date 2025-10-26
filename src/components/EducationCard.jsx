import { motion, useScroll, useTransform, useMotionValue } from "framer-motion";
import { useRef } from "react";

const EducationCard = () => {
  const educationData = [
    {
      degree: "Bachelor of Technology in Computer Science",
      institution: "Guru Gobind Singh Indraprastha University",
      year: "2019 - 2023",
    },
    {
      degree: "Higher Secondary Education",
      institution: "DAV Public School",
      year: "2017 - 2019",
    },
    {
      degree: "Secondary Education",
      institution: "DAV Public School",
      year: "2005 - 2017",
    },
  ];

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Scroll transforms for heading
  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.95]);

  // Motion values for 3D tilt
  const x = useMotionValue(0);
  const yTilt = useMotionValue(0);
  const rotateX = useTransform(yTilt, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  const handleMouseMove = (e, ref) => {
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    x.set(offsetX);
    yTilt.set(offsetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    yTilt.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="education"
      className="min-h-screen bg-gradient-to-b from-black to-violet-900 flex flex-col items-center justify-center lg:px-24 px-10 py-16 relative overflow-hidden"
    >
      {/* Background floating lights */}
      <motion.div
        animate={{ x: [0, 100, -100, 0], y: [0, 50, -50, 0] }}
        transition={{ repeat: Infinity, duration: 25, ease: "easeInOut" }}
        className="absolute top-20 left-10 w-64 h-64 bg-purple-700 rounded-full blur-3xl opacity-20"
      />
      <motion.div
        animate={{ x: [0, -120, 120, 0], y: [0, -60, 40, 0] }}
        transition={{ repeat: Infinity, duration: 30, ease: "easeInOut" }}
        className="absolute bottom-20 right-10 w-72 h-72 bg-violet-600 rounded-full blur-3xl opacity-20"
      />

      {/* 3D Animated Heading */}
      <motion.h2
        initial={{ opacity: 0, rotateX: -30, scale: 0.8 }}
        whileInView={{ opacity: 1, rotateX: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 80, damping: 20, duration: 1.5 }}
        style={{
          y,
          opacity,
          scale,
          textShadow: `
            2px 2px 0px rgba(168,85,247,0.7),
            4px 4px 10px rgba(139,92,246,0.6),
            0 0 25px rgba(168,85,247,0.9)
          `,
          perspective: "800px",
          transformStyle: "preserve-3d",
        }}
        className="text-6xl md:text-7xl font-extrabold text-white mb-16 text-center tracking-tight select-none"
      >
        Education
      </motion.h2>

      {/* Education Cards */}
      <div className="w-full max-w-2xl relative z-10 flex flex-col gap-6">
        {educationData.map((edu, index) => {
          const cardRef = useRef(null);
          return (
            <motion.div
              key={index}
              ref={cardRef}
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                type: "spring",
                stiffness: 50,
                damping: 20,
                delay: index * 0.3, // staggered appearance
                duration: 1.2,
              }}
              onMouseMove={(e) => handleMouseMove(e, cardRef)}
              onMouseLeave={handleMouseLeave}
              style={{ rotateX, rotateY }}
              className="p-6 rounded-lg shadow-lg border border-violet-500 bg-gradient-to-r from-purple-600 to-violet-900 backdrop-blur-md cursor-pointer"
            >
              <h3 className="text-2xl font-semibold text-white">{edu.degree}</h3>
              <p className="text-lg text-purple-200">{edu.institution}</p>
              <p className="text-md text-purple-300">{edu.year}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default EducationCard;
