import { Association } from "src/associations/association.entity";
import { User } from "src/users/user.entity";
import { Column, Entity, ManyToOne, PrimaryColumn } from "typeorm";


@Entity()
export class Role {
    @PrimaryColumn() // way to do a composite primary key since typeorm 0.3
    userId: number
    @ManyToOne(() => User, (user) => user.roles, {onDelete: 'CASCADE'})
    public user: User

    @PrimaryColumn() // way to do a composite primary key since typeorm 0.3
    associationId: number
    @ManyToOne(() => Association, (association) => association.roles, {onDelete: 'CASCADE'})
    public association: Association

    @Column()
    public role: string

    constructor(name: string = "member") {
        this.role = name
    }
}
