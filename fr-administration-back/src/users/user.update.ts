import { ApiProperty } from "@nestjs/swagger"

export class UserUpdate {

    @ApiProperty({
        description: 'The new lastname of the user',
        example: "Smith Jr.",
        type: String,
    })
    public lastname: string;

    @ApiProperty({
        description: 'The new firstname of the user',
        example: "John",
        type: String,
    })
    public firstname: string;

    @ApiProperty({
        description: 'The new age of the user',
        example: 18,
        type: Number,
    })
    public age: number;

    @ApiProperty({
        description: 'The new password of the user',
        example: "",
        type: String,
    })
    public password: string;

    @ApiProperty({
        description: 'The new email of the user',
        example: undefined,   
        type: String,
    })
    public email: string; 
}
