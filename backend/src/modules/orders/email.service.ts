import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { Order } from './entities/order.entity';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);

  constructor(private readonly configService: ConfigService) {}

  private createTransport() {
    const host = this.configService.get<string>('SMTP_HOST');
    const port = Number(this.configService.get<string>('SMTP_PORT', '587'));
    const user = this.configService.get<string>('SMTP_USER');
    const pass = this.configService.get<string>('SMTP_PASS');

    if (!host || !user || !pass) {
      throw new InternalServerErrorException('SMTP configuration is missing');
    }

    return nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: {
        user,
        pass,
      },
    });
  }

  async sendOrderConfirmation(order: Order): Promise<void> {
    try {
      const transporter = this.createTransport();
      const subject = `Confirmação da compra - Pedido #${order.id}`;
      const itemsHtml = order.orderItems
        .map((item) => {
          const productName = item.product?.name || item.productId;
          return `<li><strong>${productName}</strong> — ${item.quantity} x R$ ${Number(item.unitPrice).toFixed(2)}</li>`;
        })
        .join('');

      const html = `
        <h1>Pedido recebido</h1>
        <p>Olá,</p>
        <p>Seu pedido <strong>#${order.id}</strong> foi registrado com sucesso.</p>
        <p><strong>Total:</strong> R$ ${Number(order.totalAmount).toFixed(2)}</p>
        <p><strong>Itens:</strong></p>
        <ul>${itemsHtml}</ul>
        <p>Estaremos processando seu pedido em breve.</p>
        <p>Obrigado pela compra!</p>
      `;

      const text = `Pedido recebido\n
Pedido ID: ${order.id}\nTotal: R$ ${Number(order.totalAmount).toFixed(2)}\n\nItens:\n${order.orderItems
        .map((item) => {
          const productName = item.product?.name || item.productId;
          return `- ${productName}: ${item.quantity} x R$ ${Number(item.unitPrice).toFixed(2)}`;
        })
        .join('\n')}
\nObrigado pela compra!`;

      await transporter.sendMail({
        from: this.configService.get<string>('SMTP_USER'),
        to: order.customerEmail,
        subject,
        text,
        html,
      });

      this.logger.log(`Order confirmation email sent successfully to ${order.customerEmail} for order #${order.id}`);
    } catch (error) {
      this.logger.error(`Failed to send order confirmation email for order #${order.id}`, error);
      throw new InternalServerErrorException(
        'Failed to send order confirmation email. Please try again later.'
      );
    }
  }
}

