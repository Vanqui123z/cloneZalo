import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { FirebaseAdminModule } from './utils/firebase.module';

@Module({
  imports: [AuthModule,FirebaseAdminModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
