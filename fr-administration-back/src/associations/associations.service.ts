import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Association } from './association.entity';
import { User } from 'src/users/user.entity';
import { UsersService } from 'src/users/users.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Equal, Repository } from 'typeorm'

@Injectable()
export class AssociationsService {
    constructor(private usersService: UsersService,
        @InjectRepository(Association) 
        private repository: Repository<Association>) {}

    async getAll(): Promise<Association[]> {
        return await this.repository.find();
    }

    async getById(id : number): Promise<Association> {
        const association = await this.repository.findOne({where: {id: Equal(id)}});
        if (association === undefined || association === null) {
            throw new HttpException('Could not find the association with id ' + id, HttpStatus.NOT_FOUND);
        }
        return association;
    }

    async create(name : string): Promise<Association> {
        const association : Association = this.repository.create(
            {
                name: name
            });
        return await this.repository.save(association);
    }

    async setById(id : number, name : string): Promise<Association> {
        const association : Association = await this.getById(id);
        if (association === undefined || association === null) {
            throw new HttpException('Could not find the association with id ' + id, HttpStatus.NOT_FOUND);
        }
        if (association !== undefined) {
            if(name !== undefined) {
                association.name = name;
            }
        }

        return await this.repository.save(association);
    }

    async deleteById(id : number): Promise<boolean> {
        const association : Association = await this.getById(id);
        if (association !== undefined && association !== null) {
            await this.repository.remove(association);
            return true;
        }
        return false;
    }

    /**
     * return all information about the members of the association
     * @param id 
     * @returns 
     */
    async getMembers(id : number): Promise<User[]> {
        const association : Association = await this.getById(id);
        if (association === undefined || association === null) {
            throw new HttpException('Could not find the association with id ' + id, HttpStatus.NOT_FOUND);
        }

        const users = [];
        for (const role of association.roles) {
            let user = await this.usersService.getById(role.userId);
            if (user === undefined || user === null) {
                throw new HttpException('Could not find the user with id ' + role.userId, HttpStatus.NOT_FOUND);
            }
            users.push(user);
        }
        return users;
    }

    /**
     * Get all associations where the user is a member
     * @param id 
     */
    async getMemberOfAssociations(id: number): Promise<Association[] | PromiseLike<Association[]>> {
        //get all associations
        const associations = await this.repository.find();

        //filter the associations where the user is a member
        return associations.filter(association => association.roles.some(role => role.userId == id));
    }
     
}