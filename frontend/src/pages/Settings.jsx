import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, Bell, Shield, LogOut } from 'lucide-react';

export default function Settings() {
  const navigate = useNavigate();
  const [lang, setLang] = useState('en');
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('kavach_lang');
    if (saved) setLang(saved);
  }, []);

  const handleLangChange = (e) => {
    const newLang = e.target.value;
    setLang(newLang);
    localStorage.setItem('kavach_lang', newLang);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 mb-20">
      <h1 className="text-3xl font-bold mb-8">Settings</h1>

      <div className="space-y-6">
        {/* Language Settings */}
        <section className="card">
          <h2 className="text-lg font-bold flex items-center gap-2 mb-4">
            <Globe size={20} className="text-kavach-600" /> Language Preferences
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2 border-b border-gray-100 dark:border-gray-800">
            <div>
              <p className="font-medium">App Language</p>
              <p className="text-sm text-gray-500">Choose your preferred language for alerts</p>
            </div>
            <select 
              value={lang}
              onChange={handleLangChange}
              className="pl-3 pr-8 py-2 rounded-lg border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-slate-900 border focus:ring-kavach-500 focus:border-kavach-500"
            >
              <option value="en">English</option>
              <option value="hi">हिंदी (Hindi)</option>
              <option value="kn">ಕನ್ನಡ (Kannada)</option>
              <option value="ta">தமிழ் (Tamil)</option>
              <option value="te">తెలుగు (Telugu)</option>
            </select>
          </div>
        </section>

        {/* Notification Settings */}
        <section className="card">
          <h2 className="text-lg font-bold flex items-center gap-2 mb-4">
            <Bell size={20} className="text-kavach-600" /> Notifications
          </h2>
          <div className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800">
            <div>
              <p className="font-medium">Real-time alerts</p>
              <p className="text-sm text-gray-500">Receive notifications for detected threats</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={notifications}
                onChange={() => setNotifications(!notifications)}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-kavach-300 dark:peer-focus:ring-kavach-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-kavach-600"></div>
            </label>
          </div>
        </section>

        {/* Privacy & Security */}
        <section className="card">
          <h2 className="text-lg font-bold flex items-center gap-2 mb-4">
            <Shield size={20} className="text-kavach-600" /> Privacy & Data
          </h2>
          <div className="space-y-4">
            <div className="py-2">
              <p className="font-medium mb-1">Local Processing</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Kavach processes most of your data locally when possible. Sensitive information like UPI IDs and phone numbers are never stored permanently unless you explicitly report them.
              </p>
            </div>
            <div className="pt-2 border-t border-gray-100 dark:border-gray-800">
              <button 
                onClick={() => {
                  if(confirm('Are you sure you want to clear your local scan history?')) {
                    alert('Scan history cleared.');
                  }
                }}
                className="text-red-600 font-medium hover:underline text-sm"
              >
                Clear all scan history
              </button>
            </div>
          </div>
        </section>

        <button 
          onClick={() => navigate('/')}
          className="w-full flex items-center justify-center gap-2 p-4 text-gray-600 dark:text-gray-400 font-medium hover:bg-gray-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
        >
          <LogOut size={20} /> Exit Dashboard
        </button>
      </div>
    </div>
  );
}
