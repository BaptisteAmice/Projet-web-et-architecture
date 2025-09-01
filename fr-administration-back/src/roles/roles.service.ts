import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UsersService } from 'src/users/users.service';
import { Role } from './role.entity';
import { Equal, Repository } from 'typeorm';
import { AssociationsService } from 'src/associations/associations.service';
import { User } from 'src/users/user.entity';

@Injectable()
export class RolesService {
    constructor(private usersService: UsersService,
        private associationsService: AssociationsService,
        @InjectRepository(Role) 
        private repository: Repository<Role>) {}

    async getAll(): Promise<Role[]> {
        return await this.repository.find();
    }



    async getByIds(idUser : number, idAssociation : number): Promise<Role> {
        const role = await this.repository.findOne({where: {userId: Equal(idUser), associationId: Equal(idAssociation)}});
        if (role === undefined || role === null) {
            throw new HttpException('Could not find the role with idUser ' + idUser + ' and idAssociation ' + idAssociation, HttpStatus.NOT_FOUND);
        }
        return role;  
    }

    async create(idUser : number, idAssociation : number, role : string): Promise<Role> {
        //if role already exist throw error
        const existingRole = await this.repository.findOne({where: {user: Equal(idUser), association: Equal(idAssociation)}});
        if(existingRole !== null) {
            throw new HttpException('The role with idUser ' + idUser + ' and idAssociation ' + idAssociation + ' already exist', HttpStatus.CONFLICT);
        }
        
        //test if user and association exist
        const user = await this.usersService.getById(idUser);
        if (user === undefined || user === null) {
            throw new HttpException('Could not find the user with id ' + idUser, HttpStatus.NOT_FOUND);
        }
        const association = await this.associationsService.getById(idAssociation);
        if (association === undefined || association === null) {
            throw new HttpException('Could not find the association with id ' + idAssociation, HttpStatus.NOT_FOUND);
        }

        const roleEntity : Role = this.repository.create(
            {
                user: user,
                association: association,
                role: role
            });
        
        let newRole = await this.repository.save(roleEntity);
        return newRole;
    }

    
    async setById(idUser : number, idAssociation : number, name : string): Promise<Role> {
        const role : Role = await this.getByIds(idUser, idAssociation);
        if (role === undefined || role === null) {
            throw new HttpException('Could not find the role with idUser ' + idUser + ' and idAssociation ' + idAssociation, HttpStatus.NOT_FOUND);
        }

        if(name !== undefined) {
            role.role = name;
        }

        return await this.repository.save(role);
    }
    
    async deleteById(idUser : number, idAssociation : number): Promise<boolean> {
        try 
        {
            const role : Role = await this.getByIds(idUser, idAssociation);
            await this.repository.remove(role);
            return true;
        } catch (error) {
            return false;
        }  
    }

    async getRolesInAssociations(id: number): Promise<Role[]> {
        const roles = await this.repository.find({where: {userId: Equal(id)}});
        return roles;
    }


    /**
     * Return all users with the role
     * @param role 
     */
    async getByRoleName(role: string): Promise<User[]> {
        const roles = await this.repository.find({where: {role: Equal(role)}});
        const users = this.usersService.getAll();

        const usersWithRole = [];
        for (let i = 0; i < roles.length; i++) {
            usersWithRole.push(await this.usersService.getById(roles[i].userId));
        }

        return usersWithRole;
    }


}
