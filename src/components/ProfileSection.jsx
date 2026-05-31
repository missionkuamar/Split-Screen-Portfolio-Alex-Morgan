// components/ProfileSection.jsx
import React, { useState, useEffect } from 'react';
import { useTheme } from '../App';

const ProfileSection = () => {
  const { theme } = useTheme();
  
  // Profile data from localStorage (with defaults)
  const [profile, setProfile] = useState({
    name: 'Alex Morgan',
    title: 'Full Stack Developer & UI Architect',
    bio: 'Crafting digital experiences with React, Tailwind, and modern web technologies. 8+ years of turning ideas into responsive, performant applications.',
    avatar: 'https://ui-avatars.com/api/?background=6366f1&color=fff&bold=true&size=120&name=Alex+M',
    email: 'alex.morgan@portfolio.dev',
    location: 'San Francisco, CA',
    social: {
      github: 'https://github.com/alexmorgan',
      linkedin: 'https://linkedin.com/in/alexmorgan',
      twitter: 'https://twitter.com/alexmorgan'
    }
  });
  
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(profile);
  
  // Load profile from localStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('user-profile');
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        setProfile(parsed);
        setEditForm(parsed);
      } catch(e) { console.error('Failed to load profile'); }
    }
  }, []);
  
  // Save profile to localStorage whenever it changes
  const saveProfileToStorage = (newProfile) => {
    localStorage.setItem('user-profile', JSON.stringify(newProfile));
    setProfile(newProfile);
  };
  
  const handleEditSubmit = (e) => {
    e.preventDefault();
    saveProfileToStorage(editForm);
    setIsEditing(false);
  };
  
  const handleCancel = () => {
    setEditForm(profile);
    setIsEditing(false);
  };
  
  return (
    <div className="flex flex-col items-center justify-start p-6 sm:p-8 md:p-10 lg:p-12 h-full">
      {/* Avatar Section */}
      <div className="relative group mb-6">
        <img 
          src={profile.avatar} 
          alt={profile.name}
          className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover ring-4 ring-indigo-500/20 dark:ring-indigo-400/30 shadow-xl transition-transform duration-300 hover:scale-105"
        />
        <button 
          onClick={() => setIsEditing(true)}
          className="absolute bottom-2 right-2 bg-indigo-600 text-white p-2 rounded-full shadow-lg hover:bg-indigo-700 transition-all duration-200"
          aria-label="Edit profile"
        >
          <i className="fas fa-pen text-xs sm:text-sm"></i>
        </button>
      </div>
      
      {!isEditing ? (
        /* Display Mode */
        <div className="text-center w-full max-w-md mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white mb-2 tracking-tight">
            {profile.name}
          </h1>
          <p className="text-indigo-600 dark:text-indigo-400 font-medium text-base sm:text-lg mb-4">
            {profile.title}
          </p>
          <div className="w-16 h-1 bg-indigo-500 rounded-full mx-auto mb-6"></div>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-6 px-2">
            {profile.bio}
          </p>
          
          <div className="space-y-3 text-left bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-5 w-full">
            <div className="flex items-center gap-3 text-gray-700 dark:text-gray-200">
              <i className="fas fa-envelope w-5 text-indigo-500"></i>
              <span className="text-sm break-all">{profile.email}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700 dark:text-gray-200">
              <i className="fas fa-map-marker-alt w-5 text-indigo-500"></i>
              <span className="text-sm">{profile.location}</span>
            </div>
            <div className="flex justify-center gap-6 mt-4 pt-2">
              {profile.social.github && (
                <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition text-xl">
                  <i className="fab fa-github"></i>
                </a>
              )}
              {profile.social.linkedin && (
                <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition text-xl">
                  <i className="fab fa-linkedin"></i>
                </a>
              )}
              {profile.social.twitter && (
                <a href={profile.social.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition text-xl">
                  <i className="fab fa-twitter"></i>
                </a>
              )}
            </div>
          </div>
          
          <button 
            onClick={() => setIsEditing(true)}
            className="mt-6 text-sm text-indigo-600 dark:text-indigo-400 font-medium hover:underline inline-flex items-center gap-1"
          >
            <i className="fas fa-user-edit"></i> Edit Profile
          </button>
        </div>
      ) : (
        /* Edit Mode Form */
        <form onSubmit={handleEditSubmit} className="w-full max-w-md space-y-4 bg-gray-50 dark:bg-gray-700/50 p-6 rounded-2xl">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">Edit Profile</h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
            <input type="text" value={editForm.name} onChange={(e) => setEditForm({...editForm, name: e.target.value})} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title</label>
            <input type="text" value={editForm.title} onChange={(e) => setEditForm({...editForm, title: e.target.value})} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Bio</label>
            <textarea rows="3" value={editForm.bio} onChange={(e) => setEditForm({...editForm, bio: e.target.value})} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
            <input type="email" value={editForm.email} onChange={(e) => setEditForm({...editForm, email: e.target.value})} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Location</label>
            <input type="text" value={editForm.location} onChange={(e) => setEditForm({...editForm, location: e.target.value})} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Avatar URL (UI Avatars works)</label>
            <input type="text" value={editForm.avatar} onChange={(e) => setEditForm({...editForm, avatar: e.target.value})} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
            <p className="text-xs text-gray-500 mt-1">Tip: https://ui-avatars.com/api/?background=6366f1&color=fff&name=Your+Name</p>
          </div>
          <div className="flex gap-3 pt-3">
            <button type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition">Save</button>
            <button type="button" onClick={handleCancel} className="flex-1 bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white hover:bg-gray-400 dark:hover:bg-gray-500 font-medium py-2 px-4 rounded-lg transition">Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
};

export default ProfileSection;