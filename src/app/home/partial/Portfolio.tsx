import { useState } from 'react';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Portfolio() {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const portfolioItems = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'React • Next.js • Tailwind CSS',
      category: 'Web Development',
      image:
        'https://api.builder.io/api/v1/image/assets/TEMP/79027fd235ed73b46d75ab69c3f9a1e445df0578?width=709',
      technologies: [
        'React',
        'Next.js',
        'TypeScript',
        'Tailwind CSS',
        'Stripe',
      ],
      liveUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      id: 2,
      title: 'Project Management Dashboard',
      description: 'Vue.js • Vuetify • Firebase',
      category: 'Web Development',
      image:
        'https://api.builder.io/api/v1/image/assets/TEMP/5e2be2a1a74c6819d117f058ca0d7e76f92ce99a?width=709',
      technologies: ['Vue.js', 'Vuetify', 'Firebase', 'Chart.js'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      id: 3,
      title: 'Social Media App',
      description: 'React Native • Redux • Node.js',
      category: 'Mobile Development',
      image:
        'https://api.builder.io/api/v1/image/assets/TEMP/ea86d3328afdb9182ad779aaa788ce821dbe6398?width=709',
      technologies: ['React Native', 'Redux', 'Node.js', 'MongoDB'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      id: 4,
      title: 'Portfolio Website',
      description: 'HTML • CSS • JavaScript',
      category: 'Web Development',
      image:
        'https://api.builder.io/api/v1/image/assets/TEMP/portfolio-4?width=709',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'GSAP'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false,
    },
    {
      id: 5,
      title: 'Landing Page',
      description: 'React • Framer Motion • Tailwind',
      category: 'Web Development',
      image:
        'https://api.builder.io/api/v1/image/assets/TEMP/landing-page?width=709',
      technologies: ['React', 'Framer Motion', 'Tailwind CSS'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false,
    },
    {
      id: 6,
      title: 'Weather App',
      description: 'JavaScript • API Integration',
      category: 'Web Development',
      image:
        'https://api.builder.io/api/v1/image/assets/TEMP/weather-app?width=709',
      technologies: ['JavaScript', 'Weather API', 'CSS3'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false,
    },
  ];

  const [showAll, setShowAll] = useState(false);
  const displayedItems = showAll ? portfolioItems : portfolioItems.slice(0, 3);

  return (
    <section id='portfolio' className='py-16 lg:py-20 px-4 bg-white'>
      <div className='container mx-auto max-w-6xl'>
        <div className='space-y-12'>
          {/* Header */}
          <div className='flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6'>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className='flex-1 space-y-3'
            >
              <h2 className='text-3xl lg:text-4xl font-bold leading-tight'>
                <span className='text-neutral-950'>Design to </span>
                <span className='text-[#B76080] to text-primary-300'>Code Accuracy</span>
              </h2>
              <p className='text-neutral-950 text-base lg:text-lg max-w-2xl'>
                I translate design mockups into pixel-perfect, responsive
                components, ensuring a smooth user experience across all
                devices.
              </p>
            </motion.div>

            {/* See All Button */}
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              onClick={() => setShowAll(!showAll)}
              className='flex items-center space-x-3 border border-neutral-300 rounded-full px-6 py-3 hover:bg-neutral-50 transition-all duration-300 group lg:w-auto w-full justify-center'
            >
              <span className='text-neutral-950 text-base font-semibold'>
                {showAll ? 'Show Less' : 'See All'}
              </span>
              <div className='bg-neutral-950 rounded-full p-2 group-hover:bg-primary-300 transition-colors duration-300'>
                <ArrowRight className='text-white' size={16} />
              </div>
            </motion.button>
          </div>

          {/* Portfolio Grid */}
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8'>
            {displayedItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
                className='group'
              >
                <div className='space-y-4'>
                  {/* Image Container */}
                  <div className='bg-neutral-100 rounded-3xl p-4 relative overflow-hidden'>
                    <div className='relative'>
                      <img
                        src={item.image}
                        alt={item.title}
                        className='w-full h-64 lg:h-72 object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105'
                        onError={(e) => {
                          // Fallback to a placeholder if image fails to load
                          e.currentTarget.src =
                            'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNzA5IiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDcwOSA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI3MDkiIGhlaWdodD0iNDAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik0zNTQuNSAyMDBDMzU0LjUgMjI3LjYxNCAzMzIuMTE0IDI1MCAzMDQuNSAyNTBDMjc2Ljg4NiAyNTAgMjU0LjUgMjI3LjYxNCAyNTQuNSAyMDBDMjU0LjUgMTcyLjM4NiAyNzYuODg2IDE1MCAzMDQuNSAxNTBDMzMyLjExNCAxNTAgMzU0LjUgMTcyLjM4NiAzNTQuNSAyMDBaIiBzdHJva2U9IiM5OTk5OTkiIHN0cm9rZS13aWR0aD0iMiIvPgo8L3N2Zz4K';
                        }}
                      />

                      {/* Overlay with actions - only show on hover */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: hoveredItem === item.id ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                        className='absolute inset-0 bg-black bg-opacity-50 rounded-2xl flex items-center justify-center space-x-4'
                      >
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className='bg-white rounded-full p-3 shadow-lg hover:bg-neutral-100 transition-colors'
                          onClick={() => window.open(item.liveUrl, '_blank')}
                        >
                          <ExternalLink
                            className='text-neutral-950'
                            size={20}
                          />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className='bg-white rounded-full p-3 shadow-lg hover:bg-neutral-100 transition-colors'
                          onClick={() => window.open(item.githubUrl, '_blank')}
                        >
                          <Github className='text-neutral-950' size={20} />
                        </motion.button>
                      </motion.div>
                    </div>

                    {/* Best Portfolio Badge */}
                    {item.featured && (
                      <div className='absolute top-7 left-7'>
                        <div className='relative'>
                          <svg
                            width='97'
                            height='30'
                            viewBox='0 0 97 30'
                            fill='none'
                            xmlns='http://www.w3.org/2000/svg'
                          >
                            <path
                              d='M97 10.834C97 5.03499 92.299 0.333984 86.5 0.333984H0V21.334H86.5C92.299 21.334 97 16.633 97 10.834V10.834Z'
                              fill='#F3B64C'
                            />
                            <path
                              d='M9 21.2396L8.96801 25.2863L8.93511 29.334C6.24431 27.2311 3.78569 25.2904 1.09489 23.1875C1.09489 19.5697 1.36084 15.8235 1.88912 12.334L9 21.2396Z'
                              fill='#855400'
                            />
                          </svg>
                          <span className='absolute inset-0 flex items-center justify-center text-neutral-950 text-xs font-semibold'>
                            Best Portfolio
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Info Container */}
                  <div className='bg-neutral-100 rounded-3xl p-4 lg:p-6 transition-all duration-300 group-hover:bg-neutral-200/50'>
                    <div className='flex items-center justify-between'>
                      <div className='flex-1 space-y-3'>
                        <h3 className='text-neutral-950 text-lg lg:text-xl font-bold group-hover:text-primary-300 transition-colors duration-300'>
                          {item.title}
                        </h3>
                        <div className='w-full h-px bg-neutral-300 group-hover:bg-primary-300/30 transition-colors duration-300'></div>
                        <div className='space-y-1'>
                          <p className='text-neutral-600 text-sm font-medium'>
                            {item.description}
                          </p>
                          <span className='text-neutral-500 text-xs'>
                            {item.category}
                          </span>
                        </div>

                        {/* Technologies */}
                        <div className='flex flex-wrap gap-1'>
                          {item.technologies.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className='bg-white text-neutral-700 text-xs px-2 py-1 rounded-full'
                            >
                              {tech}
                            </span>
                          ))}
                          {item.technologies.length > 3 && (
                            <span className='text-neutral-500 text-xs px-2 py-1'>
                              +{item.technologies.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>

                      <motion.div
                        className='bg-primary-300 rounded-full p-3 group-hover:bg-primary-400 transition-colors duration-300'
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ArrowRight className='text-white' size={20} />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
