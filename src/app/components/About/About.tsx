"use client";
import { motion } from "framer-motion";
import { Code, Palette, Zap } from "lucide-react";

export function AboutSection() {
  const highlights = [
    {
      icon: Code,
      title: "Clean Code",
      description:
        "Writing maintainable, scalable, and efficient code that follows best practices.",
    },
    {
      icon: Palette,
      title: "UI/UX Focused",
      description:
        "Creating beautiful, intuitive interfaces that provide excellent user experiences.",
    },
    {
      icon: Zap,
      title: "Performance",
      description:
        "Optimizing applications for speed, accessibility, and cross-platform compatibility.",
    },
  ];

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Background elements */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-block mb-4"
          >
            <span className="px-3 py-1 border border-cyan-400/30 rounded-full text-xs uppercase tracking-widest text-cyan-300">
              Get to know me
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl mb-6 text-foreground">
            About Me
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="h-px bg-cyan-400/60 mx-auto mb-8 rounded-full"
          ></motion.div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-card/70 border border-blue-500/10 rounded-2xl p-8 shadow-xl">
              <h3 className="text-3xl mb-8 flex items-center gap-3">
                <span className="text-4xl">👋</span>
                <span className="text-foreground">
                  Who I Am
                </span>
              </h3>
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  Hi Everyone, I am{" "}
                  <strong className="text-blue-400 font-semibold">
                    Monirul Islam
                  </strong>{" "}
                  from Dhaka, Bangladesh. I&apos;m a full-stack and mobile engineer.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  I build complete products end to end: React and Next.js
                  frontends, Node.js and Django backends, MongoDB and SQL
                  databases, and mobile apps in React Native and Flutter. My
                  recent work includes school management, fee payment and
                  recruitment apps published on Google Play.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  I care about clean, maintainable code and about shipping
                  things real users depend on every day, from online Quran
                  classes to institute-wide management apps.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="p-4 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-xl border border-blue-500/20"
                >
                  <p>
                    Currently expanding my expertise in{" "}
                    <strong className="text-blue-400 font-semibold">
                      Prisma & GraphQL
                    </strong>
                    , always staying up-to-date with the latest developments in
                    the tech ecosystem.
                  </p>
                </motion.div>
              </div>

              {/* Decorative elements */}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, x: 10 }}
                className="group relative"
              >
                <div className="flex items-start gap-6 p-8 bg-card/70 rounded-2xl border border-blue-500/10 shadow-lg hover:shadow-xl hover:border-blue-500/20 transition-all duration-300">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <highlight.icon
                        className="text-blue-400 group-hover:text-blue-300 transition-colors duration-300"
                        size={28}
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl mb-3 group-hover:text-blue-400 transition-colors duration-300">
                      {highlight.title}
                    </h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>

                  {/* Hover effect background */}
                </div>

                {/* Decorative line */}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 0.6, delay: index * 0.2 + 0.8 }}
                  viewport={{ once: true }}
                  className="absolute -bottom-2 left-8 h-0.5 bg-gradient-to-r from-blue-400/50 to-cyan-400/50 rounded-full"
                ></motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
