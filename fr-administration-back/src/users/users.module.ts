import { Module, forwardRef } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { AssociationsModule } from 'src/associations/associations.module';
import { RolesModule } from 'src/roles/roles.module';
import { MessageSenderModule } from 'src/message-sender/message-sender.module';

@Module({
  imports: [MessageSenderModule,TypeOrmModule.forFeature([User]),forwardRef(() => AssociationsModule),forwardRef(() => RolesModule)],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService]
})
export class UsersModule {}
