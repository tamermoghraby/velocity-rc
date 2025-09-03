import React from 'react';
import { motion } from 'framer-motion';
import { Car, Zap, Mountain, Users } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Precision Drifting",
      description: "Master the art of controlled slides on our professional drift circuit with precision timing systems.",
      gradient: "from-blue-500 to-cyan-400"
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: "High-Speed Racing",
      description: "Experience adrenaline-pumping races on our championship-grade asphalt track with live timing.",
      gradient: "from-blue-600 to-blue-800"
    },
    {
      icon: <Mountain className="w-8 h-8" />,
      title: "Off-Road Adventures",
      description: "Conquer challenging terrain on our rugged off-road course designed for extreme performance.",
      gradient: "from-gray-600 to-gray-800"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Premium Lounge",
      description: "Relax in our luxury lounge area with panoramic track views and comfortable seating.",
      gradient: "from-blue-700 to-indigo-800"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-white bg-clip-text text-transparent">
            Racing Excellence
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-700 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Four distinct experiences designed to challenge every skill level and racing style
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700 hover:border-blue-500/50 transition-all duration-500"
            >
              {/* Feature background images */}
              <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500 rounded-2xl overflow-hidden">
                <img 
                  src={index === 0 ? "https://images.pexels.com/photos/544966/pexels-photo-544966.jpeg" : 
                       index === 1 ? "https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg" :
                       index === 2 ? "https://images.pexels.com/photos/1119796/pexels-photo-1119796.jpeg" :
                       "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg"}
                  alt={feature.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10">
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${feature.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-blue-300 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
              
              {/* Animated background effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;