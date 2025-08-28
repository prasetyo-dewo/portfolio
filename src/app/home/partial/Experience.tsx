'use client';
import Image, { StaticImageData } from 'next/image';
import { experienceData } from '@/components/constants/experience-data';

export default function Experience() {
  return (
    <section className='bg-[#0A0D12] text-white py-16'>
      <div className='container mx-auto px-6'>
        {/* Heading */}
        <div className='flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6'>
          <h2 className='text-3xl md:text-4xl font-bold'>
            Experiences That <br />
            <span className='text-yellow-500'>Shaped Me!</span>
          </h2>
          <p className='text-gray-400 max-w-md'>
            From startups to side projects, every step has been a chance to
            learn, build, and level up.
          </p>
        </div>

        {/* Experience List */}
        <div className='flex flex-col divide-y divide-gray-700'>
          {experienceData.map((exp) => (
            <div key={exp.id} className='flex flex-col md:flex-row gap-6 py-8'>
              {/* Left Info */}
              <div className='w-full md:w-1/4'>
                <p className='text-sm text-gray-400'>{exp.duration}</p>
                <p className='font-semibold text-lg'>{exp.title}</p>
              </div>

              {/* Logo */}
              <div className='w-full md:w-1/4 flex items-center'>
                <div className='border border-gray-700 rounded-xl p-4 flex items-center justify-center w-[160px] h-[80px]'>
                  <Image
                    src={exp.logoImage}
                    alt={exp.title}
                    className='max-h-10 object-contain'
                  />
                </div>
              </div>

              {/* Description */}
              <div className='w-full md:w-2/4'>
                <p className='text-gray-300 text-sm leading-relaxed'>
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
