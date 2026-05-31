import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { Server, Socket } from 'socket.io';

export enum RealtimeEvent {
  SENSOR_UPDATE = 'sensor:update',
  IRRIGATION_STATUS = 'irrigation:status',
  AI_ALERT = 'ai:alert',
  NOTIFICATION = 'notification:new',
}

@WebSocketGateway({
  cors: { origin: process.env.CORS_ORIGIN ?? 'http://localhost:5173' },
  namespace: '/realtime',
})
export class RealtimeGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  private readonly logger = new Logger(RealtimeGateway.name);

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('farm:subscribe')
  handleFarmSubscribe(client: Socket, farmId: string) {
    client.join(`farm:${farmId}`);
    return { event: 'farm:subscribed', data: { farmId } };
  }

  emitSensorUpdate(farmId: string, payload: unknown) {
    this.server.to(`farm:${farmId}`).emit(RealtimeEvent.SENSOR_UPDATE, payload);
  }

  emitIrrigationStatus(farmId: string, payload: unknown) {
    this.server.to(`farm:${farmId}`).emit(RealtimeEvent.IRRIGATION_STATUS, payload);
  }

  emitAIAlert(farmId: string, payload: unknown) {
    this.server.to(`farm:${farmId}`).emit(RealtimeEvent.AI_ALERT, payload);
  }

  emitNotification(userId: string, payload: unknown) {
    this.server.to(`user:${userId}`).emit(RealtimeEvent.NOTIFICATION, payload);
  }
}
