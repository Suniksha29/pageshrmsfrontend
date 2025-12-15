import React from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, Search } from 'lucide-react';

const Header = () => {
  const location = useLocation();
  
  const pageTitles = {
    '/': 'Employee Details',
    '/employees': 'Employee Details',
    '/comments': 'Comments',
    '/promotion': 'Promotion Management',
    '/redeem': 'Rewards & Redemption',
    '/new-post': 'Create New Post',
    '/saved-events': 'Saved Events',
    '/event-reminders': 'Event Reminders',
    '/settings': 'Settings',
  };

  const currentTitle = pageTitles[location.pathname] || 'Dashboard';

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800">
          {currentTitle}
        </h2>
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search..." 
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <Bell size={20} className="text-gray-600" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white">
              A
            </div>
            <span className="text-gray-800 font-medium">Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;