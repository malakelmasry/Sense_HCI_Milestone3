import { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import ParentNav from './ParentNav';
import { Bell, CheckCircle, Award, TrendingUp, Gamepad2, Filter } from 'lucide-react';

const MOCK_NOTIFICATIONS = [
  {
    id: '1',
    type: 'lesson-completed' as const,
    title: 'Lesson Completed',
    message: 'Emma completed "Traditional Clothing Around the World"',
    date: '2025-11-24T10:30:00',
    read: false,
    childId: '1'
  },
  {
    id: '2',
    type: 'badge-earned' as const,
    title: 'New Badge Earned',
    message: 'Emma earned the "Cultural Explorer" badge!',
    date: '2025-11-24T10:32:00',
    read: false,
    childId: '1'
  },
  {
    id: '3',
    type: 'weekly-update' as const,
    title: 'Weekly Progress Update',
    message: 'Emma completed 5 lessons this week with 92% accuracy',
    date: '2025-11-23T18:00:00',
    read: true,
    childId: '1'
  },
  {
    id: '4',
    type: 'mode-usage' as const,
    title: 'Learning Style Insight',
    message: 'Emma used Visual mode 4 times this week - her preferred learning style!',
    date: '2025-11-22T15:00:00',
    read: true,
    childId: '1'
  },
  {
    id: '5',
    type: 'lesson-completed' as const,
    title: 'Lesson Completed',
    message: 'Emma completed "Festivals and Celebrations" in Interactive mode',
    date: '2025-11-21T14:20:00',
    read: true,
    childId: '1'
  }
];

export default function NotificationsCenter() {
  const { childProfiles, markNotificationRead } = useAppContext();
  const [notifications] = useState(MOCK_NOTIFICATIONS);
  const [filter, setFilter] = useState<'all' | 'lesson-completed' | 'badge-earned' | 'weekly-update' | 'mode-usage'>('all');

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'lesson-completed': return CheckCircle;
      case 'badge-earned': return Award;
      case 'weekly-update': return TrendingUp;
      case 'mode-usage': return Gamepad2;
      default: return Bell;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'lesson-completed': return 'bg-green-100 text-green-600';
      case 'badge-earned': return 'bg-yellow-100 text-yellow-600';
      case 'weekly-update': return 'bg-blue-100 text-blue-600';
      case 'mode-usage': return 'bg-purple-100 text-purple-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) {
      const minutes = Math.floor(diff / (1000 * 60));
      return `${minutes} minutes ago`;
    } else if (hours < 24) {
      return `${hours} hours ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const filteredNotifications = filter === 'all' 
    ? notifications 
    : notifications.filter(n => n.type === filter);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#2aaea5' }}>
      <ParentNav />
      
      <div className="max-w-5xl mx-auto px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl mb-2" style={{ color: 'white' }}>Notifications</h1>
              <p style={{ color: 'white' }}>Stay updated on your children's learning activities</p>
            </div>
            {unreadCount > 0 && (
              <div className="bg-red-100 text-red-600 px-4 py-2 rounded-xl">
                {unreadCount} unread
              </div>
            )}
          </div>

          {/* Filter Buttons */}
          <div className="flex items-center gap-2 bg-white p-2 rounded-xl shadow-sm border border-gray-100">
            <Filter className="w-5 h-5 text-gray-400 ml-2" />
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg transition-all ${
                filter === 'all' ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('lesson-completed')}
              className={`px-4 py-2 rounded-lg transition-all ${
                filter === 'lesson-completed' ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Lessons
            </button>
            <button
              onClick={() => setFilter('badge-earned')}
              className={`px-4 py-2 rounded-lg transition-all ${
                filter === 'badge-earned' ? 'bg-yellow-100 text-yellow-700' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Badges
            </button>
            <button
              onClick={() => setFilter('weekly-update')}
              className={`px-4 py-2 rounded-lg transition-all ${
                filter === 'weekly-update' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Weekly Updates
            </button>
            <button
              onClick={() => setFilter('mode-usage')}
              className={`px-4 py-2 rounded-lg transition-all ${
                filter === 'mode-usage' ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Insights
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {filteredNotifications.length === 0 ? (
            <div className="bg-white rounded-2xl p-16 shadow-sm border border-gray-100 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bell className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl text-gray-900 mb-2">No Notifications</h3>
              <p className="text-gray-600">You're all caught up!</p>
            </div>
          ) : (
            filteredNotifications.map((notification) => {
              const Icon = getNotificationIcon(notification.type);
              const colorClass = getNotificationColor(notification.type);
              
              return (
                <div
                  key={notification.id}
                  className={`bg-white rounded-2xl p-6 shadow-sm border transition-all ${
                    notification.read ? 'border-gray-100' : 'border-purple-200 bg-purple-50/30'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-gray-900">{notification.title}</h4>
                        <span className="text-sm text-gray-500">{formatDate(notification.date)}</span>
                      </div>
                      <p className="text-gray-600">{notification.message}</p>
                    </div>

                    {!notification.read && (
                      <button
                        onClick={() => markNotificationRead(notification.id)}
                        className="text-sm whitespace-nowrap"
                        style={{ color: '#ff0000' }}
                      >
                        Mark as read
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}