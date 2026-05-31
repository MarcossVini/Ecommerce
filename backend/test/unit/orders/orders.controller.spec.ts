import { Test, TestingModule } from '@nestjs/testing';
import { OrdersController } from '../../../src/modules/orders/orders.controller';
import { OrdersService } from '../../../src/modules/orders/orders.service';
import { Order, OrderStatus } from '../../../src/modules/orders/entities/order.entity';
import { CreateOrderDto } from '../../../src/modules/orders/dto/create-order.dto';
import { describe, beforeEach, it } from 'node:test';

describe('OrdersController', () => {
  let controller: OrdersController;
  let service: jest.Mocked<OrdersService>;

  const orderId = '223e4567-e89b-12d3-a456-426614174000';

  const mockOrder: Order = {
    id: orderId,
    status: OrderStatus.PENDING,
    totalAmount: 199.98,
    customerEmail: 'customer@example.com',
    createdAt: new Date(),
    updatedAt: new Date(),
    orderItems: [],
  };

  const createOrderDto: CreateOrderDto = {
    customerEmail: 'customer@example.com',
    orderItems: [
      {
        productId: '123e4567-e89b-12d3-a456-426614174000',
        quantity: 2,
        unitPrice: 99.99,
      },
    ],
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OrdersController],
      providers: [
        {
          provide: OrdersService,
          useValue: {
            create: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
            update: jest.fn(),
            remove: jest.fn(),
            findByCustomerEmail: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get(OrdersController);
    service = module.get(OrdersService);
  });

  it('deve delegar create ao service', async () => {
    service.create.mockResolvedValue(mockOrder);

    const result = await controller.create(createOrderDto);

    expect(service.create).toHaveBeenCalledWith(createOrderDto);
    expect(result).toEqual(mockOrder);
  });

  it('deve delegar findAll ao service quando não houver filtro de e-mail', async () => {
    service.findAll.mockResolvedValue([mockOrder]);

    const result = await controller.findAll();

    expect(service.findAll).toHaveBeenCalled();
    expect(service.findByCustomerEmail).not.toHaveBeenCalled();
    expect(result).toEqual([mockOrder]);
  });

  it('deve filtrar por e-mail quando o query param for informado', async () => {
    service.findByCustomerEmail.mockResolvedValue([mockOrder]);

    const result = await controller.findAll('customer@example.com');

    expect(service.findByCustomerEmail).toHaveBeenCalledWith('customer@example.com');
    expect(service.findAll).not.toHaveBeenCalled();
    expect(result).toEqual([mockOrder]);
  });

  it('deve delegar findOne ao service', async () => {
    service.findOne.mockResolvedValue(mockOrder);

    const result = await controller.findOne(orderId);

    expect(service.findOne).toHaveBeenCalledWith(orderId);
    expect(result).toEqual(mockOrder);
  });

  it('deve delegar update ao service', async () => {
    const updateDto = { status: OrderStatus.PROCESSING };
    service.update.mockResolvedValue({ ...mockOrder, ...updateDto });

    const result = await controller.update(orderId, updateDto);

    expect(service.update).toHaveBeenCalledWith(orderId, updateDto);
    expect(result.status).toBe(OrderStatus.PROCESSING);
  });

  it('deve delegar remove ao service', async () => {
    service.remove.mockResolvedValue(undefined);

    await controller.remove(orderId);

    expect(service.remove).toHaveBeenCalledWith(orderId);
  });
});
