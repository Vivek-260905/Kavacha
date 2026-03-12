import { ShieldCheck, AlertTriangle, ShieldAlert } from 'lucide-react';

export default function RiskBadge({ level, className = '' }) {
  const config = {
    safe: {
      color: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800',
      icon: <ShieldCheck size={16} />,
      label: 'Safe'
    },
    suspicious: {
      color: 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-800',
      icon: <AlertTriangle size={16} />,
      label: 'Suspicious'
    },
    scam: {
      color: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800',
      icon: <ShieldAlert size={16} />,
      label: 'Scam Risk'
    }
  };

  const style = config[level?.toLowerCase()] || config.suspicious;

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium border ${style.color} ${className}`}>
      {style.icon}
      {style.label}
    </span>
  );
}
