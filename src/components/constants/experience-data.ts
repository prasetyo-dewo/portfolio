import { StaticImageData } from 'next/image';

import logoSlack from '@/../public/icons/Slack.svg';
import logoAirBnb from '@/../public/icons/Airbnb.svg';
import logoAirTasker from '@/../public/icons/Airtasker.svg';

type Experience = {
  id: string;
  title: string;
  duration: string;
  description: string;
  logoImage: StaticImageData;
};

export const experienceData: Experience[] = [
  {
    id: '01',
    title: 'Frontend Developer',
    duration: 'Jan 2022 - Present',
    description:
      'Built responsive web interfaces using modern frameworks like React.js, ensuring seamless integration with backend systems. Optimized performance, implemented accessible designs, and delivered clean, reusable code to enhance user experience and scalability.',
    logoImage: logoAirBnb,
  },
  {
    id: '02',
    title: 'Frontend Developer',
    duration: 'Jan 2022 - Present',
    description:
      'Built responsive web interfaces using modern frameworks like React.js, ensuring seamless integration with backend systems. Optimized performance, implemented accessible designs, and delivered clean, reusable code to enhance user experience and scalability.',
    logoImage: logoAirTasker,
  },
  {
    id: '03',
    title: 'Frontend Developer',
    duration: 'Jan 2022 - Present',
    description:
      'Built responsive web interfaces using modern frameworks like React.js, ensuring seamless integration with backend systems. Optimized performance, implemented accessible designs, and delivered clean, reusable code to enhance user experience and scalability.',
    logoImage: logoSlack,
  },
];
