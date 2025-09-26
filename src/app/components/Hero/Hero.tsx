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
      {/* Enhanced gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-cyan-500/5"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>

      {/* Animated background elements */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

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
                  className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full text-sm text-blue-400 mb-4"
                >
                  👋 Welcome to my portfolio
                </motion.span>
              </div>
              <h1 className="text-5xl md:text-7xl mb-8 leading-tight">
                Hi, I'm a{" "}
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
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
                className="border-2 border-blue-400/30 bg-blue-400/5 backdrop-blur-sm hover:bg-blue-400/10 hover:border-blue-400/50 text-foreground px-10 py-4 rounded-xl transition-all duration-300"
              >
                Get In Touch
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex gap-6 justify-center lg:justify-start"
            >
              {socialLinks.map((social, _index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-muted-foreground hover:text-blue-400 transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon size={24} />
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
              {/* Animated rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 w-96 h-96 rounded-full border-2 border-blue-400/20 border-dashed"
              ></motion.div>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 w-88 h-88 rounded-full border border-purple-400/20 border-dotted"
              ></motion.div>

              {/* Main image container */}
              <div className="relative w-80 h-80 mx-8 my-8">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-gradient-to-r from-blue-400/30 to-purple-400/30 shadow-2xl shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all duration-500">
                  <ImageWithFallback
                    src="https://i.ibb.co.com/4ZGkpHvj/my-picture.jpg"
                    alt="Profile"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Gradient overlay */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-400/10 via-transparent to-purple-500/10 group-hover:from-blue-400/20 group-hover:to-purple-500/20 transition-all duration-500"></div>

                {/* Floating elements */}
                <motion.div
                  animate={{ y: [-10, 10, -10] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl backdrop-blur-sm border border-blue-400/30 flex items-center justify-center"
                >
                  <span className="text-2xl">💻</span>
                </motion.div>

                <motion.div
                  animate={{ y: [10, -10, 10] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                  className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-xl backdrop-blur-sm border border-purple-400/30 flex items-center justify-center"
                >
                  <span className="text-xl">🚀</span>
                </motion.div>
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
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-muted-foreground hover:text-blue-400 transition-colors duration-200"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown size={32} />
        </motion.div>
      </motion.button>
    </section>
  );
}
