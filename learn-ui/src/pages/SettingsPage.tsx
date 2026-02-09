import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme, type FontStyle } from '../contexts/ThemeContext';

const SettingsPage: React.FC = () => {
  const { t } = useLanguage();
  const { fontStyle, setFontStyle } = useTheme();

  const styles: { id: FontStyle; label: string }[] = [
    { id: 'modern', label: '现代简洁 (Modern)' },
    { id: 'traditional', label: '传统宋体 (Traditional)' },
    { id: 'handwritten', label: '手写风格 (Handwritten)' },
  ];

  return (
    <div className="glass-panel p-6 max-w-2xl">
      <h1 className="text-2xl font-bold text-neon-cyan mb-8">{t('nav.settings')}</h1>
      
      <div className="space-y-8">
        <section>
          <h2 className="text-lg text-neon-purple mb-4">字体风格设置 (Font Style)</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {styles.map((style) => (
              <button
                key={style.id}
                onClick={() => setFontStyle(style.id)}
                className={`
                  p-4 rounded border transition-all duration-300
                  ${fontStyle === style.id 
                    ? 'border-neon-cyan bg-white/10 text-neon-cyan shadow-[0_0_15px_rgba(0,243,255,0.3)]' 
                    : 'border-gray-700 hover:border-gray-500 text-gray-400'}
                `}
              >
                <div className={`text-xl mb-2 font-${style.id}`}>Aa</div>
                <div className="text-sm">{style.label}</div>
              </button>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg text-neon-purple mb-4">语言设置 (Language)</h2>
          <div className="text-gray-400 text-sm">
            当前语言锁定为: 简体中文 (CN)
          </div>
        </section>
      </div>
    </div>
  );
};

export default SettingsPage;
