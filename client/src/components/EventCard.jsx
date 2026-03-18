import React from 'react';
import { Calendar, MapPin, Users, IndianRupee } from 'lucide-react';

function EventCard({ event, onClick }) {
  const seatPercentage = (event.seats.available / event.seats.total) * 100;
  const isFastFilling = seatPercentage < 50;

  return (
    <div 
      onClick={onClick}
      className={`bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 hover:shadow-2xl transition duration-300 border-4 ${
        isFastFilling ? 'border-red-400' : 'border-green-400'
      }`}
    >
      <div className={`${
        isFastFilling 
          ? 'bg-gradient-to-r from-red-500 to-orange-500' 
          : 'bg-gradient-to-r from-green-500 to-emerald-500'
      } text-white p-6 text-center`}>
        <div className="text-6xl mb-3">{event.image}</div>
        <h3 className="text-xl font-bold">{event.name}</h3>
      </div>
      
      <div className="p-6">
        <p className="text-gray-600 mb-4 text-sm">{event.info}</p>
        
        <div className="space-y-3 text-sm">
          <div className="flex items-center space-x-2 text-gray-700">
            <Calendar size={16} className="text-purple-600" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-700">
            <MapPin size={16} className="text-blue-600" />
            <span>{event.venue}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-700">
            <Users size={16} className={isFastFilling ? 'text-red-600' : 'text-green-600'} />
            <span className={isFastFilling ? 'text-red-600 font-semibold' : 'text-green-600 font-semibold'}>
              {event.seats.available}/{event.seats.total} seats
            </span>
          </div>
          <div className="flex items-center space-x-2 text-gray-700">
            <IndianRupee size={16} className="text-pink-600" />
            <span className="font-semibold">
              {event.fee === 0 ? 'FREE' : `₹${event.fee}`}
            </span>
          </div>
        </div>

        <div className="mt-4 text-xs text-gray-500">
          Organized by {event.club}
        </div>
      </div>
    </div>
  );
}

export default EventCard;