import request from 'supertest';
import { INestApplication } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Product } from '../../src/modules/products/entities/product.entity';
import { Order } from '../../src/modules/orders/entities/order.entity';
import { createTestApp, seedTestProducts, clearDatabase } from './helpers/setup';

describe('Checkout E2E — POST /checkout', () => {
  let app: INestApplication;
  let dataSource: DataSource;
  let products: Product[];

  beforeAll(async () => {
    ({ app, dataSource } = await createTestApp());
    products = await seedTestProducts(dataSource);
  });

  afterAll(async () => {
    await clearDatabase(dataSource);
    await app.close();
  });

  describe('Cenário: pedido bem-sucedido', () => {
    it('deve retornar 201 e o pedido criado com itens', async () => {
      const product = products[0]; // Notebook Dell XPS 15 — stock: 12

      const response = await request(app.getHttpServer())
        .post('/checkout')
        .send({
          customerEmail: 'cliente@teste.com',
          orderItems: [
            {
              productId: product.id,
              quantity: 1,
              unitPrice: Number(product.price),
            },
          ],
        });

      expect(response.status).toBe(201);
      expect(response.body).toMatchObject({
        customerEmail: 'cliente@teste.com',
        status: 'pending',
        totalAmount: expect.any(String),
      });
      expect(response.body.orderItems).toHaveLength(1);
      expect(response.body.orderItems[0].productId).toBe(product.id);
      expect(response.body.orderItems[0].quantity).toBe(1);
    });

    it('deve decrementar o estoque do produto após o pedido', async () => {
      const product = products[1]; // Mouse Logitech — stock: 45
      const stockAntes = Number(product.stock);

      await request(app.getHttpServer())
        .post('/checkout')
        .send({
          customerEmail: 'cliente2@teste.com',
          orderItems: [
            {
              productId: product.id,
              quantity: 3,
              unitPrice: Number(product.price),
            },
          ],
        });

      const repo = dataSource.getRepository(Product);
      const atualizado = await repo.findOneBy({ id: product.id });
      expect(Number(atualizado!.stock)).toBe(stockAntes - 3);
    });

    it('deve persistir o pedido no banco de dados', async () => {
      const product = products[2]; // Teclado Keychron — stock: 28

      const response = await request(app.getHttpServer())
        .post('/checkout')
        .send({
          customerEmail: 'persistencia@teste.com',
          orderItems: [
            {
              productId: product.id,
              quantity: 2,
              unitPrice: Number(product.price),
            },
          ],
        });

      const orderId = response.body.id;
      const repo = dataSource.getRepository(Order);
      const pedidoNoBanco = await repo.findOne({
        where: { id: orderId },
        relations: ['orderItems'],
      });

      expect(pedidoNoBanco).not.toBeNull();
      expect(pedidoNoBanco!.customerEmail).toBe('persistencia@teste.com');
      expect(pedidoNoBanco!.orderItems).toHaveLength(1);
    });
  });

  describe('Cenário: estoque insuficiente', () => {
    it('deve retornar 400 quando quantidade solicitada excede o estoque', async () => {
      const product = products[3]; // Monitor LG — stock: 8

      const response = await request(app.getHttpServer())
        .post('/checkout')
        .send({
          customerEmail: 'cliente@teste.com',
          orderItems: [
            {
              productId: product.id,
              quantity: 999,
              unitPrice: Number(product.price),
            },
          ],
        });

      expect(response.status).toBe(400);
      expect(response.body.message).toContain('Insufficient stock');
    });

    it('não deve criar pedido nem decrementar estoque quando houver erro', async () => {
      const product = products[3]; // Monitor LG — stock: 8
      const stockAntes = await dataSource.getRepository(Product).findOneBy({ id: product.id });

      await request(app.getHttpServer())
        .post('/checkout')
        .send({
          customerEmail: 'cliente@teste.com',
          orderItems: [
            {
              productId: product.id,
              quantity: 999,
              unitPrice: Number(product.price),
            },
          ],
        });

      const stockDepois = await dataSource.getRepository(Product).findOneBy({ id: product.id });

      expect(Number(stockDepois!.stock)).toBe(Number(stockAntes!.stock));
    });
  });

  describe('Cenário: produto inexistente', () => {
    it('deve retornar 404 quando o productId não existir no banco', async () => {
      const response = await request(app.getHttpServer())
        .post('/checkout')
        .send({
          customerEmail: 'cliente@teste.com',
          orderItems: [
            {
              productId: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
              quantity: 1,
              unitPrice: 99.99,
            },
          ],
        });

      expect(response.status).toBe(404);
    });
  });

  describe('Cenário: payload inválido', () => {
    it('deve retornar 400 quando o e-mail for inválido', async () => {
      const product = products[0];

      const response = await request(app.getHttpServer())
        .post('/checkout')
        .send({
          customerEmail: 'email-invalido',
          orderItems: [
            {
              productId: product.id,
              quantity: 1,
              unitPrice: Number(product.price),
            },
          ],
        });

      expect(response.status).toBe(400);
    });

    it('deve retornar 400 quando orderItems estiver vazio', async () => {
      const response = await request(app.getHttpServer()).post('/checkout').send({
        customerEmail: 'cliente@teste.com',
        orderItems: [],
      });

      expect(response.status).toBe(400);
    });

    it('deve retornar 400 quando o body estiver completamente ausente', async () => {
      const response = await request(app.getHttpServer()).post('/checkout').send({});

      expect(response.status).toBe(400);
    });
  });
});
