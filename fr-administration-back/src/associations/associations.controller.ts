import { Controller, Param,  Body, Post, Get, Put, Delete, Query } from '@nestjs/common';
import { AssociationsService } from './associations.service';
import { ApiCreatedResponse, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { AssociationInput } from './association.input';
import { AssociationUpdate } from './association.update';
import { Minute } from 'src/minutes/minute.entity';
import { MinutesService } from 'src/minutes/minutes.service';
import { AssociationDTO } from './association.dto';
import { AssociationsDTOService } from './associations.dto.service';
import { Member } from './association.member';

@ApiTags('associations')
@Controller('associations')
export class AssociationsController {
    constructor(
        private service: AssociationsService,
        private minutesService: MinutesService,
        private serviceDTO: AssociationsDTOService
    ) {}

    @Get('')
    async getAll(): Promise<AssociationDTO[]> {
        return this.serviceDTO.getAll();
    }

    @Get(':id')
    @ApiParam({
        name: 'id',
        description: 'The id of the association',
        type: Number,
        required: true
    })
    async getById(@Param() parameter): Promise<AssociationDTO> {
        return this.serviceDTO.getById(parameter.id);
    }

    
    @Post()
    @ApiCreatedResponse({
        description: 'The association has been successfully created.'
    })
    async create(@Body() input: AssociationInput): Promise<AssociationDTO> {
        return this.serviceDTO.create(input.name, input.idUsers);
    }

    
    @Put(':id')
    @ApiParam({
        name: 'id',
        description: 'The id of the association',
        type: Number,
        required: true
    })
    @ApiCreatedResponse({
        description: 'The association has been successfully updated.'
    })
    async setById(@Param() parameter, @Body() input: AssociationUpdate): Promise<AssociationDTO> {
        return this.serviceDTO.setById(parameter.id, input.name, input.idUsers, input.roles);
    }

    
    @Delete(':id')
    @ApiParam({
        name: 'id',
        description: 'The id of the association',
        type: Number,
        required: true
    })
    @ApiCreatedResponse({
        description: 'The association has been successfully deleted.'
    })
    async deleteById(@Param() parameter): Promise<boolean> {
        return this.serviceDTO.deleteById(parameter.id);
    }


    @Get(':id/members')
    @ApiParam({
        name: 'id',
        description: 'The id of the association',
        type: Number,
        required: true
    })
    async getMembers(@Param() parameter): Promise<Member[]>{
        return this.serviceDTO.getMembers(parameter.id);
    }

    @Get(':id/minutes')
    @ApiParam({
        name: 'id',
        description: 'The id of the association',
        type: Number,
        required: true
    })
    @ApiQuery({
        name: 'sort',
        description: 'Sort the minutes bythe chosen field',
        enum: ['date', 'id', 'content'],
        required: false,
    })
      @ApiQuery({
        name: 'order',
        description: 'Sort the minutes bythe chosen field',
        enum: ['ASC', 'DESC'],
        required: false,
    })
    async getMinutes(@Param() parameter, 
        @Query('sort') sort: string, @Query('order') order: string): Promise<Minute[]> {
        return this.minutesService.getByAssociationId(parameter.id, sort, order);
    }

}
