import { ShieldCheck } from 'lucide-react';

export default function ProtectionStatus() {
  return (
    <div className="card bg-gradient-to-r from-kavach-500 to-kavach-600 text-white border-none shadow-lg">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-white/20 rounded-full">
          <ShieldCheck size={32} className="text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">You are Protected</h2>
          <p className="text-kavach-50 mt-1">
            Kavach real-time detection is active and monitoring for threats.
          </p>
        </div>
      </div>
      <div className="mt-6 pt-6 border-t border-white/20 flex gap-6 text-sm">
        <div>
          <span className="block text-kavach-100 mb-1">Last Scan</span>
          <span className="font-semibold">Today, 2:45 PM</span>
        </div>
        <div>
          <span className="block text-kavach-100 mb-1">Threats Blocked</span>
          <span className="font-semibold">24</span>
        </div>
        <div>
          <span className="block text-kavach-100 mb-1">Trust Level</span>
          <span className="font-semibold">High</span>
        </div>
      </div>
    </div>
  );
}
