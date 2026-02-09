import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const UsersPage: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div className="glass-panel p-6">
      <h1 className="text-2xl font-bold text-neon-cyan mb-4">{t('nav.users')}</h1>
      <p className="text-gray-400">用户权限与列表管理 (建设中)</p>
    </div>
  );
};

export default UsersPage;
