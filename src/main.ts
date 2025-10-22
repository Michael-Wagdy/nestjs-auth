import { config } from 'dotenv';
config(); 

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { useContainer } from 'class-validator';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  app.enableCors({
  origin: 'http://localhost:5173', // Vite default port
  credentials: true
});
console.log('REFRESH_JWT_EXPIRE_IN:', process.env.REFRESH_JWT_EXPIRE_IN);
  useContainer(app.select(AppModule), {fallbackOnErrors: true});

  const port = process.env.PORT ?? 3000;
  await app.listen(port);



  console.log(`Application is running on: http://localhost:${port}`);
}
bootstrap();
