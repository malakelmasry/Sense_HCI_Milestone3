import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import StudentNav from './StudentNav';
import { BookOpen, Eye, Gamepad2, Star, Zap, Trophy } from 'lucide-react';

export default function StudentHome() {
  const navigate = useNavigate();
  const { lessons, currentUser } = useAppContext();

  const childProfile = currentUser?.childProfile;

  const continueLearning = lessons.find(l => l.progress > 0 && l.progress < 100);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#e9f6f6' }}>
      <StudentNav />
      
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 bg-gradient-to-br from-[#2AAE9A] to-[#1F8575] rounded-3xl flex items-center justify-center text-white text-3xl shadow-lg">
              {childProfile?.avatar || '👦'}
            </div>
            <div>
              <h1 className="text-4xl text-[#1C2B28]">
                Welcome back, {currentUser?.name || 'Student'}! 👋
              </h1>
              <p className="text-xl text-[#6E7A7A]">Ready to explore cultures around the world?</p>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E6EBEA] flex items-center gap-3">
              <div className="w-12 h-12 bg-[#FFF8E7] rounded-xl flex items-center justify-center">
                <Star className="w-6 h-6 text-[#FFC94C]" />
              </div>
              <div>
                <div className="text-2xl text-[#1C2B28]">{childProfile?.xp || 0} XP</div>
                <div className="text-sm text-[#6E7A7A]">Experience Points</div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E6EBEA] flex items-center gap-3">
              <div className="w-12 h-12 bg-[#FFE8E0] rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-[#FF8E6E]" />
              </div>
              <div>
                <div className="text-2xl text-[#1C2B28]">{childProfile?.streak || 0} 🔥</div>
                <div className="text-sm text-[#6E7A7A]">Day Streak</div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E6EBEA] flex items-center gap-3">
              <div className="w-12 h-12 bg-[#D4F5F0] rounded-xl flex items-center justify-center">
                <Trophy className="w-6 h-6 text-[#1F8575]" />
              </div>
              <div>
                <div className="text-2xl text-[#1C2B28]">{childProfile?.badges.length || 0}</div>
                <div className="text-sm text-[#6E7A7A]">Badges Earned</div>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Learning Section */}
        {continueLearning && (
          <div className="mb-8">
            <h2 className="text-2xl text-[#1C2B28] mb-4">🎯 Continue Learning</h2>
            <div
              className="bg-white rounded-3xl p-6 shadow-lg border border-[#E6EBEA] cursor-pointer hover:shadow-xl transition-all"
              onClick={() => navigate(`/student/lesson/${continueLearning.id}/mode-select`)}
              style={{ borderLeft: `8px solid ${continueLearning.color}` }}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-2xl text-[#1C2B28] mb-2">{continueLearning.title}</h3>
                  <p className="text-[#6E7A7A] mb-4">{continueLearning.description}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-[#E6EBEA] rounded-full h-3">
                      <div
                        className="h-3 rounded-full transition-all"
                        style={{
                          width: `${continueLearning.progress}%`,
                          backgroundColor: continueLearning.color
                        }}
                      />
                    </div>
                    <span className="text-sm text-[#6E7A7A] min-w-[3rem]">{continueLearning.progress}%</span>
                  </div>
                </div>
                <div className="ml-6">
                  <button className="bg-gradient-to-r from-[#2AAE9A] to-[#1F8575] text-white px-8 py-4 rounded-2xl hover:from-[#1F8575] hover:to-[#2AAE9A] transition-all shadow-lg">
                    Continue
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Lessons Grid */}
        <div className="mb-8">
          <h2 className="text-2xl text-[#1C2B28] mb-4">🌍 Your Learning Adventures</h2>
          <div className="grid grid-cols-3 gap-6">
            {lessons.map((lesson) => (
              <div
                key={lesson.id}
                onClick={() => navigate(`/student/lesson/${lesson.id}/mode-select`)}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#E6EBEA] cursor-pointer hover:shadow-xl transition-all group"
              >
                {/* Header with color */}
                <div
                  className="h-32 flex items-center justify-center text-6xl"
                  style={{ backgroundColor: lesson.color + '30' }}
                >
                  {lesson.topic === 'Clothing' && '👗'}
                  {lesson.topic === 'Celebrations' && '🎉'}
                  {lesson.topic === 'Food' && '🍜'}
                  {lesson.topic === 'Languages' && '🗣️'}
                  {lesson.topic === 'Landmarks' && '🏛️'}
                  {lesson.topic === 'Traditions' && '🏮'}
                </div>

                <div className="p-6">
                  <h3 className="text-xl text-[#1C2B28] mb-2">{lesson.title}</h3>
                  <p className="text-[#6E7A7A] mb-4 text-sm">{lesson.description}</p>

                  {/* Learning Modes Available */}
                  <div className="flex items-center gap-2 mb-4">
                    {lesson.availableModes.map((mode) => (
                      <div
                        key={mode}
                        className="flex items-center gap-1 bg-[#E6EBEA] px-2 py-1 rounded-lg text-xs text-[#6E7A7A]"
                      >
                        {mode === 'read-write' && <><BookOpen className="w-3 h-3" /> Read</>}
                        {mode === 'visual' && <><Eye className="w-3 h-3" /> Visual</>}
                        {mode === 'interactive' && <><Gamepad2 className="w-3 h-3" /> Game</>}
                      </div>
                    ))}
                  </div>

                  {/* Progress Bar */}
                  {lesson.progress > 0 ? (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-[#6E7A7A]">Progress</span>
                        <span className="text-sm text-[#1C2B28]">{lesson.progress}%</span>
                      </div>
                      <div className="w-full bg-[#E6EBEA] rounded-full h-2">
                        <div
                          className="h-2 rounded-full transition-all"
                          style={{
                            width: `${lesson.progress}%`,
                            backgroundColor: lesson.color
                          }}
                        />
                      </div>
                    </div>
                  ) : (
                    <button
                      className="w-full py-2 rounded-xl text-white transition-all group-hover:scale-105"
                      style={{ backgroundColor: lesson.color }}
                    >
                      Start Learning
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rewards Preview */}
        <div className="bg-gradient-to-r from-[#FFF8E7] to-[#FFE8E0] rounded-3xl p-8 border-2 border-[#FFC94C]">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl text-[#1C2B28] mb-2">🏆 Your Achievements</h3>
              <p className="text-[#6E7A7A] mb-4">
                You've earned {childProfile?.badges.length || 0} badges! Keep learning to unlock more!
              </p>
              <button
                onClick={() => navigate('/student/rewards')}
                className="bg-gradient-to-r from-[#FFC94C] to-[#FF8E6E] text-white px-6 py-3 rounded-xl hover:from-[#FF8E6E] hover:to-[#FFC94C] transition-all shadow-lg"
              >
                View All Badges
              </button>
            </div>
            <div className="flex gap-3">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="w-20 h-20 bg-gradient-to-br from-[#FFC94C] to-[#FF8E6E] rounded-2xl flex items-center justify-center text-3xl shadow-lg transform hover:scale-110 transition-transform"
                >
                  {['🌍', '⚡', '🎯'][i]}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}