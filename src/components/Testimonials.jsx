import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  return (
    <section className="py-24 bg-yoga-sand">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-yoga-dark mb-16">Ce qu'en pensent nos élèves</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: "Sarah M.", text: "Le studio est un havre de paix. Les cours de Vinyasa m'ont aidée à retrouver ma souplesse." },
            { name: "Thomas D.", text: "J'étais sceptique au début, mais l'approche pédagogique est incroyable. Je recommande à 100%." },
            { name: "Léa P.", text: "Plus qu'un simple cours de sport, c'est mon moment de déconnexion de la semaine." },
          ].map((avis, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-gray-600 italic mb-6">"{avis.text}"</p>
              <div className="font-bold text-yoga-dark">{avis.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;