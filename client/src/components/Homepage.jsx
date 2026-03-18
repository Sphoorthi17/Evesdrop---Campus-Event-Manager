import React, { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import axios from 'axios';
import EventCard from './EventCard';

function Homepage({ setCurrentPage, setSelectedEvent }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await axios.get('/api/events');
      setEvents(response.data);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const featuredEvents = events.slice(0, 3);

  return (
    <div>
      <section className="relative bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-6xl font-extrabold text-white-600 mb-4 text-center">
              EvesDrop
          </h1>
          <h2 className="text-2xl md:text-6xl font-bold mb-6">
            Discover Campus Events
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-purple-100">
            Join workshops, hackathons, and cultural celebrations
          </p>
          <button 
            onClick={() => setCurrentPage('events')}
            className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transform hover:scale-105 transition"
          >
            Explore Events
          </button>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl font-bold text-purple-600 mb-2">{events.length}+</div>
              <div className="text-gray-600">Upcoming Events</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">10+</div>
              <div className="text-gray-600">Active Clubs</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-pink-600 mb-2">1000+</div>
              <div className="text-gray-600">Participants</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Featured Events
          </h2>
          {loading ? (
            <div className="text-center py-20">
              <p className="text-xl text-gray-500">Loading events...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredEvents.map(event => (
                <EventCard 
                  key={event._id} 
                  event={event} 
                  onClick={() => {
                    setSelectedEvent(event);
                    setCurrentPage('eventDetails');
                  }}
                />
              ))}
            </div>
          )}
          <div className="text-center mt-12">
            <button 
              onClick={() => setCurrentPage('events')}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition inline-flex items-center space-x-2"
            >
              <span>View All Events</span>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Event Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-8 rounded-2xl hover:shadow-2xl transform hover:scale-105 transition cursor-pointer">
              <div className="text-5xl mb-4">💻</div>
              <h3 className="text-2xl font-bold mb-2">Hackathons</h3>
              <p>24-hour coding challenges</p>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-8 rounded-2xl hover:shadow-2xl transform hover:scale-105 transition cursor-pointer">
              <div className="text-5xl mb-4">📚</div>
              <h3 className="text-2xl font-bold mb-2">Workshops</h3>
              <p>Learn new skills and tools</p>
            </div>
            <div className="bg-gradient-to-br from-pink-500 to-pink-600 text-white p-8 rounded-2xl hover:shadow-2xl transform hover:scale-105 transition cursor-pointer">
              <div className="text-5xl mb-4">🎭</div>
              <h3 className="text-2xl font-bold mb-2">Cultural</h3>
              <p>Celebrations and performances</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">EvesDrop</h3>
          <p className="text-gray-400 mb-6">Your gateway to campus activities</p>
          <div className="text-gray-500 text-sm">
            © 2025 Campus Events. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Homepage;