import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-8"
        >
          About Me
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed"
        >
          I’m a passionate{" "}
          <span className="text-blue-600 font-semibold">
            Full Stack Developer
          </span>{" "}
          with expertise in building modern, scalable web applications using
          React, Node.js, and MongoDB. I enjoy solving complex problems and
          creating user-friendly solutions that deliver impact.
        </motion.p>
      </div>

      {/* Timeline / Highlights */}
      <div className="max-w-3xl mx-auto mt-12 px-6">
        <div className="border-l-4 border-blue-600 pl-6 space-y-8">
          {/* Internship */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
              2025: Internship - Web Developer
            </h4>
            <p className="text-gray-600 dark:text-gray-300">
              Completed internship at <strong>UptoSkills</strong> (June 23 –
              Sept 23) as a Full Stack Developer using the MERN stack — worked
              on both frontend and backend features.
            </p>
          </motion.div>

          {/* Portfolio */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
              2025: Portfolio Website
            </h4>
            <p className="text-gray-600 dark:text-gray-300">
              Built with Vite, React & Tailwind CSS — responsive, clean, and
              performance optimized.
            </p>
          </motion.div>

          {/* College */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
              2023–2026: BCA Student
            </h4>
            <p className="text-gray-600 dark:text-gray-300">
              Pursuing Bachelor of Computer Applications at IP University.
            </p>
          </motion.div>

          {/* 12th Class */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
              2023: Class 12 – Sanatan Dharam Public School
            </h4>
            <p className="text-gray-600 dark:text-gray-300">
              Passed Senior Secondary (CBSE) with focus on Computer Science.
            </p>
          </motion.div>

          {/* 10th Class */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
          >
            <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
              2021: Class 10 – Sanatan Dharam Public School
            </h4>
            <p className="text-gray-600 dark:text-gray-300">
              Completed Secondary Education (CBSE Board).
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
