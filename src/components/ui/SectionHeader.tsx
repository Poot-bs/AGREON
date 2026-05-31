import React from 'react';

interface SectionHeaderProps {
  title: string;
  action?: React.ReactNode;
  meta?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, action, meta }) => (
  <div className="section-header">
    <div className="section-header-left">
      <span className="section-header-accent" />
      <h2 className="section-header-title">{title}</h2>
      {meta && <span className="section-header-meta">{meta}</span>}
    </div>
    {action && <div className="section-header-action">{action}</div>}
  </div>
);
