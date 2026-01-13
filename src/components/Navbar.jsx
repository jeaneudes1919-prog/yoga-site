import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-yoga-sand sticky top-0 z-50 shadow-sm font-sans">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-yoga-green tracking-tighter">
          Yoga<span className="text-yoga-dark">Flow</span>.
        </Link>

        {/* Menu Desktop */}
        <div className="hidden md:flex items-center space-x-8 text-yoga-dark font-medium">
          <Link to="/" className="hover:text-yoga-green transition">Accueil</Link>
          <Link to="/about" className="hover:text-yoga-green transition">À propos</Link>
          <Link to="/classes" className="hover:text-yoga-green transition">Cours</Link>
          <Link to="/contact" className="px-5 py-2.5 bg-yoga-green text-white rounded-full hover:bg-opacity-90 transition shadow-md">
            Réserver
          </Link>
        </div>

        {/* Bouton Mobile */}
        <button className="md:hidden text-yoga-dark" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Menu Mobile */}
      {isOpen && (
        <div className="md:hidden bg-white absolute w-full border-t border-gray-100 shadow-lg">
          <div className="flex flex-col items-center py-6 space-y-6 text-yoga-dark font-medium">
            <Link to="/" onClick={() => setIsOpen(false)}>Accueil</Link>
            <Link to="/about" onClick={() => setIsOpen(false)}>À propos</Link>
            <Link to="/classes" onClick={() => setIsOpen(false)}>Cours</Link>
            <Link to="/contact" onClick={() => setIsOpen(false)} className="px-6 py-2 bg-yoga-green text-white rounded-full">
              Réserver
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;