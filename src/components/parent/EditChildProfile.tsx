import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import ParentNav from './ParentNav';
import { ArrowLeft, Save, BookOpen, Eye, Gamepad2 } from 'lucide-react';

const avatarOptions = ['👦', '👧', '🧒', '👶', '🦸‍♂️', '🦸‍♀️', '🧙‍♂️', '🧙‍♀️', '🧑‍🚀', '🧑‍🎨', '🧑‍🔬', '🧑‍🏫'];

export default function EditChildProfile() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { childProfiles, updateChildProfile } = useAppContext();
  
  const child = childProfiles.find(p => p.id === id);
  
  const [formData, setFormData] = useState({
    name: child?.name || '',
    age: child?.age || 6,
    avatar: child?.avatar || '👦',
    preferredLearningStyle: child?.preferredLearningStyle || 'read-write' as 'read-write' | 'visual' | 'interactive'
  });

  useEffect(() => {
    if (!child) {
      navigate('/parent/profiles');
    }
  }, [child, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (id) {
      updateChildProfile(id, formData);
      navigate('/parent/profiles');
    }
  };

  const learningStyles = [
    {
      id: 'read-write',
      name: 'Read/Write',
      description: 'Learns best through reading text, taking notes, and written instructions',
      icon: BookOpen,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'visual',
      name: 'Visual',
      description: 'Understands better with images, illustrations, and color-coded information',
      icon: Eye,
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 'interactive',
      name: 'Interactive',
      description: 'Enjoys hands-on activities, games, puzzles, and interactive challenges',
      icon: Gamepad2,
      color: 'from-orange-500 to-red-500'
    }
  ];

  if (!child) return null;

  return (
    <div className="min-h-screen bg-[#2aaea5]">
      <ParentNav />
      
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-10">
          <h1 className="text-4xl text-gray-900 mb-2">Edit Child Profile</h1>
          <p className="text-gray-600 mb-8">Update {child.name}'s learning profile</p>

          <form onSubmit={handleSubmit} className="space-y-8">
            
            <div>
              <label className="block text-gray-900 mb-4">Choose Avatar</label>
              <div className="grid grid-cols-6 gap-3">
                {avatarOptions.map((avatar) => (
                  <button
                    key={avatar}
                    type="button"
                    onClick={() => setFormData({ ...formData, avatar })}
                    className={`w-full aspect-square rounded-2xl flex items-center justify-center text-4xl transition-all ${
                      formData.avatar === avatar
                        ? 'bg-purple-100 ring-4 ring-purple-500 scale-110'
                        : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                  >
                    {avatar}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-gray-900 mb-2">Child's Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none"
                placeholder="Enter name"
                required
              />
            </div>

            <div>
              <label className="block text-gray-900 mb-2">Age</label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="4"
                  max="12"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                  className="flex-1"
                />
                <div className="w-20 text-center bg-purple-100 text-purple-700 px-4 py-2 rounded-xl">
                  {formData.age}
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-2">Age range: 4-12 years</p>
            </div>

            <div>
              <label className="block text-gray-900 mb-4">Preferred Learning Style</label>
              <div className="space-y-3">
                {learningStyles.map((style) => {
                  const Icon = style.icon;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, preferredLearningStyle: style.id as any })}
                      className={`w-full p-6 rounded-2xl border-2 transition-all text-left ${
                        formData.preferredLearningStyle === style.id
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${style.color}`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-gray-900 mb-1">{style.name}</h4>
                          <p className="text-sm text-gray-600">{style.description}</p>
                        </div>
                        <div className={`w-6 h-6 rounded-full border-2 transition-all ${
                          formData.preferredLearningStyle === style.id
                            ? 'border-purple-500 bg-purple-500'
                            : 'border-gray-300'
                        }`}>
                          {formData.preferredLearningStyle === style.id && (
                            <div className="w-full h-full flex items-center justify-center text-white">✓</div>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => navigate('/parent/profiles')}
                className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-xl hover:bg-gray-200 transition-all"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex-1 rounded-xl transition-all flex items-center justify-center gap-2"
                style={{ backgroundColor: '#94d6d2', color: '#104542' }}
              >
                <Save className="w-5 h-5" style={{ color: '#104542' }} />
                Save Changes
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
