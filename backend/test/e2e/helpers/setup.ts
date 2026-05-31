import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { ProductsModule } from '../../../src/modules/products/products.module';
import { OrdersModule } from '../../../src/modules/orders/orders.module';
import { Product } from '../../../src/modules/products/entities/product.entity';
import { Order } from '../../../src/modules/orders/entities/order.entity';
import { OrderItem } from '../../../src/modules/orders/entities/order-item.entity';
import { DataSource } from 'typeorm';
import { productsSeed } from '../../../src/database/seeds/products.data';

export async function createTestApp(): Promise<{
  app: INestApplication;
  dataSource: DataSource;
}> {
  const moduleFixture: TestingModule = await Test.createTestingModule({
    imports: [
      ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
      TypeOrmModule.forRoot({
        type: 'postgres',
        url: process.env.DATABASE_URL,
        entities: [Product, Order, OrderItem],
        synchronize: true,
        dropSchema: false,
        logging: false,
      }),
      ProductsModule,
      OrdersModule,
    ],
  }).compile();

  const app = moduleFixture.createNestApplication();
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }));
  await app.init();

  const dataSource = moduleFixture.get(DataSource);
  return { app, dataSource };
}

export async function seedTestProducts(dataSource: DataSource): Promise<Product[]> {
  const repo = dataSource.getRepository(Product);
  await repo.query('DELETE FROM products');
  const products = repo.create(productsSeed);
  return repo.save(products);
}

export async function clearDatabase(dataSource: DataSource): Promise<void> {
  await dataSource.query('TRUNCATE TABLE order_items, orders, products RESTART IDENTITY CASCADE');
}
