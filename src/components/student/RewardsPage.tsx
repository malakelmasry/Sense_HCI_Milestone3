import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import StudentNav from './StudentNav';
import { Trophy, Star, Zap, Award, Lock, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

const allBadges = [
  { id: '1', name: 'Cultural Explorer', icon: '🌍', description: 'Complete your first lesson', level: 1, unlocked: true },
  { id: '2', name: 'Quick Learner', icon: '⚡', description: 'Finish a lesson in under 15 minutes', level: 1, unlocked: true },
  { id: '3', name: 'Quiz Master', icon: '🎯', description: 'Score 100% on a quiz', level: 2, unlocked: true },
  { id: '4', name: 'Week Warrior', icon: '📅', description: 'Learn 5 days in a row', level: 2, unlocked: false },
  { id: '5', name: 'Reading Star', icon: '📚', description: 'Complete 5 Read/Write lessons', level: 2, unlocked: false },
  { id: '6', name: 'Visual Genius', icon: '🎨', description: 'Complete 5 Visual lessons', level: 3, unlocked: false },
  { id: '7', name: 'Game Champion', icon: '🎮', description: 'Complete 5 Interactive lessons', level: 3, unlocked: false },
  { id: '8', name: 'Culture Expert', icon: '🏆', description: 'Complete all 6 cultural topics', level: 3, unlocked: false },
  { id: '9', name: 'Perfect Month', icon: '🌟', description: 'Learn every day for 30 days', level: 4, unlocked: false },
  { id: '10', name: 'Master Learner', icon: '👑', description: 'Earn all other badges', level: 5, unlocked: false }
];

const milestones = [
  { xp: 100, label: 'Beginner', reached: true },
  { xp: 500, label: 'Explorer', reached: true },
  { xp: 1000, label: 'Expert', reached: false },
  { xp: 2500, label: 'Master', reached: false },
  { xp: 5000, label: 'Legend', reached: false }
];

export default function RewardsPage() {
  const navigate = useNavigate();
  const { currentUser } = useAppContext();
  const childProfile = currentUser?.childProfile;
  
  const currentXP = childProfile?.xp || 520;
  const currentStreak = childProfile?.streak || 5;
  const unlockedBadges = allBadges.filter(b => b.unlocked);

  const nextMilestone = milestones.find(m => !m.reached);
  const progressToNext = nextMilestone ? (currentXP / nextMilestone.xp) * 100 : 100;

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#e9f6f6' }}>
      <StudentNav />
      
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl text-[#1C2B28] mb-3">🏆 Your Achievements</h1>
          <p className="text-xl text-[#6E7A7A]">Look at all the amazing things you've accomplished!</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-[#FFF8E7] to-[#FFE8E0] rounded-3xl p-6 shadow-lg border-2 border-[#FFC94C]">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-[#FFC94C] rounded-xl flex items-center justify-center">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm text-[#6E7A7A]">Total XP</span>
            </div>
            <div className="text-4xl text-[#1C2B28] mb-1">{currentXP}</div>
            <div className="text-sm text-[#6E7A7A]">Experience Points</div>
          </div>

          <div className="bg-gradient-to-br from-[#FFF8E7] to-[#FFE8E0] rounded-3xl p-6 shadow-lg border-2 border-[#FFC94C]">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-[#FF8E6E] rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm text-[#6E7A7A]">Badges</span>
            </div>
            <div className="text-4xl text-[#1C2B28] mb-1">{unlockedBadges.length}/{allBadges.length}</div>
            <div className="text-sm text-[#6E7A7A]">Unlocked</div>
          </div>

          <div className="bg-gradient-to-br from-[#FFE8E0] to-[#FFF8E7] rounded-3xl p-6 shadow-lg border-2 border-[#FF8E6E]">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-[#FF8E6E] rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm text-[#6E7A7A]">Streak</span>
            </div>
            <div className="text-4xl text-[#1C2B28] mb-1">{currentStreak} 🔥</div>
            <div className="text-sm text-[#6E7A7A]">Days in a row</div>
          </div>

          <div className="bg-gradient-to-br from-[#D4F5F0] to-[#A3E6DB] rounded-3xl p-6 shadow-lg border-2 border-[#2AAE9A]">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-[#2AAE9A] rounded-xl flex items-center justify-center">
                <Star className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm text-[#6E7A7A]">Level</span>
            </div>
            <div className="text-4xl text-[#1C2B28] mb-1">
              {milestones.filter(m => m.reached).length}
            </div>
            <div className="text-sm text-[#6E7A7A]">Explorer</div>
          </div>
        </div>

        {/* Progress to Next Level */}
        {nextMilestone && (
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-[#E6EBEA] mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl text-[#1C2B28]">Progress to {nextMilestone.label}</h3>
              <span className="text-[#6E7A7A]">{currentXP} / {nextMilestone.xp} XP</span>
            </div>
            <div className="w-full bg-[#E6EBEA] rounded-full h-4">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressToNext}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-4 rounded-full bg-gradient-to-r from-[#2AAE9A] to-[#1F8575]"
              />
            </div>
            <p className="text-sm text-[#6E7A7A] mt-3">
              {nextMilestone.xp - currentXP} more XP to reach the next level!
            </p>
          </div>
        )}

        {/* Badges Section */}
        <div className="mb-8">
          <h2 className="text-3xl text-[#1C2B28] mb-6">🎖️ Badge Collection</h2>
          
          {/* Filter by level */}
          {[1, 2, 3, 4, 5].map(level => {
            const levelBadges = allBadges.filter(b => b.level === level);
            return (
              <div key={level} className="mb-8">
                <h3 className="text-xl text-[#6E7A7A] mb-4 flex items-center gap-2">
                  <Star className="w-5 h-5 text-[#FFC94C]" />
                  Level {level}
                </h3>
                <div className="grid grid-cols-5 gap-4">
                  {levelBadges.map((badge, index) => (
                    <motion.div
                      key={badge.id}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className={`rounded-3xl p-6 text-center transition-all ${
                        badge.unlocked
                          ? 'bg-gradient-to-br from-[#FFF8E7] to-[#FFE8E0] border-2 border-[#FFC94C] shadow-lg hover:scale-105 cursor-pointer'
                          : 'bg-[#E6EBEA] border-2 border-[#E6EBEA] opacity-60'
                      }`}
                    >
                      {badge.unlocked ? (
                        <div className="w-20 h-20 mx-auto mb-3 bg-gradient-to-br from-[#FFC94C] to-[#FF8E6E] rounded-2xl flex items-center justify-center text-4xl shadow-lg">
                          {badge.icon}
                        </div>
                      ) : (
                        <div className="w-20 h-20 mx-auto mb-3 bg-[#6E7A7A] rounded-2xl flex items-center justify-center">
                          <Lock className="w-8 h-8 text-white" />
                        </div>
                      )}
                      <h4 className={`mb-2 ${badge.unlocked ? 'text-[#1C2B28]' : 'text-[#6E7A7A]'}`}>
                        {badge.name}
                      </h4>
                      <p className={`text-sm ${badge.unlocked ? 'text-[#6E7A7A]' : 'text-[#6E7A7A]'}`}>
                        {badge.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Milestones Progress */}
        <div className="bg-gradient-to-r from-[#FFF8E7] to-[#FFE8E0] rounded-3xl p-8 border-2 border-[#FFC94C]">
          <h2 className="text-3xl text-[#1C2B28] mb-6 text-center">🎯 Learning Milestones</h2>
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl border-4 transition-all ${
                  milestone.reached
                    ? 'bg-gradient-to-br from-[#FFC94C] to-[#FF8E6E] border-[#FFC94C] shadow-lg scale-110'
                    : currentXP >= milestone.xp * 0.5
                    ? 'bg-white border-[#2AAE9A]'
                    : 'bg-[#E6EBEA] border-[#6E7A7A]'
                }`}>
                  {milestone.reached ? '✓' : index === milestones.findIndex(m => !m.reached) ? '→' : ''}
                </div>
                <div className={`mt-3 text-center ${milestone.reached ? 'text-[#1C2B28]' : 'text-[#6E7A7A]'}`}>
                  <div className="font-medium">{milestone.label}</div>
                  <div className="text-sm">{milestone.xp} XP</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Encouragement */}
        <div className="mt-8 bg-gradient-to-r from-[#D4F5F0] to-[#A3E6DB] rounded-3xl p-8 border-2 border-[#2AAE9A]">
          <h3 className="text-2xl text-[#1C2B28] mb-4 flex items-center gap-2">
            <span className="text-3xl">🌟</span>
            Keep Up the Great Work!
          </h3>
          <p className="text-lg text-[#1F8575]">
            You're doing an amazing job learning about cultures around the world! 
            Every lesson you complete brings you closer to becoming a true cultural expert. 
            Keep exploring, keep learning, and most importantly - have fun! 🎉
          </p>
        </div>
      </div>
    </div>
  );
}