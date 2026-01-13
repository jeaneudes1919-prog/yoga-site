import React from 'react';
import { Facebook, Instagram, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-yoga-dark text-white py-16">
      <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12">
        
        {/* Colonne 1: Marque */}
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-2xl font-bold mb-4">YogaFlow.</h2>
          <p className="text-gray-400 max-w-sm">
            Reconnectez-vous à l'essentiel. Notre mission est de rendre le yoga accessible à tous dans un environnement bienveillant.
          </p>
        </div>

        {/* Colonne 2: Liens */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-yoga-green">Navigation</h3>
          <ul className="space-y-3 text-gray-400">
            <li><a href="#" className="hover:text-white transition">Accueil</a></li>
            <li><a href="#" className="hover:text-white transition">Nos Cours</a></li>
            <li><a href="#" className="hover:text-white transition">Planning</a></li>
            <li><a href="#" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Colonne 3: Social */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-yoga-green">Suivez-nous</h3>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-yoga-green transition">
              <Instagram size={20} />
            </a>
            <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-yoga-green transition">
              <Facebook size={20} />
            </a>
            <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-yoga-green transition">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
      
      <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} YogaFlow Bénin. Tous droits réservés.
      </div>
    </footer>
  );
};

export default Footer;