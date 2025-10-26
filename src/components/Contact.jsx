import React, { useState, useEffect, useRef } from "react";
import {
  FaLinkedin,
  FaGithub,
  FaTwitter,
  FaEnvelope,
  FaPhone,
  FaArrowUp,
  FaArrowDown,
} from "react-icons/fa";
import { motion, useMotionValue, useTransform } from "framer-motion";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [atTop, setAtTop] = useState(true);
  const cardRef = useRef(null);
  const textRef = useRef(null);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Message Sent:", formData);
    setFormData({ name: "", email: "", message: "" });
  };

  useEffect(() => {
    const handleScroll = () => setAtTop(window.scrollY <= 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Motion values for 3D rotation of card
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Motion values for 3D heading
  const textX = useMotionValue(0);
  const textY = useMotionValue(0);
  const textRotateX = useTransform(textY, [-50, 50], [10, -10]);
  const textRotateY = useTransform(textX, [-50, 50], [-10, 10]);

  const handleTextMove = (e) => {
    const rect = textRef.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    textX.set(offsetX);
    textY.set(offsetY);
  };

  const handleTextLeave = () => {
    textX.set(0);
    textY.set(0);
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 50, rotateX: -10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className="relative bg-gradient-to-br from-gray-950 via-indigo-900 to-purple-800 text-white py-24 px-6 overflow-hidden"
    >
      {/* Floating Gradient Lights */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ x: [0, 120, -120, 0], y: [0, 50, -50, 0] }}
          transition={{ repeat: Infinity, duration: 20, ease: "easeInOut" }}
          className="absolute top-20 left-10 w-64 h-64 bg-purple-700 rounded-full blur-3xl opacity-25"
        />
        <motion.div
          animate={{ x: [0, -100, 80, 0], y: [0, -60, 40, 0] }}
          transition={{ repeat: Infinity, duration: 25, ease: "easeInOut" }}
          className="absolute bottom-10 right-10 w-72 h-72 bg-indigo-600 rounded-full blur-3xl opacity-20"
        />
      </div>

      <div className="max-w-4xl mx-auto text-center space-y-14 relative z-10">
        {/* 🌟 3D Animated Heading */}
        <motion.h2
  ref={textRef}
  style={{
    rotateX: textRotateX,
    rotateY: textRotateY,
    textShadow: `
      2px 2px 10px rgba(168,85,247,0.6),
      0 0 25px rgba(99,102,241,0.8),
      0 0 45px rgba(168,85,247,0.7)
    `,
  }}
  onMouseMove={handleTextMove}
  onMouseLeave={handleTextLeave}
  initial={{ opacity: 0, scale: 0.9 }}
  whileInView={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  className="text-6xl font-extrabold tracking-tight drop-shadow-[0_0_25px_rgba(168,85,247,0.8)] cursor-default select-none"
>
  Let’s Connect 🤝
</motion.h2>


        {/* 🌌 3D Contact Card */}
        <motion.div
          ref={cardRef}
          style={{ rotateX, rotateY }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative max-w-xl mx-auto bg-gray-900/60 backdrop-blur-xl border border-purple-700/50 p-8 rounded-2xl shadow-[0_0_40px_rgba(168,85,247,0.3)] transition-transform perspective-[1000px]"
        >
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-700/20 to-indigo-700/20 blur-xl opacity-70 pointer-events-none" />

          <motion.form
            onSubmit={handleSubmit}
            className="grid gap-6 relative z-10"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="px-4 py-3 rounded bg-gray-800/80 text-white border border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="px-4 py-3 rounded bg-gray-800/80 text-white border border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner"
              required
            />
            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              className="px-4 py-3 rounded bg-gray-800/80 text-white border border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-inner"
              required
            />
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 0px 25px rgba(168,85,247,0.6)",
              }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="py-3 px-6 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl font-semibold tracking-wide transition-all shadow-lg"
            >
              Send Message
            </motion.button>
          </motion.form>
        </motion.div>

        {/* Scroll Up/Down Button */}
        <motion.a
          whileHover={{ scale: 1.2, rotate: 10 }}
          href={atTop ? "#contact" : "#home"}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-purple-600 to-indigo-600 p-3 rounded-full text-white text-xl shadow-lg hover:shadow-purple-500/40 transition"
        >
          {atTop ? <FaArrowDown /> : <FaArrowUp />}
        </motion.a>
      </div>
    </motion.section>
  );
};

export default Contact;
