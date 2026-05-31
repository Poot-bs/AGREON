import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronRight, ExternalLink } from 'lucide-react';
import type { Field } from '@/types';
import { Card } from '@/components/ui/Card';

interface FieldStatusCardProps {
  field: Field;
}

export const FieldStatusCard: React.FC<FieldStatusCardProps> = ({ field }) => {
  const healthLabel =
    field.healthScore >= 80 ? 'Good' : field.healthScore >= 60 ? 'Fair' : 'Poor';

  const planted = new Date(field.createdAt).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <Card className="flex flex-col h-full !p-0 overflow-hidden">
      <div className="p-5 flex justify-between items-center border-b border-slate-100 dark:border-slate-800">
        <h3 className="text-base font-bold font-display text-slate-900 dark:text-white">Featured Field</h3>
        <button type="button" className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold transition-colors hover:bg-emerald-500/20">
          {field.name} <ChevronDown size={14} />
        </button>
      </div>
      <div className="relative aspect-[16/10] sm:aspect-video w-full overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747aa?auto=format&fit=crop&q=80&w=800"
          alt={field.name}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent flex flex-col justify-end p-5">
          <span className="text-white text-lg font-bold drop-shadow-md">{field.cropType} Field</span>
          <Link to={`/fields/${field.id}`} className="inline-flex items-center gap-1.5 text-emerald-400 text-sm font-semibold mt-1 hover:text-emerald-300 transition-colors w-fit">
            More Details <ChevronRight size={14} />
          </Link>
        </div>
      </div>
      <div className="flex flex-col p-5 gap-4">
        <div className="flex justify-between items-center">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Crop Health</span>
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${field.healthScore >= 80 ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'}`}>{healthLabel}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Planting Date</span>
          <span className="text-sm font-bold text-slate-900 dark:text-white">{planted}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Est. Harvest</span>
          <span className="text-sm font-bold text-slate-900 dark:text-white">6 Months</span>
        </div>
      </div>
    </Card>
  );
};
