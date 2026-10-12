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
  flutter: "flutter",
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
      id: 0,
      title: "International Quran Academy",
      description:
        "An online Quran learning platform for students in Bangladesh and abroad. Students log in to a dashboard with live classes, learning materials, results and progress tracking, while a dedicated guardian panel lets parents follow the same progress and results.",
      image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=1200&h=630&fit=crop&q=80",
      technologies: [
        "Next.js",
        "TypeScript",
        "TailwindCSS",
        "Node.js",
        "Express.js",
        "MongoDB",
      ],
      liveUrl: "https://internationalquranacademy.org/",
      type: "web",
    },
    {
      id: 1,
      title: "Learning Management System",
      description:
        "A full learning management system with course delivery and online payments through bKash and Nagad. React and TypeScript frontend on a Node.js and Express backend.",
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
        "A school management system covering the administrative side of running a school. React frontend with a NestJS, Mongoose and MongoDB backend and class-validator for request validation.",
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
        "A real-time chat application where messages are delivered instantly over Socket.io, built with a React and TypeScript frontend and a Node.js and Express server.",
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
        "A mess management app for tracking shared meals and expenses among members. Next.js and TypeScript frontend with a Django REST Framework API.",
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
        "A learning management system with a Next.js and TypeScript frontend and a Django REST Framework backend, using Shadcn UI and Framer Motion.",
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
        "A full e-commerce store with product catalog, cart and checkout. React and Next.js frontend with a Node.js, Express and MongoDB backend.",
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
      title: "Academy IMS",
      description:
        "An all-in-one school management mobile app on Google Play for educational institutions. Covers academics, attendance and daily operations, with biometric fingerprint authentication for secure access.",
      image: "/image.png",
      technologies: ["React Native", "Flutter"],
      liveUrl:
        "https://play.google.com/store/apps/details?id=app.academyims.com",
      type: "mobile",
    },
    {
      id: 71,
      title: "AutoPay",
      description:
        "A mobile app on Google Play for schools to manage student fees, results and other day-to-day institutional tasks in one place.",
      image: "/image2.png",
      technologies: ["React Native", "Flutter"],
      liveUrl: "https://play.google.com/store/apps/details?id=pay.academyims.com",
      type: "mobile",
    },
    {
      id: 72,
      title: "Academic Insight",
      description:
        "A mobile app for institutes with multiple sub-branches, giving management a consolidated view of insights across every branch under the institute.",
      image: "/image3.png",
      technologies: ["React Native", "Flutter"],
      liveUrl: "https://play.google.com/store/apps/details?id=pay.academyims.com",
      type: "mobile",
    },
    {
      id: 73,
      title: "Bideshgami",
      description:
        "A mobile app for people who want to work abroad. Users browse job posts and apply directly, and the agency then arranges to send the selected candidates overseas.",
      image: "/image4.png",
      technologies: ["React Native", "Flutter"],
      liveUrl: "https://play.google.com/store/apps/details?id=com.bideshgami.agentapp",
      type: "mobile",
    },
    {
      id: 8,
      title: "Online Code Editor",
      description:
        "An online code editor that runs code in the browser by integrating a third-party execution service, built with React and Node.js.",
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
        "An online gadget shop with product browsing, cart and orders. React frontend with a Node.js, Express and MongoDB backend.",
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
        "A donation platform where people can give to those in need, with card payments through Stripe and local payments through SSLCommerz. Next.js with Express and MongoDB.",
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
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block mb-4 px-3 py-1 border border-cyan-400/30 rounded-full text-xs uppercase tracking-widest text-cyan-300">
            My work
          </span>
          <h2 className="text-4xl md:text-6xl mb-6 text-foreground">
            Featured Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            Web platforms and mobile apps I have built and shipped.
          </p>
        </motion.div>

        {/* Segmented tab filter */}
        <div className="flex justify-center mb-14">
          <div className="inline-flex p-1.5 gap-1 bg-card/60 border border-border/50 rounded-full">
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

        {/* Card grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => {
            const isMobile = project.type === "mobile";
            const visibleTech = project.technologies.slice(0, 5);
            const extraTech = project.technologies.length - visibleTech.length;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                viewport={{ once: true, margin: "-60px" }}
                className="group flex flex-col bg-card/70 border border-border/50 rounded-2xl overflow-hidden hover:border-cyan-400/40 transition-colors duration-300"
              >
                {/* Preview */}
                <div className="relative bg-secondary/40 h-64 overflow-hidden flex items-end justify-center pt-6">
                  {isMobile ? (
                    <div className="relative w-36 h-full rounded-t-[1.75rem] border-[5px] border-b-0 border-neutral-700 bg-black overflow-hidden shadow-xl transition-transform duration-500 group-hover:-translate-y-2">
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className="relative w-[88%] h-full rounded-t-xl border border-white/10 border-b-0 overflow-hidden bg-card shadow-xl transition-transform duration-500 group-hover:-translate-y-2">
                      <div className="flex items-center gap-1.5 px-3 py-2 bg-black/40 border-b border-white/10">
                        <span className="w-2 h-2 rounded-full bg-red-400/70" />
                        <span className="w-2 h-2 rounded-full bg-yellow-400/70" />
                        <span className="w-2 h-2 rounded-full bg-green-400/70" />
                      </div>
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  )}
                  <span className="absolute top-3 right-3 px-2.5 py-1 bg-black/60 rounded-full text-white text-xs flex items-center gap-1.5">
                    {isMobile ? <Smartphone size={12} /> : <Globe size={12} />}
                    <span className="capitalize">{project.type}</span>
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6">
                  <h3 className="text-xl mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5 line-clamp-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {visibleTech.map((tech) => {
                      const iconName = techIconFor(tech);
                      return (
                        <span
                          key={tech}
                          className="flex items-center gap-1.5 px-2.5 py-1 bg-secondary/60 text-secondary-foreground rounded-md text-xs border border-border/50"
                        >
                          {iconName && (
                            <TechIcon name={iconName} size={12} className="opacity-80" />
                          )}
                          {tech}
                        </span>
                      );
                    })}
                    {extraTech > 0 && (
                      <span className="px-2.5 py-1 text-xs text-muted-foreground">
                        +{extraTech}
                      </span>
                    )}
                  </div>

                  <div className="mt-auto flex flex-wrap gap-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                    >
                      <ExternalLink size={14} />
                      {isMobile ? "Get the App" : "Live Demo"}
                    </a>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 border border-border/60 rounded-lg text-sm hover:border-cyan-400/40 transition-colors"
                      >
                        <Github size={14} />
                        Client
                      </a>
                    )}
                    {project.sGithubUrl && (
                      <a
                        href={project.sGithubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 border border-border/60 rounded-lg text-sm hover:border-cyan-400/40 transition-colors"
                      >
                        <Github size={14} />
                        Server
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
