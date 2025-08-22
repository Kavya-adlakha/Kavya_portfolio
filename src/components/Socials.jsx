// src/components/Socials.jsx
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Socials({ className = "" }) {
  const socials = [
    {
      id: "github",
      icon: <FaGithub />,
      link: "https://github.com/Kavya-adlakha",
    },
    {
      id: "linkedin",
      icon: <FaLinkedin />,
      link: "https://www.linkedin.com/in/kavyaadlakha/",
    },
    {
      id: "twitter",
      icon: <FaTwitter />,
      link: "https://x.com/AdlakhaKav1658",
    },
  ];

  return (
    <div className={`flex space-x-4 text-xl ${className}`}>
      {socials.map((s) => (
        <a
          key={s.id}
          href={s.link}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-600 transition"
        >
          {s.icon}
        </a>
      ))}
    </div>
  );
}
