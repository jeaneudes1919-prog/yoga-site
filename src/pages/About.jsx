import React from 'react';
import { Award, Heart, Users, Coffee, Leaf, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="animate-fade-in pt-10 bg-white">
      
      {/* --- 1. HERO : PRÉSENTATION PERSONNELLE --- */}
      <section className="container mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image Portrait (Nouveau lien fiable) */}
          <div className="lg:w-1/2 relative">
            <div className="absolute top-4 left-4 w-full h-full border-2 border-yoga-green rounded-2xl -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1603988363607-e1e4a66962c6?q=80&w=1500&auto=format&fit=crop" 
              alt="Portrait Coach Amina souriante" 
              className="rounded-2xl shadow-xl w-full h-[500px] lg:h-[600px] object-cover"
            />
          </div>
          
          <div className="lg:w-1/2 space-y-6">
            <h4 className="text-yoga-green font-bold uppercase tracking-wider text-sm">À propos de moi</h4>
            <h1 className="text-4xl md:text-5xl font-bold text-yoga-dark leading-tight">
              Je suis Amina, votre guide vers <span className="text-yoga-green italic">l'apaisement.</span>
            </h1>
            
            <p className="text-gray-600 leading-relaxed text-lg">
              Originaire de Cotonou, j'ai passé dix ans dans le tumulte du monde de la finance avant de réaliser que je m'étais déconnectée de l'essentiel : moi-même.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Mon voyage m'a conduite à Rishikesh, en Inde, où j'ai passé deux ans à étudier les textes anciens et la biomécanique du corps humain. J'ai découvert que le yoga n'était pas une question de performance, mais d'écoute.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Aujourd'hui, ma mission est simple : démocratiser le bien-être au Bénin en proposant une pratique moderne, décomplexée et accessible à tous les corps.
            </p>

            <div className="pt-4 flex items-center gap-4">
               {/* Signature stylisée (fictive) */}
               <span className="font-handwriting text-3xl text-yoga-dark opacity-80">Amina D.</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- 2. VALEURS (Design amélioré) --- */}
      <section className="bg-yoga-sand py-24 mt-12">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-yoga-dark mb-4">Mes Piliers</h2>
            <p className="text-gray-600">Le yoga que j'enseigne repose sur trois principes fondamentaux qui guident chacune de nos séances.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-md transition text-center group">
              <div className="w-16 h-16 bg-green-50 text-yoga-green rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition duration-300">
                <Heart size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-yoga-dark">Bienveillance Radicale</h3>
              <p className="text-gray-600 leading-relaxed">
                Ici, on ne juge pas son corps. Si vous ne touchez pas vos orteils, ce n'est pas grave. L'important est ce que vous ressentez, pas ce à quoi vous ressemblez.
              </p>
            </div>

            <div className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-md transition text-center group">
              <div className="w-16 h-16 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition duration-300">
                <Sun size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-yoga-dark">Énergie & Ancrage</h3>
              <p className="text-gray-600 leading-relaxed">
                Nous combinons des flux dynamiques pour réveiller l'énergie vitale et des postures statiques pour retrouver nos racines dans le sol africain.
              </p>
            </div>

            <div className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-md transition text-center group">
              <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition duration-300">
                <Users size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-yoga-dark">Communauté</h3>
              <p className="text-gray-600 leading-relaxed">
                YogaFlow n'est pas juste un cours, c'est une famille. Nous organisons régulièrement des brunchs et des cercles de discussion après les séances.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- 3. SECTION PÉDAGOGIE & STUDIO --- */}
      <section className="py-24 overflow-hidden">
        <div className="container mx-auto px-6">
          
          {/* Bloc 1 : L'approche */}
          <div className="flex flex-col md:flex-row items-center gap-12 mb-24">
             <div className="md:w-1/2 order-2 md:order-1 space-y-6">
                <div className="flex items-center gap-3 text-yoga-green font-bold uppercase tracking-wider text-sm">
                  <Leaf size={18} />
                  <span>Mon approche</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-yoga-dark">L'alignement avant la performance</h2>
                <p className="text-gray-600 leading-relaxed">
                  Contrairement aux idées reçues, le yoga ne demande pas d'être souple. Il demande d'être patient. Mon enseignement met l'accent sur la <strong>sécurité articulaire</strong> et l'adaptation des postures à votre morphologie unique.
                </p>
                <ul className="space-y-4 pt-4">
                  <li className="flex items-center gap-3 text-gray-700">
                    <div className="w-2 h-2 rounded-full bg-yoga-green"></div>
                    Correction posturale personnalisée
                  </li>
                  <li className="flex items-center gap-3 text-gray-700">
                    <div className="w-2 h-2 rounded-full bg-yoga-green"></div>
                    Utilisation d'accessoires (briques, sangles)
                  </li>
                  <li className="flex items-center gap-3 text-gray-700">
                    <div className="w-2 h-2 rounded-full bg-yoga-green"></div>
                    Techniques de respiration (Pranayama)
                  </li>
                </ul>
             </div>
             <div className="md:w-1/2 order-1 md:order-2">
                <img 
                  src="https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?q=80&w=2070&auto=format&fit=crop" 
                  alt="Détail posture yoga" 
                  className="rounded-2xl shadow-lg w-full h-[400px] object-cover hover:scale-[1.02] transition duration-500"
                />
             </div>
          </div>

          {/* Bloc 2 : Le Lieu */}
          <div className="flex flex-col md:flex-row items-center gap-12">
             <div className="md:w-1/2">
                <img 
  src="https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
  alt="Studio Yoga Lumineux" 
  className="rounded-2xl shadow-lg w-full h-[400px] object-cover hover:scale-[1.02] transition duration-500"
/>
             </div>
             <div className="md:w-1/2 space-y-6">
                <div className="flex items-center gap-3 text-yoga-green font-bold uppercase tracking-wider text-sm">
                  <Coffee size={18} />
                  <span>Le Studio</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-yoga-dark">Un havre de paix à Haie Vive</h2>
                <p className="text-gray-600 leading-relaxed">
                  Situé en plein cœur de Cotonou, notre studio a été pensé comme un cocon. Loin du bruit des zemidjans, vous entrerez dans un espace baigné de lumière naturelle, aux tons chauds et apaisants.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Nous mettons à disposition des tapis écologiques, des vestiaires confortables avec douches, et un coin tisanerie pour prolonger la détente après votre séance.
                </p>
                <Link to="/contact" className="inline-block mt-4 text-yoga-green font-bold hover:underline">
                  Voir sur la carte &rarr;
                </Link>
             </div>
          </div>

        </div>
      </section>

      {/* --- 4. CERTIFICATIONS & CHIFFRES --- */}
      <section className="bg-yoga-dark text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <Award size={48} className="mx-auto mb-6 text-yoga-green" />
          <h2 className="text-2xl font-bold mb-12">Certifications & Parcours</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
            <div>
              <div className="text-4xl font-bold text-yoga-green mb-2">500h</div>
              <div className="text-sm text-gray-400">RYT Yoga Alliance</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yoga-green mb-2">5</div>
              <div className="text-sm text-gray-400">Années d'enseignement</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yoga-green mb-2">2000+</div>
              <div className="text-sm text-gray-400">Heures de pratique</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yoga-green mb-2">100%</div>
              <div className="text-sm text-gray-400">Passion</div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;