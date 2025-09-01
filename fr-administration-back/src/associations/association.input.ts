import { ApiProperty } from "@nestjs/swagger";
import { User } from "src/users/user.entity";

export class AssociationInput {
    @ApiProperty({
        description: 'The name of the association',
        example: "Association 1",
        type: String,
    })
    name: string

    @ApiProperty({
        description: 'The list of users of the association',
        example: [],
        type: [Number],
    })
    idUsers: number[];
    

}