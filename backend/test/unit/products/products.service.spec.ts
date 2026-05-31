import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { ProductsService } from '../../../src/modules/products/products.service';
import { Product } from '../../../src/modules/products/entities/product.entity';
import { CreateProductDto } from '../../../src/modules/products/dto/create-product.dto';

describe('ProductsService', () => {
  let service: ProductsService;
  let repository: jest.Mocked<Repository<Product>>;

  const productId = '123e4567-e89b-12d3-a456-426614174000';

  const mockProduct: Product = {
    id: productId,
    name: 'Laptop',
    description: 'Test product',
    price: 99.99,
    stock: 10,
    imageUrl: '',
    createdAt: new Date(),
    updatedAt: new Date(),
    orderItems: [],
  };

  const createDto: CreateProductDto = {
    name: 'Laptop',
    description: 'Test product',
    price: 99.99,
    stock: 10,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        {
          provide: getRepositoryToken(Product),
          useValue: {
            create: jest.fn(),
            save: jest.fn(),
            find: jest.fn(),
            findOne: jest.fn(),
            update: jest.fn(),
            remove: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get(ProductsService);
    repository = module.get(getRepositoryToken(Product));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('deve criar e persistir um produto', async () => {
      repository.create.mockReturnValue(mockProduct);
      repository.save.mockResolvedValue(mockProduct);

      const result = await service.create(createDto);

      expect(repository.create).toHaveBeenCalledWith(createDto);
      expect(repository.save).toHaveBeenCalledWith(mockProduct);
      expect(result).toEqual(mockProduct);
    });
  });

  describe('findAll', () => {
    it('deve retornar produtos ordenados por data de criação', async () => {
      repository.find.mockResolvedValue([mockProduct]);

      const result = await service.findAll();

      expect(repository.find).toHaveBeenCalledWith({
        order: { createdAt: 'DESC' },
      });
      expect(result).toEqual([mockProduct]);
    });
  });

  describe('findOne', () => {
    it('deve retornar o produto quando existir', async () => {
      repository.findOne.mockResolvedValue(mockProduct);

      const result = await service.findOne(productId);

      expect(repository.findOne).toHaveBeenCalledWith({ where: { id: productId } });
      expect(result).toEqual(mockProduct);
    });

    it('deve lançar NotFoundException quando o produto não existir', async () => {
      repository.findOne.mockResolvedValue(null);

      await expect(service.findOne(productId)).rejects.toThrow(
        new NotFoundException(`Product with ID ${productId} not found`)
      );
    });
  });

  describe('update', () => {
    it('deve atualizar e retornar o produto', async () => {
      const updated = { ...mockProduct, name: 'Updated Laptop' };
      repository.findOne.mockResolvedValueOnce(mockProduct).mockResolvedValueOnce(updated);
      repository.update.mockResolvedValue({ affected: 1, raw: [], generatedMaps: [] });

      const result = await service.update(productId, { name: 'Updated Laptop' });

      expect(repository.update).toHaveBeenCalledWith(productId, { name: 'Updated Laptop' });
      expect(result).toEqual(updated);
    });
  });

  describe('remove', () => {
    it('deve remover o produto quando existir', async () => {
      repository.findOne.mockResolvedValue(mockProduct);
      repository.remove.mockResolvedValue(mockProduct);

      await service.remove(productId);

      expect(repository.remove).toHaveBeenCalledWith(mockProduct);
    });
  });

  describe('decreaseStock', () => {
    it('deve diminuir o estoque quando houver quantidade suficiente', async () => {
      repository.findOne.mockResolvedValue(mockProduct);
      repository.update.mockResolvedValue({ affected: 1, raw: [], generatedMaps: [] });

      await service.decreaseStock(productId, 3);

      expect(repository.update).toHaveBeenCalledWith(productId, { stock: 7 });
    });

    it('deve lançar erro quando o estoque for insuficiente', async () => {
      repository.findOne.mockResolvedValue(mockProduct);

      await expect(service.decreaseStock(productId, 20)).rejects.toThrow('Insufficient stock');
      expect(repository.update).not.toHaveBeenCalled();
    });
  });
});
