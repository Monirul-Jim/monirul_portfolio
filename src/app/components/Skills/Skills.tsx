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
  Cloud
} from 'lucide-react';

export function SkillsSection() {
  const skillCategories = [
    {
      icon: Code,
      title: 'Languages',
      skills: ['JavaScript', 'TypeScript', 'Python'],
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Palette,
      title: 'Frontend',
      skills: ['React', 'Next.js', 'TailwindCSS', 'MUI', 'Chakra UI', 'React Bootstrap','Redux','Shadcn'],
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Server,
      title: 'Backend',
      skills: ['Django', 'Django Rest Framework', 'Node.js', 'Express.js', 'Nest.js'],
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Smartphone,
      title: 'Mobile',
      skills: ['React Native'],
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: Settings,
      title: 'Tools',
      skills: ['Firebase Auth', 'Jira','Mongoose','Prisma'],
      color: 'from-red-500 to-red-600',
    },
    {
      icon: TestTube,
      title: 'Testing',
      skills: ['Jest', 'React Testing Library'],
      color: 'from-yellow-500 to-yellow-600',
    },
    {
      icon: Database,
      title: 'Database',
      skills: ['MongoDB', 'PostGresQL','MySql'],
      color: 'from-yellow-500 to-yellow-600',
    },
    {
      icon: Cloud,
      title: 'Cloud',
      skills: ['Docker', 'comming soon....'],
      color: 'from-yellow-500 to-yellow-600',
    },
  ];

  const currentlyLearning = [
    { name: 'AWS', icon: '📊' },
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Enhanced background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-cyan-500/5"></div>
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-2xl"></div>
      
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
            <span className="px-4 py-2 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-full text-sm text-purple-400">
              My expertise
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl mb-8 bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Skills & Technologies
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 mx-auto mb-8 rounded-full"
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
              whileHover={{ scale: 1.05, y: -5 }}
              className="group relative"
            >
              <div className="bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-sm border border-border/50 rounded-2xl p-8 hover:shadow-2xl hover:border-blue-500/20 transition-all duration-500 h-full">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${category.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-2xl group-hover:text-blue-400 transition-colors duration-300">
                    {category.title}
                  </h3>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 + skillIndex * 0.05 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="px-4 py-2 bg-gradient-to-r from-secondary/80 to-secondary/60 text-secondary-foreground rounded-xl text-sm border border-border/50 hover:border-blue-500/30 hover:shadow-md transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
                
                {/* Decorative elements */}
                <div className="absolute -top-1 -right-1 w-8 h-8 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl blur-sm group-hover:blur-none transition-all duration-300"></div>
                <div className="absolute -bottom-1 -left-1 w-6 h-6 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-lg blur-sm group-hover:blur-none transition-all duration-300"></div>
              </div>
              
              {/* Hover background effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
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
          <div className="relative bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10 rounded-3xl p-12 border border-blue-500/20 backdrop-blur-sm overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/5 to-transparent"></div>
            <div className="absolute top-0 left-1/4 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0.8 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="flex items-center justify-center gap-4 mb-8"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center">
                  <BookOpen className="text-blue-400" size={32} />
                </div>
                <h3 className="text-3xl bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  🌱 Currently Learning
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
                    <div className="flex items-center gap-4 bg-card/80 backdrop-blur-sm border border-border/50 rounded-2xl px-8 py-6 shadow-lg group-hover:shadow-xl group-hover:border-blue-500/30 transition-all duration-300">
                      <span className="text-3xl group-hover:scale-110 transition-transform duration-300">
                        {tech.icon}
                      </span>
                      <span className="text-xl group-hover:text-blue-400 transition-colors duration-300">
                        {tech.name}
                      </span>
                    </div>
                    
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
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