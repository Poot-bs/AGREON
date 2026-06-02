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
import { api } from '@/services/api';

export const AIAnalysisPage: React.FC = () => {
  const { fields, scans, addScan } = useAppStore();
  const [searchParams] = useSearchParams();
  const [selectedField, setSelectedField] = useState(fields[0]?.id || '');
  const [isUploading, setIsUploading] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [activeScan, setActiveScan] = useState<AIScan | null>(scans[0] ?? null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [fileToUpload, setFileToUpload] = useState<File | null>(null);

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

  const runScan = useCallback(async (file: File) => {
    setIsUploading(true);
    
    try {
      // Import api at the top if needed, we'll do it later using replace
      const formData = new FormData();
      formData.append('image', file);
      
      const { api } = await import('@/services/api');
      const response = await api.post<any>('/ai/analyze-image', formData);
      
      setIsUploading(false);
      setIsScanning(true);

      const field = fields.find((f) => f.id === selectedField);

      const newScan: AIScan = {
        id: `scan-${Date.now()}`,
        fieldId: selectedField,
        fieldName: field?.name || 'Unknown Field',
        imageUrl: URL.createObjectURL(file),
        status: 'completed',
        disease: response.name === 'Healthy' ? undefined : response,
        scannedAt: new Date().toISOString(),
      };

      addScan(newScan);
      setActiveScan(newScan);
    } catch (err: any) {
      console.error(err);
      alert(err?.message || 'Failed to analyze image');
    } finally {
      setIsUploading(false);
      setIsScanning(false);
    }
  }, [fields, selectedField, addScan]);

  const handleFile = (file: File | null) => {
    if (!file || isUploading || isScanning) return;
    if (!file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    runScan(file);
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
