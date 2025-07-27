import { motion } from "framer-motion";
import Spline from "@Splinetool/react-spline";

const Section = () => {
    return (
        <section className="h-screen bg-gradient-to-b from-violet-900 to-black flex xl:flex-row flex-col-reverse items-center justify-between lg:px-24 px-10 relative overflow-hidden">

            {/* Left section */}

            <div className="z-40 xl:mb-0 mb-[20%]">
                <motion.h1
                    initial={{ opacity: 0, y: 80 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        type: "spring",
                        stiffness: 40,
                        damping: 25,
                        delay: 1.3,
                        duration: 1.5,
                    }}
                    className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 drop-shadow-[0_6px_12px_rgba(255,255,255,0.25)] tracking-wide">
                    Hey,<br />There
                </motion.h1>


                <motion.p
                    initial={{ opacity: 0, y: 80 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        type: "spring",
                        stiffness: 40,
                        damping: 25,
                        delay: 1.8,
                        duration: 1.5,
                    }}
                    className="text-xl md:text-1xl lg:text-2xl text-purple-200 max-w-2xl">
                    I'm Tanu Pandey, a Frontend Developer with a focus on React.
                    I specialize in building responsive, scalable, and intuitive user interfaces using modern web technologies.
                </motion.p>
                {/* Download CV Button */}
                <motion.a
                    href="/Resume.pdf"
                    download="Resume.pdf"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        delay: 2.2,
                        duration: 0.6,
                        type: "spring",
                        stiffness: 100,
                        damping: 20
                    }}
                    className="inline-block mt-8 px-6 py-3 rounded-xl text-lg font-semibold text-white bg-violet-700 hover:bg-gradient-to-r hover:from-violet-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-pink-500/50"
                >
                    🚀 Download CV
                </motion.a>

            </div>

            {/* Right section */}
            <Spline className="absolute xl:right-[-28%] right-0 top-[-20%] lg:top-0" scene="https://prod.spline.design/rIbxpjW2sjxSuqMa/scene.splinecode" />
        </section>
    )
}

export default Section;