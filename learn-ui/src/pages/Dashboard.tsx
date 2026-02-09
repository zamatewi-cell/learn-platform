import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

const Dashboard: React.FC = () => {
  const { t } = useLanguage();

  const stats = [
    { label: t('stats.system_status'), value: t('stats.online'), color: 'text-neon-green' },
    { label: t('stats.cpu_load'), value: '45%', color: 'text-neon-cyan' },
    { label: t('stats.memory'), value: '12.4 GB', color: 'text-neon-pink' },
    { label: t('stats.net_threats'), value: '0', color: 'text-neon-purple' },
  ];

  const [chartData] = React.useState(() => {
    return [...Array(20)].map(() => Math.random() * 100);
  });

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-panel p-6 relative overflow-hidden group hover:border-neon-cyan transition-colors"
          >
            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-30 transition-opacity">
              <div className="h-16 w-16 border-2 border-white rounded-full border-dashed animate-spin-slow"></div>
            </div>
            <h3 className="text-gray-500 text-xs font-mono mb-2">{stat.label}</h3>
            <p className={`text-3xl font-bold font-mono ${stat.color} drop-shadow-lg`}>{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Main Chart Area (Mock) */}
      <div className="glass-panel p-6 min-h-[400px] relative">
        <h3 className="text-neon-cyan font-mono text-lg mb-6 border-b border-gray-800 pb-2 inline-block">
          {t('chart.system_traffic')}
        </h3>
        
        <div className="h-64 flex items-end justify-between space-x-2 px-4">
          {chartData.map((height, i) => {
            return (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 1, delay: i * 0.05 }}
                className="w-full bg-gradient-to-t from-neon-purple to-neon-cyan opacity-60 hover:opacity-100 transition-opacity rounded-t-sm"
              ></motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
