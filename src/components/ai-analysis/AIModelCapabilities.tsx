import React from 'react';
import { aiModelCapabilities } from '@/services/mock/mockAIAnalysisPage';

export const AIModelCapabilities: React.FC = () => (
  <section className="ai-section">
    <header className="ai-section__header">
      <div>
        <h2 className="ai-section__title">Model Capabilities</h2>
        <p className="ai-section__desc">Detection categories supported by the AGREON vision engine</p>
      </div>
    </header>
    <div className="ai-capabilities">
      {aiModelCapabilities.map((cap) => (
        <article key={cap.id} className="ai-capability">
          <span className="ai-capability__count">{cap.count}</span>
          <h3>{cap.label}</h3>
          <p>{cap.desc}</p>
        </article>
      ))}
    </div>
  </section>
);
