import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import StudentNav from './StudentNav';
import { Trophy, Star, Home, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';

export default function QuizResults() {
  const navigate = useNavigate();
  const { lessonId } = useParams<{ lessonId: string }>();
  const location = useLocation();
  const { lessons, updateLessonProgress, addBadge, currentUser } = useAppContext();
  
  const lesson = lessons.find(l => l.id === lessonId);
  const answers = location.state?.answers || [];
  
  // Mock scoring
  const totalQuestions = 5;
  const correctAnswers = Math.floor(Math.random() * 2) + 4; // 4 or 5 correct
  const score = Math.round((correctAnswers / totalQuestions) * 100);
  const xpEarned = correctAnswers * 20;
  
  const badges = [
    { id: '1', name: 'Quiz Master', icon: '🎯', earned: score >= 80 },
    { id: '2', name: 'Cultural Explorer', icon: '🌍', earned: score >= 60 },
    { id: '3', name: 'Perfect Score', icon: '⭐', earned: score === 100 }
  ];

  const earnedBadges = badges.filter(b => b.earned);

  // Update progress
  if (lesson && lesson.progress < 100) {
    updateLessonProgress(lessonId!, 100);
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#e9f6f6' }}>
      <StudentNav />
      
      <div className="max-w-4xl mx-auto px-8 py-8">
        {/* Results Card */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl p-12 shadow-2xl border border-gray-100 text-center mb-8"
        >
          {/* Trophy Animation */}
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mb-6"
          >
            <div className={`w-32 h-32 mx-auto rounded-full flex items-center justify-center text-6xl ${
              score >= 80 
                ? 'bg-gradient-to-br from-yellow-400 to-orange-400' 
                : 'bg-gradient-to-br from-blue-400 to-purple-400'
            } shadow-2xl`}>
              {score >= 80 ? '🏆' : '🎯'}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <h1 className="text-5xl text-gray-900 mb-3">
              {score >= 80 ? 'Amazing Work!' : 'Great Effort!'}
            </h1>
            <p className="text-2xl text-gray-600 mb-8">
              You scored {correctAnswers} out of {totalQuestions} questions correctly!
            </p>

            {/* Score Circle */}
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-48 h-48 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 border-8 border-purple-300">
                <div className="text-center">
                  <div className="text-6xl text-purple-600 mb-2">{score}%</div>
                  <div className="text-gray-600">Your Score</div>
                </div>
              </div>
            </div>

            {/* XP Earned */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8, type: 'spring' }}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-100 to-orange-100 px-8 py-4 rounded-2xl border-2 border-yellow-300 mb-8"
            >
              <Star className="w-8 h-8 text-yellow-600" />
              <div>
                <div className="text-3xl text-gray-900">+{xpEarned} XP</div>
                <div className="text-sm text-gray-600">Experience Points Earned</div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Badges Earned */}
        {earnedBadges.length > 0 && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1 }}
            className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-3xl p-8 shadow-lg border-2 border-yellow-300 mb-8"
          >
            <h2 className="text-3xl text-gray-900 mb-6 text-center">🎉 New Badges Earned!</h2>
            <div className="flex justify-center gap-6">
              {earnedBadges.map((badge, index) => (
                <motion.div
                  key={badge.id}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 1.2 + (index * 0.2), type: 'spring' }}
                  className="text-center"
                >
                  <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-2xl flex items-center justify-center text-5xl shadow-xl mb-3">
                    {badge.icon}
                  </div>
                  <p className="text-gray-900">{badge.name}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Performance Breakdown */}
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 mb-8">
          <h3 className="text-2xl text-gray-900 mb-6">📊 Performance Breakdown</h3>
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-green-50 rounded-2xl p-6 text-center border border-green-200">
              <div className="text-4xl text-green-600 mb-2">{correctAnswers}</div>
              <div className="text-gray-700">Correct</div>
            </div>
            <div className="bg-red-50 rounded-2xl p-6 text-center border border-red-200">
              <div className="text-4xl text-red-600 mb-2">{totalQuestions - correctAnswers}</div>
              <div className="text-gray-700">Incorrect</div>
            </div>
            <div className="bg-blue-50 rounded-2xl p-6 text-center border border-blue-200">
              <div className="text-4xl text-blue-600 mb-2">{score}%</div>
              <div className="text-gray-700">Accuracy</div>
            </div>
          </div>
        </div>

        {/* Encouragement Message */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 border-2 border-purple-200 mb-8">
          <h3 className="text-2xl text-gray-900 mb-4 flex items-center gap-2">
            <span className="text-3xl">💪</span>
            Keep Learning!
          </h3>
          <p className="text-gray-700 text-lg">
            {score >= 90 && "You're a star learner! You really understood this lesson well. Keep up the excellent work!"}
            {score >= 70 && score < 90 && "Great job! You learned a lot from this lesson. Keep practicing to become even better!"}
            {score < 70 && "You gave it a good try! Learning takes practice. Why not review the lesson and try the quiz again?"}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={() => navigate('/student/home')}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </button>
          <button
            onClick={() => navigate(`/student/lesson/${lessonId}/mode-select`)}
            className="flex-1 flex items-center justify-center gap-2 bg-white text-gray-700 py-4 rounded-xl hover:bg-gray-50 transition-all border-2 border-gray-200"
          >
            <RotateCcw className="w-5 h-5" />
            Review Lesson
          </button>
        </div>
      </div>
    </div>
  );
}