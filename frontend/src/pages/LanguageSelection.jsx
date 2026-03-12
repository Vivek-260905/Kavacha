import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, Check } from 'lucide-react';

export default function LanguageSelection() {
  const navigate = useNavigate();
  const [selectedLang, setSelectedLang] = useState('en');

  useEffect(() => {
    const saved = localStorage.getItem('kavach_lang');
    if (saved) setSelectedLang(saved);
  }, []);

  const languages = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
    { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
    { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
    { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' }
  ];

  const handleSave = () => {
    localStorage.setItem('kavach_lang', selectedLang);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gray-50 dark:bg-dark-bg p-4">
      <div className="card max-w-md w-full p-8 text-center animate-fade-in">
        <div className="mx-auto w-16 h-16 bg-kavach-100 dark:bg-kavach-900/30 rounded-full flex items-center justify-center mb-6 text-kavach-600">
          <Globe size={32} />
        </div>
        
        <h2 className="text-2xl font-bold mb-2">Choose your language</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8">अपनी भाषा चुनें • ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ</p>
        
        <div className="space-y-3 mb-8 text-left">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setSelectedLang(lang.code)}
              className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                selectedLang === lang.code 
                  ? 'border-kavach-500 bg-kavach-50 dark:bg-kavach-900/20' 
                  : 'border-transparent bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700'
              }`}
            >
              <div>
                <span className="font-semibold block text-base">{lang.nativeName}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">{lang.name}</span>
              </div>
              {selectedLang === lang.code && <Check className="text-kavach-500" />}
            </button>
          ))}
        </div>
        
        <button onClick={handleSave} className="btn-primary w-full py-4 text-lg">
          Continue to Dashboard
        </button>
      </div>
    </div>
  );
}
