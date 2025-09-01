import { Module, forwardRef } from '@nestjs/common';
import { AssociationsController } from './associations.controller';
import { UsersModule } from 'src/users/users.module';
import { AssociationsService } from './associations.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Association } from './association.entity';
import { MinutesModule } from 'src/minutes/minutes.module';
import { AssociationsDTOService } from './associations.dto.service';
import { RolesModule } from 'src/roles/roles.module';


@Module({
  controllers: [AssociationsController],
  providers: [AssociationsService,AssociationsDTOService],
  imports: [forwardRef(() => RolesModule),forwardRef(() => MinutesModule),forwardRef(() => UsersModule), TypeOrmModule.forFeature([Association])],
  exports: [AssociationsService,AssociationsDTOService]
})
export class AssociationsModule {}
