import { Body, Controller, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { MessageSenderService } from './message-sender.service';
import { MessageSenderInput } from './message-sender.input';

@ApiTags('message-sender')
@Controller('message-sender')
export class MessageSenderController {

    constructor(private messageSenderService: MessageSenderService) {}


    @Post('mail')
    async sendMail(@Body() input: MessageSenderInput): Promise<string> {
        return this.messageSenderService.sendMessage(input.content);
    }


}
