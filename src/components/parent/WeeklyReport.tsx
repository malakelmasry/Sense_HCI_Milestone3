import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import ParentNav from './ParentNav';
import { ArrowLeft, Download, Clock, BookOpen, Award, TrendingUp, Target } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export default function WeeklyReport() {
  const { childId } = useParams<{ childId: string }>();
  const navigate = useNavigate();
  const { childProfiles } = useAppContext();
  
  const child = childProfiles.find(c => c.id === childId);

  const weeklyLessons = [
    { day: 'Mon', lessons: 3, accuracy: 85 },
    { day: 'Tue', lessons: 2, accuracy: 90 },
    { day: 'Wed', lessons: 4, accuracy: 88 },
    { day: 'Thu', lessons: 3, accuracy: 92 },
    { day: 'Fri', lessons: 2, accuracy: 87 },
    { day: 'Sat', lessons: 1, accuracy: 95 },
    { day: 'Sun', lessons: 2, accuracy: 89 }
  ];

  const topicBreakdown = [
    { topic: 'Clothing', completed: 3, color: '#FF6B9D' },
    { topic: 'Celebrations', completed: 4, color: '#4ECDC4' },
    { topic: 'Food', completed: 2, color: '#FFD93D' },
    { topic: 'Languages', completed: 1, color: '#A8E6CF' }
  ];

  const learningStyleData = [
    { name: 'Read/Write', value: 30, color: '#3B82F6' },
    { name: 'Visual', value: 45, color: '#10B981' },
    { name: 'Interactive', value: 25, color: '#F59E0B' }
  ];

  const recentBadges = [
    { id: '1', name: 'Cultural Explorer', icon: '🌍', date: '2025-11-24' },
    { id: '2', name: 'Quick Learner', icon: '⚡', date: '2025-11-22' },
    { id: '3', name: 'Quiz Master', icon: '🎯', date: '2025-11-20' }
  ];

  if (!child) {
    return (
      <div className="min-h-screen bg-gray-50">
        <ParentNav />
        <div className="max-w-7xl mx-auto px-8 py-16 text-center">
          <p className="text-gray-600">Child not found</p>
        </div>
      </div>
    );
  }

  const totalLessons = weeklyLessons.reduce((sum, day) => sum + day.lessons, 0);
  const averageAccuracy = Math.round(weeklyLessons.reduce((sum, day) => sum + day.accuracy, 0) / weeklyLessons.length);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#2aaea5' }}>
      <ParentNav />
      
      <div className="max-w-7xl mx-auto px-8 py-8">

        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl text-[#104542] bg-[#d4eeed]">
              {child.name[0]}
            </div>
            <div>
              <h1 className="text-4xl" style={{ color: 'white' }}>Weekly Report: {child.name}</h1>
              <p style={{ color: 'white' }}>Week of November 18-24, 2025</p>
            </div>
          </div>
          
          <button className="flex items-center gap-2 px-6 py-3 rounded-xl transition-all bg-[#94d6d2] text-[#196863]">
            <Download className="w-5 h-5" />
            Download PDF
          </button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-sm text-gray-600">Learning Time</span>
            </div>
            <div className="text-3xl text-gray-900 mb-1">5h 45m</div>
            <div className="text-sm text-green-600">↑ 15% from last week</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-sm text-gray-600">Lessons</span>
            </div>
            <div className="text-3xl text-gray-900 mb-1">{totalLessons}</div>
            <div className="text-sm text-green-600">↑ 3 more than last week</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-sm text-gray-600">Quiz Accuracy</span>
            </div>
            <div className="text-3xl text-gray-900 mb-1">{averageAccuracy}%</div>
            <div className="text-sm text-green-600">↑ 2% improvement</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-orange-600" />
              </div>
              <span className="text-sm text-gray-600">Badges Earned</span>
            </div>
            <div className="text-3xl text-gray-900 mb-1">{recentBadges.length}</div>
            <div className="text-sm text-gray-600">This week</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-6">
          <div className="col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl text-gray-900 mb-6">Daily Activity & Performance</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyLessons}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" stroke="#9CA3AF" />
                <YAxis yAxisId="left" stroke="#9CA3AF" />
                <YAxis yAxisId="right" orientation="right" stroke="#9CA3AF" />
                <Tooltip />
                <Line yAxisId="left" type="monotone" dataKey="lessons" stroke="#8B5CF6" strokeWidth={2} dot={{ r: 4 }} name="Lessons" />
                <Line yAxisId="right" type="monotone" dataKey="accuracy" stroke="#10B981" strokeWidth={2} dot={{ r: 4 }} name="Accuracy %" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl text-gray-900 mb-6">Learning Styles Used</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={learningStyleData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {learningStyleData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {learningStyleData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-gray-700">{item.name}</span>
                  </div>
                  <span className="text-sm text-gray-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl text-gray-900 mb-6">Topics Covered</h3>
            <div className="space-y-4">
              {topicBreakdown.map((topic, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700">{topic.topic}</span>
                    <span className="text-sm text-gray-600">{topic.completed} lessons</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{
                        width: `${(topic.completed / 5) * 100}%`,
                        backgroundColor: topic.color
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl text-gray-900 mb-6">Badges Earned This Week</h3>
            <div className="space-y-4">
              {recentBadges.map((badge) => (
                <div key={badge.id} className="flex items-center gap-4 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-xl flex items-center justify-center text-2xl">
                    {badge.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-gray-900">{badge.name}</h4>
                    <p className="text-sm text-gray-600">{new Date(badge.date).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* INSIGHTS BOX UPDATED */}
        <div className="mt-6 rounded-2xl p-6" style={{ backgroundColor: '#a9dedb', color: '#155752' }}>
          <h3 className="text-xl mb-4" style={{ color: '#155752' }}>💡 Weekly Insights</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: '#155752' }}>
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              <p>{child.name} completed lessons every day this week.</p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: '#155752' }}>
                <Target className="w-4 h-4 text-white" />
              </div>
              <p>Visual learning mode shows the best quiz results (92% average accuracy).</p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: '#155752' }}>
                <Award className="w-4 h-4 text-white" />
              </div>
              <p>{child.name} is on track to earn the "Culture Expert" badge next week.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
