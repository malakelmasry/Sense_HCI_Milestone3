import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import ParentNav from './ParentNav';
import { Clock, BookOpen, TrendingUp, Award, Users, Calendar, Bell, Settings } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function ParentDashboard() {
  const navigate = useNavigate();
  const { childProfiles, notifications } = useAppContext();

  // Mock data for charts
  const weeklyActivity = [
    { day: 'Mon', lessons: 3, time: 45 },
    { day: 'Tue', lessons: 2, time: 30 },
    { day: 'Wed', lessons: 4, time: 60 },
    { day: 'Thu', lessons: 3, time: 45 },
    { day: 'Fri', lessons: 2, time: 30 },
    { day: 'Sat', lessons: 1, time: 15 },
    { day: 'Sun', lessons: 2, time: 30 }
  ];

  const learningStyleData = [
    { name: 'Read/Write', value: 35, color: '#2AAE9A' },
    { name: 'Visual', value: 40, color: '#104542' },
    { name: 'Interactive', value: 25, color: '#A3E6DB' }
  ];

  const totalLearningTime = childProfiles.reduce((sum, child) => sum + child.totalLearningTime, 0);
  const totalLessonsCompleted = childProfiles.reduce((sum, child) => sum + child.lessonsCompleted, 0);
  const averageAccuracy = 87;
  const unreadNotifications = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-[#2aaea5]">
      
      {/* HEADER HOVER FIX (text teal, hover box #a9dedb) */}
      <div className="[&_a:hover]:text-[#2aaea5] [&_a:hover]:bg-[#a9dedb]">
        <ParentNav />
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl mb-2" style={{ color: 'white' }}>Parent Dashboard</h1>
          <p className="text-white">Monitor your children's learning progress and manage their educational journey</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E6EBEA]">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-[#D4F5F0] rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-[#2AAE9A]" />
              </div>
              {/* <span className="text-sm text-[#6E7A7A]">This Week</span> */}
            </div>
            <div className="text-3xl text-[#1C2B28] mb-1">{totalLearningTime}m</div>
            <div className="text-sm text-[#6E7A7A]">Total Learning Time This Week</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E6EBEA]">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-[#D4F5F0] rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-[#1F8575]" />
              </div>
              {/* <span className="text-sm text-[#6E7A7A]">Completed</span> */}
            </div>
            <div className="text-3xl text-[#1C2B28] mb-1">{totalLessonsCompleted}</div>
            <div className="text-sm text-[#6E7A7A]">Lessons Completed</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E6EBEA]">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-[#D4F5F0] rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-[#2AAE9A]" />
              </div>
              {/* <span className="text-sm text-[#6E7A7A]">Average</span> */}
            </div>
            <div className="text-3xl text-[#1C2B28] mb-1">{averageAccuracy}%</div>
            <div className="text-sm text-[#6E7A7A]">Average Quiz Accuracy</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E6EBEA]">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-[#FFF8E7] rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-[#FFC94C]" />
              </div>
              {/* <span className="text-sm text-[#6E7A7A]">Earned</span> */}
            </div>
            <div className="text-3xl text-[#1C2B28] mb-1">
              {childProfiles.reduce((sum, child) => sum + child.badges.length, 0)}
            </div>
            <div className="text-sm text-[#6E7A7A]">Total Badges Earned</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8 mb-8">
          
          {/* Weekly Activity Chart */}
          <div className="col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-[#E6EBEA]">
            <h3 className="text-xl text-[#1C2B28] mb-6">Weekly Activity</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyActivity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E6EBEA" />
                <XAxis dataKey="day" stroke="#6E7A7A" />
                <YAxis stroke="#6E7A7A" />
                <Tooltip />
                <Bar dataKey="lessons" fill="#2AAE9A" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Learning Style Distribution */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E6EBEA]">
            <h3 className="text-xl text-[#1C2B28] mb-6">Learning Styles</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={learningStyleData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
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
                    <span className="text-sm text-[#6E7A7A]">{item.name}</span>
                  </div>
                  <span className="text-sm text-[#1C2B28]">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-xl text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-4 gap-4">
            <button
              onClick={() => navigate('/parent/profiles')}
              className="bg-white rounded-2xl p-6 shadow-sm border border-[#E6EBEA] hover:shadow-md transition-all text-left group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#7f007f] to-[#7f007f] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-[#1C2B28] mb-1">Manage Profiles</h4>
              <p className="text-sm text-[#6E7A7A]">Add or edit child profiles</p>
            </button>

            <button
              onClick={() => navigate('/parent/schedule')}
              className="bg-white rounded-2xl p-6 shadow-sm border border-[#E6EBEA] hover:shadow-md transition-all text-left group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#ED7117] to-[#ED7117] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-[#1C2B28] mb-1">Weekly Schedule</h4>
              <p className="text-sm text-[#6E7A7A]">Plan learning sessions</p>
            </button>

            <button
              onClick={() => navigate('/parent/screen-time')}
              className="bg-white rounded-2xl p-6 shadow-sm border border-[#E6EBEA] hover:shadow-md transition-all text-left group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#999999] to-[#999999] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Settings className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-[#1C2B28] mb-1">Screen Time</h4>
              <p className="text-sm text-[#6E7A7A]">Set daily limits</p>
            </button>

            <button
              onClick={() => navigate('/parent/notifications')}
              className="bg-white rounded-2xl p-6 shadow-sm border border-[#E6EBEA] hover:shadow-md transition-all text-left group relative"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#9c252d] to-[#AE2A33] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Bell className="w-6 h-6 text-white" />
                {unreadNotifications > 0 && (
                  <div className="absolute top-0 right-0 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">
                    {unreadNotifications}
                  </div>
                )}
              </div>
              <h4 className="text-[#1C2B28] mb-1">Notifications</h4>
              <p className="text-sm text-[#6E7A7A]">View updates</p>
            </button>
          </div>
        </div>

        {/* Child Profiles Overview */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl text-white">Children Overview</h3>
            <button
              onClick={() => navigate('/parent/profiles/add')}
              className="text-[#ffffff] hover:text-[#d4f5f0]"
            >
              + Add Child
            </button>
          </div>

          {childProfiles.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 shadow-sm border border-[#E6EBEA] text-center">
              <div className="w-16 h-16 bg-[#E6EBEA] rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-[#6E7A7A]" />
              </div>
              <h4 className="text-[#1C2B28] mb-2">No Child Profiles Yet</h4>
              <p className="text-[#6E7A7A] mb-6">Add your first child profile to start tracking their learning progress</p>
              <button
                onClick={() => navigate('/parent/profiles/add')}
                className="bg-gradient-to-r from-[#2AAE9A] to-[#1F8575] text-white px-6 py-3 rounded-xl hover:from-[#1F8575] hover:to-[#2AAE9A] transition-all"
              >
                Add Child Profile
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-6">
              {childProfiles.map((child) => (
                <div key={child.id} className="bg-white rounded-2xl p-6 shadow-sm border border-[#E6EBEA]">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#2AAE9A] to-[#1F8575] rounded-full flex items-center justify-center text-white text-xl">
                        {child.name[0]}
                      </div>
                      <div>
                        <h4 className="text-[#1C2B28]">{child.name}</h4>
                        <p className="text-sm text-[#6E7A7A]">{child.age} years old</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#6E7A7A]">Lessons</span>
                      <span className="text-[#1C2B28]">{child.lessonsCompleted}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#6E7A7A]">Learning Time</span>
                      <span className="text-[#1C2B28]">{child.totalLearningTime}m</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#6E7A7A]">Badges</span>
                      <span className="text-[#1C2B28]">{child.badges.length}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => navigate(`/parent/reports/${child.id}`)}
                    className="w-full bg-[#D4F5F0] text-[#2AAE9A] py-2 rounded-xl hover:bg-[#A3E6DB] transition-all"
                  >
                    View Report
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}