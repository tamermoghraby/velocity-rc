import React from 'react';
import { motion } from 'framer-motion';
import { Play, Image as ImageIcon } from 'lucide-react';

const Gallery = () => {
  const galleryItems = [
    {
      type: 'image',
      src: 'https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg',
      title: 'High-Speed Racing Action',
      description: 'Professional RC cars reaching incredible speeds'
    },
    {
      type: 'image',
      src: 'https://images.pexels.com/photos/544966/pexels-photo-544966.jpeg',
      title: 'Precision Drifting',
      description: 'Master the art of controlled slides'
    },
    {
      type: 'image',
      src: 'https://images.pexels.com/photos/1119796/pexels-photo-1119796.jpeg',
      title: 'Off-Road Adventures',
      description: 'Conquer challenging terrain and obstacles'
    },
    {
      type: 'image',
      src: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg',
      title: 'Premium Coffee Experience',
      description: 'Artisan coffee while you watch the races'
    },
    {
      type: 'image',
      src: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg',
      title: 'Luxury Lounge',
      description: 'Sophisticated atmosphere with track views'
    },
    {
      type: 'image',
      src: 'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg',
      title: 'Technical Excellence',
      description: 'Professional maintenance and tuning services'
    }
  ];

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
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-white bg-clip-text text-transparent">
              Experience
            </span>
            <span className="text-white"> Gallery</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-700 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Immerse yourself in the world of professional RC racing and premium amenities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-blue-500/50 transition-all duration-500"
            >
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
                
                {/* Play button for video-style presentation */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-4 bg-blue-600/80 backdrop-blur-sm rounded-full"
                  >
                    <ImageIcon className="w-6 h-6 text-white" />
                  </motion.div>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
              
              {/* Hover effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;