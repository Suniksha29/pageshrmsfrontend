import React, { useState } from 'react';
import { Heart, MapPin, Clock, Users } from 'lucide-react';

const SavedEventsPage = () => {
  const [activeTab, setActiveTab] = useState('registered');

  const registeredEvents = [
    { id: 1, title: 'Annual Planning 2024', venue: 'Conference Hall A', description: 'Join us for our annual planning session to set our goals for the upcoming year.', date: 'DEC 15, 2024', time: '10:00 AM - 4:00 PM', attendees: 42 },
    { id: 2, title: 'Holiday Party', venue: 'Grand Ballroom, Downtown', description: 'Let\'s celebrate the end of a great year together with food, music, and fun!', date: 'DEC 22, 2024', time: '6:00 PM onwards', attendees: 150 },
  ];

  const savedEvents = [
    { id: 3, title: 'Tech Innovation Workshop', venue: 'Online (Virtual Event)', description: 'A workshop to explore new technologies and foster innovation within the company.', date: 'JAN 10, 2024', time: '9:00 AM - 12:00 PM', attendees: 28 },
  ];

  const events = activeTab === 'registered' ? registeredEvents : savedEvents;

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-gray-900">Events & Registrations</h1>
        <p className="text-gray-600">Browse registered and saved events</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-blue-100">
        <div className="flex border-b-2 border-blue-200">
          <button
            onClick={() => setActiveTab('registered')}
            className={`flex-1 px-6 py-4 text-center font-semibold transition ${
              activeTab === 'registered'
                ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Registered Events
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={`flex-1 px-6 py-4 text-center font-semibold transition ${
              activeTab === 'saved'
                ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Saved for Later
          </button>
        </div>

        <div className="p-6 space-y-6">
          {events.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p>No {activeTab} events found</p>
            </div>
          ) : (
            events.map((event) => (
              <div key={event.id} className="border border-blue-200 rounded-xl p-6 hover:shadow-md transition bg-gradient-to-br from-blue-50 to-indigo-50">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                    <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      Registered
                    </span>
                  </div>
                  <button className="text-red-500 hover:text-red-700 transition">
                    <Heart size={24} fill="currentColor" />
                  </button>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-start gap-3 text-gray-700">
                    <MapPin size={18} className="text-blue-600 mt-1 flex-shrink-0" />
                    <p>{event.venue}</p>
                  </div>
                  <div className="flex items-start gap-3 text-gray-700">
                    <Clock size={18} className="text-blue-600 mt-1 flex-shrink-0" />
                    <p>{event.date} | {event.time}</p>
                  </div>
                  <div className="flex items-start gap-3 text-gray-700">
                    <Users size={18} className="text-blue-600 mt-1 flex-shrink-0" />
                    <p>{event.attendees} attendees</p>
                  </div>
                </div>

                <p className="text-gray-600 mb-4">{event.description}</p>

                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium">
                  View Details
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default SavedEventsPage;
