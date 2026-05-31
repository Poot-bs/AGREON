import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Plus } from 'lucide-react';
import type { Device } from '@/types';
import { DeviceCard } from '@/components/devices/DeviceCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { fadeUp, stagger } from '@/lib/animations';

interface DevicesGridProps {
  devices: Device[];
  onConnect: () => void;
}

export const DevicesGrid: React.FC<DevicesGridProps> = ({ devices, onConnect }) => {
  const robots = devices.filter((d) => d.type === 'robot');
  const drones = devices.filter((d) => d.type === 'drone');
  const sensors = devices.filter((d) => d.type === 'sensor');

  const renderGroup = (title: string, items: Device[]) => {
    if (items.length === 0) return null;
    return (
      <div className="devices-group">
        <h3 className="devices-group__title">{title}</h3>
        <div className="devices-grid">
          {items.map((device) => (
            <motion.div key={device.id} variants={fadeUp}>
              <DeviceCard device={device} />
            </motion.div>
          ))}
        </div>
      </div>
    );
  };

  if (devices.length === 0) {
    return (
      <section className="devices-section">
        <EmptyState
          icon={<Cpu size={32} />}
          title="No devices match filters"
          description="Adjust filters or connect a new device to your IoT fleet."
          action={
            <Button variant="outline" icon={<Plus size={16} />} onClick={onConnect}>
              Connect Device
            </Button>
          }
        />
      </section>
    );
  }

  const showGroups = robots.length > 0 && drones.length > 0 && sensors.length > 0;

  return (
    <section className="devices-section">
      <header className="devices-section__header">
        <div>
          <h2 className="devices-section__title">Device Fleet</h2>
          <p className="devices-section__desc">Monitor status, battery, telemetry, and current tasks</p>
        </div>
      </header>

      <motion.div variants={stagger} initial="hidden" animate="show">
        {showGroups ? (
          <>
            {renderGroup('Autonomous Robots', robots)}
            {renderGroup('Scout Drones', drones)}
            {renderGroup('IoT Sensors', sensors)}
          </>
        ) : (
          <div className="devices-grid">
            {devices.map((device) => (
              <motion.div key={device.id} variants={fadeUp}>
                <DeviceCard device={device} />
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
};
