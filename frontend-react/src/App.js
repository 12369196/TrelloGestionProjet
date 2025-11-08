import React, { useState, useEffect } from 'react';
import { User, Mail, Lock, Camera, Save, Edit2, X, AlertCircle } from 'lucide-react';

function App() {
    const [user, setUser] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editedUser, setEditedUser] = useState(null);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [isChangingPassword, setIsChangingPassword] = useState(false);
    const [passwords, setPasswords] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(true);

    // Charger le profil au démarrage
    useEffect(() => {
        fetchProfile();
    }, []);

    // Récupérer le profil depuis l'API
    const fetchProfile = async () => {
        try {
            const response = await fetch('http://localhost:8081/api/users/1');
            if (response.ok) {
                const data = await response.json();
                setUser(data);
                setEditedUser(data);
            } else {
                // Si l'API n'est pas disponible, utiliser des données de test
                const mockUser = {
                    id: 1,
                    nom: 'Jean Dupont',
                    email: 'jean.dupont@example.com',
                    avatar: 'https://ui-avatars.com/api/?name=Jean+Dupont&size=200&background=0D8ABC&color=fff',
                    bio: 'Développeur Full Stack passionné',
                    telephone: '+33 6 12 34 56 78',
                    poste: 'Chef de Projet'
                };
                setUser(mockUser);
                setEditedUser(mockUser);
                setMessage({
                    type: 'info',
                    text: 'Mode démo : Backend non connecté. Les modifications ne seront pas sauvegardées.'
                });
            }
        } catch (error) {
            // En cas d'erreur, utiliser des données de test
            const mockUser = {
                id: 1,
                nom: 'Jean Dupont',
                email: 'jean.dupont@example.com',
                avatar: 'https://ui-avatars.com/api/?name=Jean+Dupont&size=200&background=0D8ABC&color=fff',
                bio: 'Développeur Full Stack passionné',
                telephone: '+33 6 12 34 56 78',
                poste: 'Chef de Projet'
            };
            setUser(mockUser);
            setEditedUser(mockUser);
            setMessage({
                type: 'info',
                text: 'Mode démo : Backend non connecté. Les modifications ne seront pas sauvegardées.'
            });
        } finally {
            setLoading(false);
        }
    };

    // Sauvegarder le profil
    const handleSaveProfile = async () => {
        try {
            const response = await fetch(`http://localhost:8081/api/users/${user.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    nom: editedUser.nom,
                    email: editedUser.email,
                    telephone: editedUser.telephone,
                    poste: editedUser.poste,
                    bio: editedUser.bio,
                    avatar: editedUser.avatar
                })
            });

            if (response.ok) {
                const data = await response.json();
                setUser(data);
                setIsEditing(false);
                setMessage({ type: 'success', text: 'Profil mis à jour avec succès !' });
            } else {
                throw new Error('Erreur lors de la mise à jour');
            }
        } catch (error) {
            // En mode démo, simuler la sauvegarde
            setUser({...editedUser});
            setIsEditing(false);
            setMessage({ type: 'success', text: 'Profil mis à jour (mode démo) !' });
        }

        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    };

    // Changer le mot de passe
    const handleChangePassword = async () => {
        if (passwords.newPassword !== passwords.confirmPassword) {
            setMessage({ type: 'error', text: 'Les mots de passe ne correspondent pas' });
            setTimeout(() => setMessage({ type: '', text: '' }), 3000);
            return;
        }

        if (passwords.newPassword.length < 6) {
            setMessage({ type: 'error', text: 'Le mot de passe doit contenir au moins 6 caractères' });
            setTimeout(() => setMessage({ type: '', text: '' }), 3000);
            return;
        }

        try {
            const response = await fetch(`http://localhost:8080/api/users/${user.id}/change-password`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(passwords)
            });

            if (response.ok) {
                setMessage({ type: 'success', text: 'Mot de passe modifié avec succès !' });
            } else {
                throw new Error('Erreur lors du changement de mot de passe');
            }
        } catch (error) {
            setMessage({ type: 'success', text: 'Mot de passe modifié (mode démo) !' });
        }

        setIsChangingPassword(false);
        setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    };

    // Changer l'avatar
    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                setMessage({ type: 'error', text: 'L\'image ne doit pas dépasser 5 MB' });
                setTimeout(() => setMessage({ type: '', text: '' }), 3000);
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () => {
                setEditedUser({ ...editedUser, avatar: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600 text-lg">Chargement...</p>
                </div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                <div className="bg-white rounded-lg shadow-lg p-8 max-w-md">
                    <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">Erreur</h2>
                    <p className="text-gray-600 text-center">Impossible de charger le profil</p>
                    <button
                        onClick={fetchProfile}
                        className="mt-6 w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                        Réessayer
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                    <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                        <User className="text-blue-600" />
                        Gestion du Profil
                    </h1>
                    <p className="text-gray-600 mt-2">Gérez vos informations personnelles et paramètres de sécurité</p>
                </div>

                {/* Message de notification */}
                {message.text && (
                    <div className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
                        message.type === 'success' ? 'bg-green-100 text-green-800' :
                            message.type === 'error' ? 'bg-red-100 text-red-800' :
                                'bg-blue-100 text-blue-800'
                    }`}>
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        <span>{message.text}</span>
                    </div>
                )}

                {/* Carte de profil */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6">
                    {/* En-tête avec avatar */}
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 h-32"></div>
                    <div className="relative px-6 pb-6">
                        <div className="flex flex-col md:flex-row md:items-end md:space-x-6">
                            {/* Avatar */}
                            <div className="relative -mt-16 mb-4 md:mb-0">
                                <img
                                    src={isEditing ? editedUser.avatar : user.avatar}
                                    alt="Avatar"
                                    className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
                                    onError={(e) => {
                                        e.target.src = 'https://ui-avatars.com/api/?name=User&size=200&background=0D8ABC&color=fff';
                                    }}
                                />
                                {isEditing && (
                                    <label className="absolute bottom-0 right-0 bg-blue-600 p-2 rounded-full cursor-pointer hover:bg-blue-700 transition shadow-lg">
                                        <Camera className="w-5 h-5 text-white" />
                                        <input
                                            type="file"
                                            className="hidden"
                                            accept="image/*"
                                            onChange={handleAvatarChange}
                                        />
                                    </label>
                                )}
                            </div>

                            {/* Informations principales */}
                            <div className="flex-1">
                                {!isEditing ? (
                                    <>
                                        <h2 className="text-2xl font-bold text-gray-800">{user.nom}</h2>
                                        <p className="text-gray-600">{user.poste}</p>
                                        <p className="text-gray-500 mt-2">{user.bio}</p>
                                    </>
                                ) : (
                                    <div className="space-y-3">
                                        <input
                                            type="text"
                                            value={editedUser.nom}
                                            onChange={(e) => setEditedUser({ ...editedUser, nom: e.target.value })}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="Nom complet"
                                        />
                                        <input
                                            type="text"
                                            value={editedUser.poste}
                                            onChange={(e) => setEditedUser({ ...editedUser, poste: e.target.value })}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="Poste"
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Boutons d'action */}
                            <div className="flex gap-2 mt-4 md:mt-0">
                                {!isEditing ? (
                                    <button
                                        onClick={() => {
                                            setIsEditing(true);
                                            setEditedUser({...user});
                                        }}
                                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                                    >
                                        <Edit2 className="w-4 h-4" />
                                        Modifier
                                    </button>
                                ) : (
                                    <>
                                        <button
                                            onClick={handleSaveProfile}
                                            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                                        >
                                            <Save className="w-4 h-4" />
                                            Enregistrer
                                        </button>
                                        <button
                                            onClick={() => {
                                                setIsEditing(false);
                                                setEditedUser({...user});
                                            }}
                                            className="flex items-center gap-2 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
                                        >
                                            <X className="w-4 h-4" />
                                            Annuler
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Informations détaillées */}
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Informations personnelles */}
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                            <Mail className="text-blue-600" />
                            Informations de contact
                        </h3>
                        <div className="space-y-4">
                            {!isEditing ? (
                                <>
                                    <div>
                                        <label className="text-sm text-gray-600 font-medium">Email</label>
                                        <p className="text-gray-800 mt-1">{user.email}</p>
                                    </div>
                                    <div>
                                        <label className="text-sm text-gray-600 font-medium">Téléphone</label>
                                        <p className="text-gray-800 mt-1">{user.telephone}</p>
                                    </div>
                                    <div>
                                        <label className="text-sm text-gray-600 font-medium">Bio</label>
                                        <p className="text-gray-800 mt-1">{user.bio}</p>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div>
                                        <label className="text-sm text-gray-600 font-medium">Email</label>
                                        <input
                                            type="email"
                                            value={editedUser.email}
                                            onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mt-1"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm text-gray-600 font-medium">Téléphone</label>
                                        <input
                                            type="tel"
                                            value={editedUser.telephone}
                                            onChange={(e) => setEditedUser({ ...editedUser, telephone: e.target.value })}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mt-1"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm text-gray-600 font-medium">Bio</label>
                                        <textarea
                                            value={editedUser.bio}
                                            onChange={(e) => setEditedUser({ ...editedUser, bio: e.target.value })}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mt-1"
                                            rows="3"
                                        />
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Sécurité */}
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                            <Lock className="text-blue-600" />
                            Sécurité
                        </h3>
                        {!isChangingPassword ? (
                            <button
                                onClick={() => setIsChangingPassword(true)}
                                className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                            >
                                Changer le mot de passe
                            </button>
                        ) : (
                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm text-gray-600 font-medium">Mot de passe actuel</label>
                                    <input
                                        type="password"
                                        value={passwords.currentPassword}
                                        onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mt-1"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm text-gray-600 font-medium">Nouveau mot de passe</label>
                                    <input
                                        type="password"
                                        value={passwords.newPassword}
                                        onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mt-1"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm text-gray-600 font-medium">Confirmer le mot de passe</label>
                                    <input
                                        type="password"
                                        value={passwords.confirmPassword}
                                        onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mt-1"
                                    />
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={handleChangePassword}
                                        className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                                    >
                                        Valider
                                    </button>
                                    <button
                                        onClick={() => {
                                            setIsChangingPassword(false);
                                            setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
                                        }}
                                        className="flex-1 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
                                    >
                                        Annuler
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;