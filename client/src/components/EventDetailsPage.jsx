import React from 'react';
import { Calendar, Clock, MapPin, Users, IndianRupee } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function EventDetailsPage({ event, setCurrentPage }) {
  const { isAuthenticated } = useAuth();
  const seatPercentage = (event.seats.available / event.seats.total) * 100;
  const isFastFilling = seatPercentage < 50;

  const handleRegister = () => {
    if (!isAuthenticated) {
      alert('Please login to register for events');
      setCurrentPage('login');
    } else {
      setCurrentPage('payment');
    }
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={() => setCurrentPage('events')}
          className="mb-6 text-purple-600 hover:text-purple-800 flex items-center space-x-2"
        >
          <span>← Back to Events</span>
        </button>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className={`${
            isFastFilling 
              ? 'bg-gradient-to-r from-red-500 to-orange-500' 
              : 'bg-gradient-to-r from-green-500 to-emerald-500'
          } text-white p-12 text-center`}>
            <div className="text-8xl mb-4">{event.image}</div>
            <h1 className="text-4xl font-bold mb-4">{event.name}</h1>
            <p className="text-xl text-white/90">{event.info}</p>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Calendar size={24} className="text-purple-600 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-800">Date</div>
                    <div className="text-gray-600">{event.date}</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock size={24} className="text-blue-600 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-800">Duration</div>
                    <div className="text-gray-600">{event.duration}</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin size={24} className="text-pink-600 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-800">Venue</div>
                    <div className="text-gray-600">{event.venue}</div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <IndianRupee size={24} className="text-green-600 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-800">Registration Fee</div>
                    <div className="text-2xl font-bold text-green-600">
                      {event.fee === 0 ? 'FREE' : `₹${event.fee}`}
                    </div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Users size={24} className={isFastFilling ? 'text-red-600 mt-1' : 'text-green-600 mt-1'} />
                  <div>
                    <div className="font-semibold text-gray-800">Seat Availability</div>
                    <div className={`text-xl font-bold ${isFastFilling ? 'text-red-600' : 'text-green-600'}`}>
                      {event.seats.available}/{event.seats.total} teams available
                    </div>
                    {isFastFilling && (
                      <div className="text-red-600 text-sm font-semibold mt-1">
                        🔥 Fast Filling!
                      </div>
                    )}
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-gray-800 mb-1">Eligibility</div>
                  <div className="text-gray-600">{event.eligibility}</div>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 rounded-xl p-6 mb-8">
              <h3 className="font-semibold text-lg text-gray-800 mb-2">Organized by</h3>
              <p className="text-purple-600 text-xl font-bold">{event.club}</p>
            </div>

            <button 
              onClick={handleRegister}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-full text-lg font-semibold hover:shadow-2xl transform hover:scale-105 transition"
            >
              Register Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventDetailsPage;