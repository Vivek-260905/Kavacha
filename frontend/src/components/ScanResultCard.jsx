import RiskBadge from './RiskBadge';
import TrustScore from './TrustScore';
import { AlertCircle, CheckCircle } from 'lucide-react';

export default function ScanResultCard({ result, title, type }) {
  if (!result) return null;

  const isSafe = result.riskLevel === 'safe';

  return (
    <div className="card mt-6 border-l-4 border-l-kavach-500 shadow-md">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <h3 className="text-xl font-bold">{title || 'Scan Results'}</h3>
            <RiskBadge level={result.riskLevel} />
          </div>
          
          <p className="text-gray-700 dark:text-gray-300 mb-6 bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
            {result.explanation}
          </p>

          {result.threats && result.threats.length > 0 && (
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                <AlertCircle size={18} className="text-red-500" />
                Detected Threats
              </h4>
              <ul className="space-y-3">
                {result.threats.map((threat, index) => (
                  <li key={index} className="flex gap-3 bg-red-50 dark:bg-red-900/10 p-3 rounded-md border border-red-100 dark:border-red-900/30">
                    <span className="mt-0.5 w-2 h-2 rounded-full bg-red-500 flex-shrink-0"></span>
                    <div>
                      <p className="font-medium text-red-800 dark:text-red-300 capitalize">{threat.category}</p>
                      {threat.matched && (
                        <p className="text-sm text-red-600 dark:text-red-400 mt-1">Matched: "{threat.matched}"</p>
                      )}
                      {threat.detail && (
                        <p className="text-sm text-red-600 dark:text-red-400 mt-1">{threat.detail}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {isSafe && (
            <div className="flex items-center gap-2 text-kavach-700 dark:text-kavach-400 bg-kavach-50 dark:bg-kavach-900/20 p-4 rounded-lg">
              <CheckCircle size={20} />
              <p>No scam indicators were found in this {type || 'content'}. However, always remain vigilant online.</p>
            </div>
          )}
        </div>
        
        <div className="md:w-48 flex flex-col items-center justify-center p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">Trust Score</h4>
          <TrustScore score={result.trustScore || result.reputationScore} size="lg" />
        </div>
      </div>
    </div>
  );
}
