import { NestFactory } from '@nestjs/core';
import { ComputerModule } from './computer/computer.module';

async function bootstrap() {
  const app = await NestFactory.create(ComputerModule);
  await app.listen(process.env.PORT ?? 3000);
}

bootstrap()
  .then(() => {
    console.log('Application is running on port', process.env.PORT ?? 3000);
    console.log('Computer is ready to use.');
  })
  .catch((error) => {
    console.error('Failed to start application:', error);
  });
