import { Module, ValidationPipe } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { User } from './user/entities/user.entity';
import { IsUniqueEmailValidator } from './user/validators/unique-email.validator';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { ConfigService } from '@nestjs/config';

@Module({
  imports: [
  ConfigModule.forRoot({ isGlobal: true }),
  TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
     useFactory: (configService: ConfigService) => ({
    type: 'mongodb',
    url: configService.get('MONGODB_URI') || 'mongodb://localhost:27017/auth_app',
    useNewUrlParser: true,
    useUnifiedTopology: true,
    synchronize: true,
    entities: [__dirname + '/**/*.entity{.ts,.js}'],
    // MongoDB specific options
    authSource: 'admin',
    ssl: false,
    // Add this to avoid deprecation warnings
    w: 'majority',
    retryWrites: true,
  }),
  inject: [ConfigService],
}),

    UserModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    IsUniqueEmailValidator,
    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
      }),
    },
  ],
})
export class AppModule {}
