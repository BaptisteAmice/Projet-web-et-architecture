import { Role } from "src/roles/role.entity";
import { Check, Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
@Check(`"firstName" <> '' AND "lastName" <> ''`)
export class User {
    @PrimaryGeneratedColumn()
    id: number;
    @Column()
    lastname: string;
    @Column()
    firstname: string;
    @Column()
    age: number;
    @Column()
    password: string;
    @Column({nullable: true})
    email: string;

    //les membres d'associations peuvent avoir des rôles
    @OneToMany(() => Role, role => role.user, { onDelete: 'CASCADE'})
    roles: Role[];
    

    constructor(id: number, lastname: string, firstname: string, age: number, password: string, email: string) {
        this.id = id;
        this.lastname = lastname;
        this.firstname = firstname;
        this.age = age;
        this.password = password;
        this.email = email;
    }
}
