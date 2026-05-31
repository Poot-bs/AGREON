import React, { useRef } from 'react';
import { Upload, Brain } from 'lucide-react';
import { Select } from '@/components/ui/Input';
import type { Field } from '@/types';

interface AIScannerPanelProps {
  fields: Field[];
  selectedField: string;
  previewUrl: string | null;
  isUploading: boolean;
  isScanning: boolean;
  dragOver: boolean;
  onFieldChange: (fieldId: string) => void;
  onFile: (file: File | null) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: () => void;
  onDrop: (e: React.DragEvent) => void;
}

export const AIScannerPanel: React.FC<AIScannerPanelProps> = ({
  fields,
  selectedField,
  previewUrl,
  isUploading,
  isScanning,
  dragOver,
  onFieldChange,
  onFile,
  onDragOver,
  onDragLeave,
  onDrop,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="ai-scanner">
      <header className="ai-scanner__header">
        <div className="ai-scanner__icon">
          <Brain size={18} />
        </div>
        <div>
          <h3>New Disease Scan</h3>
          <p>Upload a plant image for instant AI diagnosis</p>
        </div>
      </header>

      <Select
        label="Select Field"
        options={fields.map((f) => ({ value: f.id, label: f.name }))}
        value={selectedField}
        onChange={(e) => onFieldChange(e.target.value)}
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        onChange={(e) => onFile(e.target.files?.[0] ?? null)}
      />

      <div
        className={`ai-scanner__dropzone ${isUploading || isScanning ? 'ai-scanner__dropzone--busy' : ''} ${dragOver ? 'ai-scanner__dropzone--drag' : ''}`}
        onClick={() => !isUploading && !isScanning && fileInputRef.current?.click()}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !isUploading && !isScanning) fileInputRef.current?.click();
        }}
        role="button"
        tabIndex={0}
        aria-label="Upload plant image for AI scan"
      >
        {previewUrl && !isScanning && !isUploading && (
          <img src={previewUrl} alt="Upload preview" className="ai-scanner__preview" />
        )}

        {isScanning ? (
          <div className="ai-scanner__overlay">
            <div className="ai-scanner__spinner">
              <div className="ai-scanner__spinner-ring" />
              <div className="ai-scanner__spinner-ring ai-scanner__spinner-ring--spin" />
              <Brain className="ai-scanner__spinner-icon" size={24} />
            </div>
            <p className="ai-scanner__overlay-title">AI is analyzing…</p>
            <p className="ai-scanner__overlay-sub">Scanning against 100,000+ disease patterns</p>
          </div>
        ) : isUploading ? (
          <div className="ai-scanner__overlay">
            <div className="ai-scanner__upload-icon">
              <Upload size={24} />
            </div>
            <p className="ai-scanner__overlay-title">Uploading image…</p>
          </div>
        ) : !previewUrl ? (
          <div className="ai-scanner__placeholder">
            <div className="ai-scanner__upload-circle">
              <Upload size={24} />
            </div>
            <p className="ai-scanner__placeholder-title">Click or drag image to upload</p>
            <p className="ai-scanner__placeholder-sub">JPG, PNG, WebP · Max 5MB</p>
          </div>
        ) : null}
      </div>
    </div>
  );
};
