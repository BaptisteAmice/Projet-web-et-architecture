import { ApiProperty } from "@nestjs/swagger";

export class MessageSenderInput {
    @ApiProperty({
        description: 'The content of the message',
        example: "Hello world",
        type: String,
    })
    public content: string;
}