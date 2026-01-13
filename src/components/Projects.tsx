import React, { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoUrl: string;
  codeUrl: string;
  category: string;
}

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  
  const projects: Project[] = [
    {
      id: 1,
      title: 'E-Commerce Dashboard',
      description: 'A comprehensive dashboard for online store management with real-time analytics and inventory tracking.',
      image: 'https://images.pexels.com/photos/2004161/pexels-photo-2004161.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Redux'],
      demoUrl: 'https://example.com',
      codeUrl: 'https://github.com',
      category: 'web'
    },
    {
      id: 2,
      title: 'Travel Explorer App',
      description: 'An immersive travel application helping users discover and plan their perfect getaway with personalized recommendations.',
      image: 'https://images.pexels.com/photos/3935702/pexels-photo-3935702.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
      tags: ['React Native', 'Node.js', 'Firebase', 'Google Maps API'],
      demoUrl: 'https://example.com',
      codeUrl: 'https://github.com',
      category: 'mobile'
    },
    {
      id: 3,
      title: 'Freelance Portfolio',
      description: 'A minimalist portfolio website for a freelance photographer showcasing their work with a focus on visual storytelling.',
      image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
      tags: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
      demoUrl: 'https://example.com',
      codeUrl: 'https://github.com',
      category: 'web'
    },
    {
      id: 4,
      title: 'Task Management',
      description: 'A productivity tool for teams to manage projects, assign tasks, and track progress with intuitive kanban boards.',
      image: 'https://images.pexels.com/photos/6956353/pexels-photo-6956353.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
      tags: ['React', 'Express', 'MongoDB', 'Socket.io'],
      demoUrl: 'https://example.com',
      codeUrl: 'https://github.com',
      category: 'web'
    },
    {
      id: 5,
      title: 'Fitness Tracker',
      description: 'A comprehensive fitness application for tracking workouts, nutrition, and personal goals with detailed progress analytics.',
      image: 'https://images.pexels.com/photos/4498362/pexels-photo-4498362.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
      tags: ['React Native', 'Firebase', 'HealthKit', 'Google Fit'],
      demoUrl: 'https://example.com',
      codeUrl: 'https://github.com',
      category: 'mobile'
    },
    {
      id: 6,
      title: 'Restaurant Website',
      description: 'An elegant website for a high-end restaurant featuring online reservations, menu browsing, and customer reviews.',
      image: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
      tags: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Stripe'],
      demoUrl: 'https://example.com',
      codeUrl: 'https://github.com',
      category: 'web'
    },
  ];
  
  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);
  
  const filters = [
    { id: 'all', name: 'All Projects' },
    { id: 'web', name: 'Web Apps' },
    { id: 'mobile', name: 'Mobile Apps' },
  ];
  
  return (
    <section id="projects" className="py-24 relative bg-white dark:bg-gray-900">
      <div className="absolute inset-0 overflow-hidden z-0">
        <div className="absolute top-0 left-0 w-72 h-72 bg-green-200/30 dark:bg-green-800/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-sky-200/30 dark:bg-sky-800/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">My <span className="text-green-500">Projects</span></h2>
          <p className="max-w-2xl mx-auto text-lg opacity-80">A showcase of my best work and the problems I've solved.</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter.id 
                  ? 'bg-gradient-to-r from-green-500 to-sky-500 text-white shadow-md' 
                  : 'bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 shadow-sm'
              }`}
            >
              {filter.name}
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 w-full">
                    <div className="flex justify-between items-center">
                      <a 
                        href={project.demoUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors duration-300"
                      >
                        <ExternalLink className="h-5 w-5 text-white" />
                      </a>
                      <a 
                        href={project.codeUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors duration-300"
                      >
                        <Github className="h-5 w-5 text-white" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-green-500 transition-colors duration-300">{project.title}</h3>
                <p className="text-sm mb-4 opacity-80">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span 
                      key={tag} 
                      className="text-xs px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;