"use client";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Facebook,
  ChevronDown,
  MessageCircle,
} from "lucide-react";
import { ImageWithFallback } from "../ImageWithFallback";
import { Typewriter } from "react-simple-typewriter";

export function HeroSection() {
  const socialLinks = [
    { icon: Github, href: "https://github.com/Monirul-Jim", label: "GitHub" },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/monirul-jim",
      label: "LinkedIn",
    },
    {
      icon: Facebook,
      href: "https://www.facebook.com/profile.php?id=100075694644229&mibextid=ZbWKwL",
      label: "Facebook",
    },
    {
      icon: MessageCircle,
      href: "https://wa.me/+8801306343747",
      label: "WhatsApp",
    },
  ];

  const scrollToAbout = () => {
    const element = document.querySelector("#about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative pt-20 overflow-hidden"
    >
      {/* Soft blend into the 3D scene / rest of the page */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Text content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-6">
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-card/60 backdrop-blur-md border border-border/50 rounded-full text-sm text-blue-300 mb-4 shadow-lg shadow-blue-500/5"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                  </span>
                  Welcome to my portfolio
                </motion.span>
              </div>
              <h1 className="text-5xl md:text-7xl mb-8 leading-tight">
                Hi, I&apos;m a{" "}
                <span className="relative inline-block bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_45px_rgba(96,165,250,0.35)]">
                  <Typewriter
                    words={[
                      "Full-Stack Developer",
                      "Backend Developer",
                      "Django Developer",
                      "Frontend Developer",
                      "MERN Enthusiast",
                    ]}
                    loop={true}
                    cursor
                    cursorStyle="|"
                    typeSpeed={80}
                    deleteSpeed={50}
                    delaySpeed={1500}
                  />
                </span>
              </h1>

              <p className="text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                Passionate about creating beautiful, functional web applications
                and mobile experiences. I thrive on learning new technologies
                and solving real-world problems through code.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-wrap gap-6 justify-center lg:justify-start mb-12"
            >
              <motion.button
                onClick={scrollToAbout}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-10 py-4 rounded-xl shadow-lg shadow-blue-500/25 transition-all duration-300"
              >
                Learn More
              </motion.button>
              <motion.button
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="border border-border/50 bg-card/60 backdrop-blur-md hover:bg-card/80 hover:border-blue-400/40 text-foreground px-10 py-4 rounded-xl transition-all duration-300"
              >
                Get In Touch
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex gap-4 justify-center lg:justify-start"
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 flex items-center justify-center rounded-full bg-card/60 backdrop-blur-md border border-border/50 text-muted-foreground hover:text-blue-300 hover:border-blue-400/40 transition-all duration-200"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right side - Profile image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative group">
              {/* Ambient glow */}
              <div className="absolute inset-0 w-80 h-80 mx-8 my-8 rounded-full bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-cyan-400/20 blur-3xl scale-110 group-hover:scale-125 transition-transform duration-700"></div>

              {/* Slim rotating gradient ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 w-80 h-80 mx-8 my-8 rounded-full p-[2px]"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0%, rgba(96,165,250,0.9) 20%, transparent 35%, rgba(168,85,247,0.9) 55%, transparent 70%, rgba(34,211,238,0.9) 88%, transparent 100%)",
                  WebkitMask:
                    "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 2px))",
                  mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 2px))",
                }}
              ></motion.div>

              {/* Main image container */}
              <div className="relative w-80 h-80 mx-8 my-8">
                <div className="w-full h-full rounded-full overflow-hidden border border-white/10 shadow-2xl shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all duration-500">
                  <ImageWithFallback
                    src="https://i.ibb.co.com/4ZGkpHvj/my-picture.jpg"
                    alt="Profile"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Gradient overlay */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-400/10 via-transparent to-purple-500/10 group-hover:from-blue-400/20 group-hover:to-purple-500/20 transition-all duration-500"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        onClick={scrollToAbout}
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-card/60 backdrop-blur-md border border-border/50 text-muted-foreground hover:text-blue-300 hover:border-blue-400/40 transition-colors duration-200"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.button>
    </section>
  );
}
