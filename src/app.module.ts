import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductsModule } from './products/products.module';
import { ServeStaticModule } from '@nestjs/serve-static'; // ✅ 1. เพิ่ม import นี้
import { join } from 'path'; // ✅ 2. เพิ่ม import นี้

@Module({
  imports: [
    // โหลดไฟล์ .env
    ConfigModule.forRoot({ isGlobal: true }),

    // ✅ 3. เพิ่มบล็อกนี้ลงไป: เพื่อเปิดโฟลเดอร์ uploads ให้เข้าถึงได้ผ่าน URL
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'uploads'), // ชี้ไปที่โฟลเดอร์ uploads ที่หน้าบ้าน (root)
      serveRoot: '/uploads', // บอกว่าต้องพิมพ์ /uploads ถึงจะเจอไฟล์
    }),

    // เชื่อมต่อ MongoDB
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URI'),
      }),
      inject: [ConfigService],
    }),

    ProductsModule,
  ],
})
export class AppModule {}