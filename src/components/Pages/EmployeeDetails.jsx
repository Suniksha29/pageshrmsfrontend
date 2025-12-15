import React from 'react';
import { 
  Mail, Phone, User, Award, Calendar, 
  Users, FileText, BarChart, Star, ChevronRight 
} from 'lucide-react';

const EmployeeProfile = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">John Smith</h1>
          <p className="text-lg text-gray-600 mt-1">Senior Software Engineer</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Column */}
          <div className="lg:w-2/3">
            {/* Employee Info Card */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">JS</span>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-gray-500">ID:</span>
                      <span className="text-gray-900">12345</span>
                    </div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-gray-500">Dept:</span>
                      <span className="text-gray-900">Engineering</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-gray-500">Joined:</span>
                      <span className="text-gray-900">Jan 15, 2021</span>
                    </div>
                  </div>
                </div>
                <button className="mt-4 md:mt-0 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition duration-200">
                  Edit Profile
                </button>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-50 rounded-lg">
                      <Mail className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="text-gray-900">john.smith@example.com</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-50 rounded-lg">
                      <Phone className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="text-gray-900">(123) 456-7890</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-50 rounded-lg">
                      <User className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Manager</p>
                      <p className="text-gray-900">Jane Doe</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Overview Section */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Overview</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition duration-200">
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <FileText className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Documents</p>
                    <p className="text-sm text-gray-500">View & manage files</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 ml-auto" />
                </div>
                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition duration-200">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <BarChart className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Performance</p>
                    <p className="text-sm text-gray-500">Reviews & metrics</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 ml-auto" />
                </div>
                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition duration-200">
                  <div className="p-3 bg-amber-50 rounded-lg">
                    <Star className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Notes</p>
                    <p className="text-sm text-gray-500">Internal notes</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 ml-auto" />
                </div>
              </div>
            </div>

            {/* Team Members Section */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Team Members</h3>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-500 mb-1">Projects</p>
                    <p className="text-2xl font-bold text-gray-900">8</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-500 mb-1">Attendance</p>
                    <p className="text-2xl font-bold text-gray-900">98.5%</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-500 mb-1">Training</p>
                    <p className="text-2xl font-bold text-gray-900">5 / 8</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-4 border rounded-lg">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">JD</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">Jane Doe</p>
                      <p className="text-sm text-gray-500">Team Lead</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-4 border rounded-lg">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">PJ</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">Peter Jones</p>
                      <p className="text-sm text-gray-500">Software Engineer</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:w-1/3">
            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Stats</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-sm font-medium text-gray-700">Leave Taken</p>
                    <p className="text-sm font-semibold text-gray-900">12 / 20</p>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-sm font-medium text-gray-700">Reward Points</p>
                    <p className="text-sm font-semibold text-gray-900">1,250</p>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className="bg-amber-500 h-2.5 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center space-x-2 mb-3">
                    <Award className="w-5 h-5 text-amber-500" />
                    <p className="font-medium text-gray-800">Awards Won</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-sm">Top Performer Q2</span>
                    <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">Innovation Award</span>
                    <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm">Team Player</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Upcoming Events</h3>
                <Calendar className="w-5 h-5 text-gray-400" />
              </div>
              
              <div className="space-y-5">
                <div className="flex space-x-4">
                  <div className="flex flex-col items-center min-w-14">
                    <div className="text-sm font-semibold text-blue-700">JUL</div>
                    <div className="text-xl font-bold text-gray-900">25</div>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Quarterly All-Hands</p>
                    <p className="text-sm text-gray-500">10:00 AM - Town Hall</p>
                  </div>
                </div>
                
                <div className="flex space-x-4">
                  <div className="min-w-14">
                    <div className="text-sm font-semibold text-blue-700">Aug 02</div>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Engineering Offsite</p>
                    <p className="text-sm text-gray-500">Full Day - Mountain View</p>
                  </div>
                </div>
                
                <div className="flex space-x-4">
                  <div className="min-w-14">
                    <div className="text-sm font-semibold text-blue-700">Aug 15</div>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Summer BBQ Party</p>
                    <p className="text-sm text-gray-500">5:00 PM - Office Patio</p>
                  </div>
                </div>
              </div>
              
              <button className="w-full mt-6 py-2.5 border border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition duration-200">
                View All Events
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;