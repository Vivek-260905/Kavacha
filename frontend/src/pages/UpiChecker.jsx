import { useState } from 'react';
import { AlertTriangle, Loader2, Info } from 'lucide-react';
import { kavachApi } from '../services/api';
import ScanResultCard from '../components/ScanResultCard';

export default function UpiChecker() {
  const [upiId, setUpiId] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleScan = async (e) => {
    e.preventDefault();
    if (!upiId.trim()) {
      setError('Please enter a UPI ID to verify');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await kavachApi.analyzeUpi(upiId, message);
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
    setUpiId('');
    setMessage('');
    setResult(null);
    setError('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 mb-20">
      <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <AlertTriangle className="text-orange-500" /> UPI Request Checker
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Verify collect requests before entering your PIN. You never need a PIN to receive money.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card shadow-md border-0 bg-white dark:bg-dark-card ring-1 ring-gray-100 dark:ring-gray-800">
            <form onSubmit={handleScan} className="space-y-4">
              <div>
                <label htmlFor="upiInput" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Sender / Requester UPI ID
                </label>
                <input
                  type="text"
                  id="upiInput"
                  className="input-field text-lg font-mono"
                  placeholder="e.g., 9876543210@paytm or name@okaxis"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  disabled={loading}
                  autoComplete="off"
                />
              </div>
              
              <div>
                <label htmlFor="msgInput" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Payment Message/Note (Optional)
                </label>
                <textarea
                  id="msgInput"
                  rows={2}
                  className="input-field text-sm"
                  placeholder="e.g., Pay fine immediately or Receive cashback 5000"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  disabled={loading}
                />
              </div>
              
              {error && <p className="text-red-500 text-sm">{error}</p>}
              
              <div className="flex gap-3 pt-2">
                <button 
                  type="submit" 
                  className="btn-primary flex-1 py-3 text-lg bg-orange-600 hover:bg-orange-700"
                  disabled={loading || !upiId.trim()}
                >
                  {loading ? (
                    <><Loader2 className="animate-spin mr-2" size={20} /> Verifying...</>
                  ) : (
                    'Verify UPI Request'
                  )}
                </button>
                {upiId && (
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
              <p>Analyzing UPI handle and payment context...</p>
            </div>
          )}

          {!loading && result && (
            <div className="animate-fade-in mt-6">
              <ScanResultCard result={result} title="UPI Verification Result" type="UPI request" />
            </div>
          )}
        </div>

        {/* Info panel */}
        <div className="card bg-orange-50 dark:bg-orange-900/10 border-orange-200 dark:border-orange-800">
          <h3 className="flex items-center gap-2 font-bold text-orange-800 dark:text-orange-400 mb-4">
            <Info size={20} /> Golden Rules of UPI
          </h3>
          <ul className="space-y-4 text-sm text-orange-900 dark:text-orange-300">
            <li className="flex items-start gap-2">
              <span className="font-bold text-orange-600 mt-0.5">1.</span>
              <p><strong>PIN is only for sending.</strong> You NEVER need to enter your UPI PIN to receive money.</p>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-orange-600 mt-0.5">2.</span>
              <p><strong>Verify before approving.</strong> "Collect requests" mean money will be deducted from your account, not added.</p>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-orange-600 mt-0.5">3.</span>
              <p><strong>Don't trust the name.</strong> Scammers can set their display name to "Cashback" or "RBI Officer". Only the UPI ID matters.</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
