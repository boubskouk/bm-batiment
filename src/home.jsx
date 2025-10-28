import React, { useState } from 'react';

const Home = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      setStatus('error');
      setTimeout(() => setStatus(''), 3000);
      return;
    }

    try {
      const messageData = {
        id: Date.now(),
        ...formData,
        date: new Date().toISOString()
      };

      // Utiliser localStorage
      let messages = [];
      const existingMessages = localStorage.getItem('bm-messages');
      if (existingMessages) {
        messages = JSON.parse(existingMessages);
      }

      messages.push(messageData);
      localStorage.setItem('bm-messages', JSON.stringify(messages));

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setStatus(''), 5000);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      setStatus('error');
      setTimeout(() => setStatus(''), 4000);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="fixed w-full bg-amber-900 text-white shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center flex-wrap">
          <h1 className="text-2xl font-bold">🏗️ BM BÂTIMENT</h1>
          <ul className="flex gap-6">
            <li><a href="#home" className="hover:text-amber-300 transition">Accueil</a></li>
            <li><a href="#services" className="hover:text-amber-300 transition">Services</a></li>
            <li><a href="#realisations" className="hover:text-amber-300 transition">Réalisations</a></li>
            <li><a href="#contact" className="hover:text-amber-300 transition">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-900 to-amber-700 text-white pt-20">
        <div className="text-center px-4">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">🏗️ BM BÂTIMENT</h2>
          <p className="text-xl md:text-2xl mb-8">Experts en Construction & Rénovation au Sénégal</p>
          <a href="#contact" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition inline-block shadow-lg hover:shadow-xl">
            Demander un Devis Gratuit
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-amber-900 mb-4">Nos Services</h2>
          <p className="text-center text-gray-600 mb-12 text-lg">Solutions complètes pour tous vos projets</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '🔨', title: 'Maçonnerie', desc: 'Construction, fondations, murs porteurs et extensions de qualité.' },
              { icon: '⚡', title: 'Électricité', desc: 'Installation, mise aux normes, tableaux électriques et éclairage moderne.' },
              { icon: '🔧', title: 'Plomberie', desc: 'Réseaux sanitaires, installations complètes et dépannage rapide 24/7.' },
              { icon: '🎨', title: 'Peinture', desc: 'Peinture intérieure/extérieure et finitions professionnelles de qualité.' }
            ].map((service, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 text-center">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-amber-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Réalisations Section */}
      <section id="realisations" className="py-20 px-4 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-amber-900 mb-4">Nos Réalisations</h2>
          <p className="text-center text-gray-600 mb-12 text-lg">Découvrez nos derniers projets réussis</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Rénovation Villa Moderne', location: 'Dakar', category: 'Maçonnerie & Peinture' },
              { title: 'Installation Électrique Complète', location: 'Thiès', category: 'Électricité' },
              { title: 'Construction Boutique Commerciale', location: 'Rufisque', category: 'Gros Œuvre' }
            ].map((real, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1">
                <div className="h-48 bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center text-white text-6xl">
                  🏠
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-xl mb-2 text-gray-800">{real.title}</h4>
                  <p className="text-gray-600">📍 {real.location}</p>
                  <p className="text-sm text-amber-600 font-semibold mt-2">{real.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-amber-900 to-amber-700 rounded-2xl p-8 md:p-12 text-white shadow-2xl">
            <h2 className="text-4xl font-bold text-center mb-4">Contactez-nous</h2>
            <p className="text-center mb-12 text-lg">Obtenez votre devis gratuit en moins de 24h</p>
            
            <div className="grid md:grid-cols-2 gap-12">
              {/* Formulaire */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Votre nom complet"
                  required
                  className="w-full px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Votre email"
                  required
                  className="w-full px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Votre téléphone"
                  required
                  className="w-full px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Décrivez votre projet en détail..."
                  rows="4"
                  required
                  className="w-full px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-300 resize-none"
                ></textarea>
                <button 
                  type="submit" 
                  className="w-full bg-white text-amber-900 py-3 rounded-lg font-bold hover:bg-gray-100 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  📨 Envoyer le message
                </button>
                
                {status === 'success' && (
                  <div className="bg-green-500 text-white p-4 rounded-lg text-center font-semibold animate-pulse">
                    ✅ Message envoyé avec succès ! Nous vous répondrons sous 24h.
                  </div>
                )}
                {status === 'error' && (
                  <div className="bg-red-500 text-white p-4 rounded-lg text-center font-semibold">
                    ❌ Veuillez remplir tous les champs correctement
                  </div>
                )}
              </form>

              {/* Coordonnées */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold mb-6">📞 Nos Coordonnées</h3>
                <div className="flex items-start gap-4">
                  <span className="text-3xl">📞</span>
                  <div>
                    <strong className="block mb-1">Téléphone</strong>
                    <a href="tel:+221770000000" className="hover:text-amber-300 transition">
                      +221 77 000 0000
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-3xl">📧</span>
                  <div>
                    <strong className="block mb-1">Email</strong>
                    <a href="mailto:contact@bmbatiment.sn" className="hover:text-amber-300 transition">
                      contact@bmbatiment.sn
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-3xl">📍</span>
                  <div>
                    <strong className="block mb-1">Adresse</strong>
                    Dakar, Sénégal
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-3xl">⏰</span>
                  <div>
                    <strong className="block mb-1">Horaires</strong>
                    Lun - Sam: 8h - 18h<br />
                    Dimanche: Sur rendez-vous
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 text-center">
        <p className="font-bold text-lg">© 2025 BM Bâtiment - Tous droits réservés</p>
        <p className="mt-2 text-gray-400">
          📞 <a href="tel:+221770000000" className="hover:text-amber-300">+221 77 000 0000</a> · 
          📧 <a href="mailto:contact@bmbatiment.sn" className="hover:text-amber-300"> contact@bmbatiment.sn</a>
        </p>
      </footer>

      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/221770000000" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-lg hover:bg-green-600 transition z-50 hover:scale-110"
        style={{ animation: 'bounce 2s infinite' }}
        title="Contactez-nous sur WhatsApp"
      >
        💬
      </a>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
};

export default Home;