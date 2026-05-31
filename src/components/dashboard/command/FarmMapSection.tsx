import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter, Maximize2, MapPin } from 'lucide-react';
import { FieldMap } from '@/components/maps/FieldMap';
import { useAppStore } from '@/store/appStore';

type MapFilter = 'all' | 'healthy' | 'warning' | 'critical';

export const FarmMapSection: React.FC = () => {
  const { fields, devices, sidebarOpen } = useAppStore();
  const [filter, setFilter] = useState<MapFilter>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mapVisible, setMapVisible] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const filteredFields =
    filter === 'all' ? fields : fields.filter((f) => f.status === filter);

  const filters: { id: MapFilter; label: string }[] = [
    { id: 'all', label: 'All Zones' },
    { id: 'healthy', label: 'Healthy' },
    { id: 'warning', label: 'Warning' },
    { id: 'critical', label: 'Critical' },
  ];

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setMapVisible(true);
      },
      { rootMargin: '120px', threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="cmd-section cmd-map">
      <header className="cmd-section__header">
        <div>
          <h2 className="cmd-section__title">Interactive Farm Map</h2>
          <p className="cmd-section__desc">Geographic intelligence — fields, sensors, and irrigation zones</p>
        </div>
        <div className="cmd-map__actions">
          <div className="cmd-map__filters">
            <Filter size={14} />
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`cmd-map__filter ${filter === f.id ? 'cmd-map__filter--active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <Link to="/fields" className="cmd-btn-ghost">
            <Maximize2 size={16} /> Full map
          </Link>
        </div>
      </header>

      <div className="cmd-map__frame" ref={frameRef}>
        {filteredFields.length === 0 ? (
          <div className="map-root map-root--loading">
            No fields match this filter. Try &quot;All Zones&quot;.
          </div>
        ) : mapVisible ? (
          <FieldMap
            fields={filteredFields}
            devices={devices}
            showDevices
            showLegend
            fitBounds
            height="100%"
            selectedFieldId={selectedId}
            onFieldSelect={(f) => setSelectedId(f.id)}
            layoutKey={`${sidebarOpen}-${filter}-${filteredFields.length}`}
            className="cmd-map__canvas"
          />
        ) : (
          <div className="map-root map-root--loading">Loading map…</div>
        )}
        <div className="cmd-map__overlay-stats">
          <div className="cmd-map__stat">
            <MapPin size={14} />
            <span>{filteredFields.length} zones visible</span>
          </div>
          <div className="cmd-map__stat">
            <span className="cmd-live-dot" />
            <span>{devices.filter((d) => d.location).length} devices tracked</span>
          </div>
        </div>
      </div>
    </section>
  );
};
