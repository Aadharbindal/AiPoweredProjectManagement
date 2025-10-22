import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface AnimatedLineChartProps {
  data: any[];
  dataKey1: string;
  dataKey2: string;
  xAxisKey: string;
}

export function AnimatedLineChart({ data, dataKey1, dataKey2, xAxisKey }: AnimatedLineChartProps) {
  const [animatedData, setAnimatedData] = useState(data.map(d => ({ ...d, [dataKey1]: 0, [dataKey2]: 0 })));

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedData(data);
    }, 300);
    return () => clearTimeout(timer);
  }, [data]);

  return (
    <motion.div
      initial={{ opacity: 0, rotateX: 10 }}
      animate={{ opacity: 1, rotateX: 0 }}
      transition={{ duration: 0.8 }}
      style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
    >
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={animatedData}>
          <defs>
            <linearGradient id="lineGradient1" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
            <linearGradient id="lineGradient2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey={xAxisKey} stroke="#64748b" />
          <YAxis stroke="#64748b" />
          <Tooltip
            contentStyle={{
              background: 'rgba(255, 255, 255, 0.95)',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
            }}
          />
          <Line
            type="monotone"
            dataKey={dataKey1}
            stroke="url(#lineGradient1)"
            strokeWidth={2}
            dot={{ fill: '#94a3b8', r: 4 }}
            animationDuration={2000}
          />
          <Line
            type="monotone"
            dataKey={dataKey2}
            stroke="url(#lineGradient2)"
            strokeWidth={3}
            dot={{ fill: '#3b82f6', r: 5 }}
            animationDuration={2000}
            animationBegin={200}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
