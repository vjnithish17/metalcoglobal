import { motion } from 'framer-motion';
import { pageTransitionVariants } from '../animations/motionVariants';
import { useUI } from '../context/UIContext';

export default function PageTransition({ children }) {
  const { prefersReducedMotion } = useUI();

  if (prefersReducedMotion) {
    return <div className="page-shell">{children}</div>;
  }

  return (
    <motion.div
      className="page-shell"
      variants={pageTransitionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  );
}
