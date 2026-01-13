import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
// Navbar et Footer seront généralement dans App.jsx, mais on peut les voir ici si besoin de contexte

const Home = () => {
  return (
    <div className="animate-fade-in">
      <Hero />
      <Services />
      <Testimonials />
      {/* Vous pouvez ajouter une section CTA (Call to Action) finale ici si vous voulez */}
    </div>
  );
};

export default Home;