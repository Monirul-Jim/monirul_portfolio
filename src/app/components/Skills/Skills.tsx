'use client'
import { motion } from 'framer-motion';
import {
  Code,
  Palette,
  Server,
  Smartphone,
  Settings,
  TestTube,
  BookOpen,
  Database,
  Cloud,
} from 'lucide-react';
import { TechIcon, type TechIconName } from '../icons/TechIcon';

export function SkillsSection() {
  const skillCategories: {
    icon: React.ComponentType<{ className?: string; size?: number }>;
    title: string;
    color: string;
    skills: { name: string; icon: TechIconName }[];
  }[] = [
    {
      icon: Code,
      title: 'Languages',
      color: 'from-blue-500 to-blue-600',
      skills: [
        { name: 'JavaScript', icon: 'javascript' },
        { name: 'TypeScript', icon: 'typescript' },
        { name: 'Python', icon: 'python' },
      ],
    },
    {
      icon: Palette,
      title: 'Frontend',
      color: 'from-cyan-500 to-cyan-600',
      skills: [
        { name: 'React', icon: 'react' },
        { name: 'Next.js', icon: 'nextdotjs' },
        { name: 'TailwindCSS', icon: 'tailwindcss' },
        { name: 'MUI', icon: 'mui' },
        { name: 'Chakra UI', icon: 'chakraui' },
        { name: 'React Bootstrap', icon: 'bootstrap' },
        { name: 'Redux', icon: 'redux' },
        { name: 'Shadcn', icon: 'shadcnui' },
      ],
    },
    {
      icon: Server,
      title: 'Backend',
      color: 'from-cyan-500 to-blue-600',
      skills: [
        { name: 'Django', icon: 'django' },
        { name: 'Django Rest Framework', icon: 'django' },
        { name: 'FastAPI', icon: 'fastapi' },
        { name: 'Node.js', icon: 'nodedotjs' },
        { name: 'Express.js', icon: 'express' },
        { name: 'Nest.js', icon: 'nestjs' },
        { name: 'Celery', icon: 'celery' },
        { name: 'Redis', icon: 'redis' },
      ],
    },
    {
      icon: Smartphone,
      title: 'Mobile',
      color: 'from-blue-500 to-blue-600',
      skills: [
        { name: 'React Native', icon: 'react' },
        { name: 'Flutter', icon: 'flutter' },
      ],
    },
    {
      icon: Settings,
      title: 'Tools',
      color: 'from-blue-500 to-blue-600',
      skills: [
        { name: 'Firebase Auth', icon: 'firebase' },
        { name: 'Jira', icon: 'jira' },
        { name: 'Mongoose', icon: 'mongoose' },
        { name: 'Prisma', icon: 'prisma' },
      ],
    },
    {
      icon: TestTube,
      title: 'Testing',
      color: 'from-blue-500 to-blue-600',
      skills: [
        { name: 'Jest', icon: 'jest' },
        { name: 'React Testing Library', icon: 'testinglibrary' },
      ],
    },
    {
      icon: Database,
      title: 'Database',
      color: 'from-cyan-500 to-blue-600',
      skills: [
        { name: 'MongoDB', icon: 'mongodb' },
        { name: 'PostgreSQL', icon: 'postgresql' },
        { name: 'MySQL', icon: 'mysql' },
      ],
    },
    {
      icon: Cloud,
      title: 'Cloud',
      color: 'from-cyan-500 to-blue-600',
      skills: [{ name: 'Docker', icon: 'docker' }],
    },
  ];

  const currentlyLearning = [{ name: 'AWS' }];

  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      {/* Enhanced background */}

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
              My expertise
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl mb-8 text-foreground">
            Skills & Technologies
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="h-px bg-cyan-400/60 mx-auto mb-8 rounded-full"
          ></motion.div>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed">
            A comprehensive toolkit for building modern, scalable applications across the full stack.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="group relative"
            >
              <div className="bg-card/70 border border-border/50 rounded-2xl p-8 hover:shadow-lg shadow-black/20 hover:border-blue-500/20 transition-all duration-500 h-full">
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${category.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <category.icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-2xl group-hover:text-blue-400 transition-colors duration-300">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 + skillIndex * 0.05 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.08, y: -2 }}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-secondary/80 to-secondary/60 text-secondary-foreground rounded-xl text-sm border border-border/50 hover:border-blue-500/30 hover:shadow-md transition-all duration-300 cursor-default"
                    >
                      <TechIcon name={skill.icon} className="shrink-0 opacity-80" size={16} />
                      {skill.name}
                    </motion.span>
                  ))}
                </div>

                {/* Decorative elements */}
              </div>

              {/* Hover background effect */}
            </motion.div>
          ))}
        </div>

        {/* Currently Learning Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="relative bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-cyan-500/10 rounded-3xl p-12 border border-blue-500/20 overflow-hidden">
            {/* Background pattern */}

            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0.8 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="flex items-center justify-center gap-4 mb-8"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center">
                  <BookOpen className="text-blue-400" size={32} />
                </div>
                <h3 className="text-3xl text-foreground">
                  Currently Learning
                </h3>
              </motion.div>
              <p className="text-muted-foreground mb-10 text-lg max-w-2xl mx-auto">
                Continuously expanding my skills and staying up-to-date with the latest technologies.
              </p>
              <div className="flex justify-center gap-6">
                {currentlyLearning.map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="group relative"
                  >
                    <div className="flex items-center gap-4 bg-card/80 border border-border/50 rounded-2xl px-8 py-6 shadow-lg group-hover:shadow-xl group-hover:border-blue-500/30 transition-all duration-300">
                      <Cloud
                        className="text-blue-400 group-hover:scale-110 transition-transform duration-300"
                        size={28}
                      />
                      <span className="text-xl group-hover:text-blue-400 transition-colors duration-300">
                        {tech.name}
                      </span>
                    </div>

                    {/* Glow effect */}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
