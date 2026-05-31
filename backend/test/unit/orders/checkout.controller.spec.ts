import { Test, TestingModule } from '@nestjs/testing';
import { HttpException, HttpStatus } from '@nestjs/common';
import { CheckoutController } from '../../../src/modules/orders/checkout.controller';
import { OrdersService } from '../../../src/modules/orders/orders.service';
import { Order, OrderStatus } from '../../../src/modules/orders/entities/order.entity';
import { CreateOrderDto } from '../../../src/modules/orders/dto/create-order.dto';

describe('CheckoutController', () => {
  let controller: CheckoutController;
  let service: jest.Mocked<OrdersService>;

  const mockOrder: Order = {
    id: '223e4567-e89b-12d3-a456-426614174000',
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
      controllers: [CheckoutController],
      providers: [
        {
          provide: OrdersService,
          useValue: { create: jest.fn() },
        },
      ],
    }).compile();

    controller = module.get(CheckoutController);
    service = module.get(OrdersService);
  });

  afterEach(() => jest.clearAllMocks());

  describe('finalizePurchase', () => {
    it('deve retornar o pedido criado quando o service for bem-sucedido', async () => {
      service.create.mockResolvedValue(mockOrder);

      const result = await controller.finalizePurchase(createOrderDto);

      expect(service.create).toHaveBeenCalledTimes(1);
      expect(service.create).toHaveBeenCalledWith(createOrderDto);
      expect(result).toEqual(mockOrder);
    });

    it('deve propagar a exceção quando o service lançar erro de estoque', async () => {
      service.create.mockRejectedValue(
        new HttpException('Estoque insuficiente', HttpStatus.BAD_REQUEST)
      );

      await expect(controller.finalizePurchase(createOrderDto)).rejects.toThrow(HttpException);

      expect(service.create).toHaveBeenCalledTimes(1);
    });

    it('deve propagar erro genérico quando o service falhar inesperadamente', async () => {
      service.create.mockRejectedValue(new Error('Erro interno'));

      await expect(controller.finalizePurchase(createOrderDto)).rejects.toThrow('Erro interno');
    });

    it('não deve chamar o service mais de uma vez por requisição', async () => {
      service.create.mockResolvedValue(mockOrder);

      await controller.finalizePurchase(createOrderDto);

      expect(service.create).toHaveBeenCalledTimes(1);
    });
  });
});
