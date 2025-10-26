import { motion, useMotionValue, useTransform } from "framer-motion";

const Experience = () => {
  const experienceData = [
    {
      role: "Associate Technical Analyst",
      company: "Precision Pyramid Private Limited",
      duration: "July'2023 - Dec'2023",
      description:
        "Worked on the development and enhancement of the Warehouse Management System using .NET framework for Pyrops software, with robust data handling and reporting features powered by SQL Server.",
    },
    {
      role: "Dot Net Developer",
      company: "Avenir Innovative Solutions",
      duration: "Mar'2024 - Aug'2024",
      description:
        "Worked as a .NET Developer managing and enhancing the Indian Coast Guard’s official website, ensuring secure, scalable, and responsive web solutions using ASP.NET and SQL Server.",
    },
  ];

  // 3D motion values for heading
  const headingX = useMotionValue(0);
  const headingY = useMotionValue(0);
  const headingRotateX = useTransform(headingY, [-100, 100], [15, -15]);
  const headingRotateY = useTransform(headingX, [-100, 100], [-15, 15]);

  const handleHeadingMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    headingX.set(offsetX);
    headingY.set(offsetY);
  };

  const handleHeadingLeave = () => {
    headingX.set(0);
    headingY.set(0);
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-black to-violet-900 flex flex-col items-center justify-center lg:px-24 px-10 py-16 relative overflow-hidden">

      {/* 3D Heading */}
      <motion.h2
        onMouseMove={handleHeadingMove}
        onMouseLeave={handleHeadingLeave}
        style={{ rotateX: headingRotateX, rotateY: headingRotateY, perspective: 1000 }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, type: "spring", stiffness: 40, damping: 20 }}
        className="text-4xl md:text-6xl font-bold text-white mb-10 text-center select-none drop-shadow-[0_0_25px_rgba(167,85,247,0.8)]"
      >
        Experience
      </motion.h2>

      {/* Experience Cards */}
      <div className="w-full max-w-5xl overflow-hidden">
        <motion.div className="flex gap-6">
          {experienceData.map((exp, index) => {
            // 3D tilt values for each card
            const cardX = useMotionValue(0);
            const cardY = useMotionValue(0);
            const rotateX = useTransform(cardY, [-50, 50], [10, -10]);
            const rotateY = useTransform(cardX, [-50, 50], [-10, 10]);

            return (
              <motion.div
                key={index}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const offsetX = e.clientX - rect.left - rect.width / 2;
                  const offsetY = e.clientY - rect.top - rect.height / 2;
                  cardX.set(offsetX);
                  cardY.set(offsetY);
                }}
                onMouseLeave={() => {
                  cardX.set(0);
                  cardY.set(0);
                }}
                style={{ rotateX, rotateY, perspective: 600 }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ type: "spring", stiffness: 40, damping: 20, delay: index * 0.3, duration: 1.2 }}
                className="min-w-[300px] md:min-w-[350px] p-6 rounded-lg shadow-lg border border-violet-500 
                           bg-gradient-to-r from-purple-600 to-violet-900"
              >
                <h3 className="text-2xl font-semibold text-white">{exp.role}</h3>
                <p className="text-lg text-purple-200">{exp.company}</p>
                <p className="text-md text-purple-300">{exp.duration}</p>
                <p className="text-sm text-purple-400 mt-2">{exp.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
