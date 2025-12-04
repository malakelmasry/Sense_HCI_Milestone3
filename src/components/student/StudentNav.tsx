import { useNavigate, useLocation } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { Home, Trophy, LogOut, Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function StudentNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, currentUser, updateChildAvatar } = useAppContext();
  const [showAvatarModal, setShowAvatarModal] = useState(false);

  const childProfile = currentUser?.childProfile;
  
  // Local state for avatar to ensure immediate UI updates
  const [currentAvatar, setCurrentAvatar] = useState<string>('👦');

  // Sync local avatar state with context changes (including initial load)
  useEffect(() => {
    if (childProfile?.avatar) {
      setCurrentAvatar(childProfile.avatar);
    }
  }, [childProfile?.avatar]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const avatarOptions = [
    '👦','👧','🧒','👨','👩','🧑','👶',
    '🦁','🐼','🐨','🐯','🦊','🐸','🐙','🦄','🐲'
  ];

  const handleAvatarChange = (a: string) => {
    // Update local state immediately for instant UI feedback
    setCurrentAvatar(a);
    // Update context
    updateChildAvatar?.(a);
    setShowAvatarModal(false);
  };

  const navItems = [
    { path: '/student/home', label: 'Home', icon: Home },
    { path: '/student/rewards', label: 'Rewards', icon: Trophy },
    { path: '/student/schedule', label: 'Schedule', icon: Calendar }
  ];

  return (
    <>
      <nav className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#2aaea5] to-[#a9dedb] rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">🌍</span>
              </div>
              <div>
                <h1 className="text-xl text-gray-900">Cultural Learning</h1>
                <p className="text-sm text-gray-500">Explore & Discover!</p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-2xl transition-all ${
                      isActive
                        ? 'bg-[#a9dedb] text-[#104542]'
                        : 'text-gray-600 hover:text-[#104542] hover:bg-[#a9dedb]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* User Info */}
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-gray-900">{currentUser?.name || 'Student'}</div>
                <div className="text-sm text-gray-500">{childProfile?.xp || 0} XP</div>
              </div>

              {/* Avatar Button */}
              <button
                onClick={() => setShowAvatarModal(true)}
                className="w-12 h-12 bg-gradient-to-br from-[#2aaea5] to-[#a9dedb] rounded-2xl flex items-center justify-center text-white text-xl shadow-lg hover:scale-110 transition-transform cursor-pointer"
                title="Change Avatar"
              >
                {currentAvatar || '👦'}
              </button>

              <button
                onClick={handleLogout}
                className="p-3 text-gray-600 hover:bg-gray-100 rounded-2xl transition-all"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Avatar Modal */}
      {showAvatarModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setShowAvatarModal(false)}
        >
          <div
            className="bg-white rounded-3xl p-8 max-w-2xl w-full mx-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-3xl text-gray-900 mb-2 text-center">Choose Your Avatar</h2>
            <p className="text-gray-600 mb-6 text-center">Pick an avatar that represents you!</p>
            
            <div className="grid grid-cols-8 gap-3 mb-6">
              {avatarOptions.map((a) => (
                <button
                  key={a}
                  onClick={() => handleAvatarChange(a)}
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl transition-all hover:scale-110 ${
                    currentAvatar === a
                      ? 'bg-gradient-to-br from-[#2aaea5] to-[#a9dedb] shadow-lg scale-110'
                      : 'bg-gray-100 hover:bg-gradient-to-br hover:from-[#a9dedb] hover:to-[#c9ebe8]'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowAvatarModal(false)}
              className="w-full bg-gradient-to-r from-[#2aaea5] to-[#a9dedb] text-white py-3 rounded-xl hover:from-[#248f86] hover:to-[#8dc9c5] transition-all"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}