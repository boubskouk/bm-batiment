import React, { useState, useEffect } from 'react';
import { Lock, Home, Mail, Image, Settings, LogOut, Trash2, Edit, Plus, Save, X } from 'lucide-react';

const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([]);
  const [realisations, setRealisations] = useState([]);
  const [services, setServices] = useState([]);
  const [siteInfo, setSiteInfo] = useState({
    phone: '+221 77 000 0000',
    email: 'contact@bmbatiment.sn',
    address: 'Dakar, Sénégal'
  });

  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [modalType, setModalType] = useState('');

  useEffect(() => {
    if (isLoggedIn) {
      loadData();
    }
  }, [isLoggedIn]);

  const loadData = () => {
    setLoading(true);
    try {
      // Charger les messages
      const messagesData = localStorage.getItem('bm-messages');
      if (messagesData) setMessages(JSON.parse(messagesData));

      // Charger les réalisations avec valeurs par défaut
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
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
            date: '2024-12-15'
          },
          {
            id: 2,
            title: 'Installation Électrique',
            location: 'Thiès',
            category: 'Électricité',
            image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
            date: '2024-11-20'
          }
        ];
        setRealisations(defaultReal);
        localStorage.setItem('bm-realisations', JSON.stringify(defaultReal));
      }

      // Charger les services avec valeurs par défaut
      const servicesData = localStorage.getItem('bm-services');
      if (servicesData) {
        setServices(JSON.parse(servicesData));
      } else {
        const defaultServices = [
          { id: 1, icon: '🔨', title: 'Maçonnerie', description: 'Construction, fondations, murs porteurs et extensions de qualité.' },
          { id: 2, icon: '⚡', title: 'Électricité', description: 'Installation, mise aux normes, tableaux électriques et éclairage.' },
          { id: 3, icon: '🔧', title: 'Plomberie', description: 'Réseaux sanitaires, installations et dépannage rapide.' },
          { id: 4, icon: '🎨', title: 'Peinture', description: 'Peinture intérieure/extérieure et finitions professionnelles.' }
        ];
        setServices(defaultServices);
        localStorage.setItem('bm-services', JSON.stringify(defaultServices));
      }

      // Charger les infos du site
      const siteData = localStorage.getItem('bm-site-info');
      if (siteData) setSiteInfo(JSON.parse(siteData));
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

  const saveRealisation = (data) => {
    try {
      let updatedReal;
      if (editingItem) {
        updatedReal = realisations.map(r => r.id === editingItem.id ? { ...data, id: editingItem.id } : r);
      } else {
        const newReal = { ...data, id: Date.now() };
        updatedReal = [...realisations, newReal];
      }
      setRealisations(updatedReal);
      localStorage.setItem('bm-realisations', JSON.stringify(updatedReal));
      setShowModal(false);
      setEditingItem(null);
      alert('✅ Réalisation sauvegardée !');
    } catch (error) {
      alert('❌ Erreur lors de la sauvegarde');
    }
  };

  const deleteRealisation = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette réalisation ?')) {
      const updatedReal = realisations.filter(r => r.id !== id);
      setRealisations(updatedReal);
      localStorage.setItem('bm-realisations', JSON.stringify(updatedReal));
      alert('✅ Réalisation supprimée');
    }
  };

  const saveService = (data) => {
    try {
      let updatedServices;
      if (editingItem) {
        updatedServices = services.map(s => s.id === editingItem.id ? { ...data, id: editingItem.id } : s);
      } else {
        const newService = { ...data, id: Date.now() };
        updatedServices = [...services, newService];
      }
      setServices(updatedServices);
      localStorage.setItem('bm-services', JSON.stringify(updatedServices));
      setShowModal(false);
      setEditingItem(null);
      alert('✅ Service sauvegardé !');
    } catch (error) {
      alert('❌ Erreur lors de la sauvegarde');
    }
  };

  const deleteService = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce service ?')) {
      const updatedServices = services.filter(s => s.id !== id);
      setServices(updatedServices);
      localStorage.setItem('bm-services', JSON.stringify(updatedServices));
      alert('✅ Service supprimé');
    }
  };

  const saveSiteInfo = () => {
    try {
      localStorage.setItem('bm-site-info', JSON.stringify(siteInfo));
      alert('✅ Informations sauvegardées !');
    } catch (error) {
      alert('❌ Erreur lors de la sauvegarde');
    }
  };

  const deleteMessage = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce message ?')) {
      const updatedMessages = messages.filter(m => m.id !== id);
      setMessages(updatedMessages);
      localStorage.setItem('bm-messages', JSON.stringify(updatedMessages));
      alert('✅ Message supprimé');
    }
  };

  const Modal = () => {
    const [formData, setFormData] = useState(
      editingItem || (modalType === 'realisation' 
        ? { title: '', location: '', category: '', image: '', date: new Date().toISOString().split('T')[0] }
        : { icon: '', title: '', description: '' })
    );

    const handleSubmit = () => {
      if (modalType === 'realisation') {
        if (formData.title && formData.location && formData.category && formData.image) {
          saveRealisation(formData);
        } else {
          alert('Veuillez remplir tous les champs');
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
                  <label className="block font-semibold mb-2">Titre</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2">Localisation</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2">Catégorie</label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2">URL de l'image</label>
                  <input
                    type="url"
                    value={formData.image}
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
                  <label className="block font-semibold mb-2">Icône (emoji)</label>
                  <input
                    type="text"
                    value={formData.icon}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg text-2xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="🔨"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2">Titre</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2">Description</label>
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
              <p className="text-sm text-gray-500 mt-2">Mot de passe par défaut: <strong>admin123</strong></p>
            </div>
            <button
              onClick={handleLogin}
              className="w-full bg-amber-600 text-white py-3 rounded-lg font-semibold hover:bg-amber-700 transition"
            >
              Se connecter
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Menu latéral */}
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
            <Home className="w-5 h-5" />
            <span>Tableau de bord</span>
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

        <button
          onClick={() => setIsLoggedIn(false)}
          className="absolute bottom-6 left-6 right-6 flex items-center gap-3 px-4 py-3 bg-red-600 rounded-lg hover:bg-red-700 transition"
        >
          <LogOut className="w-5 h-5" />
          <span>Déconnexion</span>
        </button>
      </div>

      {/* Contenu principal */}
      <div className="ml-64 p-8">
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            {currentTab === 'dashboard' && 'Tableau de bord'}
            {currentTab === 'messages' && 'Messages clients'}
            {currentTab === 'realisations' && 'Gestion des réalisations'}
            {currentTab === 'services' && 'Gestion des services'}
          </h1>
        </div>

        {loading && (
          <div className="text-center py-8">
            <div className="inline-block w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600">Chargement...</p>
          </div>
        )}

        {!loading && currentTab === 'dashboard' && (
          <div className="space-y-6">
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

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-bold mb-4">Informations du site</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Téléphone</label>
                  <input
                    type="tel"
                    value={siteInfo.phone}
                    onChange={(e) => setSiteInfo({ ...siteInfo, phone: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    value={siteInfo.email}
                    onChange={(e) => setSiteInfo({ ...siteInfo, email: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Adresse</label>
                  <input
                    type="text"
                    value={siteInfo.address}
                    onChange={(e) => setSiteInfo({ ...siteInfo, address: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>
              <button
                onClick={saveSiteInfo}
                className="mt-4 bg-amber-600 text-white px-6 py-2 rounded-lg hover:bg-amber-700 transition"
              >
                <Save className="w-4 h-4 inline mr-2" />
                Enregistrer
              </button>
            </div>
          </div>
        )}

        {!loading && currentTab === 'messages' && (
          <div className="bg-white rounded-lg shadow">
            {messages.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <Mail className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Aucun message pour le moment</p>
              </div>
            ) : (
              <div className="divide-y">
                {messages.map((msg) => (
                  <div key={msg.id} className="p-6 hover:bg-gray-50">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-bold text-lg">{msg.name}</h4>
                        <p className="text-gray-600">{msg.email} • {msg.phone}</p>
                        <p className="mt-2 text-gray-800">{msg.message}</p>
                        <p className="text-sm text-gray-500 mt-2">{new Date(msg.date).toLocaleString('fr-FR')}</p>
                      </div>
                      <button
                        onClick={() => deleteMessage(msg.id)}
                        className="text-red-600 hover:bg-red-50 p-2 rounded transition"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {!loading && currentTab === 'realisations' && (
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
                  <img src={real.image} alt={real.title} className="w-full h-48 object-cover" />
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

        {!loading && currentTab === 'services' && (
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

export default Admin;