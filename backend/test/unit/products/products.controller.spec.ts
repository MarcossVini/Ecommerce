import { Test, TestingModule } from '@nestjs/testing';
import { ProductsController } from '../../../src/modules/products/products.controller';
import { ProductsService } from '../../../src/modules/products/products.service';
import { Product } from '../../../src/modules/products/entities/product.entity';
import { CreateProductDto } from '../../../src/modules/products/dto/create-product.dto';

describe('ProductsController', () => {
  let controller: ProductsController;
  let service: jest.Mocked<ProductsService>;

  const productId = '123e4567-e89b-12d3-a456-426614174000';

  const mockProduct: Product = {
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

  const createDto: CreateProductDto = {
    name: 'Laptop',
    price: 99.99,
    stock: 10,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        {
          provide: ProductsService,
          useValue: {
            create: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
            update: jest.fn(),
            remove: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get(ProductsController);
    service = module.get(ProductsService);
  });

  it('deve delegar create ao service', async () => {
    service.create.mockResolvedValue(mockProduct);

    const result = await controller.create(createDto);

    expect(service.create).toHaveBeenCalledWith(createDto);
    expect(result).toEqual(mockProduct);
  });

  it('deve delegar findAll ao service', async () => {
    service.findAll.mockResolvedValue([mockProduct]);

    const result = await controller.findAll();

    expect(service.findAll).toHaveBeenCalled();
    expect(result).toEqual([mockProduct]);
  });

  it('deve delegar findOne ao service', async () => {
    service.findOne.mockResolvedValue(mockProduct);

    const result = await controller.findOne(productId);

    expect(service.findOne).toHaveBeenCalledWith(productId);
    expect(result).toEqual(mockProduct);
  });

  it('deve delegar update ao service', async () => {
    const updateDto = { name: 'Updated' };
    service.update.mockResolvedValue({ ...mockProduct, ...updateDto });

    const result = await controller.update(productId, updateDto);

    expect(service.update).toHaveBeenCalledWith(productId, updateDto);
    expect(result.name).toBe('Updated');
  });

  it('deve delegar remove ao service', async () => {
    service.remove.mockResolvedValue(undefined);

    await controller.remove(productId);

    expect(service.remove).toHaveBeenCalledWith(productId);
  });
});
