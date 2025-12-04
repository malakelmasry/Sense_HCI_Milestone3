import { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import ParentNav from './ParentNav';
import { Plus, Clock, Coffee, Moon, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ScreenTimeSettings() {
  const navigate = useNavigate();
  const { childProfiles } = useAppContext();
  const [selectedChild, setSelectedChild] = useState(childProfiles[0]?.id || '');
  const [settings, setSettings] = useState({
    dailyLimit: 60,
    breakInterval: 20,
    breakDuration: 5,
    screenFreeMode: false,
    screenFreeStart: '20:00',
    screenFreeEnd: '08:00'
  });

  const handleSave = () => {
    alert('Screen time settings saved successfully!');
  };

  const selectedChildData = childProfiles.find(c => c.id === selectedChild);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#2aaea5' }}>
      <ParentNav />
      
      <div className="max-w-5xl mx-auto px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl mb-2" style={{ color: 'white' }}>Screen Time Settings</h1>
          <p style={{ color: 'white' }}>Manage daily limits and break intervals to promote healthy learning habits</p>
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
          <div className="space-y-6">
            {/* Child Selector */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <label className="block text-gray-900 mb-3">Select Child</label>
              <select
                value={selectedChild}
                onChange={(e) => setSelectedChild(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none"
              >
                {childProfiles.map((child) => (
                  <option key={child.id} value={child.id}>
                    {child.avatar} {child.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Settings Grid */}
            <div className="grid grid-cols-2 gap-6">
              {/* Daily Limit */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-gray-900">Daily Screen Time Limit</h3>
                    <p className="text-sm text-gray-600">Maximum learning time per day</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="15"
                      max="180"
                      step="15"
                      value={settings.dailyLimit}
                      onChange={(e) => setSettings({ ...settings, dailyLimit: parseInt(e.target.value) })}
                      className="flex-1"
                    />
                    <div className="w-24 text-center bg-blue-100 text-blue-700 px-4 py-2 rounded-xl">
                      {settings.dailyLimit}m
                    </div>
                  </div>
                  <p className="text-sm text-gray-500">Range: 15 minutes to 3 hours</p>
                </div>
              </div>

              {/* Break Intervals */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <Coffee className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-gray-900">Break Intervals</h3>
                    <p className="text-sm text-gray-600">Remind to take regular breaks</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Take a break every:</label>
                    <select
                      value={settings.breakInterval}
                      onChange={(e) => setSettings({ ...settings, breakInterval: parseInt(e.target.value) })}
                      className="w-full px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:outline-none"
                    >
                      <option value={15}>15 minutes</option>
                      <option value={20}>20 minutes</option>
                      <option value={30}>30 minutes</option>
                      <option value={45}>45 minutes</option>
                      <option value={60}>60 minutes</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Break duration:</label>
                    <select
                      value={settings.breakDuration}
                      onChange={(e) => setSettings({ ...settings, breakDuration: parseInt(e.target.value) })}
                      className="w-full px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:outline-none"
                    >
                      <option value={5}>5 minutes</option>
                      <option value={10}>10 minutes</option>
                      <option value={15}>15 minutes</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Screen-Free Mode */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                    <Moon className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-gray-900">Screen-Free Mode</h3>
                    <p className="text-sm text-gray-600">Block access during specific hours (e.g., bedtime)</p>
                  </div>
                </div>
                
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.screenFreeMode}
                    onChange={(e) => setSettings({ ...settings, screenFreeMode: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-14 h-8 bg-gray-200 rounded-full peer peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
              </div>

              {settings.screenFreeMode && (
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Start Time</label>
                    <input
                      type="time"
                      value={settings.screenFreeStart}
                      onChange={(e) => setSettings({ ...settings, screenFreeStart: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">End Time</label>
                    <input
                      type="time"
                      value={settings.screenFreeEnd}
                      onChange={(e) => setSettings({ ...settings, screenFreeEnd: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Preview */}
            <div
              className="rounded-2xl p-6"
              style={{ backgroundColor: '#a9dedb', color: '#155752' }}
            >
              <h3 className="mb-4" style={{ color: '#155752' }}>
                Live Preview for {selectedChildData?.name}
              </h3>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#155752' }}></div>
                  <span>Daily limit: <span>{settings.dailyLimit} minutes</span></span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#155752' }}></div>
                  <span>
                    Break reminder every <span>{settings.breakInterval}</span> minutes for{' '}
                    <span>{settings.breakDuration}</span>
                  </span>
                </div>

                {settings.screenFreeMode && (
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#155752' }}></div>
                    <span>
                      Screen-free from <span>{settings.screenFreeStart}</span> to{' '}
                      <span>{settings.screenFreeEnd}</span>
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Save Button */}
            <button
              onClick={handleSave}
              className="w-full py-4 rounded-xl transition-all flex items-center justify-center gap-2"
              style={{ backgroundColor: '#e9f6f6', color: '#104542' }}
            >
              <Save className="w-5 h-5" style={{ color: '#104542' }} />
              Save Settings
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
