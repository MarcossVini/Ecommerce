export interface ProductSeedData {
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
}

export const productsSeed: ProductSeedData[] = [
  {
    name: 'Notebook Dell XPS 15',
    description:
      'Notebook premium com tela 15,6" OLED, Intel Core i7, 16GB RAM e SSD 512GB. Ideal para produtividade e criação de conteúdo.',
    price: 8999.99,
    stock: 12,
    imageUrl: 'https://picsum.photos/seed/notebook/800/600',
  },
  {
    name: 'Mouse Logitech MX Master 3S',
    description:
      'Mouse ergonômico sem fio com sensor de alta precisão, scroll MagSpeed e até 70 dias de bateria.',
    price: 549.9,
    stock: 45,
    imageUrl: 'https://picsum.photos/seed/mouse/800/600',
  },
  {
    name: 'Teclado Mecânico Keychron K2',
    description:
      'Teclado mecânico compacto 75%, switches hot-swappable, conexão Bluetooth e USB-C.',
    price: 699.0,
    stock: 28,
    imageUrl: 'https://picsum.photos/seed/keyboard/800/600',
  },
  {
    name: 'Monitor LG UltraWide 34"',
    description:
      'Monitor ultrawide QHD 34 polegadas, 144Hz, HDR10 e ajuste de altura. Perfeito para multitarefa.',
    price: 2499.99,
    stock: 8,
    imageUrl: 'https://picsum.photos/seed/monitor/800/600',
  },
  {
    name: 'Headset Sony WH-1000XM5',
    description:
      'Fone over-ear com cancelamento de ruído líder de mercado, 30h de bateria e áudio Hi-Res.',
    price: 1899.0,
    stock: 20,
    imageUrl: 'https://picsum.photos/seed/headset/800/600',
  },
  {
    name: 'Webcam Logitech Brio 4K',
    description:
      'Webcam 4K com HDR, autofoco e microfone com cancelamento de ruído para videoconferências.',
    price: 899.99,
    stock: 15,
    imageUrl: 'https://picsum.photos/seed/webcam/800/600',
  },
  {
    name: 'SSD Samsung 990 Pro 1TB',
    description:
      'SSD NVMe PCIe 4.0 de alta performance para games e workloads intensivos. Leitura até 7450 MB/s.',
    price: 649.9,
    stock: 35,
    imageUrl: 'https://picsum.photos/seed/ssd/800/600',
  },
  {
    name: 'Hub USB-C Anker 7 em 1',
    description:
      'Hub com HDMI 4K, USB 3.0, leitor SD e entrega de energia de 100W para notebooks modernos.',
    price: 329.9,
    stock: 50,
    imageUrl: 'https://picsum.photos/seed/hub/800/600',
  },
];
