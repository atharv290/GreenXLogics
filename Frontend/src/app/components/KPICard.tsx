import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

interface KPICardProps {
  title: string;
  value: string | number;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: LucideIcon;
  gradient?: string;
  delay?: number;
}

export default function KPICard({
  title,
  value,
  change,
  changeType,
  icon: Icon,
  gradient = 'from-[#16A34A] to-[#1E3A8A]',
  delay = 0,
}: KPICardProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const targetValue = typeof value === 'string' ? parseFloat(value.replace(/[^0-9.]/g, '')) : value;

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = targetValue / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      if (step < steps) {
        current += increment;
        setDisplayValue(current);
        step++;
      } else {
        setDisplayValue(targetValue);
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [targetValue]);

  const changeColor =
    changeType === 'positive'
      ? 'text-[#16A34A]'
      : changeType === 'negative'
      ? 'text-red-500'
      : 'text-gray-500';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-all relative overflow-hidden group"
    >
      {/* Glassmorphic gradient background */}
      <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${gradient} opacity-5 rounded-bl-full group-hover:opacity-10 transition-opacity`} />
      
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-lg bg-gradient-to-br ${gradient} bg-opacity-10`}>
            <Icon className="w-6 h-6 text-[#16A34A]" />
          </div>
          <span className={`text-sm font-medium ${changeColor}`}>{change}</span>
        </div>

        <div className="space-y-1">
          <p className="text-sm text-gray-600">{title}</p>
          <motion.p
            className="text-3xl font-bold text-gray-900"
            key={displayValue}
          >
            {typeof value === 'string' && value.includes('%')
              ? `${Math.round(displayValue)}%`
              : typeof value === 'string' && value.includes('$')
              ? `$${Math.round(displayValue).toLocaleString()}`
              : typeof value === 'string' && value.includes('kg')
              ? `${Math.round(displayValue).toLocaleString()} kg`
              : Math.round(displayValue).toLocaleString()}
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}
