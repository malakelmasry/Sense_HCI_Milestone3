import { useNavigate } from 'react-router-dom';
import StudentNav from './StudentNav';
import { ArrowLeft, Clock, BookOpen, Eye, Gamepad2 } from 'lucide-react';

export default function StudentSchedule() {
  const navigate = useNavigate();

  const schedule = [
    {
      day: 'Monday',
      lessons: [
        { time: '10:00 AM', title: 'Traditional Clothing', mode: 'Read & Write', icon: BookOpen, color: '#9b59b6' },
        { time: '2:00 PM', title: 'Food Around the World', mode: 'Visual', icon: Eye, color: '#3498db' }
      ]
    },
    {
      day: 'Tuesday',
      lessons: [
        { time: '11:00 AM', title: 'Celebrations & Festivals', mode: 'Interactive', icon: Gamepad2, color: '#e67e22' }
      ]
    },
    {
      day: 'Wednesday',
      lessons: [
        { time: '10:00 AM', title: 'Languages of the World', mode: 'Read & Write', icon: BookOpen, color: '#1abc9c' },
        { time: '3:00 PM', title: 'Famous Landmarks', mode: 'Visual', icon: Eye, color: '#e74c3c' }
      ]
    },
    {
      day: 'Thursday',
      lessons: [
        { time: '1:00 PM', title: 'Family Traditions', mode: 'Interactive', icon: Gamepad2, color: '#f39c12' }
      ]
    },
    {
      day: 'Friday',
      lessons: [
        { time: '10:00 AM', title: 'Traditional Clothing Review', mode: 'Visual', icon: Eye, color: '#9b59b6' },
        { time: '2:30 PM', title: 'Weekly Quiz', mode: 'Interactive', icon: Gamepad2, color: '#34495e' }
      ]
    },
    {
      day: 'Saturday',
      lessons: []
    },
    {
      day: 'Sunday',
      lessons: []
    }
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#e9f6f6' }}>
      <StudentNav />
      
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Header */}

        <div className="text-center mb-8">
          <h1 className="text-5xl text-gray-900 mb-3">📅 Your Weekly Schedule</h1>
          <p className="text-xl text-gray-600">Here's what you'll be learning this week!</p>
        </div>

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-3xl p-6 mb-8 border-2 border-blue-300">
          <div className="flex items-start gap-4">
            <div className="text-4xl">ℹ️</div>
            <div>
              {/* <h3 className="text-xl text-blue-900 mb-2">View-Only Schedule</h3> */}
              <p className="text-blue-700">
                This schedule has been created by your parent. You can view your lessons here, 
                but you cannot make changes. If you need to adjust your schedule, please ask your parent!
              </p>
            </div>
          </div>
        </div>

        {/* Weekly Schedule Grid */}
        <div className="grid grid-cols-1 gap-6">
          {schedule.map((day, dayIndex) => (
            <div
              key={day.day}
              className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl text-gray-900">{day.day}</h2>
                {day.lessons.length === 0 && (
                  <span className="text-gray-500 text-lg">Rest Day 🌟</span>
                )}
              </div>

              {day.lessons.length > 0 ? (
                <div className="space-y-4">
                  {day.lessons.map((lesson, lessonIndex) => {
                    const Icon = lesson.icon;
                    return (
                      <div
                        key={lessonIndex}
                        className="flex items-center gap-6 bg-gradient-to-r from-gray-50 to-white p-6 rounded-2xl border-2 border-gray-100 hover:border-gray-200 transition-all"
                      >
                        {/* Time */}
                        <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-xl min-w-[140px]">
                          <Clock className="w-5 h-5 text-blue-600" />
                          <span className="text-blue-900">{lesson.time}</span>
                        </div>

                        {/* Icon */}
                        <div
                          className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md"
                          style={{ backgroundColor: lesson.color + '30' }}
                        >
                          <Icon className="w-8 h-8" style={{ color: lesson.color }} />
                        </div>

                        {/* Details */}
                        <div className="flex-1">
                          <h4 className="text-xl text-gray-900 mb-1">{lesson.title}</h4>
                          <p className="text-gray-600">{lesson.mode} Mode</p>
                        </div>

                        {/* Status Badge */}
                        <div className="bg-gray-100 px-4 py-2 rounded-xl">
                          <span className="text-gray-600 text-sm">Scheduled</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border-2 border-dashed border-purple-200">
                  <div className="text-6xl mb-4">🎉</div>
                  <p className="text-xl text-gray-600">No lessons scheduled - Enjoy your day off!</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Info */}
        <div className="mt-8 bg-gradient-to-r from-green-50 to-teal-50 rounded-3xl p-8 border-2 border-green-200">
          <h3 className="text-2xl text-green-900 mb-4 flex items-center gap-2">
            <span className="text-3xl">💡</span>
            Helpful Tips
          </h3>
          <ul className="space-y-2 text-green-800">
            <li className="flex items-start gap-2">
              <span className="text-green-600">•</span>
              <span>Try to complete your lessons at the scheduled times for the best learning experience!</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600">•</span>
              <span>You can always review past lessons anytime you want.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600">•</span>
              <span>Rest days are important too - take time to relax and think about what you've learned!</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}