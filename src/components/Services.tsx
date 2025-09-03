import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Martini, Wrench, Gamepad2 } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Coffee className="w-8 h-8" />,
      title: "Artisan Coffee Shop",
      description: "Premium coffee and light refreshments to fuel your racing sessions",
      features: ["Specialty espresso drinks", "Fresh pastries", "Racing view seating"],
      image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg"
    },
    {
      icon: <Martini className="w-8 h-8" />,
      title: "Premium Bar",
      description: "Sophisticated cocktails and beverages in our upscale lounge setting",
      features: ["Craft cocktails", "Premium spirits", "Wine selection"],
      image: "https://images.pexels.com/photos/2544829/pexels-photo-2544829.jpeg"
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Tech Center",
      description: "Professional maintenance and tuning services for your RC vehicles",
      features: ["Expert tuning", "Part upgrades", "Performance optimization"],
      image: "https://images.pexels.com/photos/2244746/pexels-photo-2244746.jpeg"
    },
    {
      icon: <Gamepad2 className="w-8 h-8" />,
      title: "Gaming Lounge",
      description: "Racing simulators and entertainment while you wait",
      features: ["Racing simulators", "Comfortable seating", "Tournament hosting"],
      image: "https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg"
    }
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-white bg-clip-text text-transparent">
              Premium
            </span>
            <span className="text-white"> Amenities</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-700 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Beyond racing, we offer a complete lifestyle experience with world-class amenities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-blue-500/50 transition-all duration-500"
            >
              {/* Background image */}
              <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Content */}
              <div className="relative z-10 p-8">
                <div className="inline-flex p-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-blue-300 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-400">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;