"use client";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-t from-card via-card to-card/80 border-t border-border/50 py-12 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-500/5 to-transparent"></div>
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-purple-500/5 rounded-full blur-2xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-3 text-muted-foreground text-lg mb-4">
            <span>© {currentYear} Made with</span>
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <Heart className="text-red-400 fill-current" size={20} />
            </motion.div>
            <span>
              by{" "}
              <span className="text-blue-400 font-semibold">Monirul islam</span>
            </span>
          </div>
          <p
            className="relative text-lg md:text-xl leading-relaxed text-center lg:text-left  mx-auto lg:mx-0 px-6 py-6 
  italic text-muted-foreground bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-cyan-500/5 
  border-l-4 border-blue-400 rounded-md shadow-md"
          >
            “Software development is less about writing perfect code and more
            about building solutions that grow, adapt, and empower people to
            solve real problems. Md. Monirul islam”
          </p>

          {/* Decorative line */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 200 }}
            transition={{ duration: 1, delay: 0.5 }}
            viewport={{ once: true }}
            className="h-0.5 bg-gradient-to-r from-transparent via-blue-400/50 to-transparent mx-auto mt-8"
          ></motion.div>
        </motion.div>
      </div>
    </footer>
  );
}
