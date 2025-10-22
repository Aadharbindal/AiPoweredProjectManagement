import { motion } from 'motion/react';

interface RiskRingChartProps {
  severity: 'low' | 'medium' | 'high';
  size?: number;
}

export function RiskRingChart({ severity, size = 80 }: RiskRingChartProps) {
  const getRiskValue = () => {
    switch (severity) {
      case 'high': return 85;
      case 'medium': return 50;
      case 'low': return 20;
      default: return 0;
    }
  };

  const getGradientId = () => `risk-gradient-${severity}`;

  const riskValue = getRiskValue();
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (riskValue / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <defs>
          <linearGradient id={getGradientId()} x1="0%" y1="0%" x2="100%" y2="100%">
            {severity === 'high' && (
              <>
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#dc2626" />
              </>
            )}
            {severity === 'medium' && (
              <>
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="50%" stopColor="#eab308" />
                <stop offset="100%" stopColor="#f59e0b" />
              </>
            )}
            {severity === 'low' && (
              <>
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#22c55e" />
              </>
            )}
          </linearGradient>
        </defs>
        
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          className="text-gray-200"
        />
        
        {/* Animated progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${getGradientId()})`}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      
      {/* Center text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={`text-xs ${
          severity === 'high' ? 'text-red-600' :
          severity === 'medium' ? 'text-yellow-600' :
          'text-green-600'
        }`}>
          {riskValue}%
        </span>
      </div>
    </div>
  );
}
