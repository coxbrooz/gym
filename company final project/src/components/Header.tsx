import { useState, useCallback, memo } from "react";
import { Menu, X } from "lucide-react";

export const Header = memo(() => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev);
  }, []);

  return (
    <header className="bg-black/95 backdrop-blur-xl border-b border-gray-800 fixed w-full z-50 shadow-lg">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center py-3">
          <div className="flex items-center group">
            {/* Company logo in the top navigation bar */}
            <div className="relative">
              <img
                src="/lovable-uploads/IM LOGO.PNG"
                alt="Imprimatur Logo"
                className="h-12 w-auto transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <span className="ml-3 text-2xl font-bold text-white tracking-tight">
              Imprimatur
            </span>
          </div>
          
          <nav className="hidden md:flex space-x-6">
            <a href="#home" className="relative text-white hover:text-gray-300 transition-all duration-300 text-base font-medium group">
              HOME
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#services" className="relative text-white hover:text-gray-300 transition-all duration-300 text-base font-medium group">
              SERVICES
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#about" className="relative text-white hover:text-gray-300 transition-all duration-300 text-base font-medium group">
              ABOUT
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#contact" className="relative text-white hover:text-gray-300 transition-all duration-300 text-base font-medium group">
              CONTACT
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"></span>
            </a>
          </nav>

          <button
            className="md:hidden p-2 rounded text-white hover:text-gray-300 transition-all duration-300"
            onClick={toggleMenu}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-2 pb-3 border-t border-gray-800">
            <nav className="flex flex-col space-y-1 pt-3">
              <a href="#home" className="text-white hover:text-gray-300 transition-all duration-300 py-2 text-sm font-medium">HOME</a>
              <a href="#services" className="text-white hover:text-gray-300 transition-all duration-300 py-2 text-sm font-medium">SERVICES</a>
              <a href="#about" className="text-white hover:text-gray-300 transition-all duration-300 py-2 text-sm font-medium">ABOUT</a>
              <a href="#contact" className="text-white hover:text-gray-300 transition-all duration-300 py-2 text-sm font-medium">CONTACT</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
});
