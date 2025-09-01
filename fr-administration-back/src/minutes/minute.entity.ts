import { Association } from "src/associations/association.entity";
import { User } from "src/users/user.entity";
import { Column, Entity, JoinTable, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Minute {
    // a minute is independant from its content
    @PrimaryGeneratedColumn()
    public id: number

    @Column()
    public date: string

    @Column()
    public content: string

    @ManyToOne(() => Association, { eager: true, onDelete: 'CASCADE'})
    public association: Association

    @ManyToMany(() => User, { eager: true, onDelete: 'CASCADE'}) //composition -> cycle de vie lié
    @JoinTable()
    public voters: User[]


    constructor(id: number, date: string, content: string, association: Association, voters: User[]) {
        this.id = id
        this.date = date
        this.content = content
        this.association = association
        this.voters = voters
    }

}
