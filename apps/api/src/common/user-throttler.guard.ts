import { Injectable, ExecutionContext } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';

@Injectable()
export class UserThrottlerGuard extends ThrottlerGuard {
  protected async getTracker(req: Record<string, any>): Promise<string> {
    if (req.user?.id) {
        return req.user.id; 
    }
    if (req.ip) {
        return req.ip;
    }
    
    return req.headers['x-forwarded-for'] || 'unknown'; 
  }
}