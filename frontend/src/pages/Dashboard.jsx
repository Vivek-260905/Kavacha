import { Link } from 'react-router-dom';
import { Search, Link as LinkIcon, AlertTriangle, ArrowRight } from 'lucide-react';
import ProtectionStatus from '../components/ProtectionStatus';
import TrustScore from '../components/TrustScore';

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-20">
      <h1 className="text-3xl font-bold mb-6">Security Dashboard</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <ProtectionStatus />
        </div>
        
        <div className="card flex flex-col items-center justify-center p-6 bg-white dark:bg-dark-card">
          <h3 className="text-lg font-medium text-gray-600 dark:text-gray-400 mb-4">Overall Trust Score</h3>
          <TrustScore score={95} size="lg" />
          <p className="mt-4 text-sm text-center text-gray-500 dark:text-gray-400">
            Based on your last 7 days of activity
          </p>
        </div>
      </div>
      
      <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <ActionCard 
          to="/scan-message" 
          icon={<Search size={28} className="text-blue-500" />}
          title="Scan Message"
          desc="Check WhatsApp/SMS for scams"
          bg="bg-blue-50 dark:bg-blue-900/20"
        />
        <ActionCard 
          to="/scan-url" 
          icon={<LinkIcon size={28} className="text-green-500" />}
          title="Check Link"
          desc="Verify a website URL safely"
          bg="bg-green-50 dark:bg-green-900/20"
        />
        <ActionCard 
          to="/scan-upi" 
          icon={<AlertTriangle size={28} className="text-orange-500" />}
          title="Verify Request"
          desc="Check UPI payment requests"
          bg="bg-orange-50 dark:bg-orange-900/20"
        />
      </div>
      
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Recent Alerts</h2>
        <Link to="/learn" className="text-kavach-600 dark:text-kavach-400 text-sm font-medium flex items-center hover:underline">
          View All <ArrowRight size={16} className="ml-1" />
        </Link>
      </div>
      
      <div className="space-y-4">
        {/* Placeholder for recent scans */}
        <div className="card p-4 flex items-center justify-between border-l-4 border-l-green-500">
          <div>
            <p className="font-semibold text-gray-900 dark:text-white">Message Scan - Safe</p>
            <p className="text-sm text-gray-500">"Hey, let's meet tomorrow at 10..."</p>
          </div>
          <span className="text-xs text-gray-400">Today, 10:30 AM</span>
        </div>
        <div className="card p-4 flex items-center justify-between border-l-4 border-l-red-500 bg-red-50 dark:bg-red-900/10">
          <div>
            <p className="font-semibold text-gray-900 dark:text-white">URL Scan - Phishing Blocked</p>
            <p className="text-sm text-gray-500">http://paytm-kyc-update.xyz</p>
          </div>
          <span className="text-xs text-red-400 font-medium">Yesterday</span>
        </div>
      </div>
    </div>
  );
}

function ActionCard({ to, icon, title, desc, bg }) {
  return (
    <Link to={to} className={`card ${bg} border-transparent hover:border-kavach-300 dark:hover:border-kavach-700 transition-all flex items-start gap-4`}>
      <div className="p-3 bg-white dark:bg-dark-bg rounded-xl shadow-sm">
        {icon}
      </div>
      <div>
        <h3 className="font-bold text-gray-900 dark:text-white text-lg">{title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{desc}</p>
      </div>
    </Link>
  );
}
