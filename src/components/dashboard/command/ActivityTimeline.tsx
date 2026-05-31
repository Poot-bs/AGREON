import React from 'react';
import {
  Brain,
  Cpu,
  Droplets,
  MapPin,
  AlertTriangle,
} from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import type { ActivityItem } from '@/types';

const typeConfig: Record<ActivityItem['type'], { icon: React.ReactNode; color: string }> = {
  scan: { icon: <Brain size={16} />, color: 'cmd-timeline__dot--ai' },
  irrigation: { icon: <Droplets size={16} />, color: 'cmd-timeline__dot--water' },
  alert: { icon: <AlertTriangle size={16} />, color: 'cmd-timeline__dot--alert' },
  field: { icon: <MapPin size={16} />, color: 'cmd-timeline__dot--field' },
  device: { icon: <Cpu size={16} />, color: 'cmd-timeline__dot--device' },
};

function formatTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return new Date(iso).toLocaleDateString();
}

export const ActivityTimeline: React.FC = () => {
  const { activities } = useAppStore();

  return (
    <section className="cmd-section cmd-timeline-section">
      <header className="cmd-section__header">
        <div>
          <h2 className="cmd-section__title">Activity Timeline</h2>
          <p className="cmd-section__desc">Live feed — sensors, AI, weather, and operations</p>
        </div>
        <span className="cmd-section__live">
          <span className="cmd-live-dot" /> Live
        </span>
      </header>

      <ol className="cmd-timeline">
        {activities.map((item, i) => {
          const cfg = typeConfig[item.type] ?? typeConfig.field;
          return (
            <li key={item.id} className="cmd-timeline__item" style={{ animationDelay: `${i * 60}ms` }}>
              <div className={`cmd-timeline__dot ${cfg.color}`}>{cfg.icon}</div>
              <div className="cmd-timeline__content">
                <div className="cmd-timeline__head">
                  <span className="cmd-timeline__title">{item.title}</span>
                  <time className="cmd-timeline__time">{formatTime(item.timestamp)}</time>
                </div>
                <p className="cmd-timeline__desc">{item.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
};
