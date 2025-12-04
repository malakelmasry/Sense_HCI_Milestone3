import { useNavigate, useParams } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import StudentNav from './StudentNav';
import { BookOpen, Eye, Gamepad2, ArrowLeft } from 'lucide-react';

export default function ModeSelection() {
  const navigate = useNavigate();
  const { lessonId } = useParams<{ lessonId: string }>();
  const { lessons } = useAppContext();

  const lesson = lessons.find(l => l.id === lessonId);

  if (!lesson) {
    return null;
  }

  const modes = [
    {
      id: 'read-write',
      name: 'Read & Write',
      description: 'Learn through reading stories and passages. Perfect for those who love books!',
      icon: BookOpen,
      color: 'from-[#2AAE9A] to-[#1F8575]',
      features: ['Text passages', 'Note-taking', 'Highlight text', 'Written quizzes']
    },
    {
      id: 'visual',
      name: 'Visual Learning',
      description: 'See the culture come alive with colorful illustrations and comics!',
      icon: Eye,
      color: 'from-[#FFC94C] to-[#FF8E6E]',
      features: ['Illustrated stories', 'Comic strips', 'Infographics', 'Image-based quizzes']
    },
    {
      id: 'interactive',
      name: 'Interactive Games',
      description: 'Play fun games and activities to learn by doing. Let\'s have fun!',
      icon: Gamepad2,
      color: 'from-[#DAB1DA] to-[#DAB1DA]',
      features: ['Drag & drop games', 'Matching puzzles', 'Sorting activities', 'Timed challenges']
    }
  ];

  const availableModes = modes.filter(mode => lesson.availableModes.includes(mode.id as any));

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#e9f6f6' }}>
      <StudentNav />
      
      <div className="max-w-6xl mx-auto px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/student/home')}
          className="flex items-center gap-2 text-[#6E7A7A] hover:text-[#1C2B28] mb-6 bg-white px-4 py-2 rounded-xl shadow-sm"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </button>

        {/* Lesson Header */}
        <div className="text-center mb-12">
          <div
            className="w-24 h-24 mx-auto mb-6 rounded-3xl flex items-center justify-center text-5xl shadow-xl"
            style={{ backgroundColor: lesson.color + '30' }}
          >
            {lesson.topic === 'Clothing' && '👗'}
            {lesson.topic === 'Celebrations' && '🎉'}
            {lesson.topic === 'Food' && '🍜'}
            {lesson.topic === 'Languages' && '🗣️'}
            {lesson.topic === 'Landmarks' && '🏛️'}
            {lesson.topic === 'Traditions' && '🏮'}
          </div>
          <h1 className="text-4xl text-[#1C2B28] mb-3">{lesson.title}</h1>
          <p className="text-xl text-[#6E7A7A]">{lesson.description}</p>
        </div>

        {/* Mode Selection */}
        <div>
          <h2 className="text-2xl text-[#1C2B28] mb-6 text-center">Choose Your Learning Style</h2>
          <div className="grid grid-cols-1 gap-6">
            {availableModes.map((mode) => {
              const Icon = mode.icon;
              return (
                <button
                  key={mode.id}
                  onClick={() => navigate(`/student/lesson/${lessonId}/${mode.id}`)}
                  className="bg-white rounded-3xl p-8 shadow-lg border-2 border-[#E6EBEA] hover:border-[#2AAE9A] hover:shadow-2xl transition-all text-left group"
                >
                  <div className="flex items-start gap-6">
                    {/* Icon */}
                    <div className={`w-20 h-20 rounded-2xl flex items-center justify-center bg-gradient-to-br ${mode.color} flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg`}>
                      <Icon className="w-10 h-10 text-white" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-2xl text-[#1C2B28] mb-2">{mode.name}</h3>
                      <p className="text-[#6E7A7A] mb-4">{mode.description}</p>
                      
                      <div className="grid grid-cols-2 gap-2">
                        {mode.features.map((feature, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-2 bg-[#F7FAF9] px-3 py-2 rounded-xl"
                          >
                            <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${mode.color}`} />
                            <span className="text-sm text-[#6E7A7A]">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-[#E6EBEA] rounded-full flex items-center justify-center group-hover:bg-[#A3E6DB] transition-colors">
                        <span className="text-2xl group-hover:scale-110 transition-transform">→</span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tip Box */}
        <div className="mt-8 bg-[#D4F5F0] rounded-2xl p-6 border border-[#A3E6DB]">
          <h3 className="text-[#1F8575] mb-2 flex items-center gap-2">
            <span className="text-2xl">💡</span>
            <span>Learning Tip</span>
          </h3>
          <p className="text-[#2AAE9A]">
            You can try different learning styles! Each one teaches the same content in a different way. Find what works best for you!
          </p>
        </div>
      </div>
    </div>
  );
}