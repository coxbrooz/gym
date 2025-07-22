import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MessageCircle } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-2 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-6">
              <a
                href="tel:+254701108911"
                className="flex items-center hover:text-orange-200 transition-colors"
                title="Call us now"
              >
                <Phone size={14} className="mr-2" />
                <span>+254 (0) 701 108911</span>
              </a>
              <a
                href="mailto:info@im.co.ke?subject=Inquiry%20About%20Marketing%20Services&body=Hi%20Imprimatur%20Team,%0A%0AI'm%20interested%20in%20learning%20more%20about%20your%20marketing%20services.%0A%0APlease%20get%20back%20to%20me%20at%20your%20earliest%20convenience.%0A%0AThank%20you!"
                className="flex items-center hover:text-orange-200 transition-colors"
                title="Send us an email"
              >
                <Mail size={14} className="mr-2" />
                <span>info@im.co.ke</span>
              </a>
              <a
                href="https://wa.me/254701108911?text=Hi%20Imprimatur!%20I'm%20interested%20in%20your%20marketing%20services.%20Could%20you%20please%20provide%20more%20information?"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center hover:text-green-200 transition-colors"
                title="Chat with us on WhatsApp"
              >
                <MessageCircle size={14} className="mr-2" />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>
            </div>
            <div className="hidden md:block">
              <span>Mon - Fri: 8:00 AM - 5:00 PM | Hatheru Road, Lavington</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center">
              <img 
                src="/Assets/IM LOGO.PNG" 
                alt="Imprimatur Logo" 
                className="h-12 w-12 object-contain mr-3"
              />
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  IMPRIMATUR
                </h1>
                <p className="text-xs text-gray-500 -mt-1">Imaginative Tribe</p>
              </div>
            </Link>
            
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              <Link 
                to="/" 
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  isActive('/') 
                    ? 'bg-orange-100 text-orange-600' 
                    : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                }`}
              >
                Home
              </Link>
              <Link 
                to="/about" 
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  isActive('/about') 
                    ? 'bg-orange-100 text-orange-600' 
                    : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                }`}
              >
                About Us
              </Link>
              <Link 
                to="/services" 
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  isActive('/services') 
                    ? 'bg-orange-100 text-orange-600' 
                    : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                }`}
              >
                Services
              </Link>
              <Link 
                to="/portfolio" 
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  isActive('/portfolio') 
                    ? 'bg-orange-100 text-orange-600' 
                    : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                }`}
              >
                Portfolio
              </Link>
              <Link 
                to="/contact" 
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  isActive('/contact') 
                    ? 'bg-orange-100 text-orange-600' 
                    : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                }`}
              >
                Contact
              </Link>
              <a
                href="https://wa.me/254701108911?text=Hi%20Imprimatur!%20I'm%20interested%20in%20your%20marketing%20services.%20Could%20you%20please%20provide%20more%20information?"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-600 transition-all transform hover:scale-105 shadow-lg inline-flex items-center"
                title="Chat with us on WhatsApp"
              >
                <MessageCircle size={16} className="mr-2" />
                WhatsApp
              </a>
              <Link 
                to="/quote" 
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-full font-semibold hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg"
              >
                Get Quote
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-orange-600 p-2"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
            <div className="px-4 pt-2 pb-3 space-y-1">
              <Link 
                to="/" 
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-3 rounded-lg text-base font-medium transition-all ${
                  isActive('/') 
                    ? 'bg-orange-100 text-orange-600' 
                    : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                }`}
              >
                Home
              </Link>
              <Link 
                to="/about" 
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-3 rounded-lg text-base font-medium transition-all ${
                  isActive('/about') 
                    ? 'bg-orange-100 text-orange-600' 
                    : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                }`}
              >
                About Us
              </Link>
              <Link 
                to="/services" 
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-3 rounded-lg text-base font-medium transition-all ${
                  isActive('/services') 
                    ? 'bg-orange-100 text-orange-600' 
                    : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                }`}
              >
                Services
              </Link>
              <Link 
                to="/portfolio" 
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-3 rounded-lg text-base font-medium transition-all ${
                  isActive('/portfolio') 
                    ? 'bg-orange-100 text-orange-600' 
                    : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                }`}
              >
                Portfolio
              </Link>
              <Link 
                to="/contact" 
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-3 rounded-lg text-base font-medium transition-all ${
                  isActive('/contact') 
                    ? 'bg-orange-100 text-orange-600' 
                    : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                }`}
              >
                Contact
              </Link>
              <a
                href="https://wa.me/254701108911?text=Hi%20Imprimatur!%20I'm%20interested%20in%20your%20marketing%20services.%20Could%20you%20please%20provide%20more%20information?"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="block bg-green-500 text-white px-3 py-3 rounded-lg text-base font-medium hover:bg-green-600 transition-all mt-2 inline-flex items-center"
                title="Chat with us on WhatsApp"
              >
                <MessageCircle size={16} className="mr-2" />
                WhatsApp Chat
              </a>
              <Link 
                to="/quote" 
                onClick={() => setIsMenuOpen(false)}
                className="block bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-3 rounded-lg text-base font-medium hover:from-orange-600 hover:to-red-600 transition-all mt-2"
              >
                Get Quote
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;