// ========================================
// AGREON — Socket.IO realtime client
// ========================================
import { io, Socket } from 'socket.io-client';
import type { SensorLiveUpdate, IrrigationLiveUpdate } from '@/types';

export const RealtimeEvents = {
  SENSOR_UPDATE: 'sensor:update',
  IRRIGATION_STATUS: 'irrigation:status',
  AI_ALERT: 'ai:alert',
  NOTIFICATION: 'notification:new',
} as const;

type SensorHandler = (payload: SensorLiveUpdate) => void;
type IrrigationHandler = (payload: IrrigationLiveUpdate) => void;
type ConnectionHandler = (connected: boolean) => void;

let socket: Socket | null = null;
let currentFarmId: string | null = null;
const sensorHandlers = new Set<SensorHandler>();
const irrigationHandlers = new Set<IrrigationHandler>();
const connectionHandlers = new Set<ConnectionHandler>();

function getSocket(): Socket {
  if (!socket) {
    socket = io('/realtime', {
      path: '/socket.io',
      transports: ['websocket', 'polling'],
      autoConnect: false,
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1500,
    });

    socket.on('connect', () => {
      connectionHandlers.forEach((h) => h(true));
      if (currentFarmId) {
        socket?.emit('farm:subscribe', currentFarmId);
      }
    });

    socket.on('disconnect', () => {
      connectionHandlers.forEach((h) => h(false));
    });

    socket.on(RealtimeEvents.SENSOR_UPDATE, (payload: SensorLiveUpdate) => {
      sensorHandlers.forEach((h) => h(payload));
    });

    socket.on(RealtimeEvents.IRRIGATION_STATUS, (payload: IrrigationLiveUpdate) => {
      irrigationHandlers.forEach((h) => h(payload));
    });
  }
  return socket;
}

export function connectRealtime(farmId: string) {
  currentFarmId = farmId;
  const s = getSocket();
  if (s.connected) {
    s.emit('farm:subscribe', farmId);
  } else {
    s.connect();
  }
}

export function disconnectRealtime() {
  currentFarmId = null;
  if (socket?.connected) {
    socket.disconnect();
  }
}

export function subscribeSensorUpdates(handler: SensorHandler) {
  sensorHandlers.add(handler);
  return () => sensorHandlers.delete(handler);
}

export function subscribeIrrigationUpdates(handler: IrrigationHandler) {
  irrigationHandlers.add(handler);
  return () => irrigationHandlers.delete(handler);
}

export function subscribeConnection(handler: ConnectionHandler) {
  connectionHandlers.add(handler);
  handler(socket?.connected ?? false);
  return () => connectionHandlers.delete(handler);
}

export function isRealtimeConnected() {
  return socket?.connected ?? false;
}
