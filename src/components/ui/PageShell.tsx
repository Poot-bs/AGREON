import React from 'react';
import { motion } from 'framer-motion';
import { stagger } from '@/lib/animations';

interface PageShellProps {
  children: React.ReactNode;
  className?: string;
  /** Full fluid width (dashboard) */
  fluid?: boolean;
  narrow?: boolean;
}

export const PageShell: React.FC<PageShellProps> = ({
  children,
  className = '',
  fluid = true,
  narrow,
}) => (
  <motion.div
    variants={stagger}
    initial="hidden"
    animate="show"
    className={`
      page-shell
      ${fluid ? 'page-shell--fluid' : ''}
      ${narrow ? 'page-shell--narrow' : ''}
      ${className}
    `}
  >
    {children}
  </motion.div>
);
