import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="text-2xl font-bold">
          <span className={`${isScrolled ? 'text-amber-600' : 'text-white'}`}>
            Luxe
          </span>
          <span className={`${isScrolled ? 'text-gray-900' : 'text-white'}`}>
            Salon
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection('home')}
            className={`hover:text-amber-600 transition ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className={`hover:text-amber-600 transition ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}
          >
            About
          </button>
          <button
            onClick={() => scrollToSection('services')}
            className={`hover:text-amber-600 transition ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection('packages')}
            className={`hover:text-amber-600 transition ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}
          >
            Packages
          </button>
          <button
            onClick={() => scrollToSection('gallery')}
            className={`hover:text-amber-600 transition ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}
          >
            Gallery
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className={`hover:text-amber-600 transition ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}
          >
            Contact
          </button>
        </div>

        <div className="hidden md:block">
          <button
            onClick={() => scrollToSection('booking')}
            className="bg-amber-600 text-white px-6 py-3 rounded-full hover:bg-amber-700 transition flex items-center gap-2 font-medium"
          >
            <Phone size={18} />
            Book Now
          </button>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden ${isScrolled ? 'text-gray-900' : 'text-white'}`}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white shadow-lg animate-fade-in">
          <div className="flex flex-col p-6 gap-4">
            <button
              onClick={() => scrollToSection('home')}
              className="text-gray-700 hover:text-amber-600 text-left"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-700 hover:text-amber-600 text-left"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-gray-700 hover:text-amber-600 text-left"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('packages')}
              className="text-gray-700 hover:text-amber-600 text-left"
            >
              Packages
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="text-gray-700 hover:text-amber-600 text-left"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-gray-700 hover:text-amber-600 text-left"
            >
              Contact
            </button>
            <button
              onClick={() => scrollToSection('booking')}
              className="bg-amber-600 text-white px-6 py-3 rounded-full hover:bg-amber-700 transition mt-2"
            >
              Book Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
