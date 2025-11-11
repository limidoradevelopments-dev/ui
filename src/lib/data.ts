export type Project = {
  slug: string;
  title: string;
  category: string;
  skills: string[];
  description: string;
  longDescription: string;
  image: string;
  images: string[];
  liveUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: 'dynamic-dashboard',
    title: 'Dynamic Data Dashboard',
    category: 'Web Application',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Recharts'],
    description: 'An interactive dashboard for visualizing complex datasets with dynamic filtering.',
    longDescription: 'This project involved building a highly interactive and performant data dashboard from the ground up. The main challenge was to handle large datasets on the client-side without sacrificing performance. By leveraging Next.js for server-side rendering and static generation, and Recharts for data visualization, the application provides a seamless user experience. State management was handled with React Context to provide dynamic filtering capabilities across multiple components.',
    image: 'project-1',
    images: ['project-1', 'project-3'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    slug: 'e-commerce-platform',
    title: 'E-commerce Platform',
    category: 'Web Development',
    skills: ['Next.js', 'Zod', 'Stripe', 'PostgreSQL'],
    description: 'A full-stack e-commerce solution with a custom CMS and payment integration.',
    longDescription: 'A complete e-commerce platform featuring product management, a shopping cart, and secure payments with Stripe. The backend is built with Next.js API routes and a PostgreSQL database, providing a robust system for managing orders and users. The custom CMS allows for easy product updates. The frontend is built for speed and responsiveness, ensuring a great shopping experience on all devices.',
    image: 'project-5',
    images: ['project-5'],
    liveUrl: '#',
  },
  {
    slug: 'mobile-banking-app',
    title: 'Mobile Banking App',
    category: 'UI/UX Design',
    skills: ['Figma', 'UI/UX', 'Prototyping'],
    description: 'A concept design for a modern, user-friendly mobile banking application.',
    longDescription: 'This was a UI/UX case study focused on redesigning the mobile banking experience. The process started with user research and creating personas, followed by wireframing and prototyping in Figma. The final design prioritizes ease of use, security, and a clean visual hierarchy, resulting in a prototype that was well-received in user testing sessions.',
    image: 'project-4',
    images: ['project-4'],
  },
  {
    slug: 'architectural-viz',
    title: 'Architectural Visualization',
    category: '3D Modeling',
    skills: ['Blender', '3D Rendering', 'Photoshop'],
    description: 'Realistic 3D visualizations of modern architectural designs.',
    longDescription: 'This project showcases a series of photorealistic architectural visualizations. Using Blender for 3D modeling and Cycles for rendering, I created detailed interior and exterior scenes. Post-production in Photoshop was used to enhance lighting and atmosphere, bringing the architectural concepts to life.',
    image: 'project-2',
    images: ['project-2'],
  },
    {
    slug: 'social-media-aggregator',
    title: 'Social Media Aggregator',
    category: 'Web Application',
    skills: ['React', 'Firebase', 'APIs'],
    description: 'A platform that aggregates content from various social media APIs into a unified feed.',
    longDescription: 'This application connects to multiple social media APIs (Twitter, Instagram) to fetch and display user content in a single, elegant interface. It uses Firebase for authentication and real-time data synchronization. The challenge was to handle different API response structures and rate limits, which was solved by creating a flexible backend service to normalize the data.',
    image: 'project-6',
    images: ['project-6'],
    repoUrl: '#',
  },
  {
    slug: 'portfolio-website-v2',
    title: 'Portfolio Website v2',
    category: 'Web Development',
    skills: ['GSAP', 'Next.js', 'Framer Motion'],
    description: 'A previous version of my personal portfolio with a focus on advanced animations.',
    longDescription: 'This project was an exploration of advanced web animations using GSAP and Framer Motion. The goal was to create a memorable and engaging user experience through fluid page transitions and interactive micro-animations. Built with Next.js, the site is fully responsive and optimized for performance.',
    image: 'project-3',
    images: ['project-3', 'project-1'],
    liveUrl: '#',
    repoUrl: '#',
  },
];

export const categories = [
  'All',
  'Web Development',
  'Web Application',
  'UI/UX Design',
  '3D Modeling',
];

export type Skill = {
  name: string;
  level: number;
  description: string;
};

export const skills: Skill[] = [
  { name: 'TypeScript', level: 95, description: 'For robust, scalable, and maintainable codebases.' },
  { name: 'React & Next.js', level: 90, description: 'Building performant and modern web applications.' },
  { name:g: 'User Interface & Experience', level: 85, description: 'Crafting intuitive and beautiful user interfaces.' },
  { name: 'Tailwind CSS', level: 95, description: 'For rapid and utility-first UI development.' },
  { name: 'Node.js', level: 80, description: 'Developing server-side logic and APIs.' },
  { name: 'Databases (SQL & NoSQL)', level: 75, description: 'Designing and managing data persistence.' },
];
