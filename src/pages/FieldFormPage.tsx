import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, MapPin } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { PageShell } from '@/components/ui/PageShell';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/Input';
import { useAppStore } from '@/store/appStore';
import { useToastStore } from '@/store/toastStore';
import type { Field } from '@/types';
import { FARM_CENTER } from '@/lib/mapUtils';
import { fadeUp } from '@/lib/animations';

function defaultPolygon(lat: number, lng: number): [number, number][] {
  const d = 0.0012;
  return [
    [lat + d, lng - d],
    [lat + d, lng + d],
    [lat - d, lng + d],
    [lat - d, lng - d],
  ];
}

const cropOptions = [
  'Wheat', 'Olives', 'Tomatoes', 'Oranges', 'Herbs', 'Grapes', 'Corn', 'Soybeans',
];

export const FieldFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { pathname } = useLocation();
  const isCreate = pathname.endsWith('/new');
  const isEdit = pathname.includes('/edit');
  const navigate = useNavigate();
  const { fields, addField, updateField } = useAppStore();
  const showToast = useToastStore((s) => s.showToast);

  const existing = isEdit && id ? fields.find((f) => f.id === id) : undefined;

  const [name, setName] = useState('');
  const [cropType, setCropType] = useState('Wheat');
  const [area, setArea] = useState('5');
  const [areaUnit, setAreaUnit] = useState<'hectares' | 'acres'>('hectares');
  const [healthScore, setHealthScore] = useState('85');
  const [soilMoisture, setSoilMoisture] = useState('60');
  const [status, setStatus] = useState<Field['status']>('healthy');
  const [notes, setNotes] = useState('');
  const [lat, setLat] = useState(String(FARM_CENTER[0]));
  const [lng, setLng] = useState(String(FARM_CENTER[1]));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const initialized = useRef(false);

  useEffect(() => {
    if (isEdit && id && !fields.some((f) => f.id === id)) {
      navigate('/fields', { replace: true });
      return;
    }
    if (existing && !initialized.current) {
      setName(existing.name);
      setCropType(existing.cropType);
      setArea(String(existing.area));
      setAreaUnit(existing.areaUnit);
      setHealthScore(String(existing.healthScore));
      setSoilMoisture(String(existing.soilMoisture));
      setStatus(existing.status);
      setNotes(existing.notes ?? '');
      setLat(String(existing.location.lat));
      setLng(String(existing.location.lng));
      initialized.current = true;
    }
  }, [existing, isEdit, id, fields, navigate]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Field name is required';
    const areaNum = parseFloat(area);
    if (Number.isNaN(areaNum) || areaNum <= 0) next.area = 'Enter a valid area';
    const health = parseInt(healthScore, 10);
    if (Number.isNaN(health) || health < 0 || health > 100) next.healthScore = '0–100';
    const moisture = parseFloat(soilMoisture);
    if (Number.isNaN(moisture) || moisture < 0 || moisture > 100) next.soilMoisture = '0–100';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    await new Promise((r) => setTimeout(r, 600));

    const latNum = parseFloat(lat) || FARM_CENTER[0];
    const lngNum = parseFloat(lng) || FARM_CENTER[1];
    const health = parseInt(healthScore, 10);
    const moisture = parseFloat(soilMoisture);

    if (isEdit && existing) {
      updateField(existing.id, {
        name: name.trim(),
        cropType,
        area: parseFloat(area),
        areaUnit,
        healthScore: health,
        soilMoisture: moisture,
        status,
        notes: notes.trim() || undefined,
        location: { lat: latNum, lng: lngNum },
        polygon: defaultPolygon(latNum, lngNum),
        lastUpdated: new Date().toISOString(),
      });
      showToast('Field updated successfully');
      navigate(`/fields/${existing.id}`);
    } else if (isCreate) {
      const newField: Field = {
        id: `f${Date.now()}`,
        name: name.trim(),
        cropType,
        area: parseFloat(area),
        areaUnit,
        healthScore: health,
        soilMoisture: moisture,
        status,
        notes: notes.trim() || undefined,
        location: { lat: latNum, lng: lngNum },
        polygon: defaultPolygon(latNum, lngNum),
        lastUpdated: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      };
      addField(newField);
      showToast('New field created');
      navigate(`/fields/${newField.id}`);
    }
    setSaving(false);
  };

  return (
    <PageShell narrow>
      <PageHeader
        title={isEdit ? 'Edit Field' : 'Add New Field'}
        subtitle={
          isEdit
            ? `Update details for ${existing?.name ?? 'field'}`
            : 'Register a new agricultural plot on your farm'
        }
        action={
          <Button variant="outline" icon={<ArrowLeft size={16} />} onClick={() => navigate('/fields')}>
            Back to Fields
          </Button>
        }
      />

      <motion.form variants={fadeUp} initial="hidden" animate="show" onSubmit={handleSubmit}>
        <Card className="field-form">
          <div className="field-form__section">
            <h3 className="field-form__section-title">Basic Information</h3>
            <div className="field-form__grid">
              <Input
                label="Field Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. North Wheat Field"
                error={errors.name}
                required
              />
              <Select
                label="Crop Type"
                value={cropType}
                onChange={(e) => setCropType(e.target.value)}
                options={cropOptions.map((c) => ({ value: c, label: c }))}
              />
              <Input
                label="Area"
                type="number"
                min="0.1"
                step="0.1"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                error={errors.area}
              />
              <Select
                label="Area Unit"
                value={areaUnit}
                onChange={(e) => setAreaUnit(e.target.value as 'hectares' | 'acres')}
                options={[
                  { value: 'hectares', label: 'Hectares' },
                  { value: 'acres', label: 'Acres' },
                ]}
              />
            </div>
          </div>

          <div className="field-form__section">
            <h3 className="field-form__section-title">Health & Status</h3>
            <div className="field-form__grid">
              <Input
                label="Health Score (%)"
                type="number"
                min="0"
                max="100"
                value={healthScore}
                onChange={(e) => setHealthScore(e.target.value)}
                error={errors.healthScore}
              />
              <Input
                label="Soil Moisture (%)"
                type="number"
                min="0"
                max="100"
                value={soilMoisture}
                onChange={(e) => setSoilMoisture(e.target.value)}
                error={errors.soilMoisture}
              />
              <Select
                label="Status"
                value={status}
                onChange={(e) => setStatus(e.target.value as Field['status'])}
                options={[
                  { value: 'healthy', label: 'Healthy' },
                  { value: 'warning', label: 'Warning' },
                  { value: 'critical', label: 'Critical' },
                ]}
              />
            </div>
          </div>

          <div className="field-form__section">
            <h3 className="field-form__section-title">
              <MapPin size={16} className="inline mr-1.5 -mt-0.5" />
              Location (center point)
            </h3>
            <div className="field-form__grid field-form__grid--2">
              <Input label="Latitude" value={lat} onChange={(e) => setLat(e.target.value)} />
              <Input label="Longitude" value={lng} onChange={(e) => setLng(e.target.value)} />
            </div>
            <p className="field-form__hint">Default: Meknès farm region. Adjust to place the field on the map.</p>
          </div>

          <div className="field-form__section">
            <label htmlFor="field-notes" className="text-sm font-medium text-[var(--text-secondary)]">
              Notes (optional)
            </label>
            <textarea
              id="field-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="field-form__textarea"
              placeholder="Soil conditions, irrigation notes, etc."
            />
          </div>

          <div className="field-form__actions">
            <Button type="button" variant="ghost" onClick={() => navigate('/fields')}>
              Cancel
            </Button>
            <Button type="submit" glow isLoading={saving} icon={<Save size={16} />}>
              {isEdit ? 'Save Changes' : 'Create Field'}
            </Button>
          </div>
        </Card>
      </motion.form>
    </PageShell>
  );
};
