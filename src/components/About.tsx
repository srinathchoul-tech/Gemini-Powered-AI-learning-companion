import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative bg-white dark:bg-gray-900">
      <div className="absolute inset-0 overflow-hidden z-0">
        <div className="absolute top-0 right-0 w-72 h-72 bg-sky-200/30 dark:bg-sky-800/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-green-200/30 dark:bg-green-800/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">About <span className="text-sky-500">Me</span></h2>
          <p className="max-w-2xl mx-auto text-lg opacity-80">My journey, my passion, and what drives me forward.</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="rounded-xl overflow-hidden shadow-xl transform -rotate-2 hover:rotate-0 transition-all duration-500 z-10 relative">
              <img 
                src="https://images.pexels.com/photos/4974912/pexels-photo-4974912.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750" 
                alt="John Doe" 
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-lavender-400 dark:bg-lavender-600 rounded-xl transform rotate-2 hover:rotate-0 transition-all duration-500 -z-10"></div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-6">Hello there! I'm John Doe</h3>
            
            <p className="mb-6 text-lg">
              I'm a passionate <span className="text-sky-500 font-medium">Frontend Developer</span> with 5+ years of experience, 
              specializing in creating engaging and user-friendly web experiences that make a difference.
            </p>
            
            <p className="mb-6 text-lg">
              My journey in web development began when I built my first website at 16. 
              Since then, I've been captivated by the perfect blend of creativity and logic that 
              coding offers, and I've never looked back.
            </p>
            
            <p className="mb-8 text-lg">
              When I'm not coding, you'll find me hiking in nature, experimenting with photography,
              or enjoying a good book. These activities keep me inspired and bring fresh perspectives to my work.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
                <p className="font-medium text-sky-500 mb-1">Email</p>
                <p className="opacity-80">contact@johndoe.com</p>
              </div>
              <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
                <p className="font-medium text-green-500 mb-1">Location</p>
                <p className="opacity-80">San Francisco, CA</p>
              </div>
              <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
                <p className="font-medium text-lavender-500 mb-1">Freelance</p>
                <p className="opacity-80">Available</p>
              </div>
              <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
                <p className="font-medium text-sky-500 mb-1">Experience</p>
                <p className="opacity-80">5+ Years</p>
              </div>
            </div>
            
            <a 
              href="#contact" 
              className="inline-block px-8 py-3 rounded-lg bg-gradient-to-r from-green-500 to-green-600 text-white font-medium hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Let's Connect
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;