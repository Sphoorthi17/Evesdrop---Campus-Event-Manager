import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import Navigation from './components/Navigation';
import HomePage from './components/Homepage';
import EventsPage from './components/EventsPage';
import EventDetailsPage from './components/EventDetailsPage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import PaymentPage from './components/PaymentPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
        <Navigation 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />
        
        {currentPage === 'home' && (
          <HomePage 
            setCurrentPage={setCurrentPage} 
            setSelectedEvent={setSelectedEvent} 
          />
        )}
        
        {currentPage === 'events' && (
          <EventsPage 
            setSelectedEvent={setSelectedEvent} 
            setCurrentPage={setCurrentPage}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filterCategory={filterCategory}
            setFilterCategory={setFilterCategory}
          />
        )}
        
        {currentPage === 'eventDetails' && selectedEvent && (
          <EventDetailsPage 
            event={selectedEvent} 
            setCurrentPage={setCurrentPage}
            setSelectedEvent={setSelectedEvent}
          />
        )}
        
        {currentPage === 'login' && (
          <LoginPage setCurrentPage={setCurrentPage} />
        )}
        
        {currentPage === 'signup' && (
          <SignupPage setCurrentPage={setCurrentPage} />
        )}
        
        {currentPage === 'payment' && selectedEvent && (
          <PaymentPage 
            event={selectedEvent} 
            setCurrentPage={setCurrentPage}
          />
        )}
      </div>
    </AuthProvider>
  );
}

export default App;