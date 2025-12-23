import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * 页面过渡组件
 * @param {PageTransitionProps} props - 组件属性
 */
const PageTransition = ({ children, animationType = 'fade', duration = 0.5 }) => {
  const variants = {
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 }
    },
    slide: {
      initial: { opacity: 0, x: -50 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: 50 }
    },
    scale: {
      initial: { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 1.1 }
    }
  };

  const selectedVariant = variants[animationType] || variants.fade;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={window.location.pathname}
        initial={selectedVariant.initial}
        animate={selectedVariant.animate}
        exit={selectedVariant.exit}
        transition={{
          duration,
          ease: "easeInOut"
        }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default PageTransition;