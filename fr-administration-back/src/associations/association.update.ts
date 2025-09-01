import { ApiProperty } from "@nestjs/swagger";

export class AssociationUpdate {
    @ApiProperty({
        description: "The name of the association",
        example: "Association Changed",
        type: String,
    })
    public name: string;


    @ApiProperty({
        description: 'The list of users of the association',
        example: [1],
        type: [Number],
    })
    idUsers: number[];

    @ApiProperty({
        description: 'The roles of the users of the association',
        example: ["Updated member"],
        type: [String],
    })
    roles: string[];
    

}