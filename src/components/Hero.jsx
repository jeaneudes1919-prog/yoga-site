import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-yoga-sand py-20 lg:py-28 overflow-hidden">
      <div className="container mx-auto px-6 flex flex-col-reverse lg:flex-row items-center gap-12">
        
        {/* Texte */}
        <div className="lg:w-1/2 space-y-8 z-10">
          <h1 className="text-5xl lg:text-7xl font-bold text-yoga-dark leading-tight">
            Trouvez votre <br/>
            <span className="text-yoga-green relative">
              équilibre
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-yellow-300 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" opacity="0.6" />
              </svg>
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-lg">
            Des cours de yoga conçus pour apaiser l'esprit et renforcer le corps. Rejoignez notre studio au cœur de Cotonou.
          </p>
          <div className="flex gap-4">
            <Link to="/contact" className="px-8 py-4 bg-yoga-dark text-white rounded-lg hover:bg-yoga-green transition duration-300 flex items-center gap-2 shadow-lg">
              Commencer l'essai <ArrowRight size={20} />
            </Link>
            <Link to="/about" className="px-8 py-4 bg-transparent border-2 border-yoga-dark text-yoga-dark rounded-lg hover:bg-white transition duration-300">
              En savoir plus
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="lg:w-1/2 w-full relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-yoga-green/20 to-transparent rounded-full blur-3xl -z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1552196563-55cd4e45efb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Femme faisant du yoga" 
            className="rounded-[2rem] shadow-2xl w-full object-cover transform rotate-2 hover:rotate-0 transition duration-700 ease-out"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;