import { config } from 'dotenv';
import { resolve } from 'path';
import { AppDataSource } from '../data-source';
import { Product } from '../../modules/products/entities/product.entity';
import { Order, OrderStatus } from '../../modules/orders/entities/order.entity';
import { OrderItem } from '../../modules/orders/entities/order-item.entity';
import { productsSeed } from './products.data';

config({ path: resolve(process.cwd(), '.env') });

const shouldReset = process.argv.includes('--reset');

async function clearTables(): Promise<void> {
  await AppDataSource.query(
    'TRUNCATE TABLE order_items, orders, products RESTART IDENTITY CASCADE'
  );
}

async function seedProducts(): Promise<Product[]> {
  const productRepository = AppDataSource.getRepository(Product);
  const existingCount = await productRepository.count();

  if (existingCount > 0 && !shouldReset) {
    console.log(`Produtos ja existem (${existingCount}). Pulando seed de produtos.`);
    console.log('Use --reset para limpar e popular novamente.');
    return productRepository.find();
  }

  const products = productRepository.create(productsSeed);
  const saved = await productRepository.save(products);
  console.log(`${saved.length} produtos inseridos.`);
  return saved;
}

async function seedSampleOrders(products: Product[]): Promise<void> {
  if (products.length < 2) return;

  const orderRepository = AppDataSource.getRepository(Order);
  const orderItemRepository = AppDataSource.getRepository(OrderItem);

  const existingOrders = await orderRepository.count();
  if (existingOrders > 0 && !shouldReset) {
    console.log('Pedidos de exemplo ja existem. Pulando.');
    return;
  }

  const [notebook, mouse] = products;

  const orderItemsData = [
    { product: notebook, quantity: 1, unitPrice: Number(notebook.price) },
    { product: mouse, quantity: 2, unitPrice: Number(mouse.price) },
  ];

  const totalAmount = orderItemsData.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  const order = orderRepository.create({
    customerEmail: 'cliente@exemplo.com',
    status: OrderStatus.PROCESSING,
    totalAmount,
  });

  const savedOrder = await orderRepository.save(order);

  for (const item of orderItemsData) {
    const orderItem = orderItemRepository.create({
      orderId: savedOrder.id,
      productId: item.product.id,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
    });
    await orderItemRepository.save(orderItem);
  }

  console.log(`1 pedido de exemplo criado (total: R$ ${totalAmount.toFixed(2)}).`);
}

async function runSeed(): Promise<void> {
  console.log('Conectando ao banco...');

  await AppDataSource.initialize();

  try {
    if (shouldReset) {
      console.log('Limpando tabelas...');
      await clearTables();
    }

    const products = await seedProducts();
    await seedSampleOrders(products);

    console.log('Seed concluido com sucesso.');
  } finally {
    await AppDataSource.destroy();
  }
}

runSeed().catch((error: Error) => {
  console.error('Erro ao executar seed:', error.message);
  process.exit(1);
});
