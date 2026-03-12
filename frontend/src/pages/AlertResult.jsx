import { useLocation, useNavigate } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, Flag, Ban } from 'lucide-react';
import ScanResultCard from '../components/ScanResultCard';

export default function AlertResult() {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state?.result;
  const analysisType = location.state?.type || 'content';

  if (!result) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center p-4">
        <h2 className="text-2xl font-bold mb-2">No Alert Data Found</h2>
        <p className="text-gray-500 mb-6">Please scan something first to see results here.</p>
        <button className="btn-primary" onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  const handleReport = () => {
    // Usually triggers API call to /report
    alert('Thank you for reporting this to the community.');
    navigate('/dashboard');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 mb-20 animate-fade-in">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-gray-500 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors"
      >
        <ArrowLeft size={20} /> Back
      </button>

      {result.riskLevel === 'scam' && (
        <div className="bg-red-600 text-white p-6 rounded-xl shadow-lg mb-8 flex items-start gap-4">
          <ShieldAlert size={36} className="text-red-200 shrink-0" />
          <div>
            <h1 className="text-2xl font-bold mb-2">Critical Security Warning</h1>
            <p className="text-red-100 text-lg">
              This {analysisType} has definitive indicators of being a scam. Do not interact with it, do not click any links, and do not provide any personal information.
            </p>
          </div>
        </div>
      )}

      <ScanResultCard result={result} title="Detailed Analysis" type={analysisType} />

      {result.riskLevel !== 'safe' && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <button 
            onClick={handleReport}
            className="flex items-center justify-center gap-3 p-4 bg-white dark:bg-dark-card border-none ring-1 ring-gray-200 dark:ring-gray-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm"
          >
            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-full">
              <Flag size={24} />
            </div>
            <div className="text-left flex-1">
              <h4 className="font-bold text-gray-900 dark:text-white">Report Scam</h4>
              <p className="text-sm text-gray-500">Help protect the community</p>
            </div>
          </button>
          
          <button 
            className="flex items-center justify-center gap-3 p-4 bg-white dark:bg-dark-card border-none ring-1 ring-gray-200 dark:ring-gray-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm"
          >
            <div className="p-2 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full">
              <Ban size={24} />
            </div>
            <div className="text-left flex-1">
              <h4 className="font-bold text-gray-900 dark:text-white">Block Sender</h4>
              <p className="text-sm text-gray-500">View instructions to block</p>
            </div>
          </button>
        </div>
      )}
    </div>
  );
}
