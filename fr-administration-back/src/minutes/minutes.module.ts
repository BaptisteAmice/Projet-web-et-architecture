import { Module, forwardRef } from "@nestjs/common";
import { MinutesController } from "./minutes.controller";
import { MinutesService } from "./minutes.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsersModule } from "src/users/users.module";
import { AssociationsModule } from "src/associations/associations.module";
import { Minute } from "./minute.entity";

@Module({
    imports: [forwardRef(() => AssociationsModule),forwardRef(() => UsersModule),TypeOrmModule.forFeature([Minute])],
    controllers: [MinutesController],
    providers: [MinutesService],
    exports: [MinutesService]
  })
  export class MinutesModule {}