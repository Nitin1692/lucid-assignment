import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';


async function bootstrap() {
const app = await NestFactory.create(AppModule);
app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
const port = 5000;
app.enableCors({
    origin: 'https://lucid-assignment.vercel.app', // allow Next.js frontend
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });
await app.listen(port);
console.log(`Server running on http://localhost:${port}`);
}
bootstrap();