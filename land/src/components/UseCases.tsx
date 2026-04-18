import React from 'react';
import { motion, useTransform } from 'framer-motion';
import { ShoppingBag, Coffee, Shirt, MoreHorizontal } from 'lucide-react';
import { useMouseParallax } from '../hooks/useMouseParallax';

const useCases = [
  {
    icon: ShoppingBag,
    title: 'Vaseegrah Veda',
    description: 'Handling large volumes of product inquiries effortlessly.',
    username: 'vaseegrahveda',
    likes: '12.4K',
    comments: 450,
    timeAgo: '2 hours ago',
    image: '/vaseegrahveda client.jpg.jpeg',
  },
  {
    icon: ShoppingBag,
    title: 'TVK Product',
    description: 'Managing orders and customer support 24/7.',
    username: 'tvk_product',
    likes: '8.2K',
    comments: 210,
    timeAgo: '4 hours ago',
    image: '/Tvk product client.jpg.jpeg',
  },
  {
    icon: Shirt,
    title: 'Tiruppur Garments',
    description: 'Processing clothing orders and sizing questions.',
    username: 'tiruppurgarments',
    likes: '15.1K',
    comments: 520,
    timeAgo: '6 hours ago',
    image: '/Tiruppur Garments client.jpg.jpeg',
  },
  {
    icon: ShoppingBag,
    title: 'Thimil Sports',
    description: 'Automating sports equipment sales and support.',
    username: 'thimilsports',
    likes: '5.6K',
    comments: 89,
    timeAgo: '8 hours ago',
    image: '/Thimil Sports client.jpg.jpeg',
  },
  {
    icon: Coffee,
    title: 'Shruti\'s Food',
    description: 'Taking food orders and delivery requests automatically.',
    username: 'shrutisfood',
    likes: '9.3K',
    comments: 310,
    timeAgo: '12 hours ago',
    image: '/Shrutis food client.jpg.jpeg',
  },
  {
    icon: ShoppingBag,
    title: 'Nottam',
    description: 'Engaging with followers and converting them into buyers.',
    username: 'nottam',
    likes: '4.8K',
    comments: 125,
    timeAgo: '1 day ago',
    image: '/Nottam client.jpg.jpeg',
  },
  {
    icon: ShoppingBag,
    title: 'Infi',
    description: 'Scaling customer interactions smoothly without hiring more staff.',
    username: 'infi',
    likes: '11.2K',
    comments: 890,
    timeAgo: '1 day ago',
    image: '/Infi client.jpg.jpeg',
  },
  {
    icon: ShoppingBag,
    title: 'Hutshi',
    description: 'Automated DM replies and story engagement.',
    username: 'hutshi',
    likes: '7.5K',
    comments: 245,
    timeAgo: '2 days ago',
    image: '/Hutshi CLIENT.jpg.jpeg',
  },
  {
    icon: ShoppingBag,
    title: 'Gupta Stores',
    description: 'Digital storefront handling retail customer queries.',
    username: 'guptastores',
    likes: '3.1K',
    comments: 67,
    timeAgo: '2 days ago',
    image: '/Gupta stores client.png',
  },
  {
    icon: Shirt,
    title: 'Fabrics Online',
    description: 'Showcasing new fabrics and taking custom orders.',
    username: 'fabricsonline',
    likes: '6.4K',
    comments: 198,
    timeAgo: '3 days ago',
    image: '/Fabrics Online client.jpg.jpeg',
  },
  {
    icon: ShoppingBag,
    title: 'Blacklovers',
    description: 'Niche community growth and automated sales loop.',
    username: 'blacklovers',
    likes: '18.9K',
    comments: 1120,
    timeAgo: '3 days ago',
    image: '/blacklovers client.jpg.jpeg',
  },
];

// Duplicate for seamless infinite loop
const marqueeItems = [...useCases, ...useCases];

const Card = ({ useCase, mouseX, mouseY }: { useCase: typeof useCases[0], mouseX: any, mouseY: any }) => {
  const x = useTransform(mouseX, [0, 1], [-12, 12]);
  const y = useTransform(mouseY, [0, 1], [-6, 6]);

  return (
    <motion.div
      style={{ x, y }}
      className="w-[200px] md:w-[240px] flex-shrink-0 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-[24px] overflow-hidden border border-gray-100 hover:border-orange-200 transition-all duration-500 group mx-2 md:mx-3 relative"
    >
      {/* Header */}
      <div className="px-4 py-3 flex items-center justify-between border-b border-gray-100 bg-white/95 backdrop-blur-md relative z-30">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-yellow-400 via-orange-500 to-red-500 p-[2px] rounded-full flex-shrink-0">
            <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
              <useCase.icon className="w-5 h-5 text-gray-800" />
            </div>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-gray-900 truncate tracking-tight">{useCase.username}</p>
            <p className="text-[11px] text-gray-500 font-medium">{useCase.title}</p>
          </div>
        </div>
        <MoreHorizontal className="w-5 h-5 text-gray-600 cursor-pointer" />
      </div>

      {/* Premium Image Container with Blurred Backdrop for high quality scaling */}
      <div className="relative aspect-[4/5] bg-gray-950 overflow-hidden flex items-center justify-center">
        {/* Blurred Background for Aspect Ratio Fitting */}
        <div className="absolute inset-0">
          <img 
            src={useCase.image} 
            alt="" 
            className="w-full h-full object-cover scale-100 blur-md opacity-20 group-hover:opacity-30 transition-all duration-700"
          />
        </div>
        
        {/* Main High-Quality Image */}
        <div className="absolute inset-x-0 inset-y-16 p-6 flex items-center justify-center z-10">
          <img 
            src={useCase.image} 
            alt={useCase.title}
            className="max-w-[58%] max-h-[58%] object-contain drop-shadow-2xl group-hover:scale-[1.05] transition-transform duration-700 ease-in-out"
          />
        </div>

        {/* Overlay text styling to feel premium */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 z-20 pt-16">
          <p className="text-sm md:text-base text-white leading-relaxed line-clamp-2 drop-shadow-md font-medium">{useCase.description}</p>
        </div>
      </div>
      
      <div className="h-6 bg-white relative z-30" />
    </motion.div>
  );
};

const UseCases = () => {
  const { mouseX, mouseY, handleMouseMove, handleMouseLeave } = useMouseParallax();

  return (
    <section 
      id="use-cases" 
      className="py-24 bg-gradient-to-b from-white to-orange-50/50 overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-orange-50 border border-orange-100 rounded-full text-orange-600 font-bold text-sm tracking-wider mb-4">
            PERFECT FOR EVERY BUSINESS
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-gray-900 leading-tight">
            See how businesses use{' '}
            <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
              Instaxbot
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-500 max-w-2xl mx-auto">
            See how different businesses are using Instaxbot to automate their Instagram growth.
          </p>
        </motion.div>
      </div>

      {/* Infinite marquee — full bleed */}
      <div className="relative w-full">
        {/* Fade edges - reduced on mobile */}
        <div className="absolute left-0 top-0 bottom-0 w-12 md:w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 md:w-24 bg-gradient-to-l from-orange-50/50 to-transparent z-10 pointer-events-none" />
        
        <div className="overflow-hidden">
          <div 
            className="flex"
            style={{ 
              animation: 'marquee 30s linear infinite',
              width: 'max-content',
            }}
          >
            {marqueeItems.map((useCase, i) => (
              <Card 
                key={i} 
                useCase={useCase} 
                mouseX={mouseX} 
                mouseY={mouseY} 
              />
            ))}
          </div>
        </div>
      </div>

      {/* Keyframe and animation injected via style tag */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
};

export default UseCases;
