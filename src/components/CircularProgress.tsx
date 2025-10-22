import { motion } from 'motion/react';

interface CircularProgressProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  label: string;
  showGlow?: boolean;
}

export function CircularProgress({ value, size = 80, strokeWidth = 8, label, showGlow = false }: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 10) * circumference;

  const getColor = () => {
    if (value >= 8) return { stroke: '#10b981', glow: '#10b981' }; // green
    if (value >= 6) return { stroke: '#3b82f6', glow: '#3b82f6' }; // blue
    return { stroke: '#f59e0b', glow: '#f59e0b' }; // yellow
  };

  const colors = getColor();

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <defs>
          <linearGradient id={`gradient-${label}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors.stroke} stopOpacity="0.8" />
            <stop offset="100%" stopColor={colors.stroke} />
          </linearGradient>
          {showGlow && (
            <filter id={`glow-${label}`}>
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          )}
        </defs>
        
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-gray-200"
        />
        
        {/* Animated progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#gradient-${label})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
          filter={showGlow ? `url(#glow-${label})` : undefined}
        />
        
        {/* Slow-moving glow for optimal scores */}
        {showGlow && value >= 8 && (
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius + 2}
            fill="none"
            stroke={colors.glow}
            strokeWidth={2}
            opacity={0}
            animate={{ opacity: [0, 0.6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </svg>
      
      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className="text-xl"
          style={{ color: colors.stroke }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
        >
          {value}
        </motion.span>
        <span className="text-xs text-muted-foreground">/ 10</span>
      </div>
    </div>
  );
}
