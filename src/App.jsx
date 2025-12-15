import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import EmployeeDetails from './components/Pages/EmployeeDetails';
import Comments from './components/Pages/Comments';
import Promotion from './components/Pages/Promotion';
import Redeem from './components/Pages/Redeem';
import NewPost from './components/Pages/Newpost';
import SavedEvents from './components/Pages/SavedEvents';
import EventReminder from './components/Pages/EventRemainder';
import Settings from './components/Pages/Settings';
import './App.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<EmployeeDetails />} />
          <Route path="/employees" element={<EmployeeDetails />} />
          <Route path="/comments" element={<Comments />} />
          <Route path="/promotion" element={<Promotion />} />
          <Route path="/redeem" element={<Redeem />} />
          <Route path="/new-post" element={<NewPost />} />
          <Route path="/saved-events" element={<SavedEvents />} />
          <Route path="/event-reminders" element={<EventReminder />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
