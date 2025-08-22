import { motion } from "framer-motion";
import {
  EnvelopeIcon,
  ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/solid";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-8"
        >
          Contact Me
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-lg text-gray-700 dark:text-gray-300 mb-10"
        >
          Let’s connect! Whether you’re a recruiter or looking to collaborate on
          a project, feel free to reach out.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row justify-center gap-6"
        >
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=kavyaadlakha8@gmail.com&su=Let's%20Work%20Together&body=Hi%20Kavya%2C%0D%0A%0D%0AI%20came%20across%20your%20portfolio..."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 hover:shadow-lg hover:scale-105 transition duration-300"
          >
            <EnvelopeIcon className="h-5 w-5" />
            Send Email
          </a>

          <a
            href="https://www.linkedin.com/in/kavyaadlakha/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-medium hover:bg-blue-600 hover:text-white hover:shadow-lg hover:scale-105 transition duration-300"
          >
            <ArrowTopRightOnSquareIcon className="h-5 w-5" />
            LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  );
}
