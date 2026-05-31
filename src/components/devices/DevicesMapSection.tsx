import React, { useEffect, useRef, useState } from 'react';
import type { Device, Field } from '@/types';
import { FieldMap } from '@/components/maps/FieldMap';

interface DevicesMapSectionProps {
  fields: Field[];
  devices: Device[];
  sidebarOpen: boolean;
}

export const DevicesMapSection: React.FC<DevicesMapSectionProps> = ({ fields, devices, sidebarOpen }) => {
  const [mapVisible, setMapVisible] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const positioned = devices.filter((d) => d.location).length;

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setMapVisible(true);
      },
      { rootMargin: '80px', threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="devices-section">
      <header className="devices-section__header">
        <div>
          <h2 className="devices-section__title">Live Device Map</h2>
          <p className="devices-section__desc">Real-time positioning of robots, drones, and sensors across fields</p>
        </div>
        <span className="devices-section__badge">{positioned} positioned</span>
      </header>

      <div className="devices-map-frame" ref={frameRef}>
        {mapVisible ? (
          <FieldMap
            fields={fields}
            devices={devices}
            height="100%"
            interactive
            showDevices
            showLegend
            layoutKey={sidebarOpen ? 'expanded' : 'collapsed'}
          />
        ) : (
          <div className="devices-map-frame__loading">Loading map…</div>
        )}
      </div>
    </section>
  );
};
