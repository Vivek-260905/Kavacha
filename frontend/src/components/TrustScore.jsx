import { useMemo } from 'react';

export default function TrustScore({ score, size = 'md' }) {
  const normalizedScore = Math.min(Math.max(score, 0), 100);
  
  const { color, label } = useMemo(() => {
    if (normalizedScore >= 70) return { color: 'text-green-500', label: 'Safe' };
    if (normalizedScore >= 40) return { color: 'text-yellow-500', label: 'Suspicious' };
    return { color: 'text-red-500', label: 'Scam' };
  }, [normalizedScore]);
  
  const strokeColor = useMemo(() => {
    if (normalizedScore >= 70) return '#22c55e'; // green-500
    if (normalizedScore >= 40) return '#eab308'; // yellow-500
    return '#ef4444'; // red-500
  }, [normalizedScore]);

  // Determine dimensions based on size prop
  const dimensions = {
    sm: { radius: 25, stroke: 4, font: 'text-xl', labelFont: 'text-xs' },
    md: { radius: 45, stroke: 8, font: 'text-3xl', labelFont: 'text-sm' },
    lg: { radius: 70, stroke: 12, font: 'text-5xl', labelFont: 'text-base' }
  }[size] || { radius: 45, stroke: 8, font: 'text-3xl', labelFont: 'text-sm' };

  const circumference = 2 * Math.PI * dimensions.radius;
  const strokeDashoffset = circumference - (normalizedScore / 100) * circumference;
  const sqSize = (dimensions.radius + dimensions.stroke) * 2;

  // Render a simpler version for sm
  if (size === 'sm') {
    return (
      <div className={`font-bold ${color} text-lg`}>
        {normalizedScore}/100
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative" style={{ width: sqSize, height: sqSize }}>
        {/* Background Circle */}
        <svg fill="none" className="w-full h-full text-gray-200 dark:text-gray-800" strokeWidth={dimensions.stroke} viewBox={`0 0 ${sqSize} ${sqSize}`}>
          <circle cx={sqSize / 2} cy={sqSize / 2} r={dimensions.radius} stroke="currentColor" />
        </svg>
        
        {/* Progress Circle */}
        <svg 
          fill="none" 
          className="w-full h-full absolute top-0 left-0 transform -rotate-90 transition-all duration-1000 ease-out" 
          strokeWidth={dimensions.stroke} 
          viewBox={`0 0 ${sqSize} ${sqSize}`}
          style={{ strokeDasharray: circumference, strokeDashoffset }}
        >
          <circle cx={sqSize / 2} cy={sqSize / 2} r={dimensions.radius} stroke={strokeColor} strokeLinecap="round" />
        </svg>
        
        {/* Text inside */}
        <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center">
          <span className={`font-bold ${dimensions.font} ${color}`}>{normalizedScore}</span>
        </div>
      </div>
      <div className={`mt-2 font-medium ${dimensions.labelFont} ${color}`}>
        {label}
      </div>
    </div>
  );
}
