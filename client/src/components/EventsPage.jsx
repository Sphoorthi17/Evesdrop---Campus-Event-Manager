import React, { useState, useEffect } from 'react';
import axios from 'axios';
import EventCard from './EventCard';

function EventsPage({ setSelectedEvent, setCurrentPage, searchTerm, setSearchTerm, filterCategory, setFilterCategory }) {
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

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.club.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || event.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          All Events
        </h1>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Discover and register for exciting campus events
        </p>

        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-6 py-3 rounded-full border-2 border-purple-200 focus:border-purple-500 focus:outline-none"
          />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-6 py-3 rounded-full border-2 border-purple-200 focus:border-purple-500 focus:outline-none bg-white"
          >
            <option value="all">All Categories</option>
            <option value="hackathon">Hackathons</option>
            <option value="workshop">Workshops</option>
            <option value="cultural">Cultural</option>
          </select>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-500">Loading events...</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map(event => (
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

            {filteredEvents.length === 0 && (
              <div className="text-center py-20">
                <p className="text-2xl text-gray-500">No events found</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default EventsPage;