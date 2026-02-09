import React from 'react';
import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';
import classNames from 'classnames';

interface NeonButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'cyan' | 'pink' | 'purple';
  children: React.ReactNode;
}

const NeonButton: React.FC<NeonButtonProps> = ({ variant = 'cyan', className, children, ...props }) => {
  const colorMap = {
    cyan: 'border-neon-cyan text-neon-cyan shadow-neon-cyan hover:bg-neon-cyan hover:text-black',
    pink: 'border-neon-pink text-neon-pink shadow-neon-pink hover:bg-neon-pink hover:text-black',
    purple: 'border-neon-purple text-neon-purple hover:shadow-[0_0_10px_#bc13fe,0_0_20px_#bc13fe] hover:bg-neon-purple hover:text-white',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={classNames(
        'relative px-6 py-3 font-mono font-bold uppercase transition-all duration-300 border-2 bg-transparent overflow-hidden group',
        colorMap[variant],
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <div className="absolute inset-0 w-full h-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300 mix-blend-overlay"></div>
    </motion.button>
  );
};

export default NeonButton;
