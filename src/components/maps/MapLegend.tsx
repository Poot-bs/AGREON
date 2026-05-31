import React from 'react';

interface MapLegendProps {
  showDevices?: boolean;
  className?: string;
}

export const MapLegend: React.FC<MapLegendProps> = ({ showDevices = false, className = '' }) => (
  <div className={`map-legend ${className}`} aria-label="Map legend">
    <p className="map-legend__title">Legend</p>
    <ul className="map-legend__list">
      <li>
        <span className="map-legend__swatch map-legend__swatch--healthy" />
        Healthy
      </li>
      <li>
        <span className="map-legend__swatch map-legend__swatch--warning" />
        Warning
      </li>
      <li>
        <span className="map-legend__swatch map-legend__swatch--critical" />
        Critical
      </li>
      {showDevices && (
        <>
          <li>
            <span className="map-legend__swatch map-legend__swatch--robot" />
            Robot
          </li>
          <li>
            <span className="map-legend__swatch map-legend__swatch--drone" />
            Drone
          </li>
          <li>
            <span className="map-legend__swatch map-legend__swatch--sensor" />
            Sensor
          </li>
        </>
      )}
    </ul>
  </div>
);
