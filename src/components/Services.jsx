import React from 'react';

const services = [
  {
    title: "Hatha Yoga",
    desc: "Les bases du yoga. Parfait pour les débutants, axé sur la posture et la respiration lente.",
    time: "60 min",
    intensity: "Douce",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    title: "Vinyasa Flow",
    desc: "Un yoga dynamique où le mouvement est synchronisé avec le souffle. Pour ceux qui veulent bouger.",
    time: "45 min",
    intensity: "Moyenne",
    image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    title: "Yin Yoga",
    desc: "Pratique méditative profonde ciblant les tissus conjonctifs. Idéal pour la relaxation totale.",
    time: "75 min",
    intensity: "Relax",
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  }
];

const Services = () => {
  return (
    <section className="py-24 bg-white" id="classes">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-yoga-dark mb-4">Nos Cours</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">Peu importe votre niveau ou votre objectif, nous avons une pratique adaptée à vos besoins.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((item, idx) => (
            <div key={idx} className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition duration-300">
              <div className="h-48 overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-center mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">
                  <span>{item.time}</span>
                  <span className="text-yoga-green">{item.intensity}</span>
                </div>
                <h3 className="text-2xl font-bold text-yoga-dark mb-3">{item.title}</h3>
                <p className="text-gray-600 mb-6">{item.desc}</p>
                <button className="text-yoga-green font-semibold hover:underline">En savoir plus &rarr;</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;