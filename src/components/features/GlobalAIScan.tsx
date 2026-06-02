import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain,
  X,
  AlertTriangle,
  Droplets,
  Activity,
  MapPin,
  FileText,
  Zap,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge, StatusDot } from '@/components/ui/Badge';
import { useAppStore } from '@/store/appStore';
import { mockCommandSummary } from '@/services/mock/mockIntelligence';
import { api } from '@/services/api';

interface GlobalAIScanProps {
  isOpen: boolean;
  onClose: () => void;
}

const SCAN_STEPS = [
  { t: 400, text: 'Linking satellite feeds…' },
  { t: 900, text: 'Analyzing 12,847 crop points…' },
  { t: 1400, text: 'Running disease detection…' },
  { t: 1900, text: 'Checking soil moisture patterns…' },
  { t: 2400, text: 'Generating insights…' },
];

export const GlobalAIScan: React.FC<GlobalAIScanProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'scanning' | 'results' | 'upload'>('upload');
  const [progressText, setProgressText] = useState('Initializing AI engine…');
  const [scanResult, setScanResult] = useState<any>(null);
  const [isUploading, setIsUploading] = useState(false);
  const { fields } = useAppStore();

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setStep('scanning');
    setProgressText('Uploading image…');

    try {
      const formData = new FormData();
      formData.append('image', file);
      
      setProgressText('AI is analyzing image…');
      // Import api at the top if needed, we'll do it later using replace
      const response = await api.post('/ai/analyze-image', formData);
      setScanResult(response);
      setStep('results');
    } catch (err: any) {
      console.error(err);
      setProgressText(err?.message || 'Analysis failed.');
      setTimeout(() => setStep('upload'), 3500);
    } finally {
      setIsUploading(false);
    }
  };

  const resetAndClose = useCallback(() => {
    onClose();
    setTimeout(() => {
      setStep('upload');
      setScanResult(null);
      setProgressText('Initializing AI engine…');
    }, 300);
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    setStep('upload');
    setScanResult(null);
    setProgressText('Initializing AI engine…');
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') resetAndClose();
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, resetAndClose]);

  const healthyCount = fields.filter((f) => f.status === 'healthy').length;
  const criticalFields = fields.filter((f) => f.status === 'critical');

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="ai-scan-root" role="presentation">
          <motion.button
            type="button"
            className="ai-scan-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            aria-label="Close AI assistant"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ai-scan-title"
            className={`ai-scan-panel ${step === 'results' ? 'ai-scan-panel--results' : 'ai-scan-panel--scanning'}`}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {step === 'upload' ? (
              <div className="ai-scan-loading">
                 <div className="ai-scan-loading__content">
                  <div className="ai-scan-loading__orb">
                    <Brain size={36} />
                  </div>
                  <h2 id="ai-scan-title" className="ai-scan-loading__title">
                    Upload Image for Global Scan
                  </h2>
                  <p className="ai-scan-loading__status">Select an image for AI analysis</p>
                  <input type="file" accept="image/*" onChange={handleFileUpload} style={{ marginTop: '20px' }} />
                </div>
                <button type="button" className="ai-scan-close" onClick={resetAndClose} aria-label="Close">
                  <X size={18} />
                </button>
              </div>
            ) : step === 'scanning' ? (
              <div className="ai-scan-loading">
                <div className="ai-scan-loading__grid" aria-hidden />
                <motion.div
                  className="ai-scan-loading__line"
                  animate={{ top: ['-5%', '105%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  aria-hidden
                />
                <div className="ai-scan-loading__content">
                  <div className="ai-scan-loading__orb">
                    <div className="ai-scan-loading__orb-ring" />
                    <Brain size={36} />
                  </div>
                  <h2 id="ai-scan-title" className="ai-scan-loading__title">
                    AGREON AI Core
                  </h2>
                  <p className="ai-scan-loading__status">{progressText}</p>
                  <div className="ai-scan-loading__sources">
                    <span><MapPin size={14} /> Satellite</span>
                    <span><Activity size={14} /> Sensors</span>
                    <span><Brain size={14} /> Vision</span>
                  </div>
                </div>
                <button type="button" className="ai-scan-close" onClick={resetAndClose} aria-label="Close">
                  <X size={18} />
                </button>
              </div>
            ) : (
              <>
                <header className="ai-scan-header">
                  <div className="ai-scan-header__brand">
                    <div className="ai-scan-header__icon">
                      <Brain size={20} />
                    </div>
                    <div>
                      <h2 id="ai-scan-title" className="ai-scan-header__title">
                        AI Farm Diagnosis
                      </h2>
                      <p className="ai-scan-header__sub">Generated by AGREON Intelligence Engine</p>
                    </div>
                  </div>
                  <button type="button" className="ai-scan-close" onClick={resetAndClose} aria-label="Close">
                    <X size={18} />
                  </button>
                </header>

                <div className="ai-scan-body">
                  {scanResult ? (
                    <div className="ai-scan-summary">
                      <div className="ai-scan-summary__hero">
                        <span className="ai-scan-summary__label">Disease Detected</span>
                        <div className="ai-scan-summary__score-row">
                          <span className="ai-scan-summary__score">{scanResult.name}</span>
                          <Badge variant={scanResult.severity === 'high' || scanResult.severity === 'critical' ? 'danger' : 'warning'} size="md">
                            {(scanResult.confidence * 100).toFixed(1)}% Confidence
                          </Badge>
                        </div>
                        <p className="ai-scan-summary__text">
                          {scanResult.description}
                        </p>
                      </div>
                      {scanResult.treatments?.map((treatment: any, idx: number) => (
                        <div key={idx} className="ai-scan-summary__stat">
                          <CheckCircle2 size={16} />
                          <span className="ai-scan-summary__stat-label">{treatment.name}</span>
                          <strong>{treatment.type}</strong>
                          <span className="ai-scan-summary__stat-delta">{treatment.description}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <>
                      <div className="ai-scan-summary">
                        <div className="ai-scan-summary__hero">
                          <span className="ai-scan-summary__label">Overall Farm Health</span>
                          <div className="ai-scan-summary__score-row">
                            <span className="ai-scan-summary__score">82%</span>
                            <Badge variant="success" size="md">
                              {mockCommandSummary.status === 'optimal' ? 'Optimal' : 'Attention'}
                            </Badge>
                          </div>
                          <p className="ai-scan-summary__text">
                            {mockCommandSummary.lines[0]} {criticalFields.length > 0 && (
                              <strong>{criticalFields[0].name}</strong>
                            )}{' '}
                            requires immediate attention.
                          </p>
                        </div>
                        <div className="ai-scan-summary__stat">
                          <Droplets size={16} />
                          <span className="ai-scan-summary__stat-label">Water Efficiency</span>
                          <strong>91%</strong>
                          <span className="ai-scan-summary__stat-delta">+4% vs last week</span>
                        </div>
                        <div className="ai-scan-summary__stat ai-scan-summary__stat--alert">
                          <AlertTriangle size={16} />
                          <span className="ai-scan-summary__stat-label">Fields at Risk</span>
                          <strong>{criticalFields.length + fields.filter((f) => f.status === 'warning').length}</strong>
                          <span className="ai-scan-summary__stat-delta">{healthyCount} healthy plots</span>
                        </div>
                      </div>

                      <div className="ai-scan-grid">
                        <div className="ai-scan-recommendations">
                          <h3>Priority Recommendations</h3>

                          {criticalFields.length > 0 && (
                            <article className="ai-scan-rec ai-scan-rec--critical">
                              <AlertTriangle size={18} />
                              <div>
                                <h4>Treat {criticalFields[0].name}</h4>
                                <p>94% probability of Citrus Greening detected. Isolate area and begin treatment protocol.</p>
                                <Link to={`/ai-analysis?field=${criticalFields[0].id}`} className="ai-scan-rec__link" onClick={resetAndClose}>
                                  View scan details <ArrowRight size={12} />
                                </Link>
                              </div>
                            </article>
                          )}

                          <article className="ai-scan-rec ai-scan-rec--water">
                            <Droplets size={18} />
                            <div>
                              <h4>Optimize Irrigation Schedule</h4>
                              <p>Rain expected in 48h. Pausing Zone B and C saves ~4,200 L without impacting yield.</p>
                              <Link to="/irrigation" className="ai-scan-rec__link" onClick={resetAndClose}>
                                Open irrigation control <ArrowRight size={12} />
                              </Link>
                            </div>
                          </article>

                          <article className="ai-scan-rec ai-scan-rec--positive">
                            <CheckCircle2 size={18} />
                            <div>
                              <h4>Yield projection upgraded</h4>
                              <p>Wheat forecast increased 7.2% based on NDVI trends and irrigation efficiency gains.</p>
                              <Link to="/analytics" className="ai-scan-rec__link" onClick={resetAndClose}>
                                View analytics <ArrowRight size={12} />
                              </Link>
                            </div>
                          </article>
                        </div>

                        <div className="ai-scan-fields">
                          <h3>Field Status</h3>
                          <ul className="ai-scan-fields__list">
                            {fields.map((f) => (
                              <li key={f.id}>
                                <StatusDot
                                  status={f.status === 'healthy' ? 'online' : f.status === 'warning' ? 'warning' : 'critical'}
                                />
                                <span className="ai-scan-fields__name">{f.name}</span>
                                <span
                                  className={`ai-scan-fields__score ${
                                    f.healthScore >= 80
                                      ? 'ai-scan-fields__score--good'
                                      : f.healthScore >= 60
                                        ? 'ai-scan-fields__score--warn'
                                        : 'ai-scan-fields__score--bad'
                                  }`}
                                >
                                  {f.healthScore}%
                                </span>
                              </li>
                            ))}
                          </ul>
                          <Link to="/fields" className="ai-scan-fields__all" onClick={resetAndClose}>
                            View all fields
                          </Link>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <footer className="ai-scan-footer">
                  <Button variant="outline" icon={<FileText size={16} />} onClick={resetAndClose}>
                    Close
                  </Button>
                  <Link to="/ai-analysis" onClick={resetAndClose}>
                    <Button variant="primary" icon={<Zap size={16} />} glow>
                      Open Full AI Analysis
                    </Button>
                  </Link>
                </footer>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
