import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { BadRequestException, ValidationError, ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

// Chỉ lấy câu thông báo, không kèm đường dẫn trường (vd "cacDong.0.") mà ValidationPipe tự thêm
const layThongBao = (dsLoi: ValidationError[]): string[] =>
  dsLoi.flatMap((loi) => [...Object.values(loi.constraints ?? {}), ...layThongBao(loi.children ?? [])])

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useStaticAssets(join(process.cwd(), 'uploads'), { prefix: '/uploads/' })
  app.enableCors({
    origin: process.env.CORS,
    credentials: true
  })
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
    exceptionFactory: (dsLoi) => new BadRequestException([...new Set(layThongBao(dsLoi))])
  }))
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
