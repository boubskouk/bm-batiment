import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { Lock, Home as HomeIcon, Mail, Image, Settings, LogOut, Trash2, Edit, Plus, Save, X, Send } from 'lucide-react';
import './index.css';

// ============= COMPOSANT HOME =============
const Home = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState('');
  const [services, setServices] = useState([]);
  const [realisations, setRealisations] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'BM BÂTIMENT',
      subtitle: 'Experts en Construction & Rénovation au Sénégal',
      gradient: 'from-amber-900 to-amber-700'
    },
    {
      title: 'Construction de Qualité',
      subtitle: 'Des projets réalisés avec excellence depuis plus de 10 ans',
      gradient: 'from-blue-900 to-blue-700'
    },
    {
      title: 'Rénovation Moderne',
      subtitle: 'Transformez votre espace avec nos experts',
      gradient: 'from-green-900 to-green-700'
    },
    {
      title: 'Service 24/7',
      subtitle: 'Disponibles pour tous vos projets urgents',
      gradient: 'from-purple-900 to-purple-700'
    }
  ];

  useEffect(() => {
    // Charger les services
    const servicesData = localStorage.getItem('bm-services');
    if (servicesData) {
      setServices(JSON.parse(servicesData));
    } else {
      const defaultServices = [
        { id: 1, icon: '🔨', title: 'Maçonnerie', description: 'Construction, fondations, murs porteurs et extensions de qualité.' },
        { id: 2, icon: '⚡', title: 'Électricité', description: 'Installation, mise aux normes, tableaux électriques et éclairage moderne.' },
        { id: 3, icon: '🔧', title: 'Plomberie', description: 'Réseaux sanitaires, installations complètes et dépannage rapide 24/7.' },
        { id: 4, icon: '🎨', title: 'Peinture', description: 'Peinture intérieure/extérieure et finitions professionnelles de qualité.' }
      ];
      setServices(defaultServices);
      localStorage.setItem('bm-services', JSON.stringify(defaultServices));
    }

    // Charger les réalisations
    const realisationsData = localStorage.getItem('bm-realisations');
    if (realisationsData) {
      setRealisations(JSON.parse(realisationsData));
    } else {
      const defaultReal = [
        { id: 1, title: 'Rénovation Villa Moderne', location: 'Dakar', category: 'Maçonnerie & Peinture' },
        { id: 2, title: 'Installation Électrique Complète', location: 'Thiès', category: 'Électricité' },
        { id: 3, title: 'Construction Boutique Commerciale', location: 'Rufisque', category: 'Gros Œuvre' }
      ];
      setRealisations(defaultReal);
      localStorage.setItem('bm-realisations', JSON.stringify(defaultReal));
    }

    // Slider automatique
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 4); // 4 slides au total
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % 4);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + 4) % 4);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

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
        date: new Date().toISOString(),
        status: 'non-lu'
      };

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

      {/* Hero Section avec Slider */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} transition-all duration-1000 flex items-center justify-center ${
              index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <div className="text-center px-4 text-white">
              <div className="mb-6 text-6xl animate-bounce">🏗️</div>
              <h2 className="text-5xl md:text-6xl font-bold mb-4 animate-fade-in">
                {slide.title}
              </h2>
              <p className="text-xl md:text-2xl mb-8 animate-fade-in-delay">
                {slide.subtitle}
              </p>
              <a 
                href="#contact" 
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition inline-block shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Demander un Devis Gratuit
              </a>
            </div>
          </div>
        ))}

        {/* Boutons de navigation */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm transition z-10"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm transition z-10"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Indicateurs */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide 
                  ? 'bg-white w-8' 
                  : 'bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-amber-900 mb-4">Nos Services</h2>
          <p className="text-center text-gray-600 mb-12 text-lg">Solutions complètes pour tous vos projets</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <div key={service.id} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 text-center">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-amber-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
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
            {realisations.map((real) => (
              <div key={real.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1">
                {real.image ? (
                  <img src={real.image} alt={real.title} className="w-full h-48 object-cover" />
                ) : (
                  <div className="h-48 bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center text-white text-6xl">
                    🏠
                  </div>
                )}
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

      <footer className="bg-gray-900 text-white py-8 text-center">
        <p className="font-bold text-lg">© 2025 BM Bâtiment - Tous droits réservés</p>
        <p className="mt-2 text-gray-400">
          📞 <a href="tel:+221770000000" className="hover:text-amber-300">+221 77 000 0000</a> · 
          📧 <a href="mailto:contact@bmbatiment.sn" className="hover:text-amber-300"> contact@bmbatiment.sn</a>
        </p>
      </footer>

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
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-delay {
          0% { opacity: 0; transform: translateY(20px); }
          50% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        .animate-fade-in-delay {
          animation: fade-in-delay 1.2s ease-out;
        }
      `}</style>
    </div>
  );
};

// ============= COMPOSANT ADMIN =============
const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const [realisations, setRealisations] = useState([]);
  const [services, setServices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [modalType, setModalType] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyMessage, setReplyMessage] = useState('');

  useEffect(() => {
    if (isLoggedIn) {
      loadData();
    }
  }, [isLoggedIn]);

  const loadData = () => {
    setLoading(true);
    try {
      const messagesData = localStorage.getItem('bm-messages');
      if (messagesData) setMessages(JSON.parse(messagesData));

      const realisationsData = localStorage.getItem('bm-realisations');
      if (realisationsData) {
        setRealisations(JSON.parse(realisationsData));
      } else {
        const defaultReal = [
          {
            id: 1,
            title: 'Rénovation Villa Moderne',
            location: 'Dakar',
            category: 'Maçonnerie & Peinture',
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800'
          }
        ];
        setRealisations(defaultReal);
        localStorage.setItem('bm-realisations', JSON.stringify(defaultReal));
      }

      const servicesData = localStorage.getItem('bm-services');
      if (servicesData) {
        setServices(JSON.parse(servicesData));
      } else {
        const defaultServices = [
          { id: 1, icon: '🔨', title: 'Maçonnerie', description: 'Construction, fondations, murs porteurs et extensions de qualité.' },
          { id: 2, icon: '⚡', title: 'Électricité', description: 'Installation, mise aux normes, tableaux électriques et éclairage.' }
        ];
        setServices(defaultServices);
        localStorage.setItem('bm-services', JSON.stringify(defaultServices));
      }
    } catch (error) {
      console.error('Erreur chargement:', error);
    }
    setLoading(false);
  };

  const handleLogin = () => {
    if (password === 'admin123') {
      setIsLoggedIn(true);
      setPassword('');
    } else {
      alert('❌ Mot de passe incorrect');
    }
  };

  const deleteMessage = (id) => {
    if (window.confirm('Supprimer ce message ?')) {
      const updated = messages.filter(m => m.id !== id);
      setMessages(updated);
      localStorage.setItem('bm-messages', JSON.stringify(updated));
    }
  };

  const sendReply = (msg) => {
    if (!replyMessage.trim()) {
      alert('Veuillez écrire un message');
      return;
    }

    const subject = `Re: Votre demande sur BM Bâtiment`;
    const body = `Bonjour ${msg.name},\n\n${replyMessage}\n\nCordialement,\nL'équipe BM Bâtiment`;
    const mailtoLink = `mailto:${msg.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    window.location.href = mailtoLink;
    setReplyingTo(null);
    setReplyMessage('');
  };

  const saveRealisation = (data) => {
    try {
      let updated;
      if (editingItem) {
        updated = realisations.map(r => r.id === editingItem.id ? { ...data, id: editingItem.id } : r);
      } else {
        const newItem = { ...data, id: Date.now() };
        updated = [...realisations, newItem];
      }
      setRealisations(updated);
      localStorage.setItem('bm-realisations', JSON.stringify(updated));
      setShowModal(false);
      setEditingItem(null);
      alert('✅ Réalisation sauvegardée !');
      window.location.reload(); // Recharger pour mettre à jour le frontend
    } catch (error) {
      alert('❌ Erreur lors de la sauvegarde');
    }
  };

  const deleteRealisation = (id) => {
    if (window.confirm('Supprimer cette réalisation ?')) {
      const updated = realisations.filter(r => r.id !== id);
      setRealisations(updated);
      localStorage.setItem('bm-realisations', JSON.stringify(updated));
      alert('✅ Réalisation supprimée');
    }
  };

  const saveService = (data) => {
    try {
      let updated;
      if (editingItem) {
        updated = services.map(s => s.id === editingItem.id ? { ...data, id: editingItem.id } : s);
      } else {
        const newItem = { ...data, id: Date.now() };
        updated = [...services, newItem];
      }
      setServices(updated);
      localStorage.setItem('bm-services', JSON.stringify(updated));
      setShowModal(false);
      setEditingItem(null);
      alert('✅ Service sauvegardé !');
      window.location.reload(); // Recharger pour mettre à jour le frontend
    } catch (error) {
      alert('❌ Erreur lors de la sauvegarde');
    }
  };

  const deleteService = (id) => {
    if (window.confirm('Supprimer ce service ?')) {
      const updated = services.filter(s => s.id !== id);
      setServices(updated);
      localStorage.setItem('bm-services', JSON.stringify(updated));
      alert('✅ Service supprimé');
    }
  };

  const Modal = () => {
    const [formData, setFormData] = useState(
      editingItem || (modalType === 'realisation' 
        ? { title: '', location: '', category: '', image: '' }
        : { icon: '', title: '', description: '' })
    );

    const handleSubmit = () => {
      if (modalType === 'realisation') {
        if (formData.title && formData.location && formData.category) {
          saveRealisation(formData);
        } else {
          alert('Veuillez remplir tous les champs obligatoires');
        }
      } else {
        if (formData.icon && formData.title && formData.description) {
          saveService(formData);
        } else {
          alert('Veuillez remplir tous les champs');
        }
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b flex justify-between items-center">
            <h3 className="text-2xl font-bold">
              {editingItem ? 'Modifier' : 'Ajouter'} {modalType === 'realisation' ? 'une réalisation' : 'un service'}
            </h3>
            <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6 space-y-4">
            {modalType === 'realisation' ? (
              <>
                <div>
                  <label className="block font-semibold mb-2">Titre *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2">Localisation *</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2">Catégorie *</label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2">URL de l'image (optionnel)</label>
                  <input
                    type="url"
                    value={formData.image || ''}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="https://..."
                  />
                  {formData.image && (
                    <img src={formData.image} alt="Preview" className="mt-2 w-full h-40 object-cover rounded" />
                  )}
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block font-semibold mb-2">Icône (emoji) *</label>
                  <input
                    type="text"
                    value={formData.icon}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg text-2xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="🔨"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2">Titre *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2">Description *</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    rows="3"
                  />
                </div>
              </>
            )}

            <div className="flex gap-3 pt-4">
              <button
                onClick={handleSubmit}
                className="flex-1 bg-amber-600 text-white py-3 rounded-lg hover:bg-amber-700 font-semibold transition"
              >
                <Save className="w-4 h-4 inline mr-2" />
                Enregistrer
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="px-6 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 font-semibold transition"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-900 to-amber-700 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-10 h-10 text-amber-800" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800">BM Bâtiment</h1>
            <p className="text-gray-600 mt-2">Panel d'Administration</p>
          </div>
          <div>
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">Mot de passe</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-amber-600 focus:outline-none"
                placeholder="Entrez votre mot de passe"
              />
              <p className="text-sm text-gray-500 mt-2">Mot de passe: <strong>admin123</strong></p>
            </div>
            <button
              onClick={handleLogin}
              className="w-full bg-amber-600 text-white py-3 rounded-lg font-semibold hover:bg-amber-700 transition"
            >
              Se connecter
            </button>
            <div className="mt-4 text-center">
              <a href="/" className="text-amber-600 hover:text-amber-700 text-sm">← Retour au site</a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="fixed left-0 top-0 h-full w-64 bg-amber-900 text-white p-6 overflow-y-auto z-40">
        <div className="mb-8">
          <h2 className="text-2xl font-bold">BM Bâtiment</h2>
          <p className="text-amber-200 text-sm">Administration</p>
        </div>

        <nav className="space-y-2">
          <button
            onClick={() => setCurrentTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              currentTab === 'dashboard' ? 'bg-amber-700' : 'hover:bg-amber-800'
            }`}
          >
            <HomeIcon className="w-5 h-5" />
            <span>Dashboard</span>
          </button>
          <button
            onClick={() => setCurrentTab('messages')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              currentTab === 'messages' ? 'bg-amber-700' : 'hover:bg-amber-800'
            }`}
          >
            <Mail className="w-5 h-5" />
            <span>Messages ({messages.length})</span>
          </button>
          <button
            onClick={() => setCurrentTab('realisations')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              currentTab === 'realisations' ? 'bg-amber-700' : 'hover:bg-amber-800'
            }`}
          >
            <Image className="w-5 h-5" />
            <span>Réalisations</span>
          </button>
          <button
            onClick={() => setCurrentTab('services')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              currentTab === 'services' ? 'bg-amber-700' : 'hover:bg-amber-800'
            }`}
          >
            <Settings className="w-5 h-5" />
            <span>Services</span>
          </button>
        </nav>

        <div className="absolute bottom-6 left-6 right-6 space-y-2">
          <a
            href="/"
            className="w-full flex items-center gap-3 px-4 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition"
          >
            <HomeIcon className="w-5 h-5" />
            <span>Voir le site</span>
          </a>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="w-full flex items-center gap-3 px-4 py-3 bg-red-600 rounded-lg hover:bg-red-700 transition"
          >
            <LogOut className="w-5 h-5" />
            <span>Déconnexion</span>
          </button>
        </div>
      </div>

      <div className="ml-64 p-8">
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            {currentTab === 'dashboard' && 'Tableau de bord'}
            {currentTab === 'messages' && 'Messages clients'}
            {currentTab === 'realisations' && 'Gestion des réalisations'}
            {currentTab === 'services' && 'Gestion des services'}
          </h1>
        </div>

        {currentTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Messages</p>
                  <p className="text-3xl font-bold text-amber-600">{messages.length}</p>
                </div>
                <Mail className="w-12 h-12 text-amber-600 opacity-50" />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Réalisations</p>
                  <p className="text-3xl font-bold text-blue-600">{realisations.length}</p>
                </div>
                <Image className="w-12 h-12 text-blue-600 opacity-50" />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Services</p>
                  <p className="text-3xl font-bold text-green-600">{services.length}</p>
                </div>
                <Settings className="w-12 h-12 text-green-600 opacity-50" />
              </div>
            </div>
          </div>
        )}

        {currentTab === 'messages' && (
          <div className="bg-white rounded-lg shadow">
            {messages.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <Mail className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Aucun message</p>
              </div>
            ) : (
              <div className="divide-y">
                {messages.map((msg) => (
                  <div key={msg.id} className="p-6 hover:bg-gray-50">
                    {replyingTo === msg.id ? (
                      <div className="space-y-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold text-lg">{msg.name}</h4>
                            <p className="text-gray-600">{msg.email}</p>
                          </div>
                          <button
                            onClick={() => {
                              setReplyingTo(null);
                              setReplyMessage('');
                            }}
                            className="text-gray-500 hover:text-gray-700"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                        <div className="bg-gray-100 p-4 rounded">
                          <p className="text-sm text-gray-600">Message du client:</p>
                          <p className="mt-1">{msg.message}</p>
                        </div>
                        <textarea
                          value={replyMessage}
                          onChange={(e) => setReplyMessage(e.target.value)}
                          placeholder="Écrivez votre réponse..."
                          rows="4"
                          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                        <button
                          onClick={() => sendReply(msg)}
                          className="bg-amber-600 text-white px-6 py-2 rounded-lg hover:bg-amber-700 transition flex items-center gap-2"
                        >
                          <Send className="w-4 h-4" />
                          Envoyer par email
                        </button>
                      </div>
                    ) : (
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="font-bold text-lg">{msg.name}</h4>
                          <p className="text-gray-600">{msg.email} • {msg.phone}</p>
                          <p className="mt-2 text-gray-800">{msg.message}</p>
                          <p className="text-sm text-gray-500 mt-2">{new Date(msg.date).toLocaleString('fr-FR')}</p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setReplyingTo(msg.id)}
                            className="text-blue-600 hover:bg-blue-50 p-2 rounded transition"
                            title="Répondre"
                          >
                            <Send className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => deleteMessage(msg.id)}
                            className="text-red-600 hover:bg-red-50 p-2 rounded transition"
                            title="Supprimer"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {currentTab === 'realisations' && (
          <div>
            <button
              onClick={() => {
                setModalType('realisation');
                setEditingItem(null);
                setShowModal(true);
              }}
              className="mb-6 bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 flex items-center gap-2 transition"
            >
              <Plus className="w-5 h-5" />
              Ajouter une réalisation
            </button>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {realisations.map((real) => (
                <div key={real.id} className="bg-white rounded-lg shadow overflow-hidden hover:shadow-xl transition">
                  {real.image ? (
                    <img src={real.image} alt={real.title} className="w-full h-48 object-cover" />
                  ) : (
                    <div className="w-full h-48 bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center text-white text-6xl">
                      🏠
                    </div>
                  )}
                  <div className="p-4">
                    <h4 className="font-bold text-lg">{real.title}</h4>
                    <p className="text-gray-600">{real.location}</p>
                    <p className="text-sm text-gray-500">{real.category}</p>
                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={() => {
                          setModalType('realisation');
                          setEditingItem(real);
                          setShowModal(true);
                        }}
                        className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                      >
                        <Edit className="w-4 h-4 inline mr-1" />
                        Modifier
                      </button>
                      <button
                        onClick={() => deleteRealisation(real.id)}
                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentTab === 'services' && (
          <div>
            <button
              onClick={() => {
                setModalType('service');
                setEditingItem(null);
                setShowModal(true);
              }}
              className="mb-6 bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 flex items-center gap-2 transition"
            >
              <Plus className="w-5 h-5" />
              Ajouter un service
            </button>

            <div className="grid md:grid-cols-2 gap-6">
              {services.map((service) => (
                <div key={service.id} className="bg-white rounded-lg shadow p-6 hover:shadow-xl transition">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="text-4xl mb-3">{service.icon}</div>
                      <h4 className="font-bold text-xl mb-2">{service.title}</h4>
                      <p className="text-gray-600">{service.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setModalType('service');
                          setEditingItem(service);
                          setShowModal(true);
                        }}
                        className="text-blue-600 hover:bg-blue-50 p-2 rounded transition"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => deleteService(service.id)}
                        className="text-red-600 hover:bg-red-50 p-2 rounded transition"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {showModal && <Modal />}
    </div>
  );
};

// ============= APP ROUTER =============
const App = () => {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/admin') {
      setCurrentPage('admin');
    } else {
      setCurrentPage('home');
    }

    const handlePopState = () => {
      const path = window.location.pathname;
      setCurrentPage(path === '/admin' ? 'admin' : 'home');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return currentPage === 'admin' ? <Admin /> : <Home />;
};

// ============= RENDER =============
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);