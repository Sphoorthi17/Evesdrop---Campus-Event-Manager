import React from 'react';
import { Menu, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function Navigation({ currentPage, setCurrentPage, mobileMenuOpen, setMobileMenuOpen }) {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button 
              onClick={() => setCurrentPage('home')}
              className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
            >
              EvesDrop
            </button>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => setCurrentPage('home')}
              className={`${currentPage === 'home' ? 'text-purple-600 font-semibold' : 'text-gray-700'} hover:text-purple-600 transition`}
            >
              Home
            </button>
            <button 
              onClick={() => setCurrentPage('events')}
              className={`${currentPage === 'events' ? 'text-purple-600 font-semibold' : 'text-gray-700'} hover:text-purple-600 transition`}
            >
              Events
            </button>
            
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 bg-purple-100 px-4 py-2 rounded-full">
                  <User size={18} />
                  <span className="font-medium text-purple-900">{user?.name || 'User'}</span>
                </div>
                <button 
                  onClick={logout}
                  className="flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => setCurrentPage('login')}
                  className="text-gray-700 hover:text-purple-600 transition"
                >
                  Login
                </button>
                <button 
                  onClick={() => setCurrentPage('signup')}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>

          <button 
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-3">
            <button 
              onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }}
              className="block w-full text-left py-2 text-gray-700"
            >
              Home
            </button>
            <button 
              onClick={() => { setCurrentPage('events'); setMobileMenuOpen(false); }}
              className="block w-full text-left py-2 text-gray-700"
            >
              Events
            </button>
            {isAuthenticated ? (
              <>
                <div className="py-2 text-purple-900 font-medium">{user?.name}</div>
                <button 
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="block w-full text-left py-2 text-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={() => { setCurrentPage('login'); setMobileMenuOpen(false); }}
                  className="block w-full text-left py-2 text-gray-700"
                >
                  Login
                </button>
                <button 
                  onClick={() => { setCurrentPage('signup'); setMobileMenuOpen(false); }}
                  className="block w-full text-left py-2 text-purple-600 font-semibold"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navigation;