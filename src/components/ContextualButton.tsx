import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { createPortal } from 'react-dom';
import { Sparkles } from 'lucide-react';

interface ContextualButtonProps {
  label: string;
  aiExplanation: string;
  onClick?: () => void;
}

export function ContextualButton({ label, aiExplanation, onClick }: ContextualButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isHovered && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setTooltipPosition({
        top: rect.bottom + window.scrollY + 8,
        left: rect.left + window.scrollX
      });
    }
  }, [isHovered]);

  return (
    <>
      <motion.button
        ref={buttonRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="text-sm px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition-colors flex items-center gap-2 relative overflow-hidden"
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 opacity-0"
          animate={{ opacity: isHovered ? 0.2 : 0 }}
          transition={{ duration: 0.3 }}
        />
        <Sparkles className="w-3 h-3 relative z-10" />
        <span className="relative z-10">{label}</span>
      </motion.button>

      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -5, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              style={{
                position: 'absolute',
                top: tooltipPosition.top,
                left: tooltipPosition.left,
                zIndex: 9999
              }}
              className="p-3 bg-slate-900 text-white text-xs rounded-lg shadow-xl border border-purple-500/50 min-w-[250px] max-w-[300px]"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div className="flex items-start gap-2">
                <Sparkles className="w-3 h-3 text-purple-400 flex-shrink-0 mt-0.5" />
                <p>{aiExplanation}</p>
              </div>
              <div className="absolute -top-1 left-4 w-2 h-2 bg-slate-900 border-l border-t border-purple-500/50 transform rotate-45" />
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
