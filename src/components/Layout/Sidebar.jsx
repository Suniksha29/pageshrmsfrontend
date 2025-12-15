import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Users, MessageSquare, Award, Gift, 
  FileText, Calendar, Bell, Settings, LogOut 
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { icon: <Users size={20} />, label: 'Employees', path: '/employees' },
    { icon: <MessageSquare size={20} />, label: 'Comments', path: '/comments' },
    { icon: <Award size={20} />, label: 'Promotions', path: '/promotion' },
    { icon: <Gift size={20} />, label: 'Rewards', path: '/redeem' },
    { icon: <FileText size={20} />, label: 'New Post', path: '/new-post' },
    { icon: <Calendar size={20} />, label: 'Saved Events', path: '/saved-events' },
    { icon: <Bell size={20} />, label: 'Event Reminders', path: '/event-reminders' },
    { icon: <Settings size={20} />, label: 'Settings', path: '/settings' },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 fixed h-screen overflow-y-auto">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">HRMS</h1>
            <p className="text-sm text-gray-500 mt-1">Dashboard</p>
          </div>
          <div className="relative">
            <Bell size={20} className="text-gray-600" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 px-2">Menu</h3>
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center px-4 py-3 rounded-lg transition-all duration-300 ${
                  location.pathname === item.path
                    ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-500'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className={`mr-3 ${location.pathname === item.path ? 'text-blue-600' : 'text-gray-600'}`}>
                  {item.icon}
                </span>
                <span className="font-medium text-sm">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Profile Completion Section */}
      <div className="mt-8 px-6 py-4">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Profile Status</h3>
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
          <p className="text-sm text-blue-700 font-medium">Complete your profile</p>
          <div className="w-full bg-blue-200 rounded-full h-2 mt-3">
            <div className="bg-blue-600 h-2 rounded-full w-3/4 transition-all duration-500"></div>
          </div>
          <p className="text-xs text-blue-600 mt-2 font-medium">75% completed</p>
        </div>
      </div>

      {/* Logout */}
      <div className="absolute bottom-0 w-full p-6 border-t border-gray-200 bg-white">
        <button className="flex items-center w-full px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-300 font-medium">
          <LogOut size={20} className="mr-3" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;