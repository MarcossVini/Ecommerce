import { MigrationInterface, QueryRunner, Table, TableForeignKey } from 'typeorm';

export class CreateOrderItemsTable1704067400000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'order_items',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'uuid_generate_v4()',
          },
          {
            name: 'orderId',
            type: 'uuid',
            isNullable: false,
          },
          {
            name: 'productId',
            type: 'uuid',
            isNullable: false,
          },
          {
            name: 'quantity',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'unitPrice',
            type: 'decimal',
            precision: 10,
            scale: 2,
            isNullable: false,
          },
        ],
        foreignKeys: [
          new TableForeignKey({
            name: 'FK_ORDER_ITEMS_ORDER_ID',
            columnNames: ['orderId'],
            referencedTableName: 'orders',
            referencedColumnNames: ['id'],
            onDelete: 'CASCADE',
          }),
          new TableForeignKey({
            name: 'FK_ORDER_ITEMS_PRODUCT_ID',
            columnNames: ['productId'],
            referencedTableName: 'products',
            referencedColumnNames: ['id'],
          }),
        ],
        indices: [
          {
            name: 'IDX_ORDER_ITEMS_ORDER_ID',
            columnNames: ['orderId'],
          },
          {
            name: 'IDX_ORDER_ITEMS_PRODUCT_ID',
            columnNames: ['productId'],
          },
          {
            name: 'IDX_ORDER_ITEMS_ORDER_PRODUCT',
            columnNames: ['orderId', 'productId'],
          },
        ],
      }),
      true
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('order_items');
  }
}
