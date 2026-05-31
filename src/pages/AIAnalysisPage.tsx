import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { useAppStore } from '@/store/appStore';
import type { AIScan } from '@/types';
import { PageShell } from '@/components/ui/PageShell';
import { EmptyState } from '@/components/ui/EmptyState';
import { AIAnalysisHero } from '@/components/ai-analysis/AIAnalysisHero';
import { AIAnalysisMetrics } from '@/components/ai-analysis/AIAnalysisMetrics';
import { AIScannerPanel } from '@/components/ai-analysis/AIScannerPanel';
import { AIScanHistory } from '@/components/ai-analysis/AIScanHistory';
import { AIScanResults } from '@/components/ai-analysis/AIScanResults';
import { AIModelCapabilities } from '@/components/ai-analysis/AIModelCapabilities';
import { AIAnalysisInsights } from '@/components/ai-analysis/AIAnalysisInsights';

export const AIAnalysisPage: React.FC = () => {
  const { fields, scans, addScan } = useAppStore();
  const [searchParams] = useSearchParams();
  const [selectedField, setSelectedField] = useState(fields[0]?.id || '');
  const [isUploading, setIsUploading] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [activeScan, setActiveScan] = useState<AIScan | null>(scans[0] ?? null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  useEffect(() => {
    const fieldParam = searchParams.get('field');
    if (fieldParam && fields.some((f) => f.id === fieldParam)) {
      setSelectedField(fieldParam);
    }
  }, [searchParams, fields]);

  useEffect(() => {
    if (!activeScan && scans.length > 0) {
      setActiveScan(scans[0]);
    }
  }, [scans, activeScan]);

  const runScan = useCallback(() => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setIsScanning(true);

      setTimeout(() => {
        setIsScanning(false);
        const field = fields.find((f) => f.id === selectedField);

        const newScan: AIScan = {
          id: `scan-${Date.now()}`,
          fieldId: selectedField,
          fieldName: field?.name || 'Unknown Field',
          imageUrl:
            'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=400',
          status: 'completed',
          disease:
            Math.random() > 0.4
              ? {
                  name: 'Early Blight',
                  confidence: 89.4,
                  severity: 'medium',
                  description:
                    'Fungal disease affecting leaves, stems, and fruits. Requires early intervention to prevent significant yield loss.',
                  affectedArea: 15,
                  treatments: [
                    {
                      id: 't1',
                      name: 'Fungicide Application',
                      type: 'chemical',
                      description: 'Apply protectant fungicide (e.g., Chlorothalonil)',
                      applicationMethod: 'Foliar spray',
                      frequency: 'Every 7-10 days',
                      estimatedCost: 150,
                    },
                    {
                      id: 't2',
                      name: 'Pruning',
                      type: 'cultural',
                      description: 'Remove infected lower leaves to improve air circulation',
                      applicationMethod: 'Manual pruning',
                      frequency: 'Once immediately',
                      estimatedCost: 50,
                    },
                  ],
                }
              : undefined,
          scannedAt: new Date().toISOString(),
        };

        addScan(newScan);
        setActiveScan(newScan);
      }, 3000);
    }, 1500);
  }, [fields, selectedField, addScan]);

  const handleFile = (file: File | null) => {
    if (!file || isUploading || isScanning) return;
    if (!file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    runScan();
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0] ?? null);
  };

  return (
    <PageShell className="ai-page">
      <AIAnalysisHero scans={scans} />
      <AIAnalysisMetrics scans={scans} />

      <section className="ai-section">
        <header className="ai-section__header">
          <div>
            <h2 className="ai-section__title">Disease Scanner</h2>
            <p className="ai-section__desc">Upload plant imagery and review AI-powered diagnosis results</p>
          </div>
        </header>

        <div className="ai-workspace">
          <aside className="ai-workspace__sidebar">
            <AIScannerPanel
              fields={fields}
              selectedField={selectedField}
              previewUrl={previewUrl}
              isUploading={isUploading}
              isScanning={isScanning}
              dragOver={dragOver}
              onFieldChange={setSelectedField}
              onFile={handleFile}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={onDrop}
            />
            <AIScanHistory scans={scans} activeScanId={activeScan?.id ?? null} onSelect={setActiveScan} />
          </aside>

          <div className="ai-workspace__main">
            <AnimatePresence mode="wait">
              {activeScan ? (
                <motion.div
                  key={activeScan.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <AIScanResults scan={activeScan} />
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="ai-workspace__empty"
                >
                  <EmptyState
                    icon={<Brain size={32} />}
                    title="Awaiting Image"
                    description="Upload a photo of a plant leaf or select a past scan from history to view detailed AI analysis results."
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <AIModelCapabilities />
      <AIAnalysisInsights />
    </PageShell>
  );
};
