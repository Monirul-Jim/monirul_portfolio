import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: "Mohammad Isa",
      role: "Founder",
      company: "International Quran Academy",
      initials: "MI",
      content:
        "We wanted an online Quran academy that felt trustworthy and was easy for students of every age to use. Monirul built exactly that — clean, fast, and reliable from day one. He truly understood what our academy needed.",
      rating: 5,
    },
    {
      id: 2,
      name: "Rafiul Islam",
      role: "Founder",
      company: "E-commerce Business",
      initials: "RI",
      content:
        "I needed a modern online store that could handle real customers from day one. Monirul delivered a smooth, professional e-commerce platform that just works, and he was a pleasure to work with throughout.",
      rating: 5,
    },
    {
      id: 3,
      name: "Md Rahim",
      role: "Founder",
      company: "Online Learning Platform",
      initials: "MR",
      content:
        "We wanted our LMS to feel like a proper mobile app, not just a website in a wrapper. Monirul built a smooth, reliable app that our students and admins now use every single day.",
      rating: 5,
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent"></div>
      <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 rounded-full blur-2xl"></div>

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
            <span className="px-4 py-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-full text-sm text-purple-400">
              Client feedback
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl mb-8 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            What Clients Say
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 mx-auto mb-8 rounded-full"
          ></motion.div>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed">
            Don't just take my word for it. Here's what some of my clients have to say about working with me.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50, rotateX: 15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.2,
                type: "spring",
                stiffness: 100
              }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.03, 
                y: -10,
                rotateY: 5,
              }}
              className="group relative"
            >
              <div className="bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border border-border/50 rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 h-full">
                {/* Quote icon */}
                <motion.div
                  whileHover={{ rotate: 15, scale: 1.1 }}
                  className="w-16 h-16 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:from-purple-500/30 group-hover:to-pink-500/30 transition-all duration-300"
                >
                  <Quote className="text-purple-400" size={28} />
                </motion.div>

                {/* Content */}
                <p className="text-muted-foreground mb-8 leading-relaxed text-lg">
                  "{testimonial.content}"
                </p>

                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      transition={{ delay: index * 0.2 + i * 0.1, duration: 0.3 }}
                      viewport={{ once: true }}
                    >
                      <Star className="text-yellow-400 fill-current" size={20} />
                    </motion.div>
                  ))}
                </div>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 border-2 border-purple-400/30 shadow-lg flex items-center justify-center text-white text-lg font-semibold"
                    >
                      {testimonial.initials}
                    </motion.div>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-r from-green-400 to-green-500 rounded-full border-2 border-card flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg group-hover:text-purple-400 transition-colors duration-300">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                    <p className="text-xs text-purple-400">
                      {testimonial.company}
                    </p>
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute -top-2 -right-2 w-20 h-20 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-3xl blur-xl group-hover:from-purple-500/20 group-hover:to-pink-500/20 transition-all duration-500"></div>
                <div className="absolute -bottom-2 -left-2 w-16 h-16 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl blur-lg"></div>
              </div>

              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}