import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import ParentNav from './ParentNav';
import { Plus, Edit, Trash2, Award, TrendingUp } from 'lucide-react';
import { useState } from 'react';

export default function ChildProfiles() {
  const navigate = useNavigate();
  const { childProfiles, deleteChildProfile } = useAppContext();
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    deleteChildProfile(id);
    setDeleteConfirm(null);
  };

  const getLearningStyleColor = (style: string) => {
    switch (style) {
      case 'read-write': return 'bg-blue-100 text-blue-700';
      case 'visual': return 'bg-green-100 text-green-700';
      case 'interactive': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getLearningStyleLabel = (style: string) => {
    switch (style) {
      case 'read-write': return 'Read/Write';
      case 'visual': return 'Visual';
      case 'interactive': return 'Interactive';
      default: return style;
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#2aaea5' }}>
      <ParentNav />
      
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl mb-2" style={{ color: 'white' }}>Child Profiles</h1>
            <p className="text-white">Manage your children's learning profiles and preferences</p>
          </div>
          <button
            onClick={() => navigate('/parent/profiles/add')}
            className="flex items-center gap-2 bg-[#94d6d2] text-[#196863] px-6 py-3 rounded-xl hover:opacity-90 transition-all"
          >
            <Plus className="w-5 h-5" />
            Add Child Profile
          </button>
        </div>

        {/* Profiles Grid */}
        {childProfiles.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 shadow-sm border border-gray-100 text-center">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: '#2aaea5' }}>
              <Plus className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl text-gray-900 mb-3">No Child Profiles Yet</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Create your first child profile to start tracking their learning journey and customize their educational experience.
            </p>
            <button
              onClick={() => navigate('/parent/profiles/add')}
              className="bg-[#94d6d2] text-[#196863] px-8 py-4 rounded-xl hover:opacity-90 transition-all"
            >
              Create First Profile
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-6">
            {childProfiles.map((child) => (
              <div key={child.id} className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl" style={{ backgroundColor: '#2aaea5' }}>
                      {child.name[0]}
                    </div>
                    <div>
                      <h3 className="text-2xl text-gray-900 mb-1">{child.name}</h3>
                      <p className="text-gray-600">{child.age} years old</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate(`/parent/profiles/edit/${child.id}`)}
                      className="p-2 text-gray-600 hover:bg-gray-100 rounded-xl transition-all"
                    >
                      <Edit className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(child.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Learning Style Badge */}
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl mb-6 ${getLearningStyleColor(child.preferredLearningStyle)}`}>
                  <span>Preferred: {getLearningStyleLabel(child.preferredLearningStyle)}</span>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-4 h-4" style={{ color: '#1d7973' }} />
                      <span className="text-sm text-gray-600">Lessons</span>
                    </div>
                    <div className="text-2xl text-gray-900">{child.lessonsCompleted}</div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Award className="w-4 h-4" style={{ color: '#1d7973' }} />
                      <span className="text-sm text-gray-600">Badges</span>
                    </div>
                    <div className="text-2xl text-gray-900">{child.badges.length}</div>
                  </div>
                </div>

                {/* Progress Info */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total Learning Time</span>
                    <span className="text-gray-900">{child.totalLearningTime} minutes</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">XP Points</span>
                    <span className="text-gray-900">{child.xp} XP</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Current Streak</span>
                    <span className="text-gray-900">{child.streak} days 🔥</span>
                  </div>
                </div>

                {/* Action Button */}
                <button
                  onClick={() => navigate(`/parent/reports/${child.id}`)}
                  className="w-full bg-[#FFC94C] text-white py-3 rounded-xl hover:opacity-90 transition-all"
                >
                  View Detailed Report
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-8 z-50">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full">
            <h3 className="text-2xl text-gray-900 mb-4">Delete Profile?</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this child profile? All associated data and progress will be permanently removed.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl hover:bg-gray-200 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 bg-red-500 text-white py-3 rounded-xl hover:bg-red-600 transition-all"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}