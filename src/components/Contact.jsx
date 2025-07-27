import React, { useState, useEffect } from "react";
import {
  FaLinkedin,
  FaGithub,
  FaTwitter,
  FaEnvelope,
  FaPhone,
  FaArrowUp,
  FaArrowDown,
} from "react-icons/fa";
import { motion } from "framer-motion";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [atTop, setAtTop] = useState(true);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Message Sent:", formData);
    setFormData({ name: "", email: "", message: "" });
  };

  useEffect(() => {
    const handleScroll = () => {
      setAtTop(window.scrollY <= 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="relative bg-gradient-to-tr from-gray-950 via-indigo-900 to-purple-800 text-white py-20 px-6"
    >
      <div className="max-w-4xl mx-auto text-center space-y-12">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold"
        >
          Let’s Connect 🤝
        </motion.h2>

        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          className="grid gap-6 max-w-xl mx-auto"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="px-4 py-3 rounded bg-gray-800 text-white border border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-400"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="px-4 py-3 rounded bg-gray-800 text-white border border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-400"
            required
          />
          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="px-4 py-3 rounded bg-gray-800 text-white border border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-400"
            required
          />
          <button
            type="submit"
            className="py-3 px-6 bg-purple-600 rounded hover:bg-purple-500 transition duration-300 font-medium"
          >
            Send Message
          </button>
        </motion.form>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col items-center gap-4"
        >
          {/* Email & Phone */}
          <div className="flex flex-col md:flex-row items-center gap-6 text-sm">
            <div className="flex items-center gap-4 bg-gray-800 px-4 py-2 rounded-full shadow-md hover:shadow-purple-500/30 transition">
              <div className="p-2 bg-purple-600 rounded-full text-white">
                <FaEnvelope className="text-lg" />
              </div>
              <a
                href="mailto:tanupandey984@gmail.com"
                className="text-white hover:text-purple-300 transition"
              >
                tanupandey984@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-4 bg-gray-800 px-4 py-2 rounded-full shadow-md hover:shadow-purple-500/30 transition">
              <div className="p-2 bg-purple-600 rounded-full text-white">
                <FaPhone className="text-lg" />
              </div>
              <a
                href="tel:+918103740035"
                className="text-white hover:text-purple-300 transition"
              >
                +91 8103740035
              </a>
            </div>
          </div>

          {/* Social Media Icons */}
          <div className="flex gap-6 mt-6">
            <a
              href="https://www.linkedin.com/in/tanu-pandey-a0b206192/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0077b5] text-3xl hover:scale-110 transition"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/Tanupandey28"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white text-3xl hover:text-gray-400 hover:scale-110 transition"
            >
              <FaGithub />
            </a>
            <a
              href="https://x.com/tanupandey28"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1DA1F2] text-3xl hover:scale-110 transition"
            >
              <FaTwitter />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Up/Down Button */}
      <a
        href={atTop ? "#contact" : "#home"}
        className="fixed bottom-6 right-6 bg-purple-600 p-3 rounded-full text-white text-xl shadow-lg hover:bg-purple-500 transition"
      >
        {atTop ? <FaArrowDown /> : <FaArrowUp />}
      </a>
    </motion.section>
  );
};

export default Contact;
