/// <reference types="jest" />
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { OrdersService } from '../../../src/modules/orders/orders.service';
import { Order, OrderStatus } from '../../../src/modules/orders/entities/order.entity';
import { OrderItem } from '../../../src/modules/orders/entities/order-item.entity';
import { ProductsService } from '../../../src/modules/products/products.service';
import { EmailService } from '../../../src/modules/orders/email.service';
import { CreateOrderDto } from '../../../src/modules/orders/dto/create-order.dto';

describe('OrdersService', () => {
  let service: OrdersService;
  let orderRepository: jest.Mocked<Repository<Order>>;
  let orderItemRepository: jest.Mocked<Repository<OrderItem>>;
  let productsService: jest.Mocked<ProductsService>;

  const orderId = '223e4567-e89b-12d3-a456-426614174000';
  const productId = '123e4567-e89b-12d3-a456-426614174000';

  const mockProduct = {
    id: productId,
    name: 'Laptop',
    description: 'Test',
    price: 99.99,
    stock: 10,
    imageUrl: '',
    createdAt: new Date(),
    updatedAt: new Date(),
    orderItems: [],
  };

  const mockOrder: Order = {
    id: orderId,
    status: OrderStatus.PENDING,
    totalAmount: 199.98,
    customerEmail: 'customer@example.com',
    createdAt: new Date(),
    updatedAt: new Date(),
    orderItems: [
      {
        id: 'item-1',
        orderId,
        productId,
        quantity: 2,
        unitPrice: 99.99,
        order: undefined as unknown as Order,
        product: mockProduct,
      },
    ],
  };

  const createOrderDto: CreateOrderDto = {
    customerEmail: 'customer@example.com',
    orderItems: [
      {
        productId,
        quantity: 2,
        unitPrice: 99.99,
      },
    ],
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrdersService,
        {
          provide: getRepositoryToken(Order),
          useValue: {
            create: jest.fn(),
            save: jest.fn(),
            find: jest.fn(),
            findOne: jest.fn(),
            update: jest.fn(),
            remove: jest.fn(),
          },
        },
        {
          provide: getRepositoryToken(OrderItem),
          useValue: {
            create: jest.fn(),
            save: jest.fn(),
          },
        },
        {
          provide: ProductsService,
          useValue: {
            findOne: jest.fn(),
            decreaseStock: jest.fn(),
          },
        },
        {
          provide: EmailService,
          useValue: {
            sendOrderConfirmation: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get(OrdersService);
    orderRepository = module.get(getRepositoryToken(Order));
    orderItemRepository = module.get(getRepositoryToken(OrderItem));
    productsService = module.get(ProductsService);
    const emailService = module.get(EmailService);
    jest.spyOn(emailService, 'sendOrderConfirmation');
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('deve criar pedido, itens e reduzir estoque', async () => {
      const savedOrder = { ...mockOrder, orderItems: [] };

      productsService.findOne.mockResolvedValue(mockProduct);
      orderRepository.create.mockReturnValue(savedOrder);
      orderRepository.save.mockResolvedValue(savedOrder);
      orderItemRepository.create.mockImplementation((dto) => dto as OrderItem);
      orderItemRepository.save.mockResolvedValue(mockOrder.orderItems[0]);
      productsService.decreaseStock.mockResolvedValue(undefined);
      orderRepository.findOne.mockResolvedValue(mockOrder);

      const result = await service.create(createOrderDto);

      expect(productsService.findOne).toHaveBeenCalledWith(productId);
      expect(orderRepository.create).toHaveBeenCalledWith({
        customerEmail: createOrderDto.customerEmail,
        totalAmount: 199.98,
        status: OrderStatus.PENDING,
      });
      expect(orderItemRepository.save).toHaveBeenCalled();
      expect(productsService.decreaseStock).toHaveBeenCalledWith(productId, 2);
      expect(result).toEqual(mockOrder);
      expect((service as any).emailService.sendOrderConfirmation).toHaveBeenCalledWith(mockOrder);
    });

    it('deve lançar BadRequestException quando o estoque for insuficiente', async () => {
      productsService.findOne.mockResolvedValue({ ...mockProduct, stock: 1 });

      const createPromise = service.create(createOrderDto);
      await expect(createPromise).rejects.toThrow(BadRequestException);
      await expect(createPromise).rejects.toThrow('Insufficient stock for product "Laptop"');
      expect(orderRepository.save).not.toHaveBeenCalled();
    });
  });

  describe('findAll', () => {
    it('deve retornar pedidos com itens', async () => {
      orderRepository.find.mockResolvedValue([mockOrder]);

      const result = await service.findAll();

      expect(orderRepository.find).toHaveBeenCalledWith({
        relations: ['orderItems'],
        order: { createdAt: 'DESC' },
      });
      expect(result).toEqual([mockOrder]);
    });
  });

  describe('findOne', () => {
    it('deve retornar o pedido quando existir', async () => {
      orderRepository.findOne.mockResolvedValue(mockOrder);

      const result = await service.findOne(orderId);

      expect(orderRepository.findOne).toHaveBeenCalledWith({
        where: { id: orderId },
        relations: ['orderItems'],
      });
      expect(result).toEqual(mockOrder);
    });

    it('deve lançar NotFoundException quando o pedido não existir', async () => {
      orderRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne(orderId)).rejects.toThrow(
        new NotFoundException(`Order with ID ${orderId} not found`)
      );
    });
  });

  describe('update', () => {
    it('deve atualizar e retornar o pedido', async () => {
      const updated = { ...mockOrder, status: OrderStatus.PROCESSING };
      orderRepository.findOne.mockResolvedValueOnce(mockOrder).mockResolvedValueOnce(updated);
      orderRepository.update.mockResolvedValue({ affected: 1, raw: [], generatedMaps: [] });

      const result = await service.update(orderId, { status: OrderStatus.PROCESSING });

      expect(orderRepository.update).toHaveBeenCalledWith(orderId, {
        status: OrderStatus.PROCESSING,
      });
      expect(result.status).toBe(OrderStatus.PROCESSING);
    });
  });

  describe('remove', () => {
    it('deve remover o pedido quando existir', async () => {
      orderRepository.findOne.mockResolvedValue(mockOrder);
      orderRepository.remove.mockResolvedValue(mockOrder);

      await service.remove(orderId);

      expect(orderRepository.remove).toHaveBeenCalledWith(mockOrder);
    });
  });

  describe('findByCustomerEmail', () => {
    it('deve buscar pedidos pelo e-mail do cliente', async () => {
      orderRepository.find.mockResolvedValue([mockOrder]);

      const result = await service.findByCustomerEmail('customer@example.com');

      expect(orderRepository.find).toHaveBeenCalledWith({
        where: { customerEmail: 'customer@example.com' },
        relations: ['orderItems'],
        order: { createdAt: 'DESC' },
      });
      expect(result).toEqual([mockOrder]);
    });
  });
});
