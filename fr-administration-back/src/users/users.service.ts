import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { User } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Equal, Repository } from 'typeorm'
import * as bcrypt from 'bcrypt';
import { MessageSenderService } from 'src/message-sender/message-sender.service';

@Injectable()
export class UsersService {
    //list of forbidden usernames (because of routes or other)
    FORBIDDEN_USERNAMES = ['users'];
    constructor(@InjectRepository(User) private repository: Repository<User>) {}

    async getAll(): Promise<User[]> {
        return await this.repository.find();
    }

    async getById(id: number): Promise<User> {
        const user : User = await this.repository.findOne({where: {id: Equal(id)}});
        if (user === undefined || user === null) {
            throw new HttpException('Could not find the user with id ' + id, HttpStatus.NOT_FOUND);
        }
        return user;
    }

    async create(lastname : string, firstname : string, age : number, password : string, email : string): Promise<User> {
        //check if the username is allowed 
        if(this.FORBIDDEN_USERNAMES.includes(lastname)) {
            throw new HttpException('The username ' + lastname + ' is not allowed', HttpStatus.FORBIDDEN);
        }
       
        const user = this.repository.create(
            {
                lastname: lastname,
                firstname: firstname,
                age: age,
                password: await this.hashPassword(password),
                email: email,
                //roles: []
            });
        
        return await this.repository.save(user);
    }

    async setById(id : number, lastname : string, firstname : string, age : number, password : string, email: string): Promise<User> {
        //check if the username is allowed 
        if(this.FORBIDDEN_USERNAMES.includes(lastname)) {
            throw new HttpException('The username ' + lastname + ' is not allowed', HttpStatus.FORBIDDEN);
        }
        
        const user = await this.getById(id);
        if (user === undefined || user === null) {
            throw new HttpException('Could not find the user with id ' + id, HttpStatus.NOT_FOUND);
        }

        if(lastname !== undefined) {
            user.lastname = lastname;
        }
        if(firstname !== undefined) {
            user.firstname = firstname;
        }    
        if(age !== undefined) {
            user.age = age;
        }

        if(password !== undefined) {
            user.password = await this.hashPassword(password);
        }

        if(email !== undefined) {
            user.email = email;
        }
    
        return await this.repository.save(user);
    }

    async deleteById(id : number): Promise<boolean> {
        const user = await this.getById(id);
        if (user !== undefined && user !== null) {
            //delete the user from the roles (remove for cascade delete)
            await this.repository.remove(user);
            return true;
        }
        return false;
    }

    async hashPassword(password: string): Promise<string> {
        if (password === undefined || password === null) {
            throw new HttpException('Password is undefined or null', HttpStatus.BAD_REQUEST);
        }
        const saltOrRounds = 10;
        return await bcrypt.hash(password, saltOrRounds);
    }

    async comparePassword(password: string, hash: string): Promise<boolean> {
        return await bcrypt.compare(password, hash);
    }

}
