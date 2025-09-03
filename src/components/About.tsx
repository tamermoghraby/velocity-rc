import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Clock, Shield, Star } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Trophy />, value: "1000+", label: "Races Hosted" },
    { icon: <Clock />, value: "24/7", label: "Open Access" },
    { icon: <Shield />, value: "100%", label: "Safety Record" },
    { icon: <Star />, value: "4.9", label: "Average Rating" }
  ];

  return (
    <section className="py-24 px-6 bg-black relative overflow-hidden">
      {/* BMW-style geometric background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-800/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-8">
              <span className="bg-gradient-to-r from-blue-400 to-white bg-clip-text text-transparent">
                Precision
              </span>
              <br />
              <span className="text-white">Engineering</span>
            </h2>
            
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-blue-700 mb-8"></div>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              At Velocity RC, we've engineered the ultimate racing experience. Our facility combines 
              cutting-edge track design with premium amenities, creating an environment where 
              automotive passion meets social sophistication.
            </p>
            
            <p className="text-lg text-gray-400 mb-12 leading-relaxed">
              From our precision-mapped drift circuits to our panoramic lounge overlooking the action, 
              every detail has been crafted to deliver an unparalleled RC racing experience.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 rounded-lg font-semibold text-lg transition-all duration-300 shadow-xl hover:shadow-blue-500/25"
            >
              Discover Our Story
            </motion.button>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="text-center p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="inline-flex p-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 mb-4">
                  {React.cloneElement(stat.icon, { className: "w-6 h-6" })}
                </div>
                <div className="text-3xl font-bold text-blue-400 mb-2">{stat.value}</div>
                <div className="text-gray-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;