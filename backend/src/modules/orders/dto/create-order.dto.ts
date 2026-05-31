import {
  IsEmail,
  IsArray,
  ValidateNested,
  IsInt,
  IsNumber,
  IsUUID,
  Min,
  Max,
  ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOrderItemDto {
  @ApiProperty({
    description: 'Product ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsUUID('4', { message: 'Product ID must be a valid UUID' })
  productId: string;

  @ApiProperty({ description: 'Quantity', example: 2 })
  @IsInt({ message: 'Quantity must be an integer' })
  @Min(1, { message: 'Quantity must be at least 1' })
  @Max(9999, { message: 'Quantity must be at most 9999' })
  quantity: number;

  @ApiProperty({ description: 'Unit price', example: 99.99 })
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'Unit price must be a valid decimal number with max 2 decimal places' }
  )
  @Min(0.01, { message: 'Unit price must be greater than 0' })
  unitPrice: number;
}

export class CreateOrderDto {
  @ApiProperty({
    description: 'Customer email',
    example: 'customer@example.com',
  })
  @IsEmail({}, { message: 'Customer email must be a valid email' })
  customerEmail: string;

  @ApiProperty({
    description: 'Order items',
    type: [CreateOrderItemDto],
  })
  @IsArray({ message: 'Order items must be an array' })
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  @ArrayMinSize(1, { message: 'At least one order item is required' })
  orderItems: CreateOrderItemDto[];
}
