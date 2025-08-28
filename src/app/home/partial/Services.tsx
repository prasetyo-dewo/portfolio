export default function Services() {
  return (
    <section className='bg-white py-20'>
      {/* Heading */}
      <div className='container mx-auto px-4 text-center'>
        <h2 className='text-3xl md:text-4xl font-medium leading-relaxed max-w-4xl mx-auto'>
          As frontend developers , we bring designs to life with{' '}
          <span className='text-[#B76080]'>clean, responsive code</span> that
          blends creativity 🎨 with usability 🌟.
        </h2>
      </div>

      {/* 3 Columns */}
      <div className='container mx-auto px-4 mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 relative'>
        {/* Item 1 */}
        <div className='flex flex-col items-center text-center relative'>
          {/* Circle + Divider */}
          <div className='relative flex flex-col items-center'>
            <div className='w-14 h-14 flex items-center justify-center rounded-full border border-gray-300 bg-white z-10'>
              <span className='text-2xl'>⚙️</span>
            </div>
            {/* Divider line */}
            <div className='absolute top-14 w-px h-24 bg-gray-200' />
          </div>
          <h3 className='mt-20 text-lg font-bold'>
            COMPONENT-BASED DEVELOPMENT
          </h3>
          <p className='text-gray-600 mt-2 text-[16px] leading-relaxed max-w-xs'>
            Reusable, scalable code built with modern frameworks like React or
            Vue.
          </p>
        </div>

        {/* Item 2 */}
        <div className='flex flex-col items-center text-center relative'>
          <div className='relative flex flex-col items-center'>
            <div className='w-14 h-14 flex items-center justify-center rounded-full border border-gray-300 bg-white z-10'>
              <span className='text-2xl'>📱</span>
            </div>
            <div className='absolute top-14 w-px h-24 bg-gray-200' />
          </div>
          <h3 className='mt-20 text-lg font-bold'>
            RESPONSIVE & ACCESSIBLE DESIGN
          </h3>
          <p className='text-gray-600 mt-2 text-[16px] leading-relaxed max-w-xs'>
            Optimized layouts that work seamlessly across all screen sizes and
            devices.
          </p>
        </div>

        {/* Item 3 */}
        <div className='flex flex-col items-center text-center relative'>
          <div className='relative flex flex-col items-center'>
            <div className='w-14 h-14 flex items-center justify-center rounded-full border border-gray-300 bg-white z-10'>
              <span className='text-2xl'>🎨</span>
            </div>
            <div className='absolute top-14 w-px h-24 bg-gray-200' />
          </div>
          <h3 className='mt-20 text-lg font-bold'>
            PIXEL-PERFECT UI IMPLEMENTATION
          </h3>
          <p className='text-gray-600 mt-2 text-[16px] leading-relaxed max-w-xs'>
            Translating design into high-fidelity user interfaces with attention
            to detail.
          </p>
        </div>
      </div>
    </section>
  );
}
