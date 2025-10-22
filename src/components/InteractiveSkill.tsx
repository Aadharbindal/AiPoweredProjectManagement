import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Badge } from './ui/badge';

interface InteractiveSkillProps {
  skill: string;
  memberName: string;
  suitability: number;
}

export function InteractiveSkill({ skill, memberName, suitability }: InteractiveSkillProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative inline-block">
      <motion.div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.05 }}
        className="cursor-pointer"
      >
        <Badge 
          variant="secondary" 
          className="text-xs transition-all relative overflow-hidden"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 opacity-0"
            animate={{ opacity: isHovered ? 0.2 : 0 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="relative z-10"
            animate={{ 
              textShadow: isHovered ? '0 0 8px rgba(147, 51, 234, 0.5)' : 'none'
            }}
          >
            {skill}
          </motion.span>
        </Badge>
      </motion.div>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-2 left-1/2 -translate-x-1/2 p-3 bg-slate-900 text-white text-xs rounded-lg shadow-xl border border-purple-500/50 z-50 whitespace-nowrap"
          >
            <div className="flex items-center gap-2">
              <div className="flex-shrink-0">
                <svg className="w-12 h-12" viewBox="0 0 36 36">
                  <circle
                    cx="18"
                    cy="18"
                    r="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    className="text-gray-700"
                  />
                  <motion.circle
                    cx="18"
                    cy="18"
                    r="16"
                    fill="none"
                    stroke="url(#skillGradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 16}`}
                    initial={{ strokeDashoffset: 2 * Math.PI * 16 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 16 * (1 - suitability / 100) }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
                  />
                  <defs>
                    <linearGradient id="skillGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                  <text
                    x="18"
                    y="18"
                    textAnchor="middle"
                    dy=".3em"
                    className="text-xs fill-white"
                  >
                    {suitability}%
                  </text>
                </svg>
              </div>
              <div>
                <p className="text-purple-300 mb-1">AI Analysis</p>
                <p>{memberName} is <strong>{suitability}%</strong> suitable</p>
                <p>for {skill.toLowerCase()} tasks</p>
              </div>
            </div>
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 border-l border-t border-purple-500/50 transform rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
