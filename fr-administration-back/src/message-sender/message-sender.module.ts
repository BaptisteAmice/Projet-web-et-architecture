import { Module } from '@nestjs/common';
import { MessageSenderService } from './message-sender.service';
import { MessageSenderController } from './message-sender.controller';

@Module({
  providers: [MessageSenderService],
  controllers: [MessageSenderController],
  exports: [MessageSenderService],         
})
export class MessageSenderModule {}
