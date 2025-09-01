import { HttpException, Injectable } from '@nestjs/common';
import amqp, { Channel, ChannelWrapper } from 'amqp-connection-manager';

@Injectable()
export class MessageSenderService {

    private channelWrapper: ChannelWrapper;
    constructor() {
        const connection = amqp.connect(['amqp://'+process.env.RABBITMQ_USER+':'+process.env.RABBITMQ_PASS+'@'+process.env.RABBITMQ_HOST+':'+process.env.RABBITMQ_PORT]);
        this.channelWrapper = connection.createChannel({
          setup: (channel: Channel) => {
            return channel.assertQueue(process.env.RABBITMQ_QUEUE, { durable: true });
          },
        });
      }
    

    async sendMessage(message: string): Promise<string> {
        try {
            await this.channelWrapper.sendToQueue(
                process.env.RABBITMQ_QUEUE,
              Buffer.from(JSON.stringify(message))
            );
          } catch (error) {
            throw new HttpException(
                {
                    status: 500,
                    error: error,
                },
                500,
                );
          }
          return message;
    }
}
