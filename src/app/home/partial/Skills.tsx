import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const technologies = [
  {
    name: 'HTML',
    description: 'Crafting semantic, accessible HTML structures.',
    icon: 'https://api.builder.io/api/v1/image/assets/TEMP/46b74b6ed339e40d82c96fdd8cd34e77e471fefc?width=70',
    featured: true,
  },
  {
    name: 'CSS',
    description: 'Styling beautiful and responsive user interfaces.',
    icon: 'https://api.builder.io/api/v1/image/assets/TEMP/93ca787c40717c482098d9369acf09a619c4eb5e?width=60',
    featured: false,
  },
  {
    name: 'JavaScript',
    description: 'Building dynamic and interactive web applications.',
    icon: 'https://api.builder.io/api/v1/image/assets/TEMP/52fec78e1cf5d02e349b7abe4c86dad1e2c8bd11?width=88',
    featured: true,
  },
  {
    name: 'React',
    description: 'Developing modern component-based applications.',
    icon: 'https://api.builder.io/api/v1/image/assets/TEMP/d8d0cd5e4d86d7d8b807b6fae577f6424ba56613?width=76',
    featured: false,
  },
  {
    name: 'TypeScript',
    description: 'Writing type-safe and maintainable code.',
    icon: 'https://api.builder.io/api/v1/image/assets/TEMP/typescript-icon?width=76',
    featured: true,
  },
  {
    name: 'Vue.js',
    description: 'Creating progressive web applications.',
    icon: 'https://api.builder.io/api/v1/image/assets/TEMP/vue-icon?width=76',
    featured: false,
  },
];

export default function Skills() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsToShow = 4;

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev + itemsToShow >= technologies.length ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? Math.max(0, technologies.length - itemsToShow) : prev - 1
    );
  };

  const visibleTechs = technologies.slice(
    currentIndex,
    currentIndex + itemsToShow
  );

  // Fill remaining slots if needed
  while (
    visibleTechs.length < itemsToShow &&
    technologies.length > itemsToShow
  ) {
    const remainingIndex =
      (currentIndex + visibleTechs.length) % technologies.length;
    visibleTechs.push(technologies[remainingIndex]);
  }

  return (
    <section
      id='skills'
      className='py-20 bg-gradient-to-b from-white to-pink-50'
    >
      <div className='container mx-auto max-w-6xl'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className='text-center space-y-2 mb-12'
        >
          <h2 className='text-neutral-950 text-3xl lg:text-4xl font-bold leading-tight'>
            Code, Design, and Everything in Between
          </h2>
          <p className='text-neutral-950 text-base lg:text-lg max-w-2xl mx-auto'>
            These are the technologies that power my workflow and bring ideas to
            life.
          </p>
        </motion.div>

        <div className='space-y-8'>
          {/* Tech Cards Carousel */}
          <div className='relative'>
            <div className='overflow-hidden'>
              <AnimatePresence mode='wait'>
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className='flex items-center justify-center gap-4 lg:gap-6'
                >
                  {visibleTechs.map((tech, index) => (
                    <motion.div
                      key={`${tech.name}-${currentIndex}-${index}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className={`
                        ${
                          tech.featured
                            ? 'bg-secondary-100'
                            : 'bg-white border border-neutral-300'
                        } 
                        rounded-[100px] p-8 lg:p-10 text-center w-full max-w-[200px] lg:max-w-[215px] 
                        hover:scale-105 transition-transform duration-300 cursor-pointer
                      `}
                    >
                      <div className='w-12 h-12 lg:w-15 lg:h-15 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-3 p-2.5'>
                        <img
                          src={tech.icon}
                          alt={tech.name}
                          className='w-6 h-6 lg:w-8 lg:h-8 object-contain'
                          onError={(e) => {
                            // Fallback to a placeholder if image fails to load
                            e.currentTarget.src =
                              'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik0xMiA4VjE2TTggMTJIMTYiIHN0cm9rZT0iIzk5OTk5OSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPC9zdmc+';
                          }}
                        />
                      </div>
                      <h3 className='text-neutral-950 text-base lg:text-lg font-semibold mb-2'>
                        {tech.name}
                      </h3>
                      <p className='text-neutral-800 text-sm lg:text-base leading-relaxed'>
                        {tech.description}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation Arrows */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className='flex items-center justify-center gap-3'
          >
            <button
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className={`
                p-3 border border-neutral-300 rounded-full transition-all duration-300
                ${
                  currentIndex === 0
                    ? 'opacity-50 cursor-not-allowed'
                    : 'hover:bg-neutral-100 hover:border-neutral-400'
                }
              `}
            >
              <ChevronLeft
                className={
                  currentIndex === 0 ? 'text-neutral-400' : 'text-neutral-600'
                }
                size={24}
              />
            </button>

            <button
              onClick={nextSlide}
              disabled={currentIndex + itemsToShow >= technologies.length}
              className={`
                p-3 border border-neutral-300 rounded-full transition-all duration-300
                ${
                  currentIndex + itemsToShow >= technologies.length
                    ? 'opacity-50 cursor-not-allowed'
                    : 'hover:bg-neutral-950 hover:border-neutral-950 group'
                }
              `}
            >
              <ChevronRight
                className={`
                  ${
                    currentIndex + itemsToShow >= technologies.length
                      ? 'text-neutral-400'
                      : 'text-neutral-950 group-hover:text-white'
                  }
                `}
                size={24}
              />
            </button>
          </motion.div>

          {/* Dots Indicator */}
          <div className='flex items-center justify-center gap-2'>
            {Array.from({
              length: Math.ceil(technologies.length / itemsToShow),
            }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index * itemsToShow)}
                className={`
                  w-2 h-2 rounded-full transition-all duration-300
                  ${
                    Math.floor(currentIndex / itemsToShow) === index
                      ? 'bg-neutral-950 w-6'
                      : 'bg-neutral-300 hover:bg-neutral-400'
                  }
                `}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
