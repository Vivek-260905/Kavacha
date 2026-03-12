import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { kavachApi } from '../services/api';
import ScanResultCard from '../components/ScanResultCard';

export default function MessageScanner() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleScan = async (e) => {
    e.preventDefault();
    if (!text.trim()) {
      setError('Please paste a message to scan');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await kavachApi.analyzeMessage(text);
      if (response.success) {
        setResult(response.data);
      } else {
        setError(response.message || 'Analysis failed. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setError('Failed to connect to scanner service. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setText('');
    setResult(null);
    setError('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 mb-20">
      <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Search className="text-blue-500" /> Message Scanner
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Paste suspicious WhatsApp SMS, or email text here to check for scams.
          </p>
        </div>
      </div>

      <div className="card shadow-md border-0 bg-white dark:bg-dark-card ring-1 ring-gray-100 dark:ring-gray-800">
        <form onSubmit={handleScan} className="space-y-4">
          <div>
            <label htmlFor="messageInput" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Message Content
            </label>
            <textarea
              id="messageInput"
              rows={6}
              className="input-field resize-y font-mono text-sm leading-relaxed"
              placeholder="Paste the message you received..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={loading}
            />
          </div>
          
          {error && <p className="text-red-500 text-sm">{error}</p>}
          
          <div className="flex gap-3 pt-2">
            <button 
              type="submit" 
              className="btn-primary flex-1 py-3 text-lg"
              disabled={loading || !text.trim()}
            >
              {loading ? (
                <><Loader2 className="animate-spin mr-2" size={20} /> Analyzing...</>
              ) : (
                'Analyze Message'
              )}
            </button>
            {text && (
              <button 
                type="button" 
                className="btn-secondary px-6"
                onClick={handleClear}
                disabled={loading}
              >
                Clear
              </button>
            )}
          </div>
        </form>
      </div>

      {loading && (
        <div className="mt-8 flex flex-col items-center justify-center p-12 text-gray-500">
          <Loader2 className="animate-spin mb-4" size={40} />
          <p>Running multi-layer scam detection engine...</p>
        </div>
      )}

      {!loading && result && (
        <div className="animate-fade-in">
          <ScanResultCard result={result} title="Message Analysis Result" type="message" />
        </div>
      )}
    </div>
  );
}
