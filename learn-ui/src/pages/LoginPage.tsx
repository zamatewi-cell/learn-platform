import React, { useState } from 'react';
import { motion } from 'framer-motion';
import NeonButton from '../components/NeonButton';
import CyberInput from '../components/CyberInput';
import GlitchText from '../components/GlitchText';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import request from '../utils/request';

interface LoginResponse {
  token: string;
  tokenType: string;
  expiresInSeconds: number;
}

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123456');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await request<LoginResponse>({
        url: '/api/system/auth/login',
        method: 'post',
        data: { username, password },
      });
      localStorage.setItem('token', data.token);
      navigate('/dashboard');
    } catch (error) {
      console.error('Login error', error);
      alert(error instanceof Error ? error.message : t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid-bg flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 md:p-12 w-full max-w-md relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-cyan to-neon-pink"></div>
        
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2 text-white">
            <GlitchText text={t('login.title')} />
          </h1>
          <p className="text-gray-400 font-mono text-xs tracking-widest">{t('login.subtitle')}</p>
        </div>

        <form onSubmit={handleLogin}>
          <CyberInput 
            label={t('login.username')} 
            placeholder={t('login.username')}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <CyberInput 
            label={t('login.password')} 
            type="password" 
            placeholder={t('login.password')}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          
          <div className="mt-8">
            <NeonButton type="submit" className="w-full" disabled={loading}>
              {loading ? t('common.loading') : t('login.submit')}
            </NeonButton>
          </div>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-600 font-mono">
            SYSTEM VERSION 2.0.77 // TRAE CORP
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
