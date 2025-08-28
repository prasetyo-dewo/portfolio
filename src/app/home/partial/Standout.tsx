import { Check, X, User } from 'lucide-react';

export default function Standout() {
  const withMeFeatures = [
    'React Expert',
    'Precise Website Implementation',
    'TypeScript Proficiency',
    'Clean, Maintainable Code',
    'Responsive Website Development',
    'Performance Optimization',
    'UI Design Proficiency (Figma)',
  ];

  const anotherTalentFeatures = [
    'Basic React Knowledge',
    'Inconsistent Design Translation',
    'Little to No TypeScript Knowledge',
    'Unstructured Code',
    'Inconsistent Responsiveness',
    'Slow and Heavy Websites',
    'No Design Skills',
  ];

  return (
    <section className='bg-white py-10 px-4'>
      <div className='text-center space-y-2 mb-6'>
        <h2 className='text-neutral-950 text-2xl font-bold'>
          More Than Just Code
        </h2>
        <p className='text-neutral-950 text-sm'>
          We care about design, performance, and user experience all in one.
        </p>
      </div>

      <div className='mt-12 flex flex-col lg:flex-row gap-8 custom-shadow'>
        {/* Kolom Kiri: With Me */}
        <div className='bg-[#f7e0b5] rounded-2xl p-8 flex-1'>
          {/* With Me Column */}
          <div className='bg-secondary-100 rounded-2xl p-8 text-center space-y-6'>
            <div className='space-y-3'>
              <h3 className='text-neutral-950 text-lg font-bold'>With Me</h3>
              <div className='w-20 h-20 bg-primary-300 rounded-full mx-auto flex items-center justify-center relative overflow-hidden'>
                <img
                  src='https://api.builder.io/api/v1/image/assets/TEMP/dfd1f1a3f0b4da328fef812a001c9dbc458f1671?width=131'
                  alt='Profile'
                  className='w-16 h-20 object-cover absolute'
                />
              </div>
            </div>

            <div className='space-y-3'>
              {withMeFeatures.map((feature, index) => (
                <div
                  key={index}
                  className='flex items-center justify-center gap-3'
                >
                  <Check className='text-neutral-950 flex-shrink-0' size={24} />
                  <span className='text-neutral-950 text-base font-semibold text-center'>
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className='bg-white border border-neutral-300 rounded-2xl p-8 text-center space-y-6'>
          {/* Another Talent Column */}
          <div className='bg-white '>
            <div className='space-y-3'>
              <h3 className='text-neutral-950 text-lg font-semibold'>
                Another Talent
              </h3>
              <div className='w-20 h-20 bg-neutral-300 rounded-full mx-auto flex items-center justify-center'>
                <User className='text-white' size={45} />
              </div>
            </div>

            <div className='space-y-3'>
              {anotherTalentFeatures.map((feature, index) => (
                <div
                  key={index}
                  className='flex items-center justify-center gap-3'
                >
                  <X className='text-red-500 flex-shrink-0' size={24} />
                  <span className='text-neutral-950 text-base font-semibold text-center'>
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
