"use client";
import { motion } from "framer-motion";
import { Github, Smartphone, Globe, ExternalLink } from "lucide-react";
import { ImageWithFallback } from "../ImageWithFallback";
import { TechIcon, type TechIconName } from "../icons/TechIcon";
import { useState } from "react";

const TECH_ICON_MAP: Record<string, TechIconName> = {
  react: "react",
  reactnative: "react",
  typescript: "typescript",
  javascript: "javascript",
  tailwindcss: "tailwindcss",
  nodejs: "nodedotjs",
  express: "express",
  expressjs: "express",
  nestjs: "nestjs",
  mongoose: "mongoose",
  mongodb: "mongodb",
  socketio: "socketdotio",
  next: "nextdotjs",
  nextjs: "nextdotjs",
  django: "django",
  djangorestframework: "django",
  shadcn: "shadcnui",
  framermotion: "framer",
  expo: "expo",
  redux: "redux",
  jwt: "jsonwebtokens",
  stripe: "stripe",
  python: "python",
  docker: "docker",
  firebaseauth: "firebase",
  prisma: "prisma",
  mysql: "mysql",
  postgresql: "postgresql",
  mui: "mui",
  chakraui: "chakraui",
  reactbootstrap: "bootstrap",
  jira: "jira",
  jest: "jest",
  reacttestinglibrary: "testinglibrary",
};

function techIconFor(name: string): TechIconName | undefined {
  const key = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  return TECH_ICON_MAP[key];
}

export function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<"all" | "web" | "mobile">("all");
  const projects = [
    {
      id: 1,
      title: "Learning Management System",
      description:
        "A comprehensive dashboard application built with React, TypeScript, and TailwindCSS. Features real-time data visualization, user management, and responsive design.",
      image: "https://i.ibb.co.com/pbXYpKD/image.png",
      technologies: [
        "React",
        "TypeScript",
        "TailwindCSS",
        "Node.js",
        "Express.js",
        "Bkash",
        "Nagad",
      ],
      liveUrl: "https://elp-client.vercel.app/",
      githubUrl: "https://github.com/Monirul-Jim/lms_client",
      sGithubUrl: "https://github.com/Monirul-Jim/lms_server",
      type: "web",
    },
    {
      id: 2,
      title: "School Management System",
      description:
        "A comprehensive dashboard application built with React, TypeScript, and TailwindCSS. Features real-time data visualization, user management, and responsive design.",
      image:
        "https://i.ibb.co.com/Kz5SjNxg/screencapture-school-management-frontend-omega-vercel-app-2025-09-26-18-23-24.png",
      technologies: [
        "React",
        "TypeScript",
        "TailwindCSS",
        "Node.js",
        "Nest.js",
        "Mongoose",
        "MongoDB",
        "Class-Validator",
      ],
      liveUrl: "https://school-management-frontend-omega.vercel.app",
      githubUrl:
        "https://github.com/Monirul-Jim/School_Management_Nest_js_Nextjs_Frontend",
      sGithubUrl:
        "https://github.com/Monirul-Jim/School_Management_Nest_js_Backend",
      type: "web",
    },
    {
      id: 3,
      title: "Modern Chat App",
      description:
        "A comprehensive dashboard application built with React, TypeScript, and TailwindCSS. Features real-time data visualization, user management, and responsive design.",
      image: "https://i.ibb.co.com/jz1qZPr/image-1.jpg",
      technologies: [
        "React",
        "TypeScript",
        "TailwindCSS",
        "Node.js",
        "Express.js",
        "Socket.io",
      ],
      liveUrl: "https://chatapp-rust-pi.vercel.app",
      githubUrl:
        "https://github.com/Monirul-Jim/node_express_chat_app_frontend_test",
      sGithubUrl:
        "https://github.com/Monirul-Jim/node_express_chat_app_backend_test",
      type: "web",
    },
    {
      id: 4,
      title: "Mess Manager",
      description:
        "A comprehensive dashboard application built with React, TypeScript, and TailwindCSS. Features real-time data visualization, user management, and responsive design.",
      image:
        "https://i.ibb.co.com/bR2xt1hf/screencapture-mymessmanager-vercel-app-2025-09-26-18-07-29.png",
      technologies: [
        "Next.js",
        "TypeScript",
        "TailwindCSS",
        "Django",
        "Django Rest Framework",
        "Shadcn",
        "Framer Motion",
      ],
      liveUrl: "https://mymessmanager.vercel.app/",
      githubUrl:
        "https://github.com/Monirul-Jim/django_rest_framework_mess_system_Nextjs_frontend",
      sGithubUrl:
        "https://github.com/Monirul-Jim/django_rest_framework_mess_system",
      type: "web",
    },
    {
      id: 5,
      title: "Django Learning Management System",
      description:
        "A comprehensive dashboard application built with React, TypeScript, and TailwindCSS. Features real-time data visualization, user management, and responsive design.",
      image:
        "https://i.ibb.co.com/Z6Cbw6MC/screencapture-djangolearning-vercel-app-2025-09-26-18-14-02.png",
      technologies: [
        "Next.js",
        "TypeScript",
        "TailwindCSS",
        "Django",
        "Django Rest Framework",
        "Shadcn",
        "Framer Motion",
      ],
      liveUrl: "https://djangolearning.vercel.app",
      githubUrl:
        "https://github.com/Monirul-Jim/e_learning_management_frontend_test-",
      sGithubUrl:
        "https://github.com/Monirul-Jim/e_learning_management_backend_test",
      type: "web",
    },
    {
      id: 6,
      title: "Shopora E Commerce App",
      description:
        "Cross-platform mobile application for e-commerce with React Native. Includes user authentication, product catalog, shopping cart, and payment integration.",
      image:
        "https://i.ibb.co.com/whnQp5Jz/screencapture-ui-self-sigma-vercel-app-2025-09-26-18-18-13.png",
      technologies: ["React", "Next.js", "Node.js", "Express", "MongoDB"],
      liveUrl: "https://ui-self-sigma.vercel.app/",
      githubUrl:
        "https://github.com/Monirul-Jim/UrbanKart_e_comm_app_Frontend_test",
      sGithubUrl:
        "https://github.com/Monirul-Jim/UrbanKart_e_comm_app_Backend_test",
      type: "web",
    },
    {
      id: 70,
      title: "Mobile Learning Management System",
      description:
        "Cross-platform mobile application for e-commerce with React Native. Includes user authentication, product catalog, shopping cart, and payment integration.",
      image:
        "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzU4ODU0NzU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: [
        "React Native",
        "Expo",
        "Redux",
        "JWT",
        "Node.js",
        "Express",
        "MongoDB",
      ],
      liveUrl:
        "https://drive.google.com/file/d/1CWhpKp25UWISgTCpzsjCBwRCIKe5tE09/view",
      githubUrl: "https://github.com/Monirul-Jim/lms_expo_app",
      sGithubUrl: "https://github.com/Monirul-Jim/lms_server",
      type: "mobile",
    },
    {
      id: 7,
      title: "Mobile Commerce App",
      description:
        "Cross-platform mobile application for e-commerce with React Native. Includes user authentication, product catalog, shopping cart, and payment integration.",
      image:
        "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzU4ODU0NzU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: ["React Native", "Node.js", "Express", "MongoDB"],
      liveUrl:
        "https://drive.google.com/file/d/1Z3CwnjKUDcamK2MmikJRzSMPUbRnUhez/view",
      githubUrl: "https://github.com/Monirul-Jim/e_comm_expo_app",
      sGithubUrl:
        "https://github.com/Monirul-Jim/UrbanKart_e_comm_app_Backend_test",
      type: "mobile",
    },
    {
      id: 8,
      title: "Online Code Editor",
      description:
        "Cross-platform mobile application for e-commerce with React Native. Includes user authentication, product catalog, shopping cart, and payment integration.",
      image: "https://i.ibb.co.com/q9fXQ3H/Online-Code-Editor.png",
      technologies: ["React", "Node.js", "Third Party Integration"],
      liveUrl: "https://online-code-editor-ten-delta.vercel.app/",
      githubUrl: "https://github.com/Monirul-Jim/test_code_editor_frontend",
      type: "web",
    },
    {
      id: 9,
      title: "E Commerce App",
      description:
        "Cross-platform mobile application for e-commerce with React Native. Includes user authentication, product catalog, shopping cart, and payment integration.",
      image:
        "https://i.ibb.co/rb2vyNt/screencapture-gadget-shop-ten-vercel-app-2023-10-12-23-11-44.png",
      technologies: ["React", "Node.js", "Express", "MongoDB"],
      liveUrl: "https://gadget-shop-ten.vercel.app",
      githubUrl: "https://github.com/Monirul-Jim/gadget-shop",
      sGithubUrl: "https://github.com/Monirul-Jim/gadget-shop-server",
      type: "web",
    },
    {
      id: 10,
      title: "Help For People",
      description:
        "Full-stack e-commerce solution with Django REST Framework backend and React frontend. Features include product management, order processing, and admin dashboard.",
      image:
        "https://i.ibb.co/4MrpsMf/screencapture-aid-nassist-donation-website-vercel-app-2023-10-12-23-10-10.png",
      technologies: [
        "Next.js",
        "Mongoose",
        "Express",
        "MongoDB",
        "Stripe",
        "SSLCommerz",
      ],
      liveUrl: "https://aid-nassist-donation-website.vercel.app",
      githubUrl: "https://github.com/Monirul-Jim/aidNassist-donation-website",
      type: "web",
    },
  ];
  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((p) => p.type === activeTab);

  const tabs: { key: "all" | "web" | "mobile"; label: string }[] = [
    { key: "all", label: "All" },
    { key: "web", label: "Web Apps" },
    { key: "mobile", label: "Mobile Apps" },
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Enhanced background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/10 to-transparent"></div>
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-blue-500/5 rounded-full blur-2xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-block mb-4"
          >
            <span className="px-4 py-2 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-full text-sm text-cyan-400">
              My work
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl mb-8 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 mx-auto mb-8 rounded-full"
          ></motion.div>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed">
            A showcase of my recent work, demonstrating expertise across
            different platforms and technologies.
          </p>
        </motion.div>

        {/* Segmented tab filter */}
        <div className="flex justify-center mb-20">
          <div className="inline-flex p-1.5 gap-1 bg-card/60 backdrop-blur-md border border-border/50 rounded-full">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`relative px-5 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                  activeTab === tab.key
                    ? "text-white"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {activeTab === tab.key && (
                  <motion.div
                    layoutId="project-tab-bg"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Alternating showcase */}
        <div>
          {filteredProjects?.map((project, index) => {
            const reversed = index % 2 === 1;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true, margin: "-80px" }}
                className={`flex flex-col ${
                  reversed ? "lg:flex-row-reverse" : "lg:flex-row"
                } items-center gap-10 lg:gap-16 ${index !== 0 ? "mt-20 lg:mt-28 pt-20 lg:pt-28 border-t border-border/40" : ""}`}
              >
                {/* Image panel */}
                <div className="w-full lg:w-1/2">
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.4 }}
                    className="group relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-card"
                  >
                    {/* browser chrome bar */}
                    <div className="flex items-center gap-2 px-4 py-3 bg-black/40 border-b border-white/10">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
                    </div>

                    <div className="aspect-video overflow-hidden">
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    {/* hover overlay actions */}
                    <div className="absolute inset-0 top-[42px] bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-5">
                      <motion.a
                        href={project.liveUrl}
                        whileHover={{ scale: 1.15, y: -4 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white shadow-lg"
                        aria-label="View live project"
                      >
                        {project.type === "mobile" ? (
                          <Smartphone size={20} />
                        ) : (
                          <Globe size={20} />
                        )}
                      </motion.a>
                      <motion.a
                        href={project.githubUrl}
                        whileHover={{ scale: 1.15, y: -4 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl flex items-center justify-center text-white shadow-lg"
                        aria-label="View source code"
                      >
                        <Github size={20} />
                      </motion.a>
                    </div>

                    {/* type badge */}
                    <div className="absolute top-[54px] right-4 px-3 py-1 bg-black/60 backdrop-blur-sm rounded-full text-white text-xs flex items-center gap-1.5">
                      {project.type === "mobile" ? (
                        <Smartphone size={12} />
                      ) : (
                        <Globe size={12} />
                      )}
                      <span className="capitalize">{project.type}</span>
                    </div>
                  </motion.div>
                </div>

                {/* Content panel */}
                <div className="w-full lg:w-1/2">
                  <span
                    className="block text-6xl md:text-7xl font-black text-transparent leading-none mb-2 select-none"
                    style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.18)" }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-2xl md:text-3xl mb-4">{project.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.map((tech) => {
                      const iconName = techIconFor(tech);
                      return (
                        <span
                          key={tech}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary/60 text-secondary-foreground rounded-lg text-xs border border-border/50"
                        >
                          {iconName && (
                            <TechIcon name={iconName} size={13} className="opacity-80" />
                          )}
                          {tech}
                        </span>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <motion.a
                      href={project.liveUrl}
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl text-sm font-medium shadow-lg shadow-blue-500/20"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </motion.a>
                    <motion.a
                      href={project.githubUrl}
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center gap-2 px-5 py-2.5 bg-card/60 backdrop-blur-md border border-border/50 rounded-xl text-sm font-medium hover:border-blue-400/40 transition-colors"
                    >
                      <Github size={16} />
                      Client
                    </motion.a>
                    {project.sGithubUrl && (
                      <motion.a
                        href={project.sGithubUrl}
                        whileHover={{ scale: 1.03, y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-2 px-5 py-2.5 bg-card/60 backdrop-blur-md border border-border/50 rounded-xl text-sm font-medium hover:border-blue-400/40 transition-colors"
                      >
                        <Github size={16} />
                        Server
                      </motion.a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
