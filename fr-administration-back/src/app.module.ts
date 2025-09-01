import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AssociationsModule } from './associations/associations.module';
import { MinutesModule } from './minutes/minutes.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/user.entity';
import { Association } from './associations/association.entity';
import { AuthService } from './auth/auth.service';
import { AuthModule } from './auth/auth.module';
import { JwtService } from '@nestjs/jwt';
import { RolesController } from './roles/roles.controller';
import { RolesModule } from './roles/roles.module';
import { Role } from './roles/role.entity';
import { Minute } from './minutes/minute.entity';
import { MessageSenderModule } from './message-sender/message-sender.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({

      
      /***************************DATABASE CHOICE HERE****************************/
      /****MYSQL*****/
      /*
      type: 'mysql',
      host: process.env.MYSQL_HOST,
      username: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      database: process.env.MYSQL_DB,
      port: +process.env.MYSQL_PORT,
      */
     
      /****SQLITE*****/
      type: 'sqlite',
      database: './database/mydatabase.db',
      /**************************************************************************/

      entities: [User, Association, Role,Minute],
      synchronize: true,
    }),
    UsersModule,
    AssociationsModule,
    RolesModule,
    MinutesModule,
    AuthModule,
    MessageSenderModule,
  ],
  controllers: [AppController, RolesController],
  providers: [
    AppService,
    AuthService,
    JwtService,
  ],
})
export class AppModule {}