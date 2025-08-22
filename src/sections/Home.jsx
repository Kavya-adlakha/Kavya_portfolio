import { FaArrowDown, FaDownload } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800"
    >
      <div className="container mx-auto flex flex-col-reverse md:flex-row items-center px-6 gap-12">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center md:text-left"
        >
          {/* Tagline */}
          <p className="text-blue-600 text-lg font-semibold uppercase tracking-wide mb-2 dark:text-yellow-400">
            Full Stack Developer
          </p>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight">
            Hi, I’m{" "}
            <span className="text-blue-600 dark:text-yellow-400">
              Kavya Adlakha
            </span>
          </h1>

          {/* Subheading */}
          <p className="mt-4 text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-xl mx-auto md:mx-0">
            I build sleek, responsive, and scalable web apps using React,
            Node.js, and MongoDB — with a strong focus on performance, clean
            code, and intuitive user experiences.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#projects"
              className="group px-6 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 transform transition duration-300 hover:scale-105 flex items-center gap-2 font-medium"
            >
              View Projects
              <FaArrowDown className="transform group-hover:translate-x-1 transition duration-300" />
            </a>

            <a
              href="/Kavya_latest_resume (1).pdf"
              download
              className="group px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-xl hover:bg-blue-50 transform transition duration-300 hover:scale-105 flex items-center gap-2 font-medium"
            >
              <FaDownload className="transform group-hover:-translate-y-0.5 transition duration-300" />
              Hire Me (Resume)
            </a>
          </div>
        </motion.div>

        {/* Right Content - Profile Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 flex justify-center"
        >
          <div className="relative group">
            <img
              src="/myphoto.jpeg"
              alt="Kavya Adlakha"
              className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full shadow-xl border-4 border-white transform group-hover:scale-105 transition duration-300"
            />
            <div className="absolute inset-0 rounded-full bg-blue-600 opacity-10 blur-2xl"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
