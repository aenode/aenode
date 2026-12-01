import { Public } from '@aenode/metadata';
import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Public()
@Controller()
export class AppController {
  constructor(public readonly config: ConfigService) {}

  @Get('info')
  info() {
    return {
      NAME: this.config.get('NAME'),
      PORT: this.config.get('PORT'),
      TITLE: this.config.get('TITLE'),
      DESCRIPTION: this.config.get('DESCRIPTION'),
    };
  }
}
