import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp } from '@/lib/animations';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  badge?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, action, badge }) => (
  <motion.header variants={fadeUp} className="page-header">
    <div className="page-header-text">
      <div className="page-header-title-row">
        <h1 className="page-header-title">{title}</h1>
        {badge && <span className="page-header-badge">{badge}</span>}
      </div>
      {subtitle && <p className="page-header-subtitle">{subtitle}</p>}
    </div>
    {action && <div className="page-header-action">{action}</div>}
  </motion.header>
);
