import React, { useState } from 'react';
import { Bell, Trash2, Plus, MapPin, Clock } from 'lucide-react';

const EventReminder = () => {
  const [reminders, setReminders] = useState([
    { id: 1, title: 'Annual HR Conclave starts at 10:00 AM today. Please be on time.', time: '10:00 AM', type: 'event' },
    { id: 2, title: 'Wellness Workshop scheduled for 3:00 PM. Don\'t forget to join!', time: '3:00 PM', type: 'event' },
    { id: 3, title: 'Leadership Training Program tomorrow at 9:30 AM. Bring your ID card.', time: '9:30 AM', type: 'upcoming' },
  ]);

  const [newReminder, setNewReminder] = useState({ title: '', time: '', type: 'event' });

  const handleAddReminder = (e) => {
    e.preventDefault();
    if (newReminder.title && newReminder.time) {
      setReminders([...reminders, { id: reminders.length + 1, ...newReminder }]);
      setNewReminder({ title: '', time: '', type: 'event' });
    }
  };

  const deleteReminder = (id) => {
    setReminders(reminders.filter(r => r.id !== id));
  };

  const upcomingEvents = [
    { id: 1, title: 'Annual HR Conclave 2025', description: 'A yearly gathering focused on company culture, employee engagement, and upcoming HR policies.', venue: 'Company Auditorium', time: '10:00 AM – 12:00 PM' },
    { id: 2, title: 'Employee Wellness Workshop', description: 'A health and mindfulness session dedicated to improve employee well-being and productivity.', venue: 'Conference Hall – 2nd Floor', time: '3:00 PM – 4:30 PM' },
    { id: 3, title: 'Leadership & Management Training', description: 'A training program for managers and team leads focusing on leadership skills and team coordination.', venue: 'Training Room – Block C', time: '9:30 AM – 12:00 PM' },
    { id: 4, title: 'Tech Innovation Day', description: 'Showcasing the latest digital initiatives that can upgrade across departments.', venue: 'Main Seminar Hall', time: '11:00 AM – 2:00 PM' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-gray-900">Event Reminder</h1>
        <p className="text-gray-600">Never miss an important event or deadline</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-blue-100 p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Bell size={24} className="text-blue-600" />
              Active Reminders
            </h2>
            <div className="space-y-3">
              {reminders.map((reminder) => (
                <div key={reminder.id} className="flex items-start gap-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                  <div className="flex-1">
                    <p className="text-gray-900 font-medium">{reminder.title}</p>
                    <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                      <Clock size={14} className="text-blue-600" />
                      <span>{reminder.time}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteReminder(reminder.id)}
                    className="text-red-500 hover:text-red-700 transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-blue-100 p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Reminder</h2>
            <form onSubmit={handleAddReminder} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Reminder Text</label>
                <input
                  type="text"
                  value={newReminder.title}
                  onChange={(e) => setNewReminder({...newReminder, title: e.target.value})}
                  placeholder="Enter reminder message..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Time</label>
                <input
                  type="time"
                  value={newReminder.time}
                  onChange={(e) => setNewReminder({...newReminder, time: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium flex items-center justify-center gap-2"
              >
                <Plus size={18} />
                Add Reminder
              </button>
            </form>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl shadow-lg p-6 text-white h-fit">
          <h3 className="text-xl font-bold mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div>
              <p className="text-blue-100 text-sm">Total Reminders</p>
              <p className="text-4xl font-bold">{reminders.length}</p>
            </div>
            <div>
              <p className="text-blue-100 text-sm">Upcoming Events</p>
              <p className="text-4xl font-bold">{upcomingEvents.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-blue-100 p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Upcoming Events</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="border border-blue-200 rounded-lg p-6 hover:shadow-md transition bg-gradient-to-br from-indigo-50 to-blue-50">
              <h3 className="font-bold text-gray-900 text-lg mb-2">{event.title}</h3>
              <p className="text-gray-600 mb-4 text-sm">{event.description}</p>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-blue-600" />
                  <span>{event.venue}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-blue-600" />
                  <span>{event.time}</span>
                </div>
              </div>
              <button className="mt-4 w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium">
                Add to Calendar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EventReminder;
