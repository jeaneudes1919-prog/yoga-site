import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import Swal from 'sweetalert2'; // <--- 1. Import de la librairie

const Contact = () => {
  const [formData, setFormData] = useState({
    prenom: '',
    nom: '',
    email: '',
    sujet: 'Renseignement général',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // --- 2. L'ALERTE PERSONNALISÉE (SweetAlert) ---
    Swal.fire({
      title: 'Message envoyé !',
      text: `Merci ${formData.prenom}, nous avons bien reçu votre demande.`,
      icon: 'success',           // Affiche l'animation verte "check"
      confirmButtonText: 'Super',
      confirmButtonColor: '#5D7E68', // La couleur "Yoga Green" de ton thème
      background: '#F5F5F0',     // La couleur "Sable" pour le fond
      color: '#2C3E50',          // La couleur du texte
      customClass: {
        popup: 'rounded-2xl'     // Pour arrondir les bords
      }
    });

    // Reset du formulaire
    setFormData({
      prenom: '',
      nom: '',
      email: '',
      sujet: 'Renseignement général',
      message: ''
    });
  };

  return (
    <div className="animate-fade-in py-12 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-yoga-dark mb-4">Contactez-nous</h1>
          <p className="text-gray-600">Une question ? Envie de réserver un cours privé ? Écrivez-nous.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          
          {/* Informations (Rien ne change ici) */}
          <div className="space-y-8 bg-yoga-sand p-8 rounded-2xl h-fit">
            <h3 className="text-2xl font-bold text-yoga-dark">Nos Coordonnées</h3>
            
            <div className="flex items-start gap-4">
              <div className="bg-white p-3 rounded-full text-yoga-green shadow-sm"><MapPin size={24} /></div>
              <div><h4 className="font-bold text-yoga-dark">Adresse</h4><p className="text-gray-600">Quartier Haie Vive,<br/>Cotonou, Bénin</p></div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-white p-3 rounded-full text-yoga-green shadow-sm"><Phone size={24} /></div>
              <div><h4 className="font-bold text-yoga-dark">Téléphone</h4><p className="text-gray-600">+229 97 00 00 00</p></div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-white p-3 rounded-full text-yoga-green shadow-sm"><Mail size={24} /></div>
              <div><h4 className="font-bold text-yoga-dark">Email</h4><p className="text-gray-600">contact@yogaflow.bj</p></div>
            </div>
            <div className="w-full h-48 bg-gray-300 rounded-xl mt-6 overflow-hidden">
               <iframe width="100%" height="100%" title="map" scrolling="no" src="https://maps.google.com/maps?width=100%25&height=600&hl=en&q=Cotonou+(YogaFlow)&t=&z=14&ie=UTF8&iwloc=B&output=embed"></iframe>
            </div>
          </div>

          {/* Formulaire */}
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
                  <input type="text" name="prenom" value={formData.prenom} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-yoga-green focus:ring-1 focus:ring-yoga-green outline-none transition" placeholder="Votre prénom" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
                  <input type="text" name="nom" value={formData.nom} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-yoga-green focus:ring-1 focus:ring-yoga-green outline-none transition" placeholder="Votre nom" required />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-yoga-green focus:ring-1 focus:ring-yoga-green outline-none transition" placeholder="exemple@email.com" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sujet</label>
                <select name="sujet" value={formData.sujet} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-yoga-green focus:ring-1 focus:ring-yoga-green outline-none transition">
                  <option>Renseignement général</option>
                  <option>Réservation de cours</option>
                  <option>Cours privé</option>
                  <option>Autre</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea name="message" value={formData.message} onChange={handleChange} rows="4" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-yoga-green focus:ring-1 focus:ring-yoga-green outline-none transition" placeholder="Comment pouvons-nous vous aider ?" required></textarea>
              </div>

              <button type="submit" className="w-full py-4 bg-yoga-dark text-white font-bold rounded-lg hover:bg-yoga-green transition duration-300 flex items-center justify-center gap-2">
                Envoyer le message <Send size={20} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;