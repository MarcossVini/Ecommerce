import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { ProductsService } from '../products/products.service';
import { EmailService } from './email.service';

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);

  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private readonly orderItemRepository: Repository<OrderItem>,
    private readonly productsService: ProductsService,
    private readonly emailService: EmailService
  ) {}

  async create(createOrderDto: CreateOrderDto): Promise<Order> {
    // Validate orderItems array is not empty
    if (!createOrderDto.orderItems || createOrderDto.orderItems.length === 0) {
      throw new BadRequestException('At least one order item is required');
    }

    this.logger.log(`Creating order for customer: ${createOrderDto.customerEmail} with ${createOrderDto.orderItems.length} items`);

    // Calculate total amount and verify stock
    let totalAmount = 0;
    for (const item of createOrderDto.orderItems) {
      const product = await this.productsService.findOne(item.productId);
      
      if (!product) {
        throw new NotFoundException(`Product with ID ${item.productId} not found`);
      }

      if (product.stock < item.quantity) {
        throw new BadRequestException(
          `Insufficient stock for product "${product.name}". Available: ${product.stock}, Requested: ${item.quantity}`
        );
      }

      totalAmount += item.unitPrice * item.quantity;
    }

    // Create order
    const order = this.orderRepository.create({
      customerEmail: createOrderDto.customerEmail,
      totalAmount,
      status: OrderStatus.PENDING,
    });

    const savedOrder = await this.orderRepository.save(order);
    this.logger.log(`Order created with ID: ${savedOrder.id}, Total: ${totalAmount}`);

    // Create order items and decrease stock
    for (const item of createOrderDto.orderItems) {
      const orderItem = this.orderItemRepository.create({
        orderId: savedOrder.id,
        ...item,
      });
      await this.orderItemRepository.save(orderItem);
      await this.productsService.decreaseStock(item.productId, item.quantity);
      this.logger.debug(`Order item saved for product ${item.productId}, quantity: ${item.quantity}`);
    }

    const orderWithItems = await this.findOne(savedOrder.id);
    
    // Send email confirmation (non-blocking, but error is logged)
    try {
      await this.emailService.sendOrderConfirmation(orderWithItems);
    } catch (error) {
      this.logger.error(`Failed to send confirmation email for order ${savedOrder.id}:`, error);
      // Don't rethrow - the order was successfully created
    }

    return orderWithItems;
  }

  async findAll(): Promise<Order[]> {
    return await this.orderRepository.find({
      relations: ['orderItems'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Order> {
    const order = await this.orderRepository.findOne({
      where: { id },
      relations: ['orderItems'],
    });
    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }
    return order;
  }

  async update(id: string, updateOrderDto: UpdateOrderDto): Promise<Order> {
    await this.findOne(id);
    await this.orderRepository.update(id, updateOrderDto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    const order = await this.findOne(id);
    await this.orderRepository.remove(order);
  }

  async findByCustomerEmail(email: string): Promise<Order[]> {
    return await this.orderRepository.find({
      where: { customerEmail: email },
      relations: ['orderItems'],
      order: { createdAt: 'DESC' },
    });
  }
}
