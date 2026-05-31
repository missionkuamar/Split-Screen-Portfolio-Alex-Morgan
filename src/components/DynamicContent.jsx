// components/DynamicContent.jsx
import React, { useState, useEffect } from 'react';

const DynamicContent = () => {
  // Active tab state: projects | skills | contact
  const [activeTab, setActiveTab] = useState(() => {
    const saved = localStorage.getItem('portfolio-active-tab');
    return (saved === 'projects' || saved === 'skills' || saved === 'contact') ? saved : 'projects';
  });
  
  // Save active tab preference to localStorage
  useEffect(() => {
    localStorage.setItem('portfolio-active-tab', activeTab);
  }, [activeTab]);
  
  // Projects Data (can be extended)
  const projects = [
    { id: 1, title: 'Split-Screen Portfolio', description: 'Responsive React app with dark mode, localStorage and TailwindCSS. Features dynamic content switching.', tech: 'React, Tailwind, Vite', icon: 'fas fa-laptop-code' },
    { id: 2, title: 'AI Image Generator', description: 'Full-stack MERN application that generates images using OpenAI DALL-E API with gallery sharing.', tech: 'MongoDB, Express, React, Node', icon: 'fas fa-robot' },
    { id: 3, title: 'EcoTrack Dashboard', description: 'Carbon footprint tracker with interactive charts, user authentication and real-time data visualization.', tech: 'Next.js, Chart.js, Prisma', icon: 'fas fa-chart-line' },
    { id: 4, title: 'Mobile Eats', description: 'Food delivery PWA with offline support, push notifications and payment gateway integration.', tech: 'React Native, Expo, Stripe', icon: 'fas fa-mobile-alt' }
  ];
  
  // Skills array
  const skills = [
    { name: 'React / Next.js', level: 90, color: 'bg-indigo-500' },
    { name: 'TailwindCSS', level: 95, color: 'bg-teal-500' },
    { name: 'Node.js & Express', level: 85, color: 'bg-green-500' },
    { name: 'Python / Django', level: 75, color: 'bg-blue-500' },
    { name: 'TypeScript', level: 80, color: 'bg-sky-500' },
    { name: 'GraphQL', level: 70, color: 'bg-purple-500' }
  ];
  
  // Simple contact form with localStorage persistence for messages (demo)
  const [contactMsg, setContactMsg] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  
  const handleContactChange = (e) => {
    setContactMsg({ ...contactMsg, [e.target.name]: e.target.value });
  };
  
  const handleContactSubmit = (e) => {
    e.preventDefault();
    if(contactMsg.name && contactMsg.email && contactMsg.message) {
      // Store message in localStorage (simulate saved inquiries)
      const existingMessages = JSON.parse(localStorage.getItem('contact-messages') || '[]');
      const newMessage = { ...contactMsg, id: Date.now(), date: new Date().toISOString() };
      existingMessages.push(newMessage);
      localStorage.setItem('contact-messages', JSON.stringify(existingMessages));
      setSubmitted(true);
      setContactMsg({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    }
  };
  
  return (
    <div className="h-full w-full p-6 sm:p-8 md:p-10 lg:p-12">
      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-700 mb-8 pb-2">
        <button
          onClick={() => setActiveTab('projects')}
          className={`flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-t-lg transition-all duration-200 ${
            activeTab === 'projects' 
              ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400 bg-indigo-50/50 dark:bg-indigo-900/20' 
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          <i className="fas fa-folder-open"></i> Projects
        </button>
        <button
          onClick={() => setActiveTab('skills')}
          className={`flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-t-lg transition-all duration-200 ${
            activeTab === 'skills' 
              ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400 bg-indigo-50/50 dark:bg-indigo-900/20' 
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          <i className="fas fa-code"></i> Skills
        </button>
        <button
          onClick={() => setActiveTab('contact')}
          className={`flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-t-lg transition-all duration-200 ${
            activeTab === 'contact' 
              ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400 bg-indigo-50/50 dark:bg-indigo-900/20' 
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          <i className="fas fa-envelope"></i> Contact
        </button>
      </div>
      
      {/* Dynamic Content Panel */}
      <div className="animate-fade-in">
        {activeTab === 'projects' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
              <i className="fas fa-rocket text-indigo-500"></i> Featured Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map(project => (
                <div key={project.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-shadow p-5 border border-gray-100 dark:border-gray-700">
                  <div className="flex items-start gap-3 mb-3">
                    <i className={`${project.icon} text-2xl text-indigo-500`}></i>
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-white">{project.title}</h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="text-xs bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-2 py-1 rounded-full">{project.tech}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {activeTab === 'skills' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
              <i className="fas fa-chart-simple text-indigo-500"></i> Technical Proficiency
            </h2>
            <div className="space-y-5">
              {skills.map((skill, idx) => (
                <div key={idx}>
                  <div className="flex justify-between mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                    <div className={`${skill.color} h-2.5 rounded-full transition-all duration-700 ease-out`} style={{ width: `${skill.level}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 p-5 bg-indigo-50 dark:bg-indigo-950/30 rounded-xl">
              <p className="text-sm text-gray-700 dark:text-gray-200 flex items-center gap-2"><i className="fas fa-lightbulb text-yellow-500"></i> Always learning: Currently diving deep into Web3 and Rust.</p>
            </div>
          </div>
        )}
        
        {activeTab === 'contact' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2 flex items-center gap-2">
              <i className="fas fa-paper-plane text-indigo-500"></i> Get In Touch
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">I'm always open to new opportunities and collaborations.</p>
            
            {submitted && (
              <div className="mb-5 bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 p-3 rounded-xl flex items-center gap-2 animate-pulse">
                <i className="fas fa-check-circle"></i> Message sent successfully! (saved to localStorage)
              </div>
            )}
            
            <form onSubmit={handleContactSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Your Name *</label>
                <input type="text" name="name" value={contactMsg.name} onChange={handleContactChange} required className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address *</label>
                <input type="email" name="email" value={contactMsg.email} onChange={handleContactChange} required className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message *</label>
                <textarea rows="4" name="message" value={contactMsg.message} onChange={handleContactChange} required className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition" />
              </div>
              <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                <i className="fas fa-send"></i> Send Message
              </button>
            </form>
            <div className="mt-6 text-center text-xs text-gray-500 dark:text-gray-400">
              <i className="fas fa-database"></i> Your messages persist in localStorage
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DynamicContent;