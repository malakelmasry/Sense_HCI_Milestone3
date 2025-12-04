import { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import ParentNav from './ParentNav';
import { Calendar, X, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];

export default function WeeklySchedule() {
  const navigate = useNavigate();
  const { lessons, childProfiles, scheduledLessons, scheduleLesson, deleteScheduledLesson } = useAppContext();
  const [selectedChild, setSelectedChild] = useState(childProfiles[0]?.id || '');
  const [draggedLesson, setDraggedLesson] = useState<string | null>(null);

  const handleDragStart = (lessonId: string) => {
    setDraggedLesson(lessonId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (day: string, timeSlot: string) => {
    if (draggedLesson && selectedChild) {
      const lesson = lessons.find(l => l.id === draggedLesson);
      if (lesson) {
        scheduleLesson({
          lessonId: draggedLesson,
          lesson,
          day,
          timeSlot,
          childId: selectedChild
        });
      }
    }
    setDraggedLesson(null);
  };

  const getScheduledLesson = (day: string, timeSlot: string) => {
    return scheduledLessons.find(
      s => s.day === day && s.timeSlot === timeSlot && s.childId === selectedChild
    );
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#2aaea5' }}>
      <ParentNav />
      
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl mb-2" style={{ color: 'white' }}>Weekly Learning Schedule</h1>
            <p style={{ color: 'white' }}>Drag and drop lessons into the calendar to plan your child's learning week</p>
          </div>
          
          {/* Child Selector */}
          {childProfiles.length > 0 && (
            <div className="flex items-center gap-3">
              <span style={{ color: 'white' }}>Scheduling for:</span>
              <select
                value={selectedChild}
                onChange={(e) => setSelectedChild(e.target.value)}
                className="px-4 py-2 rounded-xl border-2 border-gray-200 focus:outline-none"
                style={{ color: '#155752', backgroundColor: 'transparent' }}
              >
                {childProfiles.map((child) => (
                  <option key={child.id} value={child.id}>
                    {child.avatar} {child.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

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
          <div className="grid grid-cols-5 gap-6">
            {/* Left Panel - Available Lessons */}
            <div className="col-span-1 space-y-4">
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  Available Lessons
                </h3>
                <div className="space-y-3">
                  {lessons.map((lesson) => (
                    <div
                      key={lesson.id}
                      draggable
                      onDragStart={() => handleDragStart(lesson.id)}
                      className="p-3 rounded-xl cursor-move transition-all hover:shadow-md"
                      style={{ backgroundColor: lesson.color + '20', borderLeft: `4px solid ${lesson.color}` }}
                    >
                      <div className="text-sm text-gray-900 mb-1">{lesson.title}</div>
                      <div className="text-xs text-gray-600">{lesson.topic}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl p-4" style={{ backgroundColor: '#a9dedb' }}>
                <h4 className="text-sm mb-2" style={{ color: '#155752' }}>💡 Tip</h4>
                <p className="text-xs" style={{ color: '#155752' }}>Drag lesson cards from here into the calendar to schedule them</p>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="col-span-4 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="grid grid-cols-8 border-b border-gray-200">
                <div className="p-4" style={{ backgroundColor: '#e9f6f6' }}>
                  <span className="text-sm" style={{ color: '#155752' }}>Time</span>
                </div>
                {days.map((day) => (
                  <div key={day} className="p-4 text-center border-l border-gray-200">
                    <span style={{ color: 'white' }}>{day}</span>
                  </div>
                ))}
              </div>

              <div className="divide-y divide-gray-200">
                {timeSlots.map((timeSlot) => (
                  <div key={timeSlot} className="grid grid-cols-8 min-h-[100px]">
                    <div
                      className="p-4 flex items-center"
                      style={{ backgroundColor: '#e9f6f6' }}
                    >
                      <span style={{ color: '#155752' }}>{timeSlot}</span>
                    </div>

                    {days.map((day) => {
                      const scheduledLesson = getScheduledLesson(day, timeSlot);
                      return (
                        <div
                          key={`${day}-${timeSlot}`}
                          onDragOver={handleDragOver}
                          onDrop={() => handleDrop(day, timeSlot)}
                          className="p-2 border-l border-gray-200 hover:bg-purple-50/30 transition-colors"
                        >
                          {scheduledLesson && (
                            <div
                              className="p-3 rounded-xl h-full relative group"
                              style={{
                                backgroundColor: scheduledLesson.lesson.color + '20',
                                borderLeft: `4px solid ${scheduledLesson.lesson.color}`
                              }}
                            >
                              <button
                                onClick={() => deleteScheduledLesson(scheduledLesson.id)}
                                className="absolute top-1 right-1 w-5 h-5 bg-white rounded-full shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50"
                              >
                                <X className="w-3 h-3 text-gray-600 hover:text-red-600" />
                              </button>
                              <div className="text-xs text-gray-900 pr-6">{scheduledLesson.lesson.title}</div>
                              <div className="text-xs text-gray-600 mt-1">{scheduledLesson.lesson.topic}</div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}