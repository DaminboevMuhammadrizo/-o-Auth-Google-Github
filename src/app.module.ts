import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GithubStrategy } from './github.strategy';
import { GoogleStartegy } from './google.strategy';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService, GoogleStartegy, GithubStrategy],
})
export class AppModule { }
