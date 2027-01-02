import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class CronService {
  protected readonly logger = new Logger(CronService.name);

  @Cron(CronExpression.EVERY_SECOND)
  everySecond() {
    this.logger.log('Every second');
  }

  @Cron(CronExpression.EVERY_MINUTE)
  everyMinute() {
    this.logger.log('Every second');
  }
  @Cron(CronExpression.EVERY_5_SECONDS)
  every5Seconds() {
    this.logger.log('Every 5 seconds');
  }
}
