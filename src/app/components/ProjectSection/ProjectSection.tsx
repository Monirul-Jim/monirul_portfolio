"use client";
import { motion } from "framer-motion";
import { Github, Smartphone, Globe, ExternalLink } from "lucide-react";
import { ImageWithFallback } from "../ImageWithFallback";
import { useState } from "react";

export function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<"all" | "web" | "mobile">("all");
  const projects = [
    {
      id: 1,
      title: "Learning Management System ",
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
      title: "School Management System ",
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
        "Next",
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
        "Next",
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
      technologies: ["React Native","Expo","Redux","JWT", "Node.js", "Express", "MongoDB"],
      liveUrl: "https://drive.google.com/file/d/1CWhpKp25UWISgTCpzsjCBwRCIKe5tE09/view",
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
      liveUrl: "https://drive.google.com/file/d/1Z3CwnjKUDcamK2MmikJRzSMPUbRnUhez/view",
      githubUrl: "https://github.com/Monirul-Jim/e_comm_expo_app",
      sGithubUrl: "https://github.com/Monirul-Jim/UrbanKart_e_comm_app_Backend_test",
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
        "MondoDB",
        "Stripe",
        "SSl Commerze",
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
          className="text-center mb-20"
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
        <div className="flex justify-center gap-6 mb-6">
          {["all", "web", "mobile"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as "all" | "web" | "mobile")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === tab
                  ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg"
                  : "bg-secondary/30 text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab === "all"
                ? "All"
                : tab === "web"
                ? "Web Apps"
                : "Mobile Apps"}
            </button>
          ))}
        </div>
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-10">
          {filteredProjects?.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-sm border border-border/50 rounded-2xl overflow-hidden hover:shadow-2xl hover:border-blue-500/20 transition-all duration-500"
            >
              <div className="relative overflow-hidden">
                <div className="aspect-video overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-6">
                  <motion.a
                    href={project.liveUrl}
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    whileHover={{ scale: 1.2, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-14 h-14 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
                    aria-label="View live project"
                  >
                    {project.type === "mobile" ? (
                      <Smartphone size={24} />
                    ) : (
                      <Globe size={24} />
                    )}
                  </motion.a>
                  <motion.a
                    href={project.githubUrl}
                    initial={{ scale: 0, rotate: 180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    whileHover={{ scale: 1.2, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-14 h-14 bg-gradient-to-r from-gray-700 to-gray-800 rounded-2xl flex items-center justify-center text-white shadow-lg hover:shadow-gray-700/50 transition-all duration-300"
                    aria-label="View source code"
                  >
                    <Github size={24} />
                  </motion.a>
                </div>

                {/* Project type indicator */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-white text-xs flex items-center gap-1">
                  {project.type === "mobile" ? (
                    <Smartphone size={12} />
                  ) : (
                    <Globe size={12} />
                  )}
                  <span className="capitalize">{project.type}</span>
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-2xl group-hover:text-blue-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                </div>

                <p className="text-muted-foreground mb-6 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: techIndex * 0.05 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1.5 bg-gradient-to-r from-secondary/80 to-secondary/60 text-secondary-foreground rounded-lg text-sm border border-border/50 hover:border-blue-500/30 transition-all duration-300"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <motion.a
                    href={project.liveUrl}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-all duration-300 font-medium group"
                  >
                    <ExternalLink
                      size={18}
                      className="group-hover:rotate-45 transition-transform duration-300"
                    />
                    Live Demo
                  </motion.a>
                  <motion.a
                    href={project.githubUrl}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-all duration-300 font-medium group"
                  >
                    <Github
                      size={18}
                      className="group-hover:rotate-12 transition-transform duration-300"
                    />
                    Source
                  </motion.a>
                  {project.sGithubUrl && (
                    <motion.a
                      href={project.sGithubUrl}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-all duration-300 font-medium group"
                    >
                      <Github
                        size={18}
                        className="group-hover:rotate-12 transition-transform duration-300"
                      />
                      Server
                    </motion.a>
                  )}
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-2 -right-2 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute -bottom-2 -left-2 w-16 h-16 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
