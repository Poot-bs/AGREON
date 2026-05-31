import React, { useMemo, useState } from 'react';
import { Wifi } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Input, Select } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { PageShell } from '@/components/ui/PageShell';
import { useAppStore } from '@/store/appStore';
import { useToastStore } from '@/store/toastStore';
import { DevicesHero } from '@/components/devices/DevicesHero';
import { DevicesMetrics } from '@/components/devices/DevicesMetrics';
import { DevicesToolbar, type DeviceTypeFilter, type DeviceStatusFilter } from '@/components/devices/DevicesToolbar';
import { DevicesMapSection } from '@/components/devices/DevicesMapSection';
import { DevicesGrid } from '@/components/devices/DevicesGrid';
import { DevicesActivity } from '@/components/devices/DevicesActivity';
import { DevicesInsights } from '@/components/devices/DevicesInsights';

export const DevicesPage: React.FC = () => {
  const { devices, fields, sidebarOpen } = useAppStore();
  const showToast = useToastStore((s) => s.showToast);
  const [typeFilter, setTypeFilter] = useState<DeviceTypeFilter>('all');
  const [statusFilter, setStatusFilter] = useState<DeviceStatusFilter>('all');
  const [connectOpen, setConnectOpen] = useState(false);
  const [deviceName, setDeviceName] = useState('');
  const [deviceType, setDeviceType] = useState<'robot' | 'drone' | 'sensor'>('sensor');

  const filteredDevices = useMemo(
    () =>
      devices.filter((d) => {
        const typeMatch = typeFilter === 'all' || d.type === typeFilter;
        const statusMatch =
          statusFilter === 'all' ||
          (statusFilter === 'online' && (d.status === 'online' || d.status === 'active')) ||
          (statusFilter === 'offline' && d.status === 'offline') ||
          (statusFilter === 'maintenance' && d.status === 'maintenance');
        return typeMatch && statusMatch;
      }),
    [devices, typeFilter, statusFilter]
  );

  const handleConnect = () => {
    if (!deviceName.trim()) return;
    showToast(`${deviceName} pairing initiated — follow on-device prompts`, 'info');
    setConnectOpen(false);
    setDeviceName('');
  };

  return (
    <PageShell className="devices-page">
      <DevicesHero devices={devices} />

      <DevicesToolbar
        typeFilter={typeFilter}
        statusFilter={statusFilter}
        resultCount={filteredDevices.length}
        onTypeChange={setTypeFilter}
        onStatusChange={setStatusFilter}
        onConnect={() => setConnectOpen(true)}
      />

      <DevicesMetrics devices={devices} />
      <DevicesMapSection fields={fields} devices={devices} sidebarOpen={sidebarOpen} />

      <div className="devices-bottom-grid">
        <DevicesGrid devices={filteredDevices} onConnect={() => setConnectOpen(true)} />
        <DevicesActivity />
      </div>

      <DevicesInsights />

      <Modal
        isOpen={connectOpen}
        onClose={() => setConnectOpen(false)}
        title="Connect New Device"
        size="md"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setConnectOpen(false)}>Cancel</Button>
            <Button variant="primary" glow onClick={handleConnect} disabled={!deviceName.trim()}>
              Start Pairing
            </Button>
          </div>
        }
      >
        <div className="space-y-5">
          <Input
            label="Device Name"
            value={deviceName}
            onChange={(e) => setDeviceName(e.target.value)}
            placeholder="e.g. Soil Sensor S3"
          />
          <Select
            label="Device Type"
            value={deviceType}
            onChange={(e) => setDeviceType(e.target.value as typeof deviceType)}
            options={[
              { value: 'sensor', label: 'IoT Sensor' },
              { value: 'robot', label: 'Field Robot' },
              { value: 'drone', label: 'Scout Drone' },
            ]}
          />
          <div className="devices-connect-hint">
            <Wifi size={18} />
            <p>
              Make sure the device is powered on and within range of your farm&apos;s LoRaWAN or WiFi network before pairing.
            </p>
          </div>
        </div>
      </Modal>
    </PageShell>
  );
};
