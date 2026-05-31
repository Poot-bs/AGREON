import { Injectable } from '@nestjs/common';
import { ApiResponse } from '../types';

@Injectable()
export class ResponseHelper {
  success<T>(data: T, message = 'OK'): ApiResponse<T> {
    return { success: true, data, message };
  }
}
