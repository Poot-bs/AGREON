import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useAppStore } from '@/store/appStore';
import {
  connectRealtime,
  disconnectRealtime,
  subscribeConnection,
  subscribeSensorUpdates,
  subscribeIrrigationUpdates,
} from '@/services/realtime';

/**
 * Connects to the backend WebSocket when authenticated and a farm is loaded.
 * Pushes sensor:update events into the app store for live dashboard metrics.
 */
export function useRealtime() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const farms = useAppStore((s) => s.farms);
  const applySensorReading = useAppStore((s) => s.applySensorReading);
  const applyIrrigationUpdate = useAppStore((s) => s.applyIrrigationUpdate);
  const setRealtimeConnected = useAppStore((s) => s.setRealtimeConnected);

  const farmId = farms[0]?.id as string | undefined;

  useEffect(() => {
    if (!isAuthenticated || !farmId) {
      disconnectRealtime();
      setRealtimeConnected(false);
      return;
    }

    connectRealtime(farmId);

    const unsubSensor = subscribeSensorUpdates(applySensorReading);
    const unsubIrrigation = subscribeIrrigationUpdates(applyIrrigationUpdate);
    const unsubConn = subscribeConnection(setRealtimeConnected);

    return () => {
      unsubSensor();
      unsubIrrigation();
      unsubConn();
      disconnectRealtime();
      setRealtimeConnected(false);
    };
  }, [isAuthenticated, farmId, applySensorReading, applyIrrigationUpdate, setRealtimeConnected]);
}
