import React from 'react';
import { Check, Calendar, Sun, Moon } from 'lucide-react';

const Classes = () => {
  const schedule = [
    {
      day: "Lundi",
      courses: [
        { time: "07:00", name: "Morning Flow", level: "Dynamique", type: "morning" },
        { time: "18:30", name: "Vinyasa Yoga", level: "Intermédiaire", type: "evening" }
      ]
    },
    {
      day: "Mardi",
      courses: [
        { time: "07:00", name: "Réveil Corporel", level: "Douceur", type: "morning" },
        { time: "19:00", name: "Hatha Flow", level: "Tous niveaux", type: "evening" }
      ]
    },
    {
      day: "Mercredi",
      courses: [
        { time: "07:00", name: "Power Yoga", level: "Avancé", type: "morning" },
        { time: "18:30", name: "Yin Yoga", level: "Relaxation", type: "evening" }
      ]
    },
    {
      day: "Jeudi",
      courses: [
        { time: "07:00", name: "Morning Flow", level: "Dynamique", type: "morning" },
        { time: "18:30", name: "Vinyasa Basics", level: "Débutant", type: "evening" }
      ]
    },
    {
      day: "Vendredi",
      courses: [
        { time: "07:00", name: "Méditation & Yoga", level: "Zen", type: "morning" },
        { time: "18:00", name: "Happy Hour Flow", level: "Fun", type: "evening" }
      ]
    },
    {
      day: "Samedi",
      courses: [
        { time: "09:00", name: "Masterclass", level: "Atelier", type: "morning" },
      ]
    },
  ];

  return (
    <div className="animate-fade-in py-16 bg-white">
      <div className="container mx-auto px-6">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-yoga-green font-bold tracking-wider uppercase text-sm">Planning & Tarifs</span>
          <h1 className="text-4xl md:text-5xl font-bold text-yoga-dark">Rejoignez le mouvement</h1>
          <p className="text-gray-500 max-w-xl mx-auto text-lg">
            Choisissez le créneau qui vous convient et venez pratiquer dans notre studio lumineux.
          </p>
        </div>

        {/* --- PLANNING STYLISÉ --- */}
        <div className="mb-24">
          {/* Utilisation de lg:grid-cols-3 pour éviter d'écraser les cartes sur tablette */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {schedule.map((dayItem, index) => (
              <div 
                key={index} 
                className="bg-yoga-sand/50 rounded-2xl p-6 border border-transparent hover:border-yoga-green/30 hover:shadow-lg hover:bg-white transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
                  <div className="bg-white p-2 rounded-lg text-yoga-green shadow-sm group-hover:bg-yoga-green group-hover:text-white transition">
                    <Calendar size={20} />
                  </div>
                  <h3 className="font-bold text-xl text-yoga-dark">{dayItem.day}</h3>
                </div>

                <div className="space-y-4">
                  {dayItem.courses.map((course, idx) => (
                    <div key={idx} className="flex items-start gap-4 p-3 rounded-xl hover:bg-white transition duration-200">
                      <div className={`mt-1 ${course.type === 'morning' ? 'text-orange-400' : 'text-indigo-400'}`}>
                        {course.type === 'morning' ? <Sun size={18} /> : <Moon size={18} />}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-yoga-dark">{course.time}</span>
                          <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full bg-gray-100 text-gray-500">
                            {course.level}
                          </span>
                        </div>
                        <p className="text-gray-600 font-medium">{course.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- TARIFS CORRIGÉS POUR TABLETTE/MOBILE --- */}
        <div className="bg-yoga-dark rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-yoga-green opacity-10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>

          <div className="relative z-10 text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Investissez en vous-même</h2>
            <p className="text-gray-400">Des formules flexibles, sans engagement caché.</p>
          </div>

          {/* CORRECTION ICI :
             - grid-cols-1 par défaut (Mobile & Tablette)
             - lg:grid-cols-3 uniquement sur Grand Écran (>1024px)
          */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto relative z-10 items-center">
            
            {/* Carte Découverte */}
            <div className="bg-white p-8 rounded-2xl hover:scale-105 transition duration-300 w-full">
              <h3 className="text-lg font-bold text-gray-500 uppercase tracking-wide">Découverte</h3>
              <div className="my-4 flex items-baseline">
                <span className="text-4xl font-bold text-yoga-dark">5.000F</span>
                <span className="text-gray-400 ml-2">/ séance</span>
              </div>
              <ul className="space-y-3 mb-8 pt-6 border-t border-gray-100">
                <li className="flex gap-3 text-sm text-gray-600"><Check size={18} className="text-yoga-green shrink-0"/> Sans engagement</li>
                <li className="flex gap-3 text-sm text-gray-600"><Check size={18} className="text-yoga-green shrink-0"/> Tapis inclus</li>
              </ul>
              <button className="w-full py-3 border border-gray-300 text-yoga-dark font-bold rounded-xl hover:border-yoga-dark transition">Choisir</button>
            </div>

            {/* Carte 10 Cours */}
            {/* CORRECTION : lg:-translate-y-4 (ne monte que sur desktop) */}
            <div className="bg-yoga-green p-8 rounded-2xl shadow-xl transform lg:-translate-y-4 border-2 border-white/20 w-full relative">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-white/90 uppercase tracking-wide">Carte 10</h3>
                <span className="bg-white text-yoga-green text-xs font-bold px-2 py-1 rounded">POPULAIRE</span>
              </div>
              <div className="my-4 flex items-baseline text-white">
                <span className="text-4xl font-bold">45.000F</span>
              </div>
              <p className="text-white/80 text-sm mb-6">Valable 3 mois</p>
              <ul className="space-y-3 mb-8 pt-6 border-t border-white/20">
                <li className="flex gap-3 text-sm text-white"><Check size={18} className="text-white shrink-0"/> Économie de 5.000F</li>
                <li className="flex gap-3 text-sm text-white"><Check size={18} className="text-white shrink-0"/> Priorité réservation</li>
                <li className="flex gap-3 text-sm text-white"><Check size={18} className="text-white shrink-0"/> 1 Invité offert</li>
              </ul>
              <button className="w-full py-3 bg-white text-yoga-green font-bold rounded-xl hover:bg-gray-50 transition shadow-lg">Choisir cette offre</button>
            </div>

            {/* Carte Illimité */}
            <div className="bg-white p-8 rounded-2xl hover:scale-105 transition duration-300 w-full">
              <h3 className="text-lg font-bold text-gray-500 uppercase tracking-wide">Illimité</h3>
              <div className="my-4 flex items-baseline">
                <span className="text-4xl font-bold text-yoga-dark">60.000F</span>
                <span className="text-gray-400 ml-2">/ mois</span>
              </div>
              <ul className="space-y-3 mb-8 pt-6 border-t border-gray-100">
                <li className="flex gap-3 text-sm text-gray-600"><Check size={18} className="text-yoga-green shrink-0"/> Accès illimité</li>
                <li className="flex gap-3 text-sm text-gray-600"><Check size={18} className="text-yoga-green shrink-0"/> Ateliers -10%</li>
              </ul>
              <button className="w-full py-3 border border-gray-300 text-yoga-dark font-bold rounded-xl hover:border-yoga-dark transition">Choisir</button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Classes;