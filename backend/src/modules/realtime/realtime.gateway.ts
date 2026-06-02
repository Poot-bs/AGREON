import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import type { IrrigationStatusPayload, SensorUpdatePayload } from './realtime.types';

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
    if (!farmId || typeof farmId !== 'string') {
      return { event: 'farm:error', data: { message: 'farmId required' } };
    }
    client.join(`farm:${farmId}`);
    this.logger.debug(`Client ${client.id} subscribed to farm:${farmId}`);
    return { event: 'farm:subscribed', data: { farmId } };
  }

  @SubscribeMessage('field:subscribe')
  handleFieldSubscribe(client: Socket, fieldId: string) {
    if (!fieldId || typeof fieldId !== 'string') {
      return { event: 'field:error', data: { message: 'fieldId required' } };
    }
    client.join(`field:${fieldId}`);
    return { event: 'field:subscribed', data: { fieldId } };
  }

  emitSensorUpdate(farmId: string, payload: SensorUpdatePayload) {
    this.server.to(`farm:${farmId}`).emit(RealtimeEvent.SENSOR_UPDATE, payload);
    this.server.to(`field:${payload.fieldId}`).emit(RealtimeEvent.SENSOR_UPDATE, payload);
  }

  emitIrrigationStatus(farmId: string, payload: IrrigationStatusPayload) {
    this.server.to(`farm:${farmId}`).emit(RealtimeEvent.IRRIGATION_STATUS, payload);
    this.server.to(`field:${payload.fieldId}`).emit(RealtimeEvent.IRRIGATION_STATUS, payload);
  }

  emitAIAlert(farmId: string, payload: unknown) {
    this.server.to(`farm:${farmId}`).emit(RealtimeEvent.AI_ALERT, payload);
  }

  emitNotification(userId: string, payload: unknown) {
    this.server.to(`user:${userId}`).emit(RealtimeEvent.NOTIFICATION, payload);
  }
}
