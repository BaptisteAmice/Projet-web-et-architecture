import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Equal, Repository } from 'typeorm';
import { Minute } from './minute.entity';
import { UsersService } from 'src/users/users.service';
import { AssociationsService } from 'src/associations/associations.service';
import { Association } from 'src/associations/association.entity';

@Injectable()
export class MinutesService {
    constructor(private usersService: UsersService,
        private associationsService: AssociationsService,
        @InjectRepository(Minute) private repository: Repository<Minute>) {}

    async getAll(): Promise<Minute[]> {
        return await this.repository.find();
    }

    async getById(id: number): Promise<Minute> {
        const minute : Minute = await this.repository.findOne({where: {id: Equal(id)}});
        if (minute === undefined) {
            throw new HttpException('Could not find the minute with id ' + id, HttpStatus.NOT_FOUND);
        }
        return minute;
    }

    async create(date: string, content: string, idAssociation: number, idVoters: number[]): Promise<Minute> {
       const association = await this.associationsService.getById(idAssociation);
        const voters = [];
        for (const idVoter of idVoters) {
            const voter = await this.usersService.getById(idVoter);
            if (voter === undefined || voter === null) {
                throw new HttpException('Could not find the user with id ' + idVoter, HttpStatus.NOT_FOUND);
            }
            voters.push(voter);
        }
        const minute = this.repository.create(
            {
                date: date,
                content: content,
                association: association,
                voters: voters
            });
        
        return await this.repository.save(minute);
    }

    async setById(id: number, date: string, content: string, idAssociation: number, idVoters: number[]): Promise<Minute> {
        const minute = await this.getById(id);
        if (minute === undefined || minute === null) {
            throw new HttpException('Could not find the minute with id ' + id, HttpStatus.NOT_FOUND);
        }

        if(date !== undefined) {
            minute.date = date;
        }

        if(content !== undefined) {
            minute.content = content;
        }

        if(idAssociation !== undefined) {
            const association = await this.associationsService.getById(idAssociation);
            minute.association = association;
        }

        if(idVoters !== undefined) {
            const voters = [];
            for (const idVoter of idVoters) {
                const voter = await this.usersService.getById(idVoter);
                if (voter === undefined || voter === null) {
                    throw new HttpException('Could not find the user with id ' + idVoter, HttpStatus.NOT_FOUND);
                }
                voters.push(voter);
            }
            minute.voters = voters;
        } 
        return await this.repository.save(minute);
    }

    async deleteById(id : number): Promise<boolean> {
        const minute = await this.getById(id);
        if (minute !== undefined && minute !== null) {
            //delete the user from the roles (remove for cascade delete)
            await this.repository.remove(minute);
            return true;
        }
        return false;
    }


    /**
     * Return the list of minutes of the association
     * @param id 
     */
    async getByAssociationId(id: number, sort: string, order: string): Promise<Minute[]> {
        if (sort === undefined || sort === null) {
            sort = 'date';
        }
        if (order === undefined || order === null) {
            order = 'DESC';
        }

        const associationTested: Association = await this.associationsService.getById(id);
        if (associationTested === undefined || associationTested === null) {
            throw new HttpException('Could not find the association with id ' + id, HttpStatus.NOT_FOUND);
        }
        return await this.repository.find({where: {association: Equal(id)},
         order: {[sort]: order}});
    }
}
