import { useEffect, useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import Socials from "./Socials"; // ✅ Import Socials component

const navLinks = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About Me" },
  { id: "contact", label: "Contact Me" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [darkMode, setDarkMode] = useState(false); // 🌙 Dark mode toggle

  // Shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active link highlight
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.6 }
    );
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const linkBase =
    "relative cursor-pointer transition hover:text-blue-600 dark:hover:text-yellow-400";
  const activeClasses =
    "text-blue-600 dark:text-yellow-400 font-semibold after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-blue-600 dark:after:bg-yellow-400";

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 dark:bg-gray-900/90 shadow-lg backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-xl font-bold text-blue-600 dark:text-yellow-400"
        >
          MyPortfolio
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-gray-700 dark:text-gray-200">
          {navLinks.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`${linkBase} ${active === id ? activeClasses : ""}`}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Desktop Socials + Dark Mode Toggle */}
        <div className="hidden md:flex items-center gap-4 text-xl">
          <Socials />
          <button
            onClick={() => {
              const newMode = !darkMode;
              setDarkMode(newMode);
              document.documentElement.classList.toggle("dark", newMode);
            }}
            className="ml-4 px-2 py-1 border rounded text-sm dark:text-yellow-400"
          >
            {darkMode ? "🌙" : "☀️"}
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-2xl text-gray-700 dark:text-gray-200"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white dark:bg-gray-900 shadow-lg">
          <nav className="flex flex-col items-center py-4 gap-4">
            {navLinks.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className={`${
                  active === id
                    ? "text-blue-600 dark:text-yellow-400 font-semibold"
                    : "text-gray-700 dark:text-gray-300"
                }`}
              >
                {label}
              </a>
            ))}
            {/* Mobile Socials */}
            <div className="flex gap-4 text-xl pt-4 border-t w-full justify-center">
              <Socials />
            </div>
            <button
              onClick={() => {
                const newMode = !darkMode;
                setDarkMode(newMode);
                document.documentElement.classList.toggle("dark", newMode);
                setOpen(false);
              }}
              className="mt-2 px-3 py-1 border rounded text-sm text-gray-700 dark:text-yellow-400"
            >
              {darkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
