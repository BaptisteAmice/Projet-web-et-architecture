import { Role } from "src/roles/role.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Association {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    name: string

    //les membres de l'association peuvent avoir des rôles
    @OneToMany(() => Role, role => role.association, { eager: true, onDelete: 'CASCADE'})
    roles: Role[];

    constructor(id: number,name: string) {
        this.id = id
        this.name = name
    }
}