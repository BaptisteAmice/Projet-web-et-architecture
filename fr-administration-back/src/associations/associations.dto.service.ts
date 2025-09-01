import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Association } from './association.entity';
import { UsersService } from 'src/users/users.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Equal, Repository } from 'typeorm';
import { AssociationDTO } from './association.dto';
import { AssociationsService } from './associations.service';
import { Member } from './association.member';
import { RolesService } from 'src/roles/roles.service';

@Injectable()
export class AssociationsDTOService {
    constructor(private usersService: UsersService,
        private associationsService: AssociationsService,
        private rolesService: RolesService,
        @InjectRepository(Association) 
        private repository: Repository<Association>,) {}

    async convertAssociationToDTO(association: Association): Promise<AssociationDTO> {
        const members = [];
        if(association==null || association==undefined){
            return undefined;
        }
        if(association.roles != undefined) {
            for (const role of association.roles) {
                let user = await this.usersService.getById(role.userId);
                if (user === undefined || user === null) {
                    throw new HttpException('Could not find the user with id ' + role.userId, HttpStatus.NOT_FOUND);
                }
                members.push(new Member(user.id,user.lastname, user.firstname, user.age, role.role));
            }
        }
        return new AssociationDTO(association.id, association.name, members);
    }

    async getAll(): Promise<AssociationDTO[]> {
        //get all from associations service and convert them to DTO
        const associations = await this.associationsService.getAll();
        const associationsDTO = [];
        for (const association of associations) {
            associationsDTO.push(await this.convertAssociationToDTO(association));
        }
        return associationsDTO;
    }

    async getById(id : number): Promise<AssociationDTO> {
        const association = await this.associationsService.getById(id);
        return await this.convertAssociationToDTO(association);
    }

    async create(name : string, idUsers : number[]): Promise<AssociationDTO> {
        const association : Association = this.repository.create(
        {
            name: name
        });
        const associationSaved = await this.repository.save(association);

        //add the users
        if(idUsers !== undefined && idUsers !== null) {
            for (const idUser of idUsers) {
                const user = await this.usersService.getById(idUser);
                if (user === undefined || user === null) {
                    throw new HttpException('Could not find the user with id ' + idUser, HttpStatus.NOT_FOUND);
                }
                this.rolesService.create(idUser, associationSaved.id, 'member');
            }
        }
        return await this.convertAssociationToDTO(associationSaved);
    }

    async setById(id : number, name : string, idUsers : number[], roles : string[]): Promise<AssociationDTO> {
        const association : Association = await this.associationsService.getById(id);
        if (association === undefined || association === null) {
            throw new HttpException('Could not find the association with id ' + id, HttpStatus.NOT_FOUND);
        }
        if (association !== undefined) {
            if(name !== undefined) {
                association.name = name;
            }
        }
        const associationSaved = await this.repository.save(association);

        //add the users with their roles
        if(idUsers !== undefined && roles !== undefined && idUsers.length === roles.length) {
            for (let i = 0; i < idUsers.length; i++) {
                const user = await this.usersService.getById(idUsers[i]);
                if (user === undefined || user === null) {
                    throw new HttpException('Could not find the user with id ' + idUsers[i], HttpStatus.NOT_FOUND);
                }
                //create or update if already exists
                const role = await this.rolesService.getByIds(idUsers[i], associationSaved.id);
                if (role === undefined || role === null) {
                    this.rolesService.create(idUsers[i], associationSaved.id, roles[i]);
                } else {
                    this.rolesService.setById(idUsers[i], associationSaved.id, roles[i]);
                }
                
            }
        }
        return await this.convertAssociationToDTO(associationSaved); 
    }

    async deleteById(id : number): Promise<boolean> {
        return await this.associationsService.deleteById(id); 
    }

    /**
     * return all information about the members of the association
     * @param id 
     * @returns 
     */
    async getMembers(id : number): Promise<Member[]> {
        const AssociationDTO = await this.getById(id);
        return AssociationDTO.members;
    }

    /**
     * Get all associations where the user is a member
     * @param id 
     */
    async getMemberOfAssociations(id: number): Promise<AssociationDTO[]> {
        //get all associations
        const associations = await this.associationsService.getMemberOfAssociations(id);
        const associationsDTO: AssociationDTO[] = [];
        for (const association of associations) {
            associationsDTO.push(await this.convertAssociationToDTO(association));
        }
        return associationsDTO;
    }
     
}