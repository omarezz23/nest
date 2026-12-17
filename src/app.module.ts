import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { UserModule } from './modules/user/user.module.js';
import { AuthService } from './modules/auth/auth.service.js';
import { UserService } from './modules/user/user.service.js';
import { ProductsController } from './modules/products/products.controller.js';
import { ProductsService } from './modules/products/products.service.js';
import { ProductsModule } from './modules/products/products.module.js';
import { CategoryModule } from './category/category.module.js';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ['.env.production', '.env.development'],
      isGlobal: true,
    }),
    
MongooseModule.forRoot(process.env.DB_URI as string, {
  onConnectionCreate: (connection: Connection) => {
    connection.on('connected', () => console.log('DB connected Bitch'));
    connection.on('open', () => console.log('open'));
    connection.on('disconnected', () => console.log('disconnected'));
    connection.on('reconnected', () => console.log('reconnected'));
    connection.on('disconnecting', () => console.log('disconnecting'));

    return connection;
  },
}),
    AuthModule,
    UserModule,
    ProductsModule,
    CategoryModule,
  ],
  controllers: [AppController, ProductsController],
  providers: [AppService, AuthService, UserService, ProductsService],
})
export class AppModule {}
