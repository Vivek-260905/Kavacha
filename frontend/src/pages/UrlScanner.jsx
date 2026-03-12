import { useState } from 'react';
import { Link as LinkIcon, Loader2 } from 'lucide-react';
import { kavachApi } from '../services/api';
import ScanResultCard from '../components/ScanResultCard';

export default function UrlScanner() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleScan = async (e) => {
    e.preventDefault();
    if (!url.trim()) {
      setError('Please enter a URL to scan');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await kavachApi.analyzeUrl(url);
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
    setUrl('');
    setResult(null);
    setError('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 mb-20">
      <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <LinkIcon className="text-green-500" /> Link Scanner
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Check any website link before opening it to avoid fraudulent sites.
          </p>
        </div>
      </div>

      <div className="card shadow-md border-0 bg-white dark:bg-dark-card ring-1 ring-gray-100 dark:ring-gray-800">
        <form onSubmit={handleScan} className="space-y-4">
          <div>
            <label htmlFor="urlInput" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Website URL
            </label>
            <input
              type="url"
              id="urlInput"
              className="input-field text-lg font-mono"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              disabled={loading}
              autoComplete="off"
            />
          </div>
          
          {error && <p className="text-red-500 text-sm">{error}</p>}
          
          <div className="flex gap-3 pt-2">
            <button 
              type="submit" 
              className="btn-primary flex-1 py-3 text-lg"
              disabled={loading || !url.trim()}
            >
              {loading ? (
                <><Loader2 className="animate-spin mr-2" size={20} /> Scanning...</>
              ) : (
                'Scan Link'
              )}
            </button>
            {url && (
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
          <p>Analyzing link reputation patterns...</p>
        </div>
      )}

      {!loading && result && (
        <div className="animate-fade-in mt-6">
          <div className="card mb-4 bg-slate-50 dark:bg-slate-800 border-none p-4">
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">Target Domain</h4>
            <p className="font-mono text-lg truncate">{result.domain}</p>
          </div>
          <ScanResultCard result={result} title="URL Reputation Result" type="link" />
        </div>
      )}
    </div>
  );
}
