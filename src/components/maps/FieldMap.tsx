import React, { useEffect, useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Polygon, Marker, Popup, Tooltip, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { Field, Device } from '@/types';
import {
  FARM_CENTER,
  getFieldStatusColor,
  getCombinedBounds,
  formatArea,
} from '@/lib/mapUtils';
import { MapLegend } from './MapLegend';

function MapResizer({ invalidateKey }: { invalidateKey?: string | number | boolean }) {
  const map = useMap();

  useEffect(() => {
    const container = map.getContainer();
    const target = container.closest('.map-root') ?? container.parentElement ?? container;

    const resize = () => {
      window.requestAnimationFrame(() => {
        map.invalidateSize({ animate: false });
      });
    };

    const observer = new ResizeObserver(resize);
    observer.observe(target);
    resize();

    const timers = [100, 350, 700].map((ms) => window.setTimeout(resize, ms));

    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [map]);

  useEffect(() => {
    const timers = [0, 320, 800].map((ms) =>
      window.setTimeout(() => map.invalidateSize({ animate: false }), ms)
    );
    return () => timers.forEach(clearTimeout);
  }, [map, invalidateKey]);

  return null;
}

function FitBounds({
  fields,
  devices,
  padding = 32,
}: {
  fields: Field[];
  devices?: Device[];
  padding?: number;
}) {
  const map = useMap();

  useEffect(() => {
    const bounds = getCombinedBounds(fields, devices);
    if (bounds) {
      map.fitBounds(bounds, { padding: [padding, padding], maxZoom: 16, animate: false });
    } else {
      map.setView(FARM_CENTER, 14);
    }
  }, [map, fields, devices, padding]);

  return null;
}

function FlyToField({ field }: { field?: Field | null }) {
  const map = useMap();

  useEffect(() => {
    if (!field) return;
    map.flyTo([field.location.lat, field.location.lng], 16, { duration: 0.75 });
  }, [field, map]);

  return null;
}

const createFieldIcon = (status: Field['status'], selected: boolean) => {
  const color = getFieldStatusColor(status);
  const size = selected ? 14 : 12;
  return L.divIcon({
    html: `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${color};border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.35)"></div>`,
    className: 'map-marker-icon',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
};

const createDeviceIcon = (type: Device['type']) => {
  const colors: Record<Device['type'], string> = {
    robot: '#3b82f6',
    drone: '#8b5cf6',
    sensor: '#3F9C6B',
  };
  const color = colors[type];
  return L.divIcon({
    html: `<div style="width:10px;height:10px;border-radius:2px;background:${color};border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,0.3);transform:rotate(45deg)"></div>`,
    className: 'map-marker-icon',
    iconSize: [10, 10],
    iconAnchor: [5, 5],
  });
};

interface FieldMapProps {
  fields: Field[];
  devices?: Device[];
  center?: [number, number];
  zoom?: number;
  height?: string;
  className?: string;
  interactive?: boolean;
  showLegend?: boolean;
  showDevices?: boolean;
  fitBounds?: boolean;
  selectedFieldId?: string | null;
  onFieldSelect?: (field: Field) => void;
  layoutKey?: string | number | boolean;
  flyToSelected?: boolean;
}

export const FieldMap: React.FC<FieldMapProps> = ({
  fields,
  devices = [],
  center = FARM_CENTER,
  zoom = 15,
  height = '400px',
  className = '',
  interactive = true,
  showLegend = true,
  showDevices = false,
  fitBounds = true,
  selectedFieldId = null,
  onFieldSelect,
  layoutKey,
  flyToSelected = false,
}) => {
  const mapId = useId();
  const [mounted, setMounted] = useState(false);
  const selectedField = fields.find((f) => f.id === selectedFieldId) ?? null;
  const visibleDevices = showDevices ? devices.filter((d) => d.location) : [];

  useEffect(() => {
    setMounted(true);
  }, []);

  const rootStyle: React.CSSProperties =
    height === '100%'
      ? { height: '100%', minHeight: 280 }
      : { height, minHeight: height };

  if (!mounted) {
    return (
      <div className={`map-root map-root--loading ${className}`} style={rootStyle}>
        Loading map…
      </div>
    );
  }

  return (
    <div className={`map-root ${className}`} style={rootStyle}>
      <MapContainer
        key={`${mapId}-${layoutKey ?? 'default'}`}
        center={center}
        zoom={zoom}
        scrollWheelZoom={interactive}
        dragging={interactive}
        doubleClickZoom={interactive}
        zoomControl={interactive}
        className="map-container-inner"
        style={{ height: '100%', width: '100%' }}
      >
        <MapResizer invalidateKey={layoutKey} />
        {fitBounds && <FitBounds fields={fields} devices={visibleDevices} padding={28} />}
        {flyToSelected && <FlyToField field={selectedField} />}

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {fields.map((field) => {
          const color = getFieldStatusColor(field.status);
          const isSelected = field.id === selectedFieldId;

          return (
            <React.Fragment key={field.id}>
              <Polygon
                positions={field.polygon}
                pathOptions={{
                  color,
                  fillColor: color,
                  fillOpacity: isSelected ? 0.4 : 0.22,
                  weight: isSelected ? 3 : 2,
                }}
                eventHandlers={
                  interactive && onFieldSelect
                    ? { click: () => onFieldSelect(field) }
                    : undefined
                }
              >
                {interactive && (
                  <Tooltip sticky className="map-tooltip">
                    <strong>{field.name}</strong>
                    <span>
                      {field.cropType} · {field.healthScore}% health
                    </span>
                  </Tooltip>
                )}
              </Polygon>

              <Marker
                position={[field.location.lat, field.location.lng]}
                icon={createFieldIcon(field.status, isSelected)}
                eventHandlers={
                  interactive && onFieldSelect
                    ? { click: () => onFieldSelect(field) }
                    : undefined
                }
              >
                {interactive && (
                  <Popup className="map-popup">
                    <div className="map-popup__content">
                      <h4 className="map-popup__title">{field.name}</h4>
                      <p className="map-popup__meta">
                        {field.cropType} · {formatArea(field)}
                      </p>
                      <div className="map-popup__stats">
                        <div>
                          <span className="map-popup__stat-label">Health</span>
                          <span
                            className="map-popup__stat-value"
                            style={{ color: getFieldStatusColor(field.status) }}
                          >
                            {field.healthScore}%
                          </span>
                        </div>
                        <div>
                          <span className="map-popup__stat-label">Moisture</span>
                          <span className="map-popup__stat-value map-popup__stat-value--blue">
                            {field.soilMoisture}%
                          </span>
                        </div>
                      </div>
                      <Link to={`/fields/${field.id}`} className="map-popup__link">
                        View field details →
                      </Link>
                    </div>
                  </Popup>
                )}
              </Marker>
            </React.Fragment>
          );
        })}

        {visibleDevices.map((device) => (
          <Marker
            key={device.id}
            position={[device.location!.lat, device.location!.lng]}
            icon={createDeviceIcon(device.type)}
          >
            {interactive && (
              <Popup className="map-popup">
                <div className="map-popup__content">
                  <h4 className="map-popup__title">{device.name}</h4>
                  <p className="map-popup__meta capitalize">{device.type} · {device.status}</p>
                  {device.task && <p className="map-popup__note">{device.task}</p>}
                  <p className="map-popup__meta">Battery: {device.battery}%</p>
                </div>
              </Popup>
            )}
          </Marker>
        ))}
      </MapContainer>

      {showLegend && (
        <MapLegend showDevices={showDevices && visibleDevices.length > 0} />
      )}
    </div>
  );
};
