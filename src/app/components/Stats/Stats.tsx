'use client'
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import {Users, Award, Coffee } from 'lucide-react';

interface CounterProps {
  target: number;
  duration: number;
  suffix?: string;
}

function Counter({ target, duration, suffix = '' }: CounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * target));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    
    return () => cancelAnimationFrame(animationFrame);
  }, [target, duration]);

  return <span>{count}{suffix}</span>;
}

export function StatsSection() {
  const stats = [
    // {
    //   icon: Code2,
    //   number: 50,
    //   suffix: '+',
    //   label: 'Projects Completed',
    //   color: 'from-blue-400 to-cyan-400',
    //   description: 'Web & Mobile Apps'
    // },
    {
      icon: Users,
      number: 4,
      suffix: '+',
      label: 'Awards',
      color: 'from-purple-400 to-pink-400',
      description: 'Worldwide'
    },
    {
      icon: Award,
      number: 3,
      suffix: '+',
      label: 'Years Experience',
      color: 'from-green-400 to-blue-400',
      description: 'In Development'
    },
    {
      icon: Coffee,
      number: 999,
      suffix: '+',
      label: 'Cups of Coffee',
      color: 'from-yellow-400 to-orange-400',
      description: 'And Counting'
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-cyan-500/5"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-full blur-2xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Achievements & Stats
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Numbers that reflect my journey and dedication to excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                rotateY: 5,
              }}
              className="group relative"
            >
              <div className="bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border border-border/50 rounded-3xl p-8 text-center shadow-2xl hover:shadow-3xl transition-all duration-500">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                  className={`w-20 h-20 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl`}
                >
                  <stat.icon className="text-white" size={32} />
                </motion.div>

                {/* Number */}
                <motion.div
                  className={`text-5xl md:text-6xl font-bold mb-3 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                >
                  <Counter target={stat.number} duration={2000} suffix={stat.suffix} />
                </motion.div>

                {/* Label */}
                <h3 className="text-xl font-semibold mb-2 group-hover:text-blue-400 transition-colors duration-300">
                  {stat.label}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground">
                  {stat.description}
                </p>

                {/* Decorative elements */}
                <div className={`absolute -top-2 -right-2 w-16 h-16 bg-gradient-to-r ${stat.color} opacity-20 rounded-2xl blur-xl group-hover:opacity-40 transition-opacity duration-500`}></div>
                <div className="absolute -bottom-1 -left-1 w-8 h-8 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-lg blur-sm"></div>
              </div>

              {/* Glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-10 rounded-3xl blur-xl transition-opacity duration-500 -z-10`}></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}