import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Cpu } from 'lucide-react';

interface AIHeartbeatProps {
  isAccelerated: boolean;
}

export function AIHeartbeat({ isAccelerated }: AIHeartbeatProps) {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'Monitoring 3 projects • 24 tasks';
  
  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        currentIndex = 0;
      }
    }, 100);
    
    return () => clearInterval(interval);
  }, []);

  const pulseSpeed = isAccelerated ? 0.5 : 2;

  return (
    <div className="relative p-4 bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg border border-slate-700 overflow-hidden">
      {/* Neural network background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <motion.circle
            cx="20" cy="20" r="2"
            fill="currentColor"
            className="text-purple-400"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: pulseSpeed, repeat: Infinity }}
          />
          <motion.circle
            cx="50" cy="30" r="2"
            fill="currentColor"
            className="text-purple-400"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: pulseSpeed, repeat: Infinity, delay: 0.2 }}
          />
          <motion.circle
            cx="80" cy="25" r="2"
            fill="currentColor"
            className="text-purple-400"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: pulseSpeed, repeat: Infinity, delay: 0.4 }}
          />
          <motion.line
            x1="20" y1="20" x2="50" y2="30"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-purple-400"
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: pulseSpeed, repeat: Infinity }}
          />
          <motion.line
            x1="50" y1="30" x2="80" y2="25"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-purple-400"
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: pulseSpeed, repeat: Infinity, delay: 0.3 }}
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-3">
          <motion.div
            className="relative"
            animate={{
              scale: isAccelerated ? [1, 1.2, 1] : [1, 1.05, 1],
            }}
            transition={{
              duration: pulseSpeed,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Cpu className="w-6 h-6 text-purple-400" />
            <motion.div
              className="absolute inset-0 rounded-full bg-purple-500"
              animate={{
                scale: [1, 1.8, 1],
                opacity: [0.8, 0, 0.8],
              }}
              transition={{
                duration: pulseSpeed,
                repeat: Infinity,
                ease: "easeOut"
              }}
            />
          </motion.div>
          <span className="text-sm text-white">AI Assistant Active</span>
        </div>
        
        {/* Typewriter effect */}
        <div className="h-5 overflow-hidden">
          <motion.p
            className="text-xs text-slate-400 font-mono"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {displayText}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            >
              |
            </motion.span>
          </motion.p>
        </div>
      </div>
    </div>
  );
}
