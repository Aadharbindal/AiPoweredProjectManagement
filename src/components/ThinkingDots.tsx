import { motion } from 'motion/react';

export function ThinkingDots() {
  return (
    <div className="flex items-center gap-1 text-purple-600">
      <span className="text-sm">AI is thinking</span>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1.5 h-1.5 bg-purple-600 rounded-full"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            delay: i * 0.2
          }}
        />
      ))}
    </div>
  );
}
