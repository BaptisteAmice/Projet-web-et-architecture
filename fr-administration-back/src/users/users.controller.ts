import { Controller, Param,  Body, Post, Get, Put, Delete, UseGuards, Inject, forwardRef } from '@nestjs/common';
import { User } from './user.entity';
import { UsersService } from './users.service';
import { ApiCreatedResponse, ApiParam, ApiTags  } from '@nestjs/swagger';
import { UserInput } from './user.input';
import { UserUpdate } from './user.update';
import { RolesService } from 'src/roles/roles.service';
import { Role } from 'src/roles/role.entity';
import { AssociationDTO } from 'src/associations/association.dto';
import { AssociationsDTOService } from 'src/associations/associations.dto.service';


@ApiTags('users')
@Controller('users')
export class UsersController {

    constructor(
        private service: UsersService,
        private associationsDTOService: AssociationsDTOService,
        private rolesService: RolesService
    ) {}

    @Get('')
    async getAll(): Promise<User[]> {
        return this.service.getAll();
    }

    @Get(':id')
    @ApiParam({
        name: 'id',
        description: 'The id of the user',
        type: Number,
        required: true
    })
    async getById(@Param() parameter): Promise<User> {
        return this.service.getById(parameter.id);
    }

    @Post()
    @ApiCreatedResponse({
        description: 'The user has been successfully created.'
    })
    async create(@Body() input: UserInput): Promise<User> {
        //we encrypt the password before the post request to avoid making it visible in the traffic 
        return this.service.create(input.lastname, input.firstname, input.age, input.password, input.email);
    }

    
    @Put(':id')
    @ApiParam({
        name: 'id',
        description: 'The id of the user',
        type: Number,
        required: true
    })
    @ApiCreatedResponse({
        description: 'The user has been successfully updated.'
    })
    async setById(@Param() parameter, @Body() input: UserUpdate): Promise<User> {
        return this.service.setById(parameter.id, input.lastname, input.firstname, input.age, input.password, input.email);
    }

    @Delete(':id')
    @ApiParam({
        name: 'id',
        description: 'The id of the user',
        type: Number,
        required: true
    })
    @ApiCreatedResponse({
        description: 'The user has been successfully deleted.'
    })
    async deleteById(@Param() parameter): Promise<boolean> {
        return this.service.deleteById(parameter.id);
    }


    @Get(':id/member')
    @ApiParam({
        name: 'id',
        description: 'The id of the user',
        type: Number,
        required: true
    })
    async getMemberOfAssociations(@Param() parameter): Promise<AssociationDTO[]> {
        return this.associationsDTOService.getMemberOfAssociations(parameter.id);
    }

    @Get(':id/roles')
    @ApiParam({
        name: 'id',
        description: 'The id of the user',
        type: Number,
        required: true
    })
    async getRolesInAssociations(@Param() parameter): Promise<Role[]> {
        
        return this.rolesService.getRolesInAssociations(parameter.id);
    }

}

