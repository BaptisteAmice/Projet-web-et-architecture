import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ApiCreatedResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { MinutesService } from './minutes.service';
import { Minute } from './minute.entity';
import { MinuteInput } from './minute.input';
import { MinuteUpdate } from './minute.update';

@ApiTags('minutes')
@Controller('minutes')
export class MinutesController {

    constructor(
        private service: MinutesService
    ) {}

    @Get('')
    async getAll(): Promise<Minute[]> {
        return this.service.getAll();
    }


    @ApiParam({
        name: 'id',
        description: 'The id of the minute',
        type: Number,
        required: true
    })
    async getById(@Param() parameter): Promise<Minute> {
        return this.service.getById(parameter.id);
    }

    @Post()
    @ApiCreatedResponse({
        description: 'The minute has been successfully created.'
    })
    async create(@Body() input: MinuteInput): Promise<Minute> {
        return this.service.create(input.date, input.content, input.idAssociation, input.idVoters);
    }

    @Put(':id')
    @ApiParam({
        name: 'id',
        description: 'The id of the minute',
        type: Number,
        required: true
    })
    @ApiCreatedResponse({
        description: 'The minute has been successfully updated.'
    })
    async setById(@Param() parameter, @Body() input: MinuteUpdate): Promise<Minute> {
        return this.service.setById(parameter.id, input.date, input.content, input.idAssociation, input.idVoters);
    }

    @Delete(':id')
    @ApiParam({
        name: 'id',
        description: 'The id of the minute',
        type: Number,
        required: true
    })
    @ApiCreatedResponse({
        description: 'The minute has been successfully deleted.'
    })
    async deleteById(@Param() parameter): Promise<boolean> {
        return this.service.deleteById(parameter.id);
    }
}
