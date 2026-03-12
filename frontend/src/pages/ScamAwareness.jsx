import { useState, useEffect } from 'react';
import { BookOpen, Loader2 } from 'lucide-react';
import { kavachApi } from '../services/api';

export default function ScamAwareness() {
  const [scams, setScams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchScams = async () => {
      try {
        const response = await kavachApi.getScams();
        if (response.success) {
          setScams(response.data);
        }
      } catch (err) {
        console.error("Failed to fetch scams:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchScams();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-20">
      <div className="mb-10 text-center max-w-3xl mx-auto flex flex-col items-center">
        <div className="p-4 bg-kavach-100 dark:bg-kavach-900/30 rounded-full inline-block mb-4">
          <BookOpen className="h-10 w-10 text-kavach-600 dark:text-kavach-500" />
        </div>
        <h1 className="text-3xl font-bold mb-4">Learn About Common Scams</h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Knowledge is your first line of defense. Learn how to identify and protect yourself against the most common digital frauds in India.
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center p-20">
          <Loader2 className="animate-spin text-kavach-500" size={48} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {scams.map((scam) => (
            <div key={scam.id} className="card hover:shadow-lg transition-shadow bg-white dark:bg-dark-card flex flex-col h-full border-t-4 border-t-kavach-500">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl bg-slate-100 dark:bg-slate-800 p-2 rounded-lg">{scam.icon}</span>
                <h3 className="text-xl font-bold">{scam.title}</h3>
              </div>
              
              <div className="mb-6 flex-grow">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {scam.description}
                </p>
              </div>
              
              <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl mt-auto border border-slate-100 dark:border-slate-800">
                <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">How to protect yourself</h4>
                <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                  {scam.tips.map((tip, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-kavach-500 mt-0.5">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
