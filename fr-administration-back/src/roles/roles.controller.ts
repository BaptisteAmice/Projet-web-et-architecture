import { User } from 'src/users/user.entity';
import { Role } from './role.entity';
import { RoleInput } from './role.input';
import { RoleUpdate } from './role.update';
import { RolesService } from './roles.service';
import { Controller, Param,  Body, Post, Get, Put, Delete } from '@nestjs/common';
import { ApiCreatedResponse, ApiParam, ApiTags } from '@nestjs/swagger';

@ApiTags('roles')
@Controller('roles')
export class RolesController {

    constructor(
        private service: RolesService
    ) {}

    @Get('')
    async getAll(): Promise<Role[]> {
        return this.service.getAll();
    }


    @ApiParam({
        name: 'name',
        description: 'The name of the role',
        type: String,
        required: true
    })
    @Get('/users/:name') // ATTENTION : doit apparaître avant le Get('/:idUser/:idAssociation')
    async getByRoleName(@Param() parameter): Promise<User[]> {
        return this.service.getByRoleName(parameter.name);
    }

    @Get(':idUser/:idAssociation')
    @ApiParam({
        name: 'idUser',
        description: 'The id of the user',
        type: Number,
        required: true
    })
    @ApiParam({
        name: 'idAssociation',
        description: 'The id of the association',
        type: Number,
        required: true
    })
    async getById(@Param() parameter): Promise<Role> {
        return this.service.getByIds(parameter.idUser, parameter.idAssociation);
    }

    @Post()
    @ApiCreatedResponse({
        description: 'The role has been successfully created.'
    })
    async create(@Body() input: RoleInput): Promise<Role> {
        return this.service.create(input.idUser, input.idAssociation, input.name);
    }

    
    @Put(':idUser/:idAssociation')
    @ApiParam({
        name: 'idUser',
        description: 'The id of the user',
        type: Number,
        required: true
    })
    @ApiParam({
        name: 'idAssociation',
        description: 'The id of the association',
        type: Number,
        required: true
    })
    @ApiCreatedResponse({
        description: 'The role has been successfully updated.'
    })
    async setById(@Param() parameter, @Body() input: RoleUpdate): Promise<Role> {
        return this.service.setById(parameter.idUser, parameter.idAssociation, input.name);
    }

    
    @Delete(':idUser/:idAssociation')
    @ApiParam({
        name: 'idUser',
        description: 'The id of the user',
        type: Number,
        required: true
    })
    @ApiParam({
        name: 'idAssociation',
        description: 'The id of the association',
        type: Number,
        required: true
    })
    @ApiCreatedResponse({
        description: 'The role has been successfully deleted.'
    })
    async deleteById(@Param() parameter): Promise<boolean> {
        return this.service.deleteById(parameter.idUser, parameter.idAssociation);
    }
}
