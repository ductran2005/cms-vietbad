import { useState, useEffect, useMemo, FormEvent, KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  TrendingUp,
  ShoppingBag,
  Package,
  Layers,
  Users,
  BadgePercent,
  PanelTop,
  FileText,
  Settings,
  Store,
  Menu,
  Search,
  ExternalLink,
  Bell,
  ArrowRight,
  Pencil,
  Trash2,
  Plus,
  Upload,
  Download,
  Printer,
  UserPlus,
  GripVertical,
  Flame,
  Timer,
  BadgeCheck,
  Newspaper,
  RotateCcw,
  Eye,
  Save,
  Truck,
  ShieldCheck,
  X,
  ImageUp,
  Shirt,
  Backpack,
  Pocket
} from 'lucide-react';
import { Product, Order, Customer, Promotion, ContentBlock, Post, QuickPage, Category } from './types';

// Pre-populated initial lists
const initialCategories: Category[] = [
  { id: 1, name: 'Vợt cầu lông', description: 'Tấn công, cân bằng, trợ lực và kiểm soát.', icon: 'package' },
  { id: 2, name: 'Giày cầu lông', description: 'Bám sân, êm chân, chống lật cổ chân.', icon: 'store' },
  { id: 3, name: 'Áo cầu lông', description: 'Thoáng khí, nhẹ và mau khô khi thi đấu.', icon: 'shirt' },
  { id: 4, name: 'Balo cầu lông', description: 'Gọn nhẹ cho tập luyện hằng ngày và đựng vợt đi thi đấu.', icon: 'backpack' },
  { id: 5, name: 'Túi cầu lông', description: 'Đựng tối đa nhiều vợt cùng ngăn giày riêng biệt siêu cao cấp.', icon: 'pocket' },
  { id: 6, name: 'Phụ kiện', description: 'Quấn cán, cước căng vợt, nước lau vợt, v.v.', icon: 'layers' }
];
const initialProducts: Product[] = [
  {
    id: 1,
    name: 'Vợt cầu lông Victor TK-HMR Pro',
    sku: 'VICTOR-HMR-4U',
    brand: 'Victor',
    category: 'Vợt cầu lông',
    price: 2390000,
    oldPrice: 2990000,
    stock: 5,
    sold: 23,
    tag: 'HOT',
    status: 'Đang bán',
    imageUrl: 'https://badmintonclick.com.au/cdn/shop/files/TK-HMRPROU5_1200x1200.jpg?v=1754314585',
    description: 'Vợt Victor TK-HMR Pro dòng Thruster K có độ đàn hồi tốt, trợ lực tuyệt hảo.',
    weight: '4U',
    balance: '295 mm - Hơi nặng đầu',
    stiffness: 'Trung bình',
    maxTension: '31 lbs / 14 kg',
    swingweight: '84 kg/cm²',
    length: '675 mm',
    playStyle: 'Tấn công',
    level: 'Người mới',
    tensionOptions: ['Không căng', '9.5 kg', '10.0 kg', '10.5 kg', '11.0 kg']
  },
  {
    id: 2,
    name: 'Lining Axforce Cannon (Bản Rồng Lửa)',
    sku: 'LN-CANNON-4U',
    brand: 'Lining',
    category: 'Vợt cầu lông',
    price: 1490000,
    oldPrice: 1990000,
    stock: 5,
    sold: 42,
    tag: 'HOT',
    status: 'Đang bán',
    imageUrl: 'https://cdn.shopvnb.com/uploads/gallery/vot-cau-long-lining-axforce-cannon-black-chinh-hang.webp',
    description: 'Dòng vợt tấn công phân khúc tầm trung cực kỳ hot của Lining mới ra mắt.',
    weight: '4U',
    balance: '298 mm - Nặng đầu',
    stiffness: 'Dẻo',
    maxTension: '28 lbs',
    swingweight: '85 kg/cm²',
    length: '675 mm',
    playStyle: 'Tấn công',
    level: 'Người mới'
  },
  {
    id: 3,
    name: 'Yonex Astrox 88D Game',
    sku: 'YN-AX88D-4U',
    brand: 'Yonex',
    category: 'Vợt cầu lông',
    price: 3390000,
    oldPrice: 3890000,
    stock: 12,
    sold: 17,
    tag: 'HOT',
    status: 'Đang bán',
    imageUrl: 'https://cdn.stringersworld.com/wp-content/uploads/2024/03/yhfgjm43qsi.png',
    description: 'Thiết kế tối ưu hóa cho những pha đập cầu uy lực từ phía sau sân đấu.',
    weight: '4U',
    balance: '301 mm - Nặng đầu',
    stiffness: 'Cứng',
    maxTension: '29 lbs',
    swingweight: '87 kg/cm²',
    length: '675 mm',
    playStyle: 'Tấn công',
    level: 'Trung cấp'
  },
  {
    id: 4,
    name: 'Kumpoo Power Control K520 Pro',
    sku: 'KP-K520-4U',
    brand: 'Kumpoo',
    category: 'Vợt cầu lông',
    price: 790000,
    oldPrice: 1100000,
    stock: 18,
    sold: 31,
    tag: 'SALE',
    status: 'Đang bán',
    imageUrl: 'https://cdn.shopvnb.com/uploads/san_pham/vot-cau-long-kumpoo-power-control-k520-pro-den-chinh-hang-1.webp',
    description: 'Sản phẩm quốc dân cho người mới chơi với độ bền cao và cực kỳ dễ thuần.',
    weight: '4U',
    balance: '290 mm - Cân bằng',
    stiffness: 'Dẻo',
    maxTension: '28 lbs',
    swingweight: '82 kg/cm²',
    length: '675 mm',
    playStyle: 'Cân bằng',
    level: 'Người mới'
  },
  {
    id: 5,
    name: 'Yonex Arcsaber 11 Play',
    sku: 'YN-ARC11P-4U',
    brand: 'Yonex',
    category: 'Vợt cầu lông',
    price: 1190000,
    oldPrice: 1490000,
    stock: 5,
    sold: 31,
    tag: 'HOT',
    status: 'Đang bán',
    imageUrl: 'https://www.badmintonwarehouse.com/cdn/shop/products/Yonex_ArcSaber_11_Play_Badminton_Racket_Frame_95f2a0f4-a549-4b90-adce-6ce1d1ece271_1200x1600.jpg?v=1680629225',
    description: 'Kiểm soát cầu tinh tế, xử lý nhanh các pha cầu cận lưới và phản tạt.',
    weight: '4U',
    balance: '293 mm - Cân bằng',
    stiffness: 'Trung bình',
    maxTension: '27 lbs',
    swingweight: '83 kg/cm²',
    length: '675 mm',
    playStyle: 'Cân bằng',
    level: 'Người mới'
  },
  {
    id: 6,
    name: 'Yonex Team Backpack 92212',
    sku: 'YN-BP-92212',
    brand: 'Yonex',
    category: 'Balo cầu lông',
    price: 690000,
    oldPrice: 890000,
    stock: 5,
    sold: 28,
    tag: 'HOT',
    status: 'Đang bán',
    imageUrl: 'https://e78.us/cdn/shop/products/9098_GO_1645256359444_1200x1200.jpg?v=1672385298',
    description: 'Balo thời trang đựng vừa vợt, giày và quần áo tiện lợi hằng ngày.'
  },
  {
    id: 7,
    name: 'Túi Yonex Pro Tournament 3 ngăn',
    sku: 'YN-BAG-PRO3',
    brand: 'Yonex',
    category: 'Túi cầu lông',
    price: 1150000,
    oldPrice: 1450000,
    stock: 9,
    sold: 14,
    tag: 'HOT',
    status: 'Đang bán',
    imageUrl: 'https://e78shop.com/cdn/shop/files/BAG2622N_1200x1200.png?v=1771059972',
    description: 'Đựng tối đa 6 cây vợt cùng ngăn giày riêng biệt siêu cao cấp.'
  },
  {
    id: 8,
    name: 'Áo thi đấu Yonex Dry Fit',
    sku: 'YN-DRY-2026',
    brand: 'Yonex',
    category: 'Áo cầu lông',
    price: 299000,
    oldPrice: 399000,
    stock: 3,
    sold: 55,
    tag: 'SALE',
    status: 'Đang bán',
    imageUrl: 'https://cdn.shopvnb.com/img/300x300/uploads/gallery/ao-cau-long-yonex-tpm3259-easy6-jet-black-chinh-hang_1781746618.webp',
    description: 'Chất liệu thun lạnh thoáng khí, thấm hút mồ hôi cực kỳ nhanh.'
  },
  {
    id: 9,
    name: 'Yonex Nanoflare 1000 Game',
    sku: 'YN-NF1000G-4U',
    brand: 'Yonex',
    category: 'Vợt cầu lông',
    price: 2490000,
    oldPrice: 2990000,
    stock: 11,
    sold: 19,
    tag: 'HOT',
    status: 'Đang bán',
    imageUrl: 'https://cdn.shopvnb.com/uploads/gallery/vot-cau-long-yonex-nanoflare-1000-game-chinh-hang_1735507025.webp',
    description: 'Dòng vợt tốc độ cao, phản tạt nhanh và xử lý linh hoạt ở khu vực giữa sân.',
    weight: '4U',
    balance: '285 mm - Nhẹ đầu',
    stiffness: 'Trung bình',
    maxTension: '28 lbs',
    swingweight: '82 kg/cm²',
    length: '675 mm',
    playStyle: 'Tốc độ',
    level: 'Trung cấp'
  },
  {
    id: 10,
    name: 'Victor Auraspeed 100X',
    sku: 'VICTOR-ARS100X-4U',
    brand: 'Victor',
    category: 'Vợt cầu lông',
    price: 3690000,
    oldPrice: 4290000,
    stock: 7,
    sold: 12,
    tag: 'HOT',
    status: 'Đang bán',
    imageUrl: 'https://www.badmintonwarehouse.com/cdn/shop/products/VictorAuraspeed100XBadmintonRacketFrame_1200x1600.jpg?v=1652116273',
    description: 'Vợt tốc độ cao của Victor cho lối đánh đôi, phản tạt và chuyển trạng thái nhanh.',
    weight: '4U',
    balance: '290 mm - Cân bằng',
    stiffness: 'Cứng',
    maxTension: '30 lbs',
    swingweight: '84 kg/cm²',
    length: '675 mm',
    playStyle: 'Tốc độ',
    level: 'Nâng cao'
  },
  {
    id: 11,
    name: 'Lining BladeX 800',
    sku: 'LN-BLADEX800-4U',
    brand: 'Lining',
    category: 'Vợt cầu lông',
    price: 3290000,
    oldPrice: 3890000,
    stock: 10,
    sold: 16,
    tag: 'NEW',
    status: 'Đang bán',
    imageUrl: 'https://cdn.shopvnb.com/uploads/san_pham/vot-cau-long-lining-bladex-800-chinh-hang-3.webp',
    description: 'BladeX 800 thiên về tốc độ, kiểm soát và các pha drive liên tục trong đánh đôi.',
    weight: '4U',
    balance: '292 mm - Cân bằng',
    stiffness: 'Trung bình',
    maxTension: '30 lbs',
    swingweight: '83 kg/cm²',
    length: '675 mm',
    playStyle: 'Cân bằng',
    level: 'Trung cấp'
  },
  {
    id: 12,
    name: 'Giày Mizuno Wave Claw Neo 3',
    sku: 'MZ-WCN3-BLUE',
    brand: 'Mizuno',
    category: 'Giày cầu lông',
    price: 2590000,
    oldPrice: 3090000,
    stock: 8,
    sold: 9,
    tag: 'NEW',
    status: 'Đang bán',
    imageUrl: 'https://cdn.shopvnb.com/uploads/gallery/giay-cau-long-mizuno-wave-claw-neo-3-xanh-chinh-hang-71ga247301_1723660370.webp',
    description: 'Giày cầu lông Mizuno bám sân tốt, hỗ trợ bật nhảy và đổi hướng nhanh.',
    level: 'Trung cấp'
  },
  {
    id: 13,
    name: 'Giày Yonex Power Cushion 65Z3',
    sku: 'YN-SHB65Z3',
    brand: 'Yonex',
    category: 'Giày cầu lông',
    price: 2390000,
    oldPrice: 2890000,
    stock: 6,
    sold: 21,
    tag: 'HOT',
    status: 'Đang bán',
    imageUrl: 'https://shopvnb.com/uploads/tin_tuc/giay-cau-long-yonex-65z3.webp',
    description: 'Mẫu giày thi đấu phổ biến của Yonex, êm chân và ổn định trong các pha di chuyển ngang.',
    level: 'Trung cấp'
  },
  {
    id: 14,
    name: 'Ống cầu Yonex Aerosensa 30',
    sku: 'YN-AS30',
    brand: 'Yonex',
    category: 'Phụ kiện',
    price: 740000,
    oldPrice: 820000,
    stock: 24,
    sold: 48,
    tag: 'HOT',
    status: 'Đang bán',
    imageUrl: 'https://cdn.blazimg.com/1200/product/2/5/250as30_0.webp',
    description: 'Ống 12 quả cầu lông lông vũ Yonex Aerosensa 30 cho tập luyện và thi đấu.',
    level: 'Mọi trình độ'
  },
  {
    id: 15,
    name: 'Cước cầu lông Yonex BG65',
    sku: 'YN-BG65',
    brand: 'Yonex',
    category: 'Phụ kiện',
    price: 180000,
    oldPrice: 220000,
    stock: 36,
    sold: 73,
    tag: 'SALE',
    status: 'Đang bán',
    imageUrl: 'https://www.yonex.com/media/catalog/product/b/g/bg65yx_004-1.png?quality=80&bg-color=248,248,248,0.75&fit=bounds&height=265&width=265&canvas=265:265',
    description: 'Dây cước bền bỉ, cảm giác đánh ổn định, phù hợp người chơi thường xuyên.',
    level: 'Mọi trình độ'
  },
  {
    id: 16,
    name: 'Quấn cán Victor GR262',
    sku: 'VICTOR-GR262',
    brand: 'Victor',
    category: 'Phụ kiện',
    price: 90000,
    oldPrice: 120000,
    stock: 42,
    sold: 86,
    tag: 'SALE',
    status: 'Đang bán',
    imageUrl: 'https://joybadminton.com/cdn/shop/files/VictorGR262-3AOvergrip_3pack.png?v=1728418540',
    description: 'Quấn cán chống trượt, thấm hút mồ hôi tốt, dùng cho vợt cầu lông và tennis.',
    level: 'Mọi trình độ'
  }
];

const productImageBySku: Record<string, string> = initialProducts.reduce((acc, product) => {
  if (product.imageUrl) acc[product.sku] = product.imageUrl;
  return acc;
}, {} as Record<string, string>);

const withProductImage = (product: Product): Product => ({
  ...product,
  imageUrl: product.imageUrl || productImageBySku[product.sku]
});

const mergeSeedProducts = (savedProducts: Product[]): Product[] => {
  const hydratedProducts = savedProducts.map(withProductImage);
  const savedSkus = new Set(hydratedProducts.map(product => product.sku));
  const missingSeedProducts = initialProducts.filter(product => !savedSkus.has(product.sku));
  return [...hydratedProducts, ...missingSeedProducts];
};

const orderStatusLabels: Record<Order['status'], string> = {
  pending: 'Chờ xác nhận',
  preparing: 'Đang chuẩn bị',
  shipping: 'Đang giao',
  done: 'Hoàn thành',
  cancel: 'Đã hủy',
  draft: 'Bản nháp'
};

const orderStatusFilters = [
  { label: 'Tất cả', value: 'Tất cả trạng thái' },
  { label: 'Chờ xác nhận', value: 'Chờ xác nhận' },
  { label: 'Đang chuẩn bị', value: 'Đang chuẩn bị' },
  { label: 'Đang giao', value: 'Đang giao' },
  { label: 'Hoàn thành', value: 'Hoàn thành' },
  { label: 'Đã hủy', value: 'Đã hủy' }
];

const getOrderNextStatus = (status: Order['status']): Order['status'] | null => {
  if (status === 'pending') return 'preparing';
  if (status === 'preparing') return 'shipping';
  if (status === 'shipping') return 'done';
  return null;
};

const getOrderNextActionLabel = (status: Order['status']) => {
  if (status === 'pending') return 'Xác nhận';
  if (status === 'preparing') return 'Giao vận chuyển';
  if (status === 'shipping') return 'Hoàn thành';
  return '';
};

const orderWorkflow = [
  { status: 'pending', title: 'Tiếp nhận đơn', description: 'Kiểm tra thông tin khách và sản phẩm.' },
  { status: 'preparing', title: 'Chuẩn bị hàng', description: 'Đan vợt, đóng gói và kiểm kho.' },
  { status: 'shipping', title: 'Bàn giao vận chuyển', description: 'Đơn đang trên đường tới người nhận.' },
  { status: 'done', title: 'Hoàn thành', description: 'Giao hàng thành công và chốt doanh thu.' }
] as const;

const getOrderStageIndex = (status: Order['status']) => {
  if (status === 'pending') return 0;
  if (status === 'preparing') return 1;
  if (status === 'shipping') return 2;
  if (status === 'done') return 3;
  return -1;
};

interface LineChartProps {
  values: number[];
  labels: string[];
  yMax: number;
  gradientId: string;
  suffix?: string;
  lineColor?: string;
}

function LineChart({
  values,
  labels,
  yMax,
  gradientId,
  suffix = 'M',
  lineColor = '#ff5b1b'
}: LineChartProps) {
  const width = 720;
  const height = 260;
  const pad = { l: 48, r: 18, t: 20, b: 34 };
  const chartWidth = width - pad.l - pad.r;
  const chartHeight = height - pad.t - pad.b;
  const safeValues = values.length > 0 ? values : [0];
  const maxValue = Math.max(yMax, ...safeValues, 1);
  const pointDenominator = Math.max(safeValues.length - 1, 1);
  const labelDenominator = Math.max(labels.length - 1, 1);
  const points = safeValues.map((value, index) => ({
    x: pad.l + (chartWidth * index) / pointDenominator,
    y: pad.t + chartHeight - (value / maxValue) * chartHeight
  }));
  const linePath = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - pad.b} L ${points[0].x} ${height - pad.b} Z`;

  return (
    <svg className="line-chart" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" role="img">
      <defs>
        <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={lineColor} stopOpacity=".24" />
          <stop offset="100%" stopColor={lineColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3, 4].map(step => {
        const y = pad.t + (chartHeight * step) / 4;
        const label = Math.round(maxValue - (step * maxValue) / 4);
        return (
          <g key={step}>
            <line x1={pad.l} x2={width - pad.r} y1={y} y2={y} className="line-chart-grid" />
            <text x="8" y={y + 3} className="line-chart-y-label">
              {label}{suffix}
            </text>
          </g>
        );
      })}
      <path className="line-chart-area" d={areaPath} fill={`url(#${gradientId})`} />
      <path className="line-chart-line" d={linePath} fill="none" stroke={lineColor} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((point, index) => (
        <circle
          key={`${point.x}-${index}`}
          cx={point.x}
          cy={point.y}
          r="4"
          className="line-chart-dot"
          style={{ stroke: lineColor, animationDelay: `${280 + index * 70}ms` }}
        />
      ))}
      {labels.map((label, index) => (
        <text key={`${label}-${index}`} x={pad.l + (chartWidth * index) / labelDenominator} y={height - 10} className="line-chart-x-label">
          {label}
        </text>
      ))}
    </svg>
  );
}

const initialOrders: Order[] = [
  {
    id: '#VB1048',
    customerName: 'Nguyễn Huy',
    customerPhone: '0905 332 118',
    customerEmail: 'nguyenhuy@gmail.com',
    customerAvatar: 'NH',
    address: 'Hải Châu, Đà Nẵng',
    date: '25/06/2026',
    time: '10:42',
    productCount: 1,
    paymentMethod: 'COD',
    totalAmount: 2390000,
    status: 'pending',
    products: [
      {
        name: 'Victor TK-HMR Pro 4U',
        sku: 'VICTOR-HMR-4U',
        quantity: 1,
        options: 'Căng 10.5kg',
        price: 2390000
      }
    ]
  },
  {
    id: '#VB1047',
    customerName: 'Mai Linh',
    customerPhone: '0911 782 006',
    customerEmail: 'mailinh@gmail.com',
    customerAvatar: 'ML',
    address: 'Quận 3, TP. Hồ Chí Minh',
    date: '25/06/2026',
    time: '09:18',
    productCount: 2,
    paymentMethod: 'Chuyển khoản',
    totalAmount: 1489000,
    status: 'preparing',
    products: [
      {
        name: 'Yonex Arcsaber 11 Play',
        sku: 'YN-ARC11P-4U',
        quantity: 1,
        options: 'Căng 10.0kg',
        price: 1190000
      },
      {
        name: 'Quấn cán Kumpoo chính hãng',
        sku: 'KP-GRIP',
        quantity: 3,
        options: 'Màu vàng',
        price: 99000
      }
    ]
  },
  {
    id: '#VB1046',
    customerName: 'Phạm Quang',
    customerPhone: '0935 197 220',
    customerEmail: 'phamquang@gmail.com',
    customerAvatar: 'PQ',
    address: 'Cầu Giấy, Hà Nội',
    date: '24/06/2026',
    time: '19:30',
    productCount: 1,
    paymentMethod: 'COD',
    totalAmount: 2750000,
    status: 'done',
    products: [
      {
        name: 'Giày Yonex Eclipsion Z3',
        sku: 'YN-SHOES-EZ3',
        quantity: 1,
        options: 'Size 42 · Trắng xanh',
        price: 2750000
      }
    ]
  },
  {
    id: '#VB1045',
    customerName: 'Trần Tú',
    customerPhone: '0987 451 833',
    customerEmail: 'trantu@gmail.com',
    customerAvatar: 'TT',
    address: 'Thanh Khê, Đà Nẵng',
    date: '24/06/2026',
    time: '17:22',
    productCount: 1,
    paymentMethod: 'COD',
    totalAmount: 1490000,
    status: 'pending',
    products: [
      {
        name: 'Lining Axforce Cannon 4U',
        sku: 'LN-CANNON-4U',
        quantity: 1,
        options: 'Căng 11.0kg',
        price: 1490000
      }
    ]
  },
  {
    id: '#VB1044',
    customerName: 'Hoàng Phúc',
    customerPhone: '0901 122 904',
    customerEmail: 'phuc.hoang@gmail.com',
    customerAvatar: 'HP',
    address: 'Quận 1, TP. Hồ Chí Minh',
    date: '24/06/2026',
    time: '15:04',
    productCount: 3,
    paymentMethod: 'VNPay',
    totalAmount: 3128000,
    status: 'cancel',
    products: [
      {
        name: 'Yonex Astrox 88D Game',
        sku: 'YN-AX88D-4U',
        quantity: 1,
        options: 'Căng 10.5kg',
        price: 3390000
      }
    ]
  }
];

const initialCustomers: Customer[] = [
  {
    id: 1,
    name: 'Nguyễn Huy',
    email: 'nguyenhuy@gmail.com',
    phone: '0905 332 118',
    avatar: 'NH',
    tag: 'VIP',
    ordersCount: 18,
    totalSpent: 24850000,
    lastPurchase: 'Hôm nay',
    points: 2485
  },
  {
    id: 2,
    name: 'Mai Linh',
    email: 'mailinh@gmail.com',
    phone: '0911 782 006',
    avatar: 'ML',
    tag: 'Khách mới',
    ordersCount: 2,
    totalSpent: 2178000,
    lastPurchase: 'Hôm nay',
    points: 217
  },
  {
    id: 3,
    name: 'Phạm Quang',
    email: 'phamquang@gmail.com',
    phone: '0935 197 220',
    avatar: 'PQ',
    tag: 'Quay lại',
    ordersCount: 7,
    totalSpent: 9405000,
    lastPurchase: '24/06/2026',
    points: 940
  },
  {
    id: 4,
    name: 'Trần Tú',
    email: 'trantu@gmail.com',
    phone: '0987 451 833',
    avatar: 'TT',
    tag: 'Quay lại',
    ordersCount: 5,
    totalSpent: 6720000,
    lastPurchase: '24/06/2026',
    points: 672
  },
  {
    id: 5,
    name: 'Hoàng Phúc',
    email: 'phuc.hoang@gmail.com',
    phone: '0901 122 904',
    avatar: 'HP',
    tag: 'Khách mới',
    ordersCount: 1,
    totalSpent: 3128000,
    lastPurchase: '24/06/2026',
    points: 312
  }
];

const initialPromotions: Promotion[] = [
  {
    id: 1,
    code: 'VOTMOI25',
    title: 'Giảm 25%',
    description: 'Áp dụng cho vợt cầu lông chọn lọc',
    type: 'percent',
    value: 25,
    usedCount: 68,
    maxUses: 100,
    expiryDays: 5,
    status: 'done'
  },
  {
    id: 2,
    code: 'FREESHIP499',
    title: 'Freeship',
    description: 'Miễn phí vận chuyển đơn từ 499.000đ',
    type: 'freeship',
    value: 0,
    usedCount: 205,
    maxUses: 500,
    expiryDays: 16,
    status: 'done'
  },
  {
    id: 3,
    code: 'GIAYHE2026',
    title: 'Giảm 300K',
    description: 'Đơn giày cầu lông từ 2.000.000đ',
    type: 'amount',
    value: 300000,
    usedCount: 34,
    maxUses: 80,
    expiryDays: 8,
    status: 'done'
  },
  {
    id: 4,
    code: 'FLASH30',
    title: 'Flash Sale 30%',
    description: 'Khung giờ vàng cuối tuần',
    type: 'percent',
    value: 30,
    usedCount: 0,
    maxUses: 120,
    expiryDays: 0,
    status: 'shipping',
    startDate: '27/06'
  }
];

const initialBlocks: ContentBlock[] = [
  { id: '1', icon: 'panel-top', title: 'Banner chính', subtitle: '3 slide · Bộ sưu tập mới & khuyến mãi', checked: true },
  { id: '2', icon: 'flame', title: 'Sản phẩm bán chạy', subtitle: 'Hiển thị 5 sản phẩm nổi bật', checked: true },
  { id: '3', icon: 'layout-grid', title: 'Danh mục sản phẩm', subtitle: '8 nhóm sản phẩm cầu lông', checked: true },
  { id: '4', icon: 'timer', title: 'Flash Sale cuối tuần', subtitle: '2 sản phẩm · Đếm ngược tự động', checked: true },
  { id: '5', icon: 'badge-check', title: 'Dịch vụ tại cửa hàng', subtitle: 'Hàng chính hãng, tư vấn, đan vợt, COD', checked: true },
  { id: '6', icon: 'newspaper', title: 'Bài viết tư vấn', subtitle: 'Đang tắt trên trang chủ', checked: false }
];

const initialPosts: Post[] = [
  { id: 1, icon: 'swords', title: 'Cách chọn vợt cầu lông theo lực cổ tay', excerpt: 'Hướng dẫn người mới chọn trọng lượng, độ cứng và điểm cân bằng.', date: '23/06/2026', views: 842, status: 'done' },
  { id: 2, icon: 'circle-gauge', title: 'Nên căng vợt bao nhiêu kg là phù hợp?', excerpt: 'Phân biệt các mức 9.5kg đến 12kg theo trình độ và lực tay.', date: '18/06/2026', views: 1304, status: 'done' },
  { id: 3, icon: 'footprints', title: '5 tiêu chí chọn giày cầu lông chống lật', excerpt: 'Đế giày, độ bám, đệm và độ ôm chân cho người chơi phong trào.', date: '15/06/2026', views: 0, status: 'draft' },
  { id: 4, icon: 'badge-check', title: 'Cách kiểm tra vợt cầu lông chính hãng', excerpt: 'Những dấu hiệu quan trọng trước khi nhận hàng.', date: '10/06/2026', views: 659, status: 'done' }
];

const initialQuickPages: QuickPage[] = [
  { id: 1, title: 'Giới thiệu VietBad Store', slug: '/gioi-thieu' },
  { id: 2, title: 'Chính sách bảo mật', slug: '/chinh-sach-bao-mat' },
  { id: 3, title: 'Chính sách thanh toán', slug: '/chinh-sach-thanh-toan' },
  { id: 4, title: 'Chính sách đổi trả', slug: '/chinh-sach-doi-tra' },
  { id: 5, title: 'Hệ thống cửa hàng', slug: '/he-thong-cua-hang' },
  { id: 6, title: 'Liên hệ hỗ trợ', slug: '/lien-he' }
];

export default function App() {
  // Navigation states
  const [activePage, setActivePage] = useState<string>('dashboard');
  const [isIntroLoading, setIsIntroLoading] = useState<boolean>(true);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsIntroLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Core records lists (persisted in localStorage)
  const [categories, setCategories] = useState<Category[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('vietbad_categories');
      return saved ? JSON.parse(saved) : initialCategories;
    }
    return initialCategories;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('vietbad_products');
    return saved ? mergeSeedProducts(JSON.parse(saved)) : initialProducts;
  });
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('vietbad_orders');
    return saved ? JSON.parse(saved) : initialOrders;
  });
  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem('vietbad_customers');
    return saved ? JSON.parse(saved) : initialCustomers;
  });
  const [promotions, setPromotions] = useState<Promotion[]>(() => {
    const saved = localStorage.getItem('vietbad_promotions');
    return saved ? JSON.parse(saved) : initialPromotions;
  });
  const [blocks, setBlocks] = useState<ContentBlock[]>(() => {
    const saved = localStorage.getItem('vietbad_blocks');
    return saved ? JSON.parse(saved) : initialBlocks;
  });
  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('vietbad_posts');
    return saved ? JSON.parse(saved) : initialPosts;
  });
  const [quickPages, setQuickPages] = useState<QuickPage[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('vietbad_quickpages');
      return saved ? JSON.parse(saved) : initialQuickPages;
    }
    return initialQuickPages;
  });

  // Settings states
  const [storeName, setStoreName] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('vietbad_settings_name') || 'VIETBAD STORE';
    }
    return 'VIETBAD STORE';
  });
  const [storePhone, setStorePhone] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('vietbad_settings_phone') || '0909 999 999';
    }
    return '0909 999 999';
  });
  const [storeEmail, setStoreEmail] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('vietbad_settings_email') || 'support@vietbad.vn';
    }
    return 'support@vietbad.vn';
  });
  const [storeTax, setStoreTax] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('vietbad_settings_tax') || '';
    }
    return '';
  });
  const [storeAddress, setStoreAddress] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('vietbad_settings_address') || 'Đà Nẵng, Việt Nam';
    }
    return 'Đà Nẵng, Việt Nam';
  });
  const [storeDesc, setStoreDesc] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('vietbad_settings_desc') || 'Chúng tôi cung cấp vợt, giày và phụ kiện cầu lông chính hãng, giúp bạn chọn đúng sản phẩm cho phong cách chơi của mình.';
    }
    return 'Chúng tôi cung cấp vợt, giày và phụ kiện cầu lông chính hãng, giúp bạn chọn đúng sản phẩm cho phong cách chơi của mình.';
  });
  const [freeShipThreshold, setFreeShipThreshold] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('vietbad_settings_freeship') || '499.000';
    }
    return '499.000';
  });
  const [allowCod, setAllowCod] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const val = localStorage.getItem('vietbad_settings_allow_cod');
      return val !== null ? val === 'true' : true;
    }
    return true;
  });
  const [autoConfirm, setAutoConfirm] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const val = localStorage.getItem('vietbad_settings_auto_confirm');
      return val !== null ? val === 'true' : false;
    }
    return false;
  });
  const [twoFactor, setTwoFactor] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const val = localStorage.getItem('vietbad_settings_two_factor');
      return val !== null ? val === 'true' : true;
    }
    return true;
  });

  // Global search & filters states
  const [globalSearchVal, setGlobalSearchVal] = useState<string>('');
  const [productSearch, setProductSearch] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('');
  const [stockFilter, setStockFilter] = useState<string>('');
  const [orderSearch, setOrderSearch] = useState<string>('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('Tất cả trạng thái');

  // Product modal / CRUD states
  const [productModalOpen, setProductModalOpen] = useState<boolean>(false);
  const [activeModalTab, setActiveModalTab] = useState<string>('basic');
  const [editingProductId, setEditingProductId] = useState<number | null>(null);

  // Temp form values for editing/adding product
  const [pName, setPName] = useState<string>('');
  const [pCategory, setPCategory] = useState<string>('Vợt cầu lông');
  const [pBrand, setPBrand] = useState<string>('Victor');
  const [pTag, setPTag] = useState<string>('HOT');
  const [pOldPrice, setPOldPrice] = useState<number>(2990000);
  const [pPrice, setPPrice] = useState<number>(2390000);
  const [pSku, setPSku] = useState<string>('');
  const [pStock, setPStock] = useState<number>(5);
  const [pDescription, setPDescription] = useState<string>('');
  const [pWeight, setPWeight] = useState<string>('4U');
  const [pBalance, setPBalance] = useState<string>('295 mm - Hơi nặng đầu');
  const [pStiffness, setPStiffness] = useState<string>('Trung bình');
  const [pMaxTension, setPMaxTension] = useState<string>('31 lbs / 14 kg');
  const [pSwingweight, setPSwingweight] = useState<string>('84 kg/cm²');
  const [pLength, setPLength] = useState<string>('675 mm');
  const [pPlayStyle, setPPlayStyle] = useState<string>('Tấn công');
  const [pLevel, setPLevel] = useState<string>('Người mới');

  // Category modal / CRUD states
  const [categoryModalOpen, setCategoryModalOpen] = useState<boolean>(false);
  const [editingCategoryId, setEditingCategoryId] = useState<number | null>(null);
  const [catName, setCatName] = useState<string>('');
  const [catDesc, setCatDesc] = useState<string>('');
  const [catIcon, setCatIcon] = useState<string>('package');

  // Post modal / CRUD states
  const [postModalOpen, setPostModalOpen] = useState<boolean>(false);
  const [editingPostId, setEditingPostId] = useState<number | null>(null);
  const [postTitle, setPostTitle] = useState<string>('');
  const [postExcerpt, setPostExcerpt] = useState<string>('');
  const [postStatus, setPostStatus] = useState<'done' | 'draft'>('done');

  // Quick Page modal / CRUD states
  const [pageModalOpen, setPageModalOpen] = useState<boolean>(false);
  const [editingPageId, setEditingPageId] = useState<number | null>(null);
  const [pageTitle, setPageTitle] = useState<string>('');
  const [pageSlug, setPageSlug] = useState<string>('');

  // Promo modal states
  const [promoModalOpen, setPromoModalOpen] = useState<boolean>(false);
  const [promoCode, setPromoCode] = useState<string>('');
  const [promoDiscountType, setPromoDiscountType] = useState<'percent' | 'amount' | 'freeship'>('percent');
  const [promoValue, setPromoValue] = useState<number>(25);
  const [promoMaxUses, setPromoMaxUses] = useState<number>(100);
  const [promoStartDate, setPromoStartDate] = useState<string>('25/06');
  const [promoEndDate, setPromoEndDate] = useState<string>('30/06');
  const [promoApplyTo, setPromoApplyTo] = useState<string>('Vợt cầu lông');

  // Order drawer states
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orderDrawerOpen, setOrderDrawerOpen] = useState<boolean>(false);

  // Customer drawer states
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customerDrawerOpen, setCustomerDrawerOpen] = useState<boolean>(false);

  // Customer modal / CRUD states
  const [customerModalOpen, setCustomerModalOpen] = useState<boolean>(false);
  const [editingCustomerId, setEditingCustomerId] = useState<number | null>(null);
  const [custName, setCustName] = useState<string>('');
  const [custEmail, setCustEmail] = useState<string>('');
  const [custPhone, setCustPhone] = useState<string>('');
  const [custTag, setCustTag] = useState<'VIP' | 'Khách mới' | 'Quay lại'>('Khách mới');

  // Search / filter states for the remaining pages
  const [customerSearch, setCustomerSearch] = useState<string>('');
  const [customerTagFilter, setCustomerTagFilter] = useState<string>('Tất cả nhóm');
  const [categorySearch, setCategorySearch] = useState<string>('');
  const [contentSearch, setContentSearch] = useState<string>('');
  const [contentTypeFilter, setContentTypeFilter] = useState<string>('Tất cả nội dung');
  const [promoStatusFilter, setPromoStatusFilter] = useState<string>('Tất cả chương trình');

  // Pagination & bulk-select states
  const [productPage, setProductPage] = useState<number>(1);
  const productPageSize = 8;
  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);
  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([]);

  // Dashboard / report period selectors
  const [dashRange, setDashRange] = useState<string>('7 ngày');
  const [reportPeriod, setReportPeriod] = useState<string>('Tháng 06/2026');
  const [reportChannel, setReportChannel] = useState<string>('Tất cả kênh bán');

  // Homepage drag-to-reorder + add-block states
  const [draggedBlockId, setDraggedBlockId] = useState<string | null>(null);
  const [blockModalOpen, setBlockModalOpen] = useState<boolean>(false);
  const [newBlockTitle, setNewBlockTitle] = useState<string>('');
  const [newBlockSubtitle, setNewBlockSubtitle] = useState<string>('');

  // Toast state
  const [toastText, setToastText] = useState<string>('');
  const [showToast, setShowToast] = useState<boolean>(false);

  // Save state helpers to localStorage
  useEffect(() => {
    localStorage.setItem('vietbad_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('vietbad_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('vietbad_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('vietbad_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('vietbad_promotions', JSON.stringify(promotions));
  }, [promotions]);

  useEffect(() => {
    localStorage.setItem('vietbad_blocks', JSON.stringify(blocks));
  }, [blocks]);

  useEffect(() => {
    localStorage.setItem('vietbad_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('vietbad_quickpages', JSON.stringify(quickPages));
  }, [quickPages]);

  useEffect(() => {
    localStorage.setItem('vietbad_settings_name', storeName);
    localStorage.setItem('vietbad_settings_phone', storePhone);
    localStorage.setItem('vietbad_settings_email', storeEmail);
    localStorage.setItem('vietbad_settings_tax', storeTax);
    localStorage.setItem('vietbad_settings_address', storeAddress);
    localStorage.setItem('vietbad_settings_desc', storeDesc);
    localStorage.setItem('vietbad_settings_freeship', freeShipThreshold);
    localStorage.setItem('vietbad_settings_allow_cod', String(allowCod));
    localStorage.setItem('vietbad_settings_auto_confirm', String(autoConfirm));
    localStorage.setItem('vietbad_settings_two_factor', String(twoFactor));
  }, [storeName, storePhone, storeEmail, storeTax, storeAddress, storeDesc, freeShipThreshold, allowCod, autoConfirm, twoFactor]);

  // Toast triggers
  const triggerToast = (text: string) => {
    setToastText(text);
    setShowToast(true);
  };

  useEffect(() => {
    if (showToast) {
      const t = setTimeout(() => setShowToast(false), 2400);
      return () => clearTimeout(t);
    }
  }, [showToast]);

  // Page title mapping helper
  const pageMeta = useMemo(() => {
    switch (activePage) {
      case 'dashboard':
        return { title: 'Tổng quan cửa hàng', subtitle: 'Theo dõi hoạt động kinh doanh hôm nay' };
      case 'reports':
        return { title: 'Báo cáo kinh doanh', subtitle: 'Doanh thu, sản phẩm và hiệu suất bán hàng' };
      case 'orders':
        return { title: 'Quản lý đơn hàng', subtitle: 'Xử lý và theo dõi trạng thái đơn hàng' };
      case 'products':
        return { title: 'Quản lý sản phẩm', subtitle: 'Vợt, giày, quần áo, túi và phụ kiện' };
      case 'categories':
        return { title: 'Danh mục sản phẩm', subtitle: 'Tổ chức nhóm sản phẩm trên cửa hàng' };
      case 'customers':
        return { title: 'Khách hàng', subtitle: 'Hồ sơ, lịch sử mua hàng và phân nhóm' };
      case 'promotions':
        return { title: 'Khuyến mãi', subtitle: 'Mã giảm giá, flash sale và ưu đãi' };
      case 'homepage':
        return { title: 'Giao diện trang chủ', subtitle: 'Quản lý banner và các khối nội dung' };
      case 'content':
        return { title: 'Nội dung website', subtitle: 'Bài viết, trang chính sách và SEO' };
      case 'settings':
        return { title: 'Cài đặt cửa hàng', subtitle: 'Thông tin, vận chuyển và phân quyền' };
      default:
        return { title: 'VietBad CMS', subtitle: 'Hệ thống quản trị thương mại' };
    }
  }, [activePage]);

  // Money formatting
  const formatMoney = (n: number) => {
    return Number(n || 0).toLocaleString('vi-VN') + 'đ';
  };

  const getCategoryIcon = (iconName: string, size = 36, className = "text-gray-800") => {
    switch (iconName) {
      case 'store':
        return <Store size={size} className={className} />;
      case 'shirt':
        return <Shirt size={size} className={className} />;
      case 'backpack':
        return <Backpack size={size} className={className} />;
      case 'pocket':
        return <Pocket size={size} className={className} />;
      case 'layers':
        return <Layers size={size} className={className} />;
      default:
        return <Package size={size} className={className} />;
    }
  };

  // Dashboard revenue chart series, switched by the range selector
  const dashSeries = useMemo(() => {
    if (dashRange === '30 ngày') {
      return {
        values: [8, 12, 10, 15, 13, 19, 17, 22, 20, 26, 24, 31],
        labels: ['01', '03', '06', '09', '12', '15', '18', '21', '24', '27', '29', '30'],
        yMax: 40,
        suffix: 'M'
      };
    }
    if (dashRange === '12 tháng') {
      return {
        values: [62, 71, 68, 84, 92, 88, 103, 97, 110, 121, 116, 129],
        labels: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
        yMax: 140,
        suffix: 'M'
      };
    }
    return {
      values: [12, 18, 16, 27, 23, 35, 31],
      labels: ['19/06', '20/06', '21/06', '22/06', '23/06', '24/06', '25/06'],
      yMax: 40,
      suffix: 'M'
    };
  }, [dashRange]);

  // Report chart series, switched by the period/channel selectors
  const reportSeries = useMemo(() => {
    const channelScale =
      reportChannel === 'Website'
        ? 0.62
        : reportChannel === 'Cửa hàng'
        ? 0.27
        : reportChannel === 'Facebook'
        ? 0.18
        : 1;
    const base =
      reportPeriod === 'Năm 2026'
        ? [62, 71, 68, 84, 92, 88, 103, 97, 110, 121, 116, 129]
        : reportPeriod === 'Quý II/2026'
        ? [78, 91, 86, 102, 97, 118, 112, 124, 119, 131, 127, 142]
        : reportPeriod === 'Tháng 05/2026'
        ? [6, 11, 9, 14, 16, 13, 21, 19, 24, 22, 29, 27]
        : [8, 13, 10, 17, 19, 16, 24, 22, 28, 25, 34, 31];
    const labels =
      reportPeriod === 'Năm 2026'
        ? ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12']
        : ['01', '03', '05', '08', '10', '12', '15', '17', '20', '22', '24', '25'];
    const values = base.map(v => Math.round(v * channelScale));
    const yMax = Math.ceil((Math.max(...values) * 1.1) / 10) * 10 || 40;
    return { values, labels, yMax };
  }, [reportPeriod, reportChannel]);

  // Shortcuts: ESC to close modales, and Cmd+K / Ctrl+K to search
  useEffect(() => {
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const mainSearch = document.getElementById('globalSearch');
        if (mainSearch) mainSearch.focus();
      }
      if (e.key === 'Escape') {
        setProductModalOpen(false);
        setPromoModalOpen(false);
        setOrderDrawerOpen(false);
        setCustomerDrawerOpen(false);
        setCustomerModalOpen(false);
        setCategoryModalOpen(false);
        setPostModalOpen(false);
        setPageModalOpen(false);
        setBlockModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filtered lists computation
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch =
        p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
        p.sku.toLowerCase().includes(productSearch.toLowerCase());
      const matchesCategory = !categoryFilter || p.category === categoryFilter;
      const matchesStock =
        !stockFilter || (stockFilter === 'low' ? p.stock <= 5 : p.stock > 5);
      return matchesSearch && matchesCategory && matchesStock;
    });
  }, [products, productSearch, categoryFilter, stockFilter]);

  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      const matchesSearch =
        o.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
        o.customerName.toLowerCase().includes(orderSearch.toLowerCase()) ||
        o.customerPhone.includes(orderSearch);
      
      let matchesStatus = true;
      if (orderStatusFilter !== 'Tất cả trạng thái') {
        const mappedStatus =
          orderStatusFilter === 'Chờ xác nhận'
            ? 'pending'
            : orderStatusFilter === 'Đang chuẩn bị'
            ? 'preparing'
            : orderStatusFilter === 'Đang giao'
            ? 'shipping'
            : orderStatusFilter === 'Hoàn thành'
            ? 'done'
            : 'cancel';
        matchesStatus = o.status === mappedStatus;
      }
      return matchesSearch && matchesStatus;
    });
  }, [orders, orderSearch, orderStatusFilter]);

  const orderStats = useMemo(() => {
    const activeOrders = orders.filter(o => o.status !== 'cancel');
    return {
      pending: orders.filter(o => o.status === 'pending').length,
      preparing: orders.filter(o => o.status === 'preparing').length,
      shipping: orders.filter(o => o.status === 'shipping').length,
      done: orders.filter(o => o.status === 'done').length,
      cancel: orders.filter(o => o.status === 'cancel').length,
      needsAction: orders.filter(o => o.status === 'pending' || o.status === 'preparing').length,
      revenue: activeOrders.reduce((sum, o) => sum + o.totalAmount, 0)
    };
  }, [orders]);

  const filteredCustomers = useMemo(() => {
    return customers.filter(c => {
      const q = customerSearch.toLowerCase().trim();
      const matchesSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.includes(customerSearch.trim());
      const matchesTag =
        customerTagFilter === 'Tất cả nhóm' ||
        (customerTagFilter === 'Khách VIP' && c.tag === 'VIP') ||
        (customerTagFilter === 'Khách mới' && c.tag === 'Khách mới') ||
        (customerTagFilter === 'Khách quay lại' && c.tag === 'Quay lại');
      return matchesSearch && matchesTag;
    });
  }, [customers, customerSearch, customerTagFilter]);

  const filteredCategories = useMemo(() => {
    const q = categorySearch.toLowerCase().trim();
    if (!q) return categories;
    return categories.filter(
      c => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)
    );
  }, [categories, categorySearch]);

  const filteredPosts = useMemo(() => {
    return posts.filter(p => {
      const q = contentSearch.toLowerCase().trim();
      const matchesSearch =
        !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
      const matchesType =
        contentTypeFilter === 'Tất cả nội dung' || contentTypeFilter === 'Bài viết';
      return matchesSearch && matchesType;
    });
  }, [posts, contentSearch, contentTypeFilter]);

  const filteredPromotions = useMemo(() => {
    if (promoStatusFilter === 'Tất cả chương trình') return promotions;
    return promotions.filter(p => {
      if (promoStatusFilter === 'Đang chạy') return p.status === 'done';
      if (promoStatusFilter === 'Sắp diễn ra') return p.status !== 'done';
      if (promoStatusFilter === 'Đã kết thúc') return p.usedCount >= p.maxUses;
      return true;
    });
  }, [promotions, promoStatusFilter]);

  // Product pagination derived values
  const productTotalPages = Math.max(1, Math.ceil(filteredProducts.length / productPageSize));
  const pagedProducts = useMemo(() => {
    const start = (productPage - 1) * productPageSize;
    return filteredProducts.slice(start, start + productPageSize);
  }, [filteredProducts, productPage]);

  // Keep the current page valid when filters shrink the list
  useEffect(() => {
    if (productPage > productTotalPages) setProductPage(productTotalPages);
  }, [productTotalPages, productPage]);

  // Reset to first page whenever the product filters change
  useEffect(() => {
    setProductPage(1);
  }, [productSearch, categoryFilter, stockFilter]);

  // Dashboard KPIs computed from live data
  const dashboardStats = useMemo(() => {
    const revenue = orders
      .filter(o => o.status !== 'cancel')
      .reduce((acc, o) => acc + o.totalAmount, 0);
    const lowStock = products.filter(p => p.stock <= 5).length;
    const totalStock = products.reduce((acc, p) => acc + p.stock, 0);
    const newCustomers = customers.filter(c => c.tag === 'Khách mới').length;
    return {
      revenue,
      orderCount: orders.length,
      pendingCount: orders.filter(o => o.status === 'pending').length,
      customerCount: customers.length,
      newCustomers,
      productCount: products.length,
      lowStock,
      totalStock
    };
  }, [orders, products, customers]);

  // Revenue split by category (for the donut chart legend)
  const categoryRevenue = useMemo(() => {
    const totals: Record<string, number> = {};
    products.forEach(p => {
      totals[p.category] = (totals[p.category] || 0) + p.price * p.sold;
    });
    const grand = Object.values(totals).reduce((a, b) => a + b, 0) || 1;
    return Object.entries(totals)
      .map(([name, value]) => ({ name, value, percent: Math.round((value / grand) * 100) }))
      .sort((a, b) => b.value - a.value);
  }, [products]);

  // Add or Edit Product action
  const handleEditProductClick = (p: Product) => {
    setEditingProductId(p.id);
    setPName(p.name);
    setPCategory(p.category);
    setPBrand(p.brand);
    setPTag(p.tag || '');
    setPOldPrice(p.oldPrice);
    setPPrice(p.price);
    setPSku(p.sku);
    setPStock(p.stock);
    setPDescription(p.description || '');
    setPWeight(p.weight || '4U');
    setPBalance(p.balance || '');
    setPStiffness(p.stiffness || 'Trung bình');
    setPMaxTension(p.maxTension || '');
    setPSwingweight(p.swingweight || '');
    setPLength(p.length || '675 mm');
    setPPlayStyle(p.playStyle || 'Cân bằng');
    setPLevel(p.level || 'Người mới');
    setActiveModalTab('basic');
    setProductModalOpen(true);
  };

  const handleCreateProductClick = () => {
    setEditingProductId(null);
    setPName('');
    setPCategory('Vợt cầu lông');
    setPBrand('Victor');
    setPTag('HOT');
    setPOldPrice(2990000);
    setPPrice(2390000);
    setPSku('');
    setPStock(5);
    setPDescription('');
    setPWeight('4U');
    setPBalance('295 mm - Hơi nặng đầu');
    setPStiffness('Trung bình');
    setPMaxTension('31 lbs / 14 kg');
    setPSwingweight('84 kg/cm²');
    setPLength('675 mm');
    setPPlayStyle('Tấn công');
    setPLevel('Người mới');
    setActiveModalTab('basic');
    setProductModalOpen(true);
  };

  const handleProductFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!pName.trim()) {
      triggerToast('Vui lòng điền tên sản phẩm!');
      return;
    }

    const generatedSku = pSku.trim() || 'VB-' + Math.floor(Math.random() * 900000 + 100000);

    const productPayload: Product = {
      id: editingProductId || Date.now(),
      name: pName,
      sku: generatedSku,
      brand: pBrand,
      category: pCategory,
      price: Number(pPrice),
      oldPrice: Number(pOldPrice),
      stock: Number(pStock),
      sold: editingProductId ? (products.find(x => x.id === editingProductId)?.sold || 0) : 0,
      tag: pTag,
      status: 'Đang bán',
      imageUrl: editingProductId ? products.find(x => x.id === editingProductId)?.imageUrl : productImageBySku[generatedSku],
      description: pDescription,
      weight: pWeight,
      balance: pBalance,
      stiffness: pStiffness,
      maxTension: pMaxTension,
      swingweight: pSwingweight,
      length: pLength,
      playStyle: pPlayStyle,
      level: pLevel
    };

    if (editingProductId !== null) {
      setProducts(prev => prev.map(p => (p.id === editingProductId ? productPayload : p)));
      triggerToast('Đã cập nhật sản phẩm thành công');
    } else {
      setProducts(prev => [productPayload, ...prev]);
      triggerToast('Đã thêm sản phẩm mới thành công');
    }

    setProductModalOpen(false);
  };

  const handleDeleteProduct = (id: number) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
      triggerToast('Đã xóa sản phẩm thành công');
    }
  };

  // Category operations
  const handleCreateCategoryClick = () => {
    setEditingCategoryId(null);
    setCatName('');
    setCatDesc('');
    setCatIcon('package');
    setCategoryModalOpen(true);
  };

  const handleEditCategoryClick = (c: Category) => {
    setEditingCategoryId(c.id);
    setCatName(c.name);
    setCatDesc(c.description);
    setCatIcon(c.icon);
    setCategoryModalOpen(true);
  };

  const handleCategoryFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) {
      triggerToast('Vui lòng điền tên danh mục!');
      return;
    }

    const payload: Category = {
      id: editingCategoryId || Date.now(),
      name: catName.trim(),
      description: catDesc.trim(),
      icon: catIcon
    };

    if (editingCategoryId !== null) {
      const oldCat = categories.find(c => c.id === editingCategoryId);
      if (oldCat && oldCat.name !== payload.name) {
        setProducts(prev =>
          prev.map(p => (p.category === oldCat.name ? { ...p, category: payload.name } : p))
        );
      }
      setCategories(prev => prev.map(c => (c.id === editingCategoryId ? payload : c)));
      triggerToast('Cập nhật danh mục thành công');
    } else {
      setCategories(prev => [...prev, payload]);
      triggerToast('Thêm danh mục mới thành công');
    }
    setCategoryModalOpen(false);
  };

  const handleDeleteCategory = (id: number) => {
    const targetCat = categories.find(c => c.id === id);
    if (!targetCat) return;

    const count = products.filter(p => p.category === targetCat.name).length;
    if (count > 0) {
      alert(`Không thể xóa danh mục "${targetCat.name}" vì đang có ${count} sản phẩm thuộc danh mục này. Vui lòng chuyển các sản phẩm sang danh mục khác trước.`);
      return;
    }

    if (window.confirm(`Bạn có chắc chắn muốn xóa danh mục "${targetCat.name}"?`)) {
      setCategories(prev => prev.filter(c => c.id !== id));
      triggerToast('Xóa danh mục thành công');
    }
  };

  // Post operations
  const handleCreatePostClick = () => {
    setEditingPostId(null);
    setPostTitle('');
    setPostExcerpt('');
    setPostStatus('done');
    setPostModalOpen(true);
  };

  const handleEditPostClick = (p: Post) => {
    setEditingPostId(p.id);
    setPostTitle(p.title);
    setPostExcerpt(p.excerpt);
    setPostStatus(p.status);
    setPostModalOpen(true);
  };

  const handlePostFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!postTitle.trim()) {
      triggerToast('Vui lòng điền tiêu đề bài viết!');
      return;
    }

    const payload: Post = {
      id: editingPostId || Date.now(),
      icon: 'swords',
      title: postTitle.trim(),
      excerpt: postExcerpt.trim(),
      date: editingPostId ? (posts.find(x => x.id === editingPostId)?.date || '26/06/2026') : '26/06/2026',
      views: editingPostId ? (posts.find(x => x.id === editingPostId)?.views || 0) : 0,
      status: postStatus
    };

    if (editingPostId !== null) {
      setPosts(prev => prev.map(p => (p.id === editingPostId ? payload : p)));
      triggerToast('Cập nhật bài viết thành công');
    } else {
      setPosts(prev => [payload, ...prev]);
      triggerToast('Thêm bài viết mới thành công');
    }
    setPostModalOpen(false);
  };

  const handleDeletePost = (id: number) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa bài viết này?')) {
      setPosts(prev => prev.filter(p => p.id !== id));
      triggerToast('Xóa bài viết thành công');
    }
  };

  // Quick Page operations
  const handleCreatePageClick = () => {
    setEditingPageId(null);
    setPageTitle('');
    setPageSlug('');
    setPageModalOpen(true);
  };

  const handleEditPageClick = (page: QuickPage) => {
    setEditingPageId(page.id);
    setPageTitle(page.title);
    setPageSlug(page.slug);
    setPageModalOpen(true);
  };

  const handlePageFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!pageTitle.trim() || !pageSlug.trim()) {
      triggerToast('Vui lòng điền đầy đủ tiêu đề và slug!');
      return;
    }

    const payload: QuickPage = {
      id: editingPageId || Date.now(),
      title: pageTitle.trim(),
      slug: pageSlug.trim().startsWith('/') ? pageSlug.trim() : '/' + pageSlug.trim()
    };

    if (editingPageId !== null) {
      setQuickPages(prev => prev.map(p => (p.id === editingPageId ? payload : p)));
      triggerToast('Cập nhật trang tĩnh thành công');
    } else {
      setQuickPages(prev => [...prev, payload]);
      triggerToast('Thêm trang tĩnh mới thành công');
    }
    setPageModalOpen(false);
  };

  const handleDeletePage = (id: number) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa trang này?')) {
      setQuickPages(prev => prev.filter(p => p.id !== id));
      triggerToast('Xóa trang tĩnh thành công');
    }
  };

  const handlePrintOrder = (order: Order | null) => {
    if (!order) {
      triggerToast('Vui lòng mở chi tiết một đơn hàng để in!');
      return;
    }
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      triggerToast('Không thể mở cửa sổ in. Vui lòng tắt trình chặn popup.');
      return;
    }

    const htmlContent = `
      <html>
        <head>
          <title>Hóa đơn ${order.id}</title>
          <style>
            body { font-family: 'Be Vietnam Pro', system-ui, sans-serif; padding: 30px; color: #333; }
            .header { display: flex; justify-content: space-between; border-bottom: 2px solid #333; padding-bottom: 15px; margin-bottom: 20px; }
            .store-info { line-height: 1.5; }
            .order-info { text-align: right; line-height: 1.5; }
            .details { width: 100%; border-collapse: collapse; margin-top: 20px; }
            .details th, .details td { padding: 12px; border-bottom: 1px solid #ddd; text-align: left; }
            .details th { background-color: #f8f9fa; }
            .total { font-size: 1.2em; font-weight: bold; text-align: right; margin-top: 20px; }
            .footer { text-align: center; margin-top: 40px; font-size: 0.9em; color: #666; border-top: 1px solid #eee; padding-top: 20px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="store-info">
              <h2>${storeName}</h2>
              <p>Hotline: ${storePhone}<br>Email: ${storeEmail}<br>Địa chỉ: ${storeAddress}</p>
            </div>
            <div class="order-info">
              <h2>HÓA ĐƠN BÁN HÀNG</h2>
              <p><b>Mã đơn:</b> ${order.id}<br><b>Ngày đặt:</b> ${order.date} ${order.time}</p>
            </div>
          </div>
          <div>
            <h3>Thông tin khách hàng</h3>
            <p><b>Họ tên:</b> ${order.customerName}<br><b>Điện thoại:</b> ${order.customerPhone}<br><b>Địa chỉ nhận hàng:</b> ${order.address}</p>
          </div>
          <table class="details">
            <thead>
              <tr>
                <th>Sản phẩm</th>
                <th>Yêu cầu</th>
                <th>Số lượng</th>
                <th>Đơn giá</th>
                <th>Thành tiền</th>
              </tr>
            </thead>
            <tbody>
              ${order.products.map(p => `
                <tr>
                  <td>${p.name}</td>
                  <td>${p.options || '—'}</td>
                  <td>${p.quantity}</td>
                  <td>${formatMoney(p.price)}</td>
                  <td>${formatMoney(p.price * p.quantity)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <div class="total">
            Tổng cộng: ${formatMoney(order.totalAmount)}
          </div>
          <div class="footer">
            Cảm ơn quý khách đã mua sắm tại ${storeName}!
          </div>
          <script>
            window.onload = function() {
              window.print();
              setTimeout(function() { window.close(); }, 500);
            };
          </script>
        </body>
      </html>
    `;
    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  const handleExportOrders = () => {
    if (orders.length === 0) {
      triggerToast('Không có đơn hàng nào để xuất!');
      return;
    }
    const headers = ['Mã đơn', 'Khách hàng', 'Số điện thoại', 'Ngày đặt', 'Tổng tiền', 'Thanh toán', 'Trạng thái'];
    const rows = orders.map(o => [
      o.id,
      o.customerName,
      o.customerPhone,
      `${o.date} ${o.time}`,
      o.totalAmount,
      o.paymentMethod,
      o.status
    ]);

    let csvContent = '\uFEFF';
    csvContent += headers.join(',') + '\n';
    rows.forEach(r => {
      csvContent += r.map(val => `"${String(val).replace(/"/g, '""')}"`).join(',') + '\n';
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `vietbad_orders_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerToast('Đã xuất danh sách đơn hàng thành công');
  };

  const handleExportProducts = () => {
    if (products.length === 0) {
      triggerToast('Không có sản phẩm nào để xuất!');
      return;
    }
    const headers = ['Tên sản phẩm', 'SKU', 'Thương hiệu', 'Danh mục', 'Giá bán', 'Giá cũ', 'Tồn kho', 'Đã bán', 'Nhãn', 'Mô tả'];
    const rows = products.map(p => [
      p.name,
      p.sku,
      p.brand,
      p.category,
      p.price,
      p.oldPrice,
      p.stock,
      p.sold,
      p.tag || '',
      p.description || ''
    ]);

    let csvContent = '\uFEFF';
    csvContent += headers.join(',') + '\n';
    rows.forEach(r => {
      csvContent += r.map(val => `"${String(val).replace(/"/g, '""')}"`).join(',') + '\n';
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `vietbad_products_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerToast('Đã xuất danh sách sản phẩm thành công');
  };

  const handleImportProducts = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const lines = text.split(/\r?\n/).filter(line => line.trim() !== '');
        if (lines.length < 2) {
          triggerToast('File CSV không có dữ liệu!');
          return;
        }

        const newProducts: Product[] = [];
        for (let i = 1; i < lines.length; i++) {
          const line = lines[i];
          const matches = line.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g) || [];
          const cells = matches.map(c => c.replace(/^"|"$/g, '').replace(/""/g, '"'));

          if (cells.length < 4) continue;

          const name = cells[0] || 'Sản phẩm mới';
          const sku = cells[1] || 'VB-' + Math.floor(Math.random() * 900000 + 100000);
          const brand = cells[2] || 'Yonex';
          const category = cells[3] || 'Vợt cầu lông';
          const price = Number(cells[4]) || 0;
          const oldPrice = Number(cells[5]) || 0;
          const stock = Number(cells[6]) || 0;
          const sold = Number(cells[7]) || 0;
          const tag = cells[8] || '';
          const description = cells[9] || '';

          newProducts.push({
            id: Date.now() + i,
            name,
            sku,
            brand,
            category,
            price,
            oldPrice,
            stock,
            sold,
            tag,
            status: 'Đang bán',
            description
          });
        }

        if (newProducts.length > 0) {
          setProducts(prev => [...newProducts, ...prev]);
          triggerToast(`Đã nhập thành công ${newProducts.length} sản phẩm từ file CSV`);
        } else {
          triggerToast('Không phân tích được sản phẩm nào hợp lệ!');
        }
      } catch (err) {
        console.error(err);
        triggerToast('Có lỗi xảy ra khi đọc file CSV!');
      }
    };
    reader.readAsText(file, 'UTF-8');
    e.target.value = '';
  };

  // Customer operations
  const handleCreateCustomerClick = () => {
    setEditingCustomerId(null);
    setCustName('');
    setCustEmail('');
    setCustPhone('');
    setCustTag('Khách mới');
    setCustomerModalOpen(true);
  };

  const handleEditCustomerClick = (c: Customer) => {
    setEditingCustomerId(c.id);
    setCustName(c.name);
    setCustEmail(c.email);
    setCustPhone(c.phone);
    setCustTag(c.tag);
    setCustomerModalOpen(true);
  };

  const buildAvatar = (name: string) => {
    const parts = name.trim().split(/\s+/);
    if (parts.length === 0 || !parts[0]) return 'KH';
    const first = parts[0][0];
    const last = parts[parts.length - 1][0];
    return (first + (parts.length > 1 ? last : '')).toUpperCase();
  };

  const handleCustomerFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!custName.trim()) {
      triggerToast('Vui lòng điền tên khách hàng!');
      return;
    }

    if (editingCustomerId !== null) {
      setCustomers(prev =>
        prev.map(c =>
          c.id === editingCustomerId
            ? {
                ...c,
                name: custName.trim(),
                email: custEmail.trim(),
                phone: custPhone.trim(),
                avatar: buildAvatar(custName),
                tag: custTag
              }
            : c
        )
      );
      triggerToast('Đã cập nhật khách hàng thành công');
    } else {
      const newCustomer: Customer = {
        id: Date.now(),
        name: custName.trim(),
        email: custEmail.trim(),
        phone: custPhone.trim(),
        avatar: buildAvatar(custName),
        tag: custTag,
        ordersCount: 0,
        totalSpent: 0,
        lastPurchase: 'Chưa mua',
        points: 0
      };
      setCustomers(prev => [newCustomer, ...prev]);
      triggerToast('Đã thêm khách hàng mới thành công');
    }
    setCustomerModalOpen(false);
  };

  const handleDeleteCustomer = (id: number) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa khách hàng này?')) {
      setCustomers(prev => prev.filter(c => c.id !== id));
      triggerToast('Đã xóa khách hàng thành công');
    }
  };

  const handleExportCustomers = () => {
    if (customers.length === 0) {
      triggerToast('Không có khách hàng nào để xuất!');
      return;
    }
    const headers = ['Tên', 'Email', 'Số điện thoại', 'Nhóm', 'Số đơn', 'Đã chi tiêu', 'Mua lần cuối', 'Điểm'];
    const rows = customers.map(c => [
      c.name,
      c.email,
      c.phone,
      c.tag,
      c.ordersCount,
      c.totalSpent,
      c.lastPurchase,
      c.points
    ]);
    let csvContent = '﻿' + headers.join(',') + '\n';
    rows.forEach(r => {
      csvContent += r.map(val => `"${String(val).replace(/"/g, '""')}"`).join(',') + '\n';
    });
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `vietbad_customers_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerToast('Đã xuất danh sách khách hàng thành công');
  };

  const handleExportReport = () => {
    const headers = ['Kỳ báo cáo', 'Kênh bán', 'Mốc', 'Doanh thu (triệu)'];
    let csvContent = '﻿' + headers.join(',') + '\n';
    reportSeries.labels.forEach((label, i) => {
      const row = [reportPeriod, reportChannel, label, reportSeries.values[i]];
      csvContent += row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',') + '\n';
    });
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `vietbad_baocao_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerToast('Đã tải báo cáo thành công');
  };

  // Bulk-select operations
  const toggleProductSelected = (id: number) => {
    setSelectedProductIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const toggleAllProductsOnPage = () => {
    const pageIds = pagedProducts.map(p => p.id);
    const allSelected = pageIds.every(id => selectedProductIds.includes(id));
    if (allSelected) {
      setSelectedProductIds(prev => prev.filter(id => !pageIds.includes(id)));
    } else {
      setSelectedProductIds(prev => Array.from(new Set([...prev, ...pageIds])));
    }
  };

  const handleBulkDeleteProducts = () => {
    if (selectedProductIds.length === 0) return;
    if (window.confirm(`Xóa ${selectedProductIds.length} sản phẩm đã chọn?`)) {
      setProducts(prev => prev.filter(p => !selectedProductIds.includes(p.id)));
      triggerToast(`Đã xóa ${selectedProductIds.length} sản phẩm`);
      setSelectedProductIds([]);
    }
  };

  const toggleOrderSelected = (id: string) => {
    setSelectedOrderIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const toggleAllOrders = () => {
    const ids = filteredOrders.map(o => o.id);
    const allSelected = ids.length > 0 && ids.every(id => selectedOrderIds.includes(id));
    setSelectedOrderIds(allSelected ? [] : ids);
  };

  const handleBulkDeleteOrders = () => {
    if (selectedOrderIds.length === 0) return;
    if (window.confirm(`Xóa ${selectedOrderIds.length} đơn hàng đã chọn?`)) {
      setOrders(prev => prev.filter(o => !selectedOrderIds.includes(o.id)));
      triggerToast(`Đã xóa ${selectedOrderIds.length} đơn hàng`);
      setSelectedOrderIds([]);
    }
  };

  // Homepage block reorder + add
  const handleBlockDragStart = (id: string) => setDraggedBlockId(id);

  const handleBlockDrop = (targetId: string) => {
    if (!draggedBlockId || draggedBlockId === targetId) return;
    setBlocks(prev => {
      const list = [...prev];
      const from = list.findIndex(b => b.id === draggedBlockId);
      const to = list.findIndex(b => b.id === targetId);
      if (from === -1 || to === -1) return prev;
      const [moved] = list.splice(from, 1);
      list.splice(to, 0, moved);
      return list;
    });
    setDraggedBlockId(null);
    triggerToast('Đã sắp xếp lại thứ tự khối nội dung');
  };

  const handleAddBlockSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newBlockTitle.trim()) {
      triggerToast('Vui lòng nhập tên khối nội dung!');
      return;
    }
    const newBlock: ContentBlock = {
      id: 'b' + Date.now(),
      icon: 'panel',
      title: newBlockTitle.trim(),
      subtitle: newBlockSubtitle.trim() || 'Khối nội dung tùy chỉnh',
      checked: true
    };
    setBlocks(prev => [...prev, newBlock]);
    setNewBlockTitle('');
    setNewBlockSubtitle('');
    setBlockModalOpen(false);
    triggerToast('Đã thêm khối nội dung mới');
  };

  const handleDeleteBlock = (id: string) => {
    setBlocks(prev => prev.filter(b => b.id !== id));
    triggerToast('Đã xóa khối nội dung');
  };

  // Promo operations
  const handleCreatePromoSubmit = () => {
    if (!promoCode.trim()) {
      triggerToast('Vui lòng điền mã khuyến mãi!');
      return;
    }
    const newPromo: Promotion = {
      id: Date.now(),
      code: promoCode.toUpperCase(),
      title: promoDiscountType === 'percent' ? `Giảm ${promoValue}%` : promoDiscountType === 'amount' ? `Giảm ${formatMoney(promoValue)}` : 'Freeship',
      description: promoApplyTo ? `Áp dụng cho ${promoApplyTo.toLowerCase()}` : 'Áp dụng cho mọi đơn hàng',
      type: promoDiscountType,
      value: Number(promoValue),
      usedCount: 0,
      maxUses: Number(promoMaxUses),
      expiryDays: 15,
      status: 'done',
      startDate: promoStartDate,
      endDate: promoEndDate,
      applyTo: promoApplyTo
    };
    setPromotions(prev => [newPromo, ...prev]);
    setPromoModalOpen(false);
    triggerToast('Đã tạo chương trình khuyến mãi thành công');
  };

  // Order timeline status updates
  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev =>
      prev.map(o => (o.id === orderId ? { ...o, status } : o))
    );
    setSelectedOrder(prev => (prev?.id === orderId ? { ...prev, status } : prev));
    triggerToast(`Đã chuyển ${orderId} sang "${orderStatusLabels[status]}"`);
  };

  const handleAdvanceOrder = (orderId: string, status: Order['status']) => {
    const nextStatus = getOrderNextStatus(status);
    if (!nextStatus) return;
    handleUpdateOrderStatus(orderId, nextStatus);
  };

  const handleCancelOrder = (orderId: string) => {
    handleUpdateOrderStatus(orderId, 'cancel');
  };

  // Content block switch togglers
  const handleBlockToggle = (id: string) => {
    setBlocks(prev => prev.map(b => (b.id === id ? { ...b, checked: !b.checked } : b)));
    triggerToast('Đã cập nhật cấu trúc trang chủ');
  };

  // Global search enter handler
  const handleGlobalSearchEnter = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setProductSearch(globalSearchVal);
      setActivePage('products');
      triggerToast(`Tìm thấy sản phẩm với từ khóa "${globalSearchVal}"`);
    }
  };

  return (
    <div className="app">
      <AnimatePresence>
        {isIntroLoading && (
          <motion.div
            className="splash-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            <div className="splash-content">
              <motion.div
                className="splash-logo"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: [0.8, 1.1, 1], opacity: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              >
                VB
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                {storeName}
              </motion.h1>
              <p>Hệ thống quản trị thương mại điện tử</p>
              <div className="splash-progress">
                <motion.div
                  className="splash-progress-bar"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.5, ease: 'easeInOut' }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SIDEBAR CONTAINER */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`} id="sidebar">
        <div className="brand">
          <div className="brand-mark">VB</div>
          <div className="brand-copy">
            <strong>VIETBAD CMS</strong>
            <span>Commerce manager</span>
          </div>
        </div>
        <div className="nav-scroll">
          <div className="nav-label">Tổng quan</div>
          <button
            onClick={() => {
              setActivePage('dashboard');
              setSidebarOpen(false);
            }}
            className={`nav-item ${activePage === 'dashboard' ? 'active' : ''}`}
          >
            <LayoutDashboard />
            <span>Dashboard</span>
          </button>
          <button
            onClick={() => {
              setActivePage('reports');
              setSidebarOpen(false);
            }}
            className={`nav-item ${activePage === 'reports' ? 'active' : ''}`}
          >
            <TrendingUp />
            <span>Báo cáo</span>
          </button>

          <div className="nav-label">Bán hàng</div>
          <button
            onClick={() => {
              setActivePage('orders');
              setSidebarOpen(false);
            }}
            className={`nav-item ${activePage === 'orders' ? 'active' : ''}`}
          >
            <ShoppingBag />
            <span>Đơn hàng</span>
            {orderStats.needsAction > 0 && (
              <span className="nav-badge">
                {orderStats.needsAction}
              </span>
            )}
          </button>
          <button
            onClick={() => {
              setActivePage('products');
              setSidebarOpen(false);
            }}
            className={`nav-item ${activePage === 'products' ? 'active' : ''}`}
          >
            <Package />
            <span>Sản phẩm</span>
          </button>
          <button
            onClick={() => {
              setActivePage('categories');
              setSidebarOpen(false);
            }}
            className={`nav-item ${activePage === 'categories' ? 'active' : ''}`}
          >
            <Layers />
            <span>Danh mục</span>
          </button>
          <button
            onClick={() => {
              setActivePage('customers');
              setSidebarOpen(false);
            }}
            className={`nav-item ${activePage === 'customers' ? 'active' : ''}`}
          >
            <Users />
            <span>Khách hàng</span>
          </button>
          <button
            onClick={() => {
              setActivePage('promotions');
              setSidebarOpen(false);
            }}
            className={`nav-item ${activePage === 'promotions' ? 'active' : ''}`}
          >
            <BadgePercent />
            <span>Khuyến mãi</span>
          </button>

          <div className="nav-label">Website</div>
          <button
            onClick={() => {
              setActivePage('homepage');
              setSidebarOpen(false);
            }}
            className={`nav-item ${activePage === 'homepage' ? 'active' : ''}`}
          >
            <PanelTop />
            <span>Trang chủ</span>
          </button>
          <button
            onClick={() => {
              setActivePage('content');
              setSidebarOpen(false);
            }}
            className={`nav-item ${activePage === 'content' ? 'active' : ''}`}
          >
            <FileText />
            <span>Nội dung</span>
          </button>

          <div className="nav-label">Hệ thống</div>
          <button
            onClick={() => {
              setActivePage('settings');
              setSidebarOpen(false);
            }}
            className={`nav-item ${activePage === 'settings' ? 'active' : ''}`}
          >
            <Settings />
            <span>Cài đặt</span>
          </button>
        </div>
        <div className="sidebar-foot">
          <div className="store-mini">
            <div className="avatar">
              <Store className="text-white" size={16} />
            </div>
            <div>
              <strong>{storeName}</strong>
              <small>Cửa hàng đang hoạt động</small>
            </div>
          </div>
        </div>
      </aside>

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="overlay show"
          id="overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* MAIN LAYOUT */}
      <main className="main">
        <header className="topbar">
          <div className="top-left">
            <button
              className="menu-btn"
              id="menuBtn"
              onClick={() => setSidebarOpen(prev => !prev)}
            >
              <Menu size={18} />
            </button>
            <div className="page-heading">
              <h1 id="pageTitle">{pageMeta.title}</h1>
              <p id="pageSubtitle">{pageMeta.subtitle}</p>
            </div>
          </div>
          <div className="top-actions">
            <div className="search-box">
              <Search size={16} />
              <input
                id="globalSearch"
                placeholder="Tìm sản phẩm, đơn hàng..."
                value={globalSearchVal}
                onChange={e => setGlobalSearchVal(e.target.value)}
                onKeyDown={handleGlobalSearchEnter}
              />
              <kbd>⌘ K</kbd>
            </div>
            <a
              className="open-site"
              href="https://shop-badmintion.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={14} />
              <span>Xem cửa hàng</span>
            </a>
            <button
              className="icon-btn"
              onClick={() => triggerToast('Bạn không có thông báo mới nào')}
            >
              <Bell size={18} />
              <span className="dot"></span>
            </button>
            <div className="user-menu">
              <div className="user-avatar">ĐT</div>
              <div>
                <strong>Đức Trần</strong>
                <small>Quản trị viên</small>
              </div>
            </div>
          </div>
        </header>

        <div className="content">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              {/* PAGE 1: DASHBOARD */}
              {activePage === 'dashboard' && (
                <section className="page active" id="dashboard">
                  <div className="grid stats-grid">
                    <article className="card stat-card">
                      <div className="stat-top">
                        <div className="stat-icon orange">
                          <TrendingUp size={20} />
                        </div>
                        <span className="trend up">+18.4%</span>
                      </div>
                      <h3>{(dashboardStats.revenue / 1_000_000).toLocaleString('vi-VN', { maximumFractionDigits: 1 })} triệu</h3>
                      <p>Doanh thu (đơn hợp lệ) · <b>{dashboardStats.orderCount} đơn</b></p>
                    </article>
                    <article className="card stat-card">
                      <div className="stat-top">
                        <div className="stat-icon green">
                          <ShoppingBag size={20} />
                        </div>
                        <span className="trend up">+12.1%</span>
                      </div>
                      <h3>{dashboardStats.orderCount}</h3>
                      <p>Tổng đơn hàng · <b>{dashboardStats.pendingCount} chờ xác nhận</b></p>
                    </article>
                    <article className="card stat-card">
                      <div className="stat-top">
                        <div className="stat-icon blue">
                          <Users size={20} />
                        </div>
                        <span className="trend up">+8.7%</span>
                      </div>
                      <h3>{dashboardStats.customerCount.toLocaleString('vi-VN')}</h3>
                      <p>Tổng khách hàng · <b>{dashboardStats.newCustomers} khách mới</b></p>
                    </article>
                    <article className="card stat-card">
                      <div className="stat-top">
                        <div className="stat-icon purple">
                          <Package size={20} />
                        </div>
                        <span className="trend down">{dashboardStats.lowStock} sắp hết</span>
                      </div>
                      <h3>{dashboardStats.productCount}</h3>
                      <p>Sản phẩm đang bán · <b>{dashboardStats.totalStock} tồn kho</b></p>
                    </article>
                  </div>

                  <div className="grid dashboard-row">
                    <article className="card">
                      <div className="card-head">
                        <div>
                          <h2>Doanh thu 7 ngày gần nhất</h2>
                          <p>So sánh doanh thu thực tế và mục tiêu</p>
                        </div>
                        <select
                          className="select-mini"
                          value={dashRange}
                          onChange={e => setDashRange(e.target.value)}
                        >
                          <option>7 ngày</option>
                          <option>30 ngày</option>
                          <option>12 tháng</option>
                        </select>
                      </div>
                      <div className="chart-wrap">
                        <LineChart
                          values={dashSeries.values}
                          labels={dashSeries.labels}
                          yMax={dashSeries.yMax}
                          suffix={dashSeries.suffix}
                          gradientId="dashboardRevenueGradient"
                        />
                      </div>
                    </article>

                    <article className="card donut-card">
                      <div className="card-head">
                        <div>
                          <h2>Doanh thu theo danh mục</h2>
                          <p>Tỷ trọng theo doanh số sản phẩm</p>
                        </div>
                      </div>
                      {(() => {
                        const palette = ['var(--accent)', '#111', 'var(--blue)', 'var(--yellow)', 'var(--green)', '#9b59b6'];
                        const top = categoryRevenue.slice(0, 6);
                        let acc = 0;
                        const stops = top.map((c, i) => {
                          const start = acc;
                          acc += c.percent;
                          return `${palette[i % palette.length]} ${start}% ${acc}%`;
                        });
                        if (acc < 100) stops.push(`#dfe2e7 ${acc}% 100%`);
                        const totalRevenue = categoryRevenue.reduce((a, c) => a + c.value, 0);
                        const totalLabel = (totalRevenue / 1_000_000).toLocaleString('vi-VN', { maximumFractionDigits: 1 }) + 'M';
                        return (
                          <>
                            <div className="donut-wrap">
                              <div
                                className="donut"
                                style={{ background: `conic-gradient(${stops.join(', ')})` }}
                              >
                                <div className="donut-center">
                                  <strong>{totalLabel}</strong>
                                  <span>Tổng doanh thu</span>
                                </div>
                              </div>
                            </div>
                            <div className="legend">
                              {top.map((c, i) => (
                                <div className="legend-item" key={c.name}>
                                  <i style={{ background: palette[i % palette.length] }}></i>
                                  {c.name} <b>{c.percent}%</b>
                                </div>
                              ))}
                            </div>
                          </>
                        );
                      })()}
                    </article>
                  </div>

                  <div className="grid dashboard-bottom">
                    <article className="card table-card">
                      <div className="card-head" style={{ paddingBottom: '16px' }}>
                        <div>
                          <h2>Đơn hàng mới nhất</h2>
                          <p>Các đơn cần xử lý trong hôm nay</p>
                        </div>
                        <button
                          className="text-btn"
                          onClick={() => setActivePage('orders')}
                        >
                          Xem tất cả <ArrowRight size={13} />
                        </button>
                      </div>
                      <div className="table-wrap">
                        <table className="table">
                          <thead>
                            <tr>
                              <th>Mã đơn</th>
                              <th>Khách hàng</th>
                              <th>Sản phẩm</th>
                              <th>Tổng tiền</th>
                              <th>Trạng thái</th>
                            </tr>
                          </thead>
                          <tbody>
                            {orders.slice(0, 4).map(o => (
                              <tr
                                key={o.id}
                                className="order-row cursor-pointer"
                                onClick={() => {
                                  setSelectedOrder(o);
                                  setOrderDrawerOpen(true);
                                }}
                              >
                                <td className="order-id">{o.id}</td>
                                <td>
                                  <div className="customer-cell">
                                    <span className="mini-avatar">{o.customerAvatar}</span>
                                    <div>
                                      <b>{o.customerName}</b>
                                      <div className="muted">{o.customerPhone}</div>
                                    </div>
                                  </div>
                                </td>
                                <td>{o.products[0]?.name || 'Không rõ'}</td>
                                <td><b>{formatMoney(o.totalAmount)}</b></td>
                                <td>
                                  <span className={`status ${o.status}`}>
                                    {orderStatusLabels[o.status]}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </article>

                    <article className="card">
                      <div className="card-head">
                        <div>
                          <h2>Sắp hết hàng</h2>
                          <p>Cần nhập thêm trong tuần</p>
                        </div>
                        <button
                          className="text-btn"
                          onClick={() => setActivePage('products')}
                        >
                          Quản lý
                        </button>
                      </div>
                      <div className="stock-list">
                        {products
                          .filter(p => p.stock <= 5)
                          .slice(0, 4)
                          .map(p => (
                            <div key={p.id} className="stock-item">
                              <div className={`product-thumb ${p.category.includes('Vợt') ? 'racket' : ''} ${p.imageUrl ? 'has-image' : ''}`}>
                                {p.imageUrl ? (
                                  <img src={p.imageUrl} alt={p.name} loading="lazy" />
                                ) : !p.category.includes('Vợt') && (
                                  <Package size={14} />
                                )}
                              </div>
                              <div>
                                <strong>{p.name}</strong>
                                <small>SKU: {p.sku}</small>
                              </div>
                              <span className="stock-num">{p.stock}</span>
                            </div>
                          ))}
                      </div>
                    </article>
                  </div>
                </section>
              )}

              {/* PAGE 2: PRODUCTS */}
              {activePage === 'products' && (
                <section className="page active" id="products">
                  <div className="page-toolbar">
                    <div className="page-toolbar-left">
                      <input
                        className="filter-input"
                        placeholder="Tìm tên hoặc SKU..."
                        value={productSearch}
                        onChange={e => setProductSearch(e.target.value)}
                      />
                      <select
                        className="filter-select"
                        value={categoryFilter}
                        onChange={e => setCategoryFilter(e.target.value)}
                      >
                        <option value="">Tất cả danh mục</option>
                        {categories.map(c => (
                          <option key={c.id} value={c.name}>{c.name}</option>
                        ))}
                      </select>
                      <select
                        className="filter-select"
                        value={stockFilter}
                        onChange={e => setStockFilter(e.target.value)}
                      >
                        <option value="">Tất cả tồn kho</option>
                        <option value="low">Sắp hết hàng (≤5)</option>
                        <option value="ok">Còn hàng (&gt;5)</option>
                      </select>
                    </div>
                    <div className="page-toolbar-right">
                      {selectedProductIds.length > 0 && (
                        <button className="btn danger" onClick={handleBulkDeleteProducts}>
                          <Trash2 size={14} /> Xóa ({selectedProductIds.length})
                        </button>
                      )}
                      <input
                        type="file"
                        id="import-excel-file"
                        accept=".csv"
                        onChange={handleImportProducts}
                        style={{ display: 'none' }}
                      />
                      <button
                        className="btn"
                        onClick={() => document.getElementById('import-excel-file')?.click()}
                      >
                        <Upload size={14} /> Nhập Excel
                      </button>
                      <button
                        className="btn"
                        onClick={handleExportProducts}
                      >
                        <Download size={14} /> Xuất dữ liệu
                      </button>
                      <button
                        className="btn primary"
                        onClick={handleCreateProductClick}
                      >
                        <Plus size={14} /> Thêm sản phẩm
                      </button>
                    </div>
                  </div>

                  <article className="card table-card">
                    <div className="table-wrap">
                      <table className="table" id="productTable">
                        <thead>
                          <tr>
                            <th>
                              <input
                                className="check"
                                type="checkbox"
                                id="checkAll"
                                checked={
                                  pagedProducts.length > 0 &&
                                  pagedProducts.every(p => selectedProductIds.includes(p.id))
                                }
                                onChange={toggleAllProductsOnPage}
                              />
                            </th>
                            <th>Sản phẩm</th>
                            <th>Danh mục</th>
                            <th>Giá bán</th>
                            <th>Tồn kho</th>
                            <th>Đã bán</th>
                            <th>Nhãn</th>
                            <th>Trạng thái</th>
                            <th></th>
                          </tr>
                        </thead>
                        <tbody>
                          {pagedProducts.map(p => (
                            <tr key={p.id} className={selectedProductIds.includes(p.id) ? 'row-selected' : ''}>
                              <td>
                                <input
                                  className="check"
                                  type="checkbox"
                                  checked={selectedProductIds.includes(p.id)}
                                  onChange={() => toggleProductSelected(p.id)}
                                />
                              </td>
                              <td>
                                <div className="product-name">
                                  <div className={`product-thumb ${p.category.includes('Vợt') ? 'racket' : ''} ${p.imageUrl ? 'has-image' : ''}`}>
                                    {p.imageUrl ? (
                                      <img src={p.imageUrl} alt={p.name} loading="lazy" />
                                    ) : !p.category.includes('Vợt') && (
                                      <Package size={14} />
                                    )}
                                  </div>
                                  <div>
                                    <strong>{p.name}</strong>
                                    <small>{p.brand} · {p.sku}</small>
                                  </div>
                                </div>
                              </td>
                              <td>{p.category}</td>
                              <td>
                                <div className="price-main">{formatMoney(p.price)}</div>
                                <div className="price-old">{formatMoney(p.oldPrice)}</div>
                              </td>
                              <td>
                                <span className={p.stock <= 5 ? 'stock-low' : 'stock-ok'}>
                                  {p.stock} sản phẩm
                                </span>
                              </td>
                              <td>{p.sold}</td>
                              <td>
                                {p.tag ? (
                                  <span
                                    className={`tag ${
                                      p.tag === 'HOT'
                                        ? 'hot'
                                        : p.tag === 'NEW'
                                        ? 'new'
                                        : 'sale'
                                    }`}
                                  >
                                    {p.tag}
                                  </span>
                                ) : (
                                  '—'
                                )}
                              </td>
                              <td>
                                <span className="status done">{p.status}</span>
                              </td>
                              <td>
                                <div className="actions">
                                  <button
                                    className="action-btn"
                                    title="Sửa"
                                    onClick={() => handleEditProductClick(p)}
                                  >
                                    <Pencil size={13} />
                                  </button>
                                  <button
                                    className="action-btn"
                                    title="Xóa"
                                    onClick={() => handleDeleteProduct(p.id)}
                                  >
                                    <Trash2 size={13} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                          {pagedProducts.length === 0 && (
                            <tr>
                              <td colSpan={9} style={{ textAlign: 'center', padding: '28px', color: 'var(--muted)' }}>
                                Không tìm thấy sản phẩm phù hợp.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                    <div className="pagination">
                      <span>
                        {filteredProducts.length === 0
                          ? 'Không có sản phẩm'
                          : `Hiển thị ${(productPage - 1) * productPageSize + 1}–${Math.min(productPage * productPageSize, filteredProducts.length)} trong ${filteredProducts.length} sản phẩm`}
                      </span>
                      <div className="pages">
                        <button
                          className="page-btn"
                          disabled={productPage <= 1}
                          onClick={() => setProductPage(p => Math.max(1, p - 1))}
                        >
                          ‹
                        </button>
                        {Array.from({ length: productTotalPages }, (_, i) => i + 1).map(n => (
                          <button
                            key={n}
                            className={`page-btn ${n === productPage ? 'active' : ''}`}
                            onClick={() => setProductPage(n)}
                          >
                            {n}
                          </button>
                        ))}
                        <button
                          className="page-btn"
                          disabled={productPage >= productTotalPages}
                          onClick={() => setProductPage(p => Math.min(productTotalPages, p + 1))}
                        >
                          ›
                        </button>
                      </div>
                    </div>
                  </article>
                </section>
              )}

              {/* PAGE 3: CATEGORIES */}
              {activePage === 'categories' && (
                <section className="page active" id="categories">
                  <div className="page-toolbar">
                    <div className="page-toolbar-left">
                      <input
                        className="filter-input"
                        placeholder="Tìm danh mục..."
                        value={categorySearch}
                        onChange={e => setCategorySearch(e.target.value)}
                      />
                    </div>
                    <button
                      className="btn primary"
                      onClick={handleCreateCategoryClick}
                    >
                      <Plus size={14} /> Thêm danh mục
                    </button>
                  </div>
                  <div className="grid category-grid">
                    {filteredCategories.map(c => {
                      const count = products.filter(p => p.category === c.name).length;
                      const stock = products.filter(p => p.category === c.name).reduce((acc, curr) => acc + curr.stock, 0);
                      return (
                        <article key={c.id} className="card category-card">
                          <div className="category-icon">
                            {getCategoryIcon(c.icon)}
                          </div>
                          <h3>{c.name}</h3>
                          <p>{c.description}</p>
                          <div className="category-foot">
                            <div>
                              <b>{count} sản phẩm</b>
                              <span> · {stock} tồn kho</span>
                            </div>
                            <div style={{ display: 'flex', gap: '6px' }}>
                              <button className="action-btn" title="Sửa" onClick={() => handleEditCategoryClick(c)}>
                                <Pencil size={13} />
                              </button>
                              <button className="action-btn" title="Xóa" onClick={() => handleDeleteCategory(c.id)}>
                                <Trash2 size={13} style={{ color: 'var(--red)' }} />
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}

                    <article
                      className="card category-card cursor-pointer"
                      style={{
                        border: '1px dashed #cfd1d7',
                        boxShadow: 'none',
                        display: 'grid',
                        placeContent: 'center',
                        textAlign: 'center',
                        minHeight: '250px'
                      }}
                      onClick={handleCreateCategoryClick}
                    >
                      <button className="btn primary" style={{ margin: 'auto' }}>
                        <Plus size={14} /> Tạo danh mục mới
                      </button>
                      <p style={{ marginTop: '10px' }}>Thêm nhóm sản phẩm cho cửa hàng</p>
                    </article>
                  </div>
                </section>
              )}

              {/* PAGE 4: ORDERS */}
              {activePage === 'orders' && (
                <section className="page active" id="orders">
                  <div className="orders-hero">
                    <article className="card order-focus-card">
                      <div>
                        <span>Cần xử lý hôm nay</span>
                        <strong>{orderStats.needsAction}</strong>
                        <p>{orderStats.pending} chờ xác nhận · {orderStats.preparing} đang chuẩn bị</p>
                      </div>
                      <div className="order-focus-actions">
                        <button className="btn primary" onClick={() => setOrderStatusFilter('Chờ xác nhận')}>
                          Xử lý đơn mới
                        </button>
                        <button className="btn" onClick={() => setOrderStatusFilter('Đang chuẩn bị')}>
                          Xem đơn đóng gói
                        </button>
                      </div>
                    </article>
                    <div className="grid orders-summary">
                      <article className="card mini-stat">
                        <div>
                          <small>Chờ xác nhận</small>
                          <strong>{orderStats.pending}</strong>
                        </div>
                        <i style={{ background: 'var(--yellow)' }}></i>
                      </article>
                      <article className="card mini-stat">
                        <div>
                          <small>Đang chuẩn bị</small>
                          <strong>{orderStats.preparing}</strong>
                        </div>
                        <i style={{ background: 'var(--accent)' }}></i>
                      </article>
                      <article className="card mini-stat">
                        <div>
                          <small>Đang giao</small>
                          <strong>{orderStats.shipping}</strong>
                        </div>
                        <i style={{ background: 'var(--blue)' }}></i>
                      </article>
                      <article className="card mini-stat">
                        <div>
                          <small>Doanh thu hợp lệ</small>
                          <strong>{formatMoney(orderStats.revenue)}</strong>
                        </div>
                        <i style={{ background: 'var(--green)' }}></i>
                      </article>
                    </div>
                  </div>

                  <div className="order-status-tabs">
                    {orderStatusFilters.map(filter => {
                      const count =
                        filter.value === 'Tất cả trạng thái'
                          ? orders.length
                          : filter.value === 'Chờ xác nhận'
                          ? orderStats.pending
                          : filter.value === 'Đang chuẩn bị'
                          ? orderStats.preparing
                          : filter.value === 'Đang giao'
                          ? orderStats.shipping
                          : filter.value === 'Hoàn thành'
                          ? orderStats.done
                          : orderStats.cancel;
                      return (
                        <button
                          key={filter.value}
                          className={orderStatusFilter === filter.value ? 'active' : ''}
                          onClick={() => setOrderStatusFilter(filter.value)}
                        >
                          {filter.label} <span>{count}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="page-toolbar order-toolbar">
                    <div className="page-toolbar-left">
                      <input
                        className="filter-input"
                        placeholder="Tìm mã đơn, khách hàng, số điện thoại..."
                        value={orderSearch}
                        onChange={e => setOrderSearch(e.target.value)}
                      />
                      <select
                        className="filter-select"
                        value={orderStatusFilter}
                        onChange={e => setOrderStatusFilter(e.target.value)}
                      >
                        {orderStatusFilters.map(filter => (
                          <option key={filter.value} value={filter.value}>
                            {filter.value}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="page-toolbar-right">
                      {selectedOrderIds.length > 0 && (
                        <button className="btn danger" onClick={handleBulkDeleteOrders}>
                          <Trash2 size={14} /> Xóa ({selectedOrderIds.length})
                        </button>
                      )}
                      <button className="btn" onClick={() => {
                        if (selectedOrder) {
                          handlePrintOrder(selectedOrder);
                        } else {
                          triggerToast('Vui lòng chọn hoặc xem chi tiết một đơn hàng để in!');
                        }
                      }}><Printer size={14} /> In đơn</button>
                      <button className="btn" onClick={handleExportOrders}><Download size={14} /> Xuất đơn hàng</button>
                    </div>
                  </div>

                  <article className="card table-card">
                    <div className="table-wrap">
                      <table className="table" id="orderTable">
                        <thead>
                          <tr>
                            <th>
                              <input
                                type="checkbox"
                                className="check"
                                checked={
                                  filteredOrders.length > 0 &&
                                  filteredOrders.every(o => selectedOrderIds.includes(o.id))
                                }
                                onChange={toggleAllOrders}
                              />
                            </th>
                            <th>Mã đơn</th>
                            <th>Khách hàng</th>
                            <th>Ngày đặt</th>
                            <th>Sản phẩm chính</th>
                            <th>Thanh toán</th>
                            <th>Tổng tiền</th>
                            <th>Trạng thái</th>
                            <th></th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredOrders.map(o => {
                            const primaryLine = o.products[0];
                            const primaryProduct = products.find(p => p.sku === primaryLine?.sku);
                            const nextStatus = getOrderNextStatus(o.status);
                            return (
                              <tr key={o.id} className={selectedOrderIds.includes(o.id) ? 'row-selected' : ''}>
                                <td>
                                  <input
                                    type="checkbox"
                                    className="check"
                                    checked={selectedOrderIds.includes(o.id)}
                                    onChange={() => toggleOrderSelected(o.id)}
                                  />
                                </td>
                                <td>
                                  <button
                                    className="order-id-button"
                                    onClick={() => {
                                      setSelectedOrder(o);
                                      setOrderDrawerOpen(true);
                                    }}
                                  >
                                    {o.id}
                                  </button>
                                </td>
                                <td>
                                  <div className="customer-profile">
                                    <span className="customer-avatar">{o.customerAvatar}</span>
                                    <div>
                                      <strong>{o.customerName}</strong>
                                      <small>{o.customerPhone}</small>
                                    </div>
                                  </div>
                                </td>
                                <td>
                                  <strong>{o.date}</strong>
                                  <br />
                                  <span className="muted">{o.time}</span>
                                </td>
                                <td>
                                  <div className="order-product-cell">
                                    <div className={`product-thumb ${primaryProduct?.category.includes('Vợt') ? 'racket' : ''} ${primaryProduct?.imageUrl ? 'has-image' : ''}`}>
                                      {primaryProduct?.imageUrl ? (
                                        <img src={primaryProduct.imageUrl} alt={primaryLine?.name || 'Sản phẩm'} loading="lazy" />
                                      ) : (
                                        <Package size={14} />
                                      )}
                                    </div>
                                    <div>
                                      <strong>{primaryLine?.name || 'Không rõ sản phẩm'}</strong>
                                      <small>
                                        {o.productCount} sản phẩm · {primaryLine?.options || 'Không có tuỳ chọn'}
                                      </small>
                                    </div>
                                  </div>
                                </td>
                                <td>
                                  <span className="payment-pill">{o.paymentMethod}</span>
                                </td>
                                <td>
                                  <b>{formatMoney(o.totalAmount)}</b>
                                </td>
                                <td>
                                  <select
                                    className={`status-select ${o.status}`}
                                    value={o.status}
                                    onChange={e => handleUpdateOrderStatus(o.id, e.target.value as Order['status'])}
                                  >
                                    <option value="pending">Chờ xác nhận</option>
                                    <option value="preparing">Đang chuẩn bị</option>
                                    <option value="shipping">Đang giao</option>
                                    <option value="done">Hoàn thành</option>
                                    <option value="cancel">Đã hủy</option>
                                  </select>
                                </td>
                                <td>
                                  <div className="order-row-actions">
                                    {nextStatus && (
                                      <button className="btn small primary" onClick={() => handleAdvanceOrder(o.id, o.status)}>
                                        {getOrderNextActionLabel(o.status)}
                                      </button>
                                    )}
                                    <button
                                      className="action-btn"
                                      title="Xem chi tiết"
                                      onClick={() => {
                                        setSelectedOrder(o);
                                        setOrderDrawerOpen(true);
                                      }}
                                    >
                                      <Eye size={13} />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                          {filteredOrders.length === 0 && (
                            <tr>
                              <td colSpan={9} className="empty-table-cell">
                                Không có đơn hàng phù hợp với bộ lọc hiện tại.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </article>
                </section>
              )}

              {/* PAGE 5: CUSTOMERS */}
              {activePage === 'customers' && (
                <section className="page active" id="customers">
                  <div className="page-toolbar">
                    <div className="page-toolbar-left">
                      <input
                        className="filter-input"
                        placeholder="Tìm tên, email, số điện thoại..."
                        value={customerSearch}
                        onChange={e => setCustomerSearch(e.target.value)}
                      />
                      <select
                        className="filter-select"
                        value={customerTagFilter}
                        onChange={e => setCustomerTagFilter(e.target.value)}
                      >
                        <option>Tất cả nhóm</option>
                        <option>Khách VIP</option>
                        <option>Khách mới</option>
                        <option>Khách quay lại</option>
                      </select>
                    </div>
                    <div className="page-toolbar-right">
                      <button className="btn" onClick={handleExportCustomers}><Download size={14} /> Xuất danh sách</button>
                      <button className="btn primary" onClick={handleCreateCustomerClick}><UserPlus size={14} /> Thêm khách hàng</button>
                    </div>
                  </div>

                  <article className="card table-card">
                    <div className="table-wrap">
                      <table className="table">
                        <thead>
                          <tr>
                            <th>Khách hàng</th>
                            <th>Nhóm</th>
                            <th>Đơn hàng</th>
                            <th>Đã chi tiêu</th>
                            <th>Lần mua gần nhất</th>
                            <th>Điểm tích lũy</th>
                            <th></th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredCustomers.map(c => (
                            <tr key={c.id}>
                              <td>
                                <div className="customer-profile">
                                  <span className="customer-avatar">{c.avatar}</span>
                                  <div>
                                    <strong>{c.name}</strong>
                                    <small>{c.email} · {c.phone}</small>
                                  </div>
                                </div>
                              </td>
                              <td>
                                <span
                                  className={`tag ${
                                    c.tag === 'VIP'
                                      ? 'hot'
                                      : c.tag === 'Khách mới'
                                      ? 'new'
                                      : ''
                                  }`}
                                >
                                  {c.tag}
                                </span>
                              </td>
                              <td>{c.ordersCount} đơn</td>
                              <td className="lifetime">{formatMoney(c.totalSpent)}</td>
                              <td>{c.lastPurchase}</td>
                              <td>{c.points}</td>
                              <td>
                                <div className="actions">
                                  <button
                                    className="action-btn"
                                    title="Xem chi tiết"
                                    onClick={() => {
                                      setSelectedCustomer(c);
                                      setCustomerDrawerOpen(true);
                                    }}
                                  >
                                    <Eye size={13} />
                                  </button>
                                  <button
                                    className="action-btn"
                                    title="Sửa"
                                    onClick={() => handleEditCustomerClick(c)}
                                  >
                                    <Pencil size={13} />
                                  </button>
                                  <button
                                    className="action-btn"
                                    title="Xóa"
                                    onClick={() => handleDeleteCustomer(c.id)}
                                  >
                                    <Trash2 size={13} style={{ color: 'var(--red)' }} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                          {filteredCustomers.length === 0 && (
                            <tr>
                              <td colSpan={7} style={{ textAlign: 'center', padding: '28px', color: 'var(--muted)' }}>
                                Không tìm thấy khách hàng phù hợp.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </article>
                </section>
              )}

              {/* PAGE 6: PROMOTIONS */}
              {activePage === 'promotions' && (
                <section className="page active" id="promotions">
                  <div className="page-toolbar">
                    <div className="page-toolbar-left">
                      <select
                        className="filter-select"
                        value={promoStatusFilter}
                        onChange={e => setPromoStatusFilter(e.target.value)}
                      >
                        <option>Tất cả chương trình</option>
                        <option>Đang chạy</option>
                        <option>Sắp diễn ra</option>
                        <option>Đã kết thúc</option>
                      </select>
                    </div>
                    <button
                      className="btn primary"
                      onClick={() => {
                        setPromoCode('');
                        setPromoValue(25);
                        setPromoMaxUses(100);
                        setPromoModalOpen(true);
                      }}
                    >
                      <Plus size={14} /> Tạo khuyến mãi
                    </button>
                  </div>

                  <div className="grid promo-grid">
                    {filteredPromotions.map(promo => (
                      <article key={promo.id} className="card promo-card">
                        <div className="promo-cover">
                          <span className="promo-code">{promo.code}</span>
                          <h3>{promo.title}</h3>
                          <p>{promo.description}</p>
                        </div>
                        <div className="promo-body">
                          <div className="promo-meta">
                            <span>Đã dùng {promo.usedCount}/{promo.maxUses}</span>
                            <span>{promo.expiryDays > 0 ? `Còn ${promo.expiryDays} ngày` : `Bắt đầu ${promo.startDate || '27/06'}`}</span>
                          </div>
                          <div className="progress">
                            <span
                              style={{
                                width: `${(promo.usedCount / promo.maxUses) * 100}%`
                              }}
                            ></span>
                          </div>
                          <div className="promo-footer">
                            <span className={`status ${promo.status === 'done' ? 'done' : 'shipping'}`}>
                              {promo.status === 'done' ? 'Đang hoạt động' : 'Sắp diễn ra'}
                            </span>
                            <button
                              className="action-btn"
                              onClick={() => {
                                if (window.confirm('Bạn có muốn dừng chương trình khuyến mãi này?')) {
                                  setPromotions(prev => prev.filter(x => x.id !== promo.id));
                                  triggerToast('Đã dừng chương trình khuyến mãi');
                                }
                              }}
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {/* PAGE 7: HOMEPAGE STRUCTURE */}
              {activePage === 'homepage' && (
                <section className="page active" id="homepage">
                  <div className="page-toolbar">
                    <div className="page-toolbar-left">
                      <button className="btn" onClick={() => {
                        setBlocks(initialBlocks);
                        triggerToast('Đã khôi phục cấu trúc ban đầu');
                      }}>
                        <RotateCcw size={14} /> Khôi phục
                      </button>
                      <button className="btn" onClick={() => window.open('https://shop-badmintion.vercel.app', '_blank', 'noopener')}><Eye size={14} /> Xem trước</button>
                    </div>
                    <button className="btn primary" onClick={() => triggerToast('Đã lưu thành công cấu trúc trang chủ mới')}><Save size={14} /> Lưu thay đổi</button>
                  </div>

                  <div className="grid homepage-layout">
                    <article className="card">
                      <div className="card-head" style={{ paddingBottom: '10px' }}>
                        <div>
                          <h2>Cấu trúc trang chủ</h2>
                          <p>Bật tắt hoặc sắp xếp thứ tự hiển thị nội dung</p>
                        </div>
                        <button className="btn small" onClick={() => setBlockModalOpen(true)}>
                          <Plus size={14} /> Thêm khối
                        </button>
                      </div>
                      <div className="block-list">
                        {blocks.map(block => (
                          <div
                            key={block.id}
                            className={`content-block ${draggedBlockId === block.id ? 'dragging' : ''}`}
                            draggable
                            onDragStart={() => handleBlockDragStart(block.id)}
                            onDragOver={e => e.preventDefault()}
                            onDrop={() => handleBlockDrop(block.id)}
                            onDragEnd={() => setDraggedBlockId(null)}
                          >
                            <GripVertical className="drag cursor-grab" size={16} />
                            <div className="block-icon">
                              <PanelTop size={18} />
                            </div>
                            <div>
                              <strong>{block.title}</strong>
                              <small>{block.subtitle}</small>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginLeft: 'auto' }}>
                              <label className="switch">
                                <input
                                  type="checkbox"
                                  checked={block.checked}
                                  onChange={() => handleBlockToggle(block.id)}
                                />
                                <span></span>
                              </label>
                              <button
                                className="action-btn"
                                title="Xóa khối"
                                onClick={() => handleDeleteBlock(block.id)}
                              >
                                <Trash2 size={13} style={{ color: 'var(--red)' }} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </article>

                  </div>
                </section>
              )}

              {/* PAGE 8: CONTENT & ARTICLES */}
              {activePage === 'content' && (
                <section className="page active" id="content">
                  <div className="page-toolbar">
                    <div className="page-toolbar-left">
                      <input
                        className="filter-input"
                        placeholder="Tìm bài viết hoặc trang..."
                        value={contentSearch}
                        onChange={e => setContentSearch(e.target.value)}
                      />
                      <select
                        className="filter-select"
                        value={contentTypeFilter}
                        onChange={e => setContentTypeFilter(e.target.value)}
                      >
                        <option>Tất cả nội dung</option>
                        <option>Bài viết</option>
                        <option>Trang chính sách</option>
                        <option>Hướng dẫn</option>
                      </select>
                    </div>
                    <button className="btn primary" onClick={handleCreatePostClick}><Plus size={14} /> Viết bài mới</button>
                  </div>

                  <div className="grid content-grid">
                    <article className="card">
                      <div className="card-head" style={{ paddingBottom: '10px' }}>
                        <div>
                          <h2>Bài viết gần đây</h2>
                          <p>Nội dung tư vấn và tin tức cầu lông</p>
                        </div>
                        <button className="text-btn" onClick={() => triggerToast(`Hiện có tổng cộng ${posts.length} bài viết`)}>Xem tất cả</button>
                      </div>

                      {filteredPosts.length === 0 && (
                        <p style={{ color: 'var(--muted)', fontSize: '13px', fontStyle: 'italic', padding: '10px 0' }}>
                          Không tìm thấy bài viết phù hợp.
                        </p>
                      )}
                      {filteredPosts.map(post => (
                        <div key={post.id} className="post-item">
                          <div className="post-cover">
                            <FileText size={18} />
                          </div>
                          <div style={{ flex: 1 }}>
                            <strong>{post.title}</strong>
                            <p>{post.excerpt}</p>
                            <span className="post-meta">Đăng {post.date} · {post.views} lượt xem</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span className={`status ${post.status === 'done' ? 'done' : 'draft'}`}>
                              {post.status === 'done' ? 'Đã đăng' : 'Bản nháp'}
                            </span>
                            <button className="action-btn" title="Sửa" onClick={() => handleEditPostClick(post)}>
                              <Pencil size={13} />
                            </button>
                            <button className="action-btn" title="Xóa" onClick={() => handleDeletePost(post.id)}>
                              <Trash2 size={13} style={{ color: 'var(--red)' }} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </article>

                    <article className="card">
                      <div className="card-head">
                        <div>
                          <h2>Trang hệ thống</h2>
                          <p>Các trang thông tin và chính sách</p>
                        </div>
                        <button className="text-btn" onClick={handleCreatePageClick}>
                          <Plus size={13} /> Thêm trang
                        </button>
                      </div>
                      <div className="quick-pages">
                        {quickPages.map(page => (
                          <div key={page.id} className="quick-page">
                            <div style={{ flex: 1 }}>
                              <strong>{page.title}</strong>
                              <span>{page.slug}</span>
                            </div>
                            <div style={{ display: 'flex', gap: '6px' }}>
                              <button className="action-btn" title="Sửa" onClick={() => handleEditPageClick(page)}>
                                <Pencil size={13} />
                              </button>
                              <button className="action-btn" title="Xóa" onClick={() => handleDeletePage(page.id)}>
                                <Trash2 size={13} style={{ color: 'var(--red)' }} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </article>
                  </div>
                </section>
              )}

              {/* PAGE 9: REPORTS */}
              {activePage === 'reports' && (
                <section className="page active" id="reports">
                  <div className="page-toolbar">
                    <div className="page-toolbar-left">
                      <select
                        className="filter-select"
                        value={reportPeriod}
                        onChange={e => setReportPeriod(e.target.value)}
                      >
                        <option>Tháng 06/2026</option>
                        <option>Tháng 05/2026</option>
                        <option>Quý II/2026</option>
                        <option>Năm 2026</option>
                      </select>
                      <select
                        className="filter-select"
                        value={reportChannel}
                        onChange={e => setReportChannel(e.target.value)}
                      >
                        <option>Tất cả kênh bán</option>
                        <option>Website</option>
                        <option>Cửa hàng</option>
                        <option>Facebook</option>
                      </select>
                    </div>
                    <button className="btn" onClick={handleExportReport}><Download size={14} /> Tải báo cáo</button>
                  </div>

                  <div className="grid report-kpis">
                    <article className="card report-kpi">
                      <small>Giá trị đơn trung bình</small>
                      <h3>1.326.000đ</h3>
                      <span className="text-emerald-600 font-semibold">↑ 7,8% so với tháng trước</span>
                    </article>
                    <article className="card report-kpi">
                      <small>Tỷ lệ chuyển đổi</small>
                      <h3>3,82%</h3>
                      <span className="text-emerald-600 font-semibold">↑ 0,42 điểm</span>
                    </article>
                    <article className="card report-kpi">
                      <small>Tỷ lệ khách quay lại</small>
                      <h3>28,6%</h3>
                      <span className="text-emerald-600 font-semibold">↑ 4,1% so với tháng trước</span>
                    </article>
                  </div>

                  <div className="grid report-grid">
                    <article className="card">
                      <div className="card-head">
                        <div>
                          <h2>Hiệu suất doanh thu</h2>
                          <p>Doanh thu và số đơn trong 30 ngày qua</p>
                        </div>
                      </div>
                      <div className="chart-wrap" style={{ height: '330px' }}>
                        <LineChart
                          values={reportSeries.values}
                          labels={reportSeries.labels}
                          yMax={reportSeries.yMax}
                          lineColor="#377cf6"
                          gradientId="reportRevenueGradient"
                        />
                      </div>
                    </article>

                    <article className="card">
                      <div className="card-head">
                        <div>
                          <h2>Sản phẩm bán chạy</h2>
                          <p>Xếp hạng theo doanh thu tháng này</p>
                        </div>
                      </div>
                      <div className="rank-list">
                        <div className="rank-item">
                          <span className="rank-num">1</span>
                          <div>
                            <strong>Lining Axforce Cannon</strong>
                            <small>42 sản phẩm đã bán</small>
                          </div>
                          <b>62,6M</b>
                        </div>
                        <div className="rank-item">
                          <span className="rank-num">2</span>
                          <div>
                            <strong>Victor TK-HMR Pro</strong>
                            <small>23 sản phẩm đã bán</small>
                          </div>
                          <b>54,9M</b>
                        </div>
                        <div className="rank-item">
                          <span className="rank-num">3</span>
                          <div>
                            <strong>Yonex Arcsaber 11 Play</strong>
                            <small>31 sản phẩm đã bán</small>
                          </div>
                          <b>36,9M</b>
                        </div>
                        <div className="rank-item">
                          <span className="rank-num">4</span>
                          <div>
                            <strong>Yonex Team Backpack</strong>
                            <small>28 sản phẩm đã bán</small>
                          </div>
                          <b>19,3M</b>
                        </div>
                        <div className="rank-item">
                          <span className="rank-num">5</span>
                          <div>
                            <strong>Yonex Dry Fit Shirt</strong>
                            <small>55 sản phẩm đã bán</small>
                          </div>
                          <b>16,4M</b>
                        </div>
                      </div>
                    </article>
                  </div>
                </section>
              )}

              {/* PAGE 10: SETTINGS */}
              {activePage === 'settings' && (
                <section className="page active" id="settings">
                  <div className="grid settings-grid">
                    <article className="card form-card">
                      <div className="section-title">
                        <div className="icon">
                          <Store size={18} />
                        </div>
                        <div>
                          <h3>Thông tin cửa hàng</h3>
                          <p>Thông tin hiển thị trên website và hóa đơn</p>
                        </div>
                      </div>
                      <div className="form-grid">
                        <div className="field">
                          <label>Tên cửa hàng</label>
                          <input value={storeName} onChange={e => setStoreName(e.target.value)} />
                        </div>
                        <div className="field">
                          <label>Số điện thoại</label>
                          <input value={storePhone} onChange={e => setStorePhone(e.target.value)} />
                        </div>
                        <div className="field">
                          <label>Email hỗ trợ</label>
                          <input value={storeEmail} onChange={e => setStoreEmail(e.target.value)} />
                        </div>
                        <div className="field">
                          <label>Mã số thuế</label>
                          <input
                            placeholder="Nhập mã số thuế"
                            value={storeTax}
                            onChange={e => setStoreTax(e.target.value)}
                          />
                        </div>
                        <div className="field full">
                          <label>Địa chỉ cửa hàng</label>
                          <input value={storeAddress} onChange={e => setStoreAddress(e.target.value)} />
                        </div>
                        <div className="field full">
                          <label>Mô tả ngắn</label>
                          <textarea
                            value={storeDesc}
                            onChange={e => setStoreDesc(e.target.value)}
                          ></textarea>
                        </div>
                      </div>
                      <div className="settings-actions">
                        <button
                          className="btn primary save-btn"
                          onClick={() => triggerToast('Đã lưu thông tin cài đặt cửa hàng')}
                        >
                          <Save size={14} /> Lưu thông tin
                        </button>
                      </div>
                    </article>

                    <div className="grid" style={{ alignContent: 'start' }}>
                      <article className="card form-card">
                        <div className="section-title">
                          <div className="icon">
                            <Truck size={18} />
                          </div>
                          <div>
                            <h3>Vận chuyển & COD</h3>
                            <p>Thiết lập phí giao hàng</p>
                          </div>
                        </div>
                        <div className="field">
                          <label>Miễn phí vận chuyển từ</label>
                          <input
                            value={freeShipThreshold}
                            onChange={e => setFreeShipThreshold(e.target.value)}
                          />
                          <small>Đơn vị: VNĐ</small>
                        </div>
                        <div className="security-item">
                          <div>
                            <strong>Cho phép thanh toán COD</strong>
                            <small>Khách thanh toán khi nhận hàng</small>
                          </div>
                          <label className="switch">
                            <input
                              type="checkbox"
                              checked={allowCod}
                              onChange={() => setAllowCod(!allowCod)}
                            />
                            <span></span>
                          </label>
                        </div>
                        <div className="security-item">
                          <div>
                            <strong>Tự động xác nhận đơn</strong>
                            <small>Áp dụng cho đơn đã thanh toán online</small>
                          </div>
                          <label className="switch">
                            <input
                              type="checkbox"
                              checked={autoConfirm}
                              onChange={() => setAutoConfirm(!autoConfirm)}
                            />
                            <span></span>
                          </label>
                        </div>
                      </article>

                      <article className="card form-card">
                        <div className="section-title">
                          <div className="icon">
                            <ShieldCheck size={18} />
                          </div>
                          <div>
                            <h3>Bảo mật hệ thống</h3>
                            <p>Phiên đăng nhập và xác thực</p>
                          </div>
                        </div>
                        <div className="security-item">
                          <div>
                            <strong>Xác thực hai lớp (2FA)</strong>
                            <small>Tăng bảo mật tài khoản quản trị</small>
                          </div>
                          <label className="switch">
                            <input
                              type="checkbox"
                              checked={twoFactor}
                              onChange={() => setTwoFactor(!twoFactor)}
                            />
                            <span></span>
                          </label>
                        </div>
                        <div className="security-item">
                          <div>
                            <strong>Nhật ký hoạt động</strong>
                            <small>Lưu thay đổi của nhân viên</small>
                          </div>
                          <button
                            className="btn small"
                            onClick={() => triggerToast('Xem đầy đủ nhật ký đăng nhập và chỉnh sửa dữ liệu')}
                          >
                            Xem lịch sử
                          </button>
                        </div>
                      </article>
                    </div>
                  </div>
                </section>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* PRODUCT DIALOG (MODAL) */}
      {productModalOpen && (
        <div className="modal-backdrop open" id="productModal">
          <div className="modal">
            <div className="modal-head">
              <h2>{editingProductId ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}</h2>
              <button className="close-btn" onClick={() => setProductModalOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <div className="modal-tabs">
              <button
                className={`modal-tab ${activeModalTab === 'basic' ? 'active' : ''}`}
                onClick={() => setActiveModalTab('basic')}
              >
                Thông tin cơ bản
              </button>
              <button
                className={`modal-tab ${activeModalTab === 'inventory' ? 'active' : ''}`}
                onClick={() => setActiveModalTab('inventory')}
              >
                Giá & kho
              </button>
              <button
                className={`modal-tab ${activeModalTab === 'racket' ? 'active' : ''}`}
                onClick={() => setActiveModalTab('racket')}
              >
                Thông số vợt
              </button>
              <button
                className={`modal-tab ${activeModalTab === 'media' ? 'active' : ''}`}
                onClick={() => setActiveModalTab('media')}
              >
                Hình ảnh
              </button>
              <button
                className={`modal-tab ${activeModalTab === 'seo' ? 'active' : ''}`}
                onClick={() => setActiveModalTab('seo')}
              >
                SEO
              </button>
            </div>

            <form onSubmit={handleProductFormSubmit}>
              <div className="modal-body">
                {activeModalTab === 'basic' && (
                  <div className="tab-panel active" id="tab-basic">
                    <div className="form-grid">
                      <div className="field full">
                        <label>Tên sản phẩm *</label>
                        <input
                          required
                          placeholder="Ví dụ: Vợt cầu lông Victor TK-HMR Pro"
                          value={pName}
                          onChange={e => setPName(e.target.value)}
                        />
                      </div>
                      <div className="field">
                        <label>Danh mục</label>
                        <select value={pCategory} onChange={e => setPCategory(e.target.value)}>
                          {categories.map(c => (
                            <option key={c.id} value={c.name}>{c.name}</option>
                          ))}
                        </select>
                      </div>
                      <div className="field">
                        <label>Thương hiệu</label>
                        <select value={pBrand} onChange={e => setPBrand(e.target.value)}>
                          <option>Victor</option>
                          <option>Yonex</option>
                          <option>Lining</option>
                          <option>Mizuno</option>
                          <option>Kumpoo</option>
                          <option>Khác</option>
                        </select>
                      </div>
                      <div className="field full">
                        <label>Mô tả ngắn</label>
                        <textarea
                          placeholder="Mô tả nổi bật của sản phẩm..."
                          value={pDescription}
                          onChange={e => setPDescription(e.target.value)}
                        ></textarea>
                      </div>
                      <div className="field">
                        <label>Nhãn sản phẩm</label>
                        <select value={pTag} onChange={e => setPTag(e.target.value)}>
                          <option value="HOT">HOT</option>
                          <option value="NEW">NEW</option>
                          <option value="SALE">SALE</option>
                          <option value="">Không có</option>
                        </select>
                      </div>
                      <div className="field">
                        <label>Trạng thái</label>
                        <select>
                          <option>Đang bán</option>
                          <option>Bản nháp</option>
                          <option>Ẩn sản phẩm</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {activeModalTab === 'inventory' && (
                  <div className="tab-panel active" id="tab-inventory">
                    <div className="form-grid">
                      <div className="field">
                        <label>Giá niêm yết</label>
                        <input
                          type="number"
                          value={pOldPrice}
                          onChange={e => setPOldPrice(Number(e.target.value))}
                        />
                      </div>
                      <div className="field">
                        <label>Giá bán</label>
                        <input
                          type="number"
                          value={pPrice}
                          onChange={e => setPPrice(Number(e.target.value))}
                        />
                      </div>
                      <div className="field">
                        <label>SKU</label>
                        <input
                          placeholder="VICTOR-HMR-4U"
                          value={pSku}
                          onChange={e => setPSku(e.target.value)}
                        />
                      </div>
                      <div className="field">
                        <label>Số lượng tồn kho</label>
                        <input
                          type="number"
                          value={pStock}
                          onChange={e => setPStock(Number(e.target.value))}
                        />
                      </div>
                      <div className="field">
                        <label>Khối lượng vận chuyển (gram)</label>
                        <input type="number" defaultValue="500" />
                      </div>
                      <div className="field">
                        <label>Quản lý tồn kho</label>
                        <select>
                          <option>Theo số lượng</option>
                          <option>Luôn có hàng</option>
                          <option>Cho phép đặt trước</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {activeModalTab === 'racket' && (
                  <div className="tab-panel active" id="tab-racket">
                    <div className="form-grid">
                      <div className="field">
                        <label>Trọng lượng</label>
                        <select value={pWeight} onChange={e => setPWeight(e.target.value)}>
                          <option>4U</option>
                          <option>3U</option>
                          <option>5U</option>
                        </select>
                      </div>
                      <div className="field">
                        <label>Điểm cân bằng</label>
                        <input
                          placeholder="295 mm - Hơi nặng đầu"
                          value={pBalance}
                          onChange={e => setPBalance(e.target.value)}
                        />
                      </div>
                      <div className="field">
                        <label>Độ cứng thân vợt</label>
                        <select value={pStiffness} onChange={e => setPStiffness(e.target.value)}>
                          <option>Trung bình</option>
                          <option>Dẻo</option>
                          <option>Hơi cứng</option>
                          <option>Cứng</option>
                        </select>
                      </div>
                      <div className="field">
                        <label>Sức căng tối đa</label>
                        <input
                          placeholder="31 lbs / 14 kg"
                          value={pMaxTension}
                          onChange={e => setPMaxTension(e.target.value)}
                        />
                      </div>
                      <div className="field">
                        <label>Swingweight</label>
                        <input
                          placeholder="Ví dụ: 84 kg/cm²"
                          value={pSwingweight}
                          onChange={e => setPSwingweight(e.target.value)}
                        />
                      </div>
                      <div className="field">
                        <label>Chiều dài</label>
                        <input
                          placeholder="675 mm"
                          value={pLength}
                          onChange={e => setPLength(e.target.value)}
                        />
                      </div>
                      <div className="field">
                        <label>Phong cách chơi</label>
                        <select value={pPlayStyle} onChange={e => setPPlayStyle(e.target.value)}>
                          <option>Tấn công</option>
                          <option>Cân bằng</option>
                          <option>Phòng thủ phản tạt</option>
                          <option>Trợ lực</option>
                        </select>
                      </div>
                      <div className="field">
                        <label>Trình độ</label>
                        <select value={pLevel} onChange={e => setPLevel(e.target.value)}>
                          <option>Người mới</option>
                          <option>Trung cấp</option>
                          <option>Trung bình khá</option>
                          <option>Nâng cao</option>
                        </select>
                      </div>
                      <div className="field full">
                        <label>Tùy chọn căng cước</label>
                        <div className="checkbox-grid">
                          <label className="check-option">
                            <input className="check" type="checkbox" defaultChecked /> Không căng
                          </label>
                          <label className="check-option">
                            <input className="check" type="checkbox" defaultChecked /> 9.5 kg
                          </label>
                          <label className="check-option">
                            <input className="check" type="checkbox" defaultChecked /> 10.0 kg
                          </label>
                          <label className="check-option">
                            <input className="check" type="checkbox" defaultChecked /> 10.5 kg
                          </label>
                          <label className="check-option">
                            <input className="check" type="checkbox" defaultChecked /> 11.0 kg
                          </label>
                          <label className="check-option">
                            <input className="check" type="checkbox" /> 11.5 kg
                          </label>
                          <label className="check-option">
                            <input className="check" type="checkbox" /> 12.0 kg
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeModalTab === 'media' && (
                  <div className="tab-panel active" id="tab-media">
                    <div
                      className="upload-zone cursor-pointer"
                      onClick={() => triggerToast('Chọn tệp hình ảnh từ thiết bị của bạn...')}
                    >
                      <ImageUp className="m-auto text-[#ff5b1b]" size={28} />
                      <strong>Kéo thả ảnh sản phẩm vào đây</strong>
                      <small>PNG, JPG hoặc WEBP · Tối đa 5MB mỗi ảnh</small>
                    </div>
                    <div className="form-grid" style={{ marginTop: '15px' }}>
                      <div className="field full">
                        <label>Alt text cho ảnh</label>
                        <input placeholder="Mô tả ảnh để hỗ trợ SEO" />
                      </div>
                    </div>
                  </div>
                )}

                {activeModalTab === 'seo' && (
                  <div className="tab-panel active" id="tab-seo">
                    <div className="form-grid">
                      <div className="field full">
                        <label>Tiêu đề SEO</label>
                        <input placeholder="Tên sản phẩm | VIETBAD STORE" />
                      </div>
                      <div className="field full">
                        <label>Đường dẫn</label>
                        <input placeholder="/product/ten-san-pham" />
                      </div>
                      <div className="field full">
                        <label>Mô tả SEO</label>
                        <textarea placeholder="Mô tả hiển thị trên Google..."></textarea>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="modal-foot">
                <button
                  type="button"
                  className="btn"
                  onClick={() => setProductModalOpen(false)}
                >
                  Hủy
                </button>
                <button type="submit" className="btn primary">
                  <Save size={14} /> Lưu sản phẩm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CATEGORY DIALOG (MODAL) */}
      {categoryModalOpen && (
        <div className="modal-backdrop open" id="categoryModal">
          <div className="modal" style={{ maxWidth: '500px' }}>
            <div className="modal-head">
              <h2>{editingCategoryId ? 'Chỉnh sửa danh mục' : 'Tạo danh mục mới'}</h2>
              <button className="close-btn" onClick={() => setCategoryModalOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleCategoryFormSubmit}>
              <div className="modal-body">
                <div className="form-grid">
                  <div className="field full">
                    <label>Tên danh mục *</label>
                    <input
                      required
                      placeholder="Ví dụ: Vợt cầu lông, Giày cầu lông..."
                      value={catName}
                      onChange={e => setCatName(e.target.value)}
                    />
                  </div>
                  <div className="field full">
                    <label>Mô tả ngắn</label>
                    <textarea
                      placeholder="Mô tả nhóm sản phẩm này..."
                      value={catDesc}
                      onChange={e => setCatDesc(e.target.value)}
                    ></textarea>
                  </div>
                  <div className="field full">
                    <label>Biểu tượng (Icon)</label>
                    <select value={catIcon} onChange={e => setCatIcon(e.target.value)}>
                      <option value="package">Package (Hàng hóa)</option>
                      <option value="store">Store (Cửa hàng / Giày)</option>
                      <option value="shirt">Shirt (Áo thi đấu)</option>
                      <option value="backpack">Backpack (Balo)</option>
                      <option value="pocket">Pocket (Túi đựng)</option>
                      <option value="layers">Layers (Phụ kiện)</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="modal-foot">
                <button type="button" className="btn" onClick={() => setCategoryModalOpen(false)}>
                  Hủy
                </button>
                <button type="submit" className="btn primary">
                  <Save size={14} /> Lưu danh mục
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CUSTOMER DIALOG (MODAL) */}
      {customerModalOpen && (
        <div className="modal-backdrop open" id="customerModal">
          <div className="modal" style={{ maxWidth: '520px' }}>
            <div className="modal-head">
              <h2>{editingCustomerId ? 'Chỉnh sửa khách hàng' : 'Thêm khách hàng mới'}</h2>
              <button className="close-btn" onClick={() => setCustomerModalOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleCustomerFormSubmit}>
              <div className="modal-body">
                <div className="form-grid">
                  <div className="field full">
                    <label>Họ và tên *</label>
                    <input
                      required
                      placeholder="Ví dụ: Nguyễn Văn A"
                      value={custName}
                      onChange={e => setCustName(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label>Email</label>
                    <input
                      type="email"
                      placeholder="email@example.com"
                      value={custEmail}
                      onChange={e => setCustEmail(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label>Số điện thoại</label>
                    <input
                      placeholder="09xx xxx xxx"
                      value={custPhone}
                      onChange={e => setCustPhone(e.target.value)}
                    />
                  </div>
                  <div className="field full">
                    <label>Nhóm khách hàng</label>
                    <select
                      value={custTag}
                      onChange={e => setCustTag(e.target.value as 'VIP' | 'Khách mới' | 'Quay lại')}
                    >
                      <option value="Khách mới">Khách mới</option>
                      <option value="Quay lại">Khách quay lại</option>
                      <option value="VIP">Khách VIP</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="modal-foot">
                <button type="button" className="btn" onClick={() => setCustomerModalOpen(false)}>
                  Hủy
                </button>
                <button type="submit" className="btn primary">
                  <Save size={14} /> Lưu khách hàng
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD CONTENT BLOCK MODAL */}
      {blockModalOpen && (
        <div className="modal-backdrop open" id="blockModal">
          <div className="modal" style={{ maxWidth: '480px' }}>
            <div className="modal-head">
              <h2>Thêm khối nội dung</h2>
              <button className="close-btn" onClick={() => setBlockModalOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleAddBlockSubmit}>
              <div className="modal-body">
                <div className="form-grid">
                  <div className="field full">
                    <label>Tên khối *</label>
                    <input
                      required
                      placeholder="Ví dụ: Đánh giá khách hàng"
                      value={newBlockTitle}
                      onChange={e => setNewBlockTitle(e.target.value)}
                    />
                  </div>
                  <div className="field full">
                    <label>Mô tả ngắn</label>
                    <input
                      placeholder="Mô tả nội dung khối này..."
                      value={newBlockSubtitle}
                      onChange={e => setNewBlockSubtitle(e.target.value)}
                    />
                  </div>
                </div>
              </div>
              <div className="modal-foot">
                <button type="button" className="btn" onClick={() => setBlockModalOpen(false)}>
                  Hủy
                </button>
                <button type="submit" className="btn primary">
                  <Plus size={14} /> Thêm khối
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* POST DIALOG (MODAL) */}
      {postModalOpen && (
        <div className="modal-backdrop open" id="postModal">
          <div className="modal" style={{ maxWidth: '600px' }}>
            <div className="modal-head">
              <h2>{editingPostId ? 'Chỉnh sửa bài viết' : 'Viết bài mới'}</h2>
              <button className="close-btn" onClick={() => setPostModalOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handlePostFormSubmit}>
              <div className="modal-body">
                <div className="form-grid">
                  <div className="field full">
                    <label>Tiêu đề bài viết *</label>
                    <input
                      required
                      placeholder="Ví dụ: Cách chọn vợt cầu lông theo lực cổ tay..."
                      value={postTitle}
                      onChange={e => setPostTitle(e.target.value)}
                    />
                  </div>
                  <div className="field full">
                    <label>Tóm tắt bài viết</label>
                    <textarea
                      placeholder="Tóm tắt ngắn gọn hiển thị ngoài danh sách..."
                      value={postExcerpt}
                      onChange={e => setPostExcerpt(e.target.value)}
                    ></textarea>
                  </div>
                  <div className="field">
                    <label>Trạng thái</label>
                    <select
                      value={postStatus}
                      onChange={e => setPostStatus(e.target.value as 'done' | 'draft')}
                    >
                      <option value="done">Đã đăng</option>
                      <option value="draft">Bản nháp</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="modal-foot">
                <button type="button" className="btn" onClick={() => setPostModalOpen(false)}>
                  Hủy
                </button>
                <button type="submit" className="btn primary">
                  <Save size={14} /> Lưu bài viết
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* QUICK PAGE DIALOG (MODAL) */}
      {pageModalOpen && (
        <div className="modal-backdrop open" id="pageModal">
          <div className="modal" style={{ maxWidth: '500px' }}>
            <div className="modal-head">
              <h2>{editingPageId ? 'Chỉnh sửa trang tĩnh' : 'Tạo trang tĩnh mới'}</h2>
              <button className="close-btn" onClick={() => setPageModalOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handlePageFormSubmit}>
              <div className="modal-body">
                <div className="form-grid">
                  <div className="field full">
                    <label>Tiêu đề trang *</label>
                    <input
                      required
                      placeholder="Ví dụ: Chính sách bảo hành đổi trả..."
                      value={pageTitle}
                      onChange={e => setPageTitle(e.target.value)}
                    />
                  </div>
                  <div className="field full">
                    <label>Đường dẫn (Slug) *</label>
                    <input
                      required
                      placeholder="Ví dụ: /chinh-sach-doi-tra"
                      value={pageSlug}
                      onChange={e => setPageSlug(e.target.value)}
                    />
                  </div>
                </div>
              </div>
              <div className="modal-foot">
                <button type="button" className="btn" onClick={() => setPageModalOpen(false)}>
                  Hủy
                </button>
                <button type="submit" className="btn primary">
                  <Save size={14} /> Lưu trang
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PROMO CREATION MODAL */}
      {promoModalOpen && (
        <div className="modal-backdrop open" id="promoModal">
          <div className="modal" style={{ maxWidth: '620px' }}>
            <div className="modal-head">
              <h2>Tạo chương trình khuyến mãi</h2>
              <button className="close-btn" onClick={() => setPromoModalOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="field">
                  <label>Mã khuyến mãi</label>
                  <input
                    placeholder="Ví dụ: VOTMOI25"
                    value={promoCode}
                    onChange={e => setPromoCode(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Loại giảm giá</label>
                  <select
                    value={promoDiscountType}
                    onChange={e =>
                      setPromoDiscountType(e.target.value as 'percent' | 'amount' | 'freeship')
                    }
                  >
                    <option value="percent">Giảm theo phần trăm</option>
                    <option value="amount">Giảm số tiền</option>
                    <option value="freeship">Miễn phí vận chuyển</option>
                  </select>
                </div>
                <div className="field">
                  <label>Giá trị giảm</label>
                  <input
                    type="number"
                    value={promoValue}
                    onChange={e => setPromoValue(Number(e.target.value))}
                  />
                </div>
                <div className="field">
                  <label>Số lượt sử dụng</label>
                  <input
                    type="number"
                    value={promoMaxUses}
                    onChange={e => setPromoMaxUses(Number(e.target.value))}
                  />
                </div>
                <div className="field">
                  <label>Ngày bắt đầu</label>
                  <input type="date" />
                </div>
                <div className="field">
                  <label>Ngày kết thúc</label>
                  <input type="date" />
                </div>
                <div className="field full">
                  <label>Áp dụng cho</label>
                  <select
                    value={promoApplyTo}
                    onChange={e => setPromoApplyTo(e.target.value)}
                  >
                    <option value="Tất cả sản phẩm">Tất cả sản phẩm</option>
                    <option value="Vợt cầu lông">Vợt cầu lông</option>
                    <option value="Giày cầu lông">Giày cầu lông</option>
                    <option value="Sản phẩm được chọn">Sản phẩm được chọn</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="modal-foot">
              <button className="btn" onClick={() => setPromoModalOpen(false)}>
                Hủy
              </button>
              <button className="btn primary" onClick={handleCreatePromoSubmit}>
                <Save size={14} /> Tạo khuyến mãi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ORDER DETAIL DRAWER */}
      {orderDrawerOpen && selectedOrder && (
        <div className="drawer-backdrop open" id="orderDrawer">
          <div className="drawer">
            <div className="drawer-head">
              <div>
                <h2>Đơn hàng {selectedOrder.id}</h2>
                <span className={`status ${selectedOrder.status}`}>
                  {orderStatusLabels[selectedOrder.status]}
                </span>
              </div>
              <button className="close-btn" onClick={() => setOrderDrawerOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <div className="drawer-body">
              <div className="order-detail-top">
                <div className="row">
                  <span>Khách hàng</span>
                  <b>{selectedOrder.customerName}</b>
                </div>
                <div className="row">
                  <span>Số điện thoại</span>
                  <b>{selectedOrder.customerPhone}</b>
                </div>
                <div className="row">
                  <span>Địa chỉ</span>
                  <b style={{ maxWidth: '250px', textAlign: 'right' }}>
                    {selectedOrder.address}
                  </b>
                </div>
                <div className="row">
                  <span>Thanh toán</span>
                  <b>{selectedOrder.paymentMethod}</b>
                </div>
              </div>

              <div className="timeline">
                {orderWorkflow.map((step, idx) => {
                  const stageIndex = getOrderStageIndex(selectedOrder.status);
                  const isActive = idx === stageIndex;
                  const isDone = stageIndex >= idx;
                  return (
                    <div key={step.status} className={`timeline-item ${isDone ? 'done' : ''} ${isActive ? 'active' : ''}`}>
                      <span className="timeline-dot"></span>
                      <div>
                        <strong>{step.title}</strong>
                        <small>
                          {idx === 0
                            ? `${selectedOrder.date} lúc ${selectedOrder.time}`
                            : selectedOrder.status === 'cancel'
                            ? 'Đơn đã hủy, quy trình dừng tại đây'
                            : step.description}
                        </small>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="order-products">
                <h3>Sản phẩm trong đơn</h3>
                {selectedOrder.products.map((p, idx) => {
                  const product = products.find(item => item.sku === p.sku);
                  return (
                    <div key={idx} className="order-line">
                      <div className={`product-thumb ${product?.category.includes('Vợt') ? 'racket' : ''} ${product?.imageUrl ? 'has-image' : ''}`}>
                        {product?.imageUrl ? (
                          <img src={product.imageUrl} alt={p.name} loading="lazy" />
                        ) : (
                          <Package size={14} />
                        )}
                      </div>
                      <div>
                        <strong>{p.name}</strong>
                        <small>
                          {p.options} · Số lượng {p.quantity}
                        </small>
                      </div>
                      <b>{formatMoney(p.price)}</b>
                    </div>
                  );
                })}
                <div className="order-line">
                  <div></div>
                  <div>
                    <strong>Phí vận chuyển</strong>
                  </div>
                  <b>0đ</b>
                </div>
                <div className="order-line">
                  <div></div>
                  <div>
                    <strong>Tổng thanh toán</strong>
                  </div>
                  <b style={{ color: 'var(--accent)', fontSize: '14px' }}>
                    {formatMoney(selectedOrder.totalAmount)}
                  </b>
                </div>
              </div>
            </div>
            <div className="drawer-foot">
              {selectedOrder.status !== 'done' && selectedOrder.status !== 'cancel' && (
                <button
                  className="btn danger"
                  onClick={() => handleCancelOrder(selectedOrder.id)}
                >
                  Hủy đơn
                </button>
              )}
              <button
                className="btn"
                onClick={() => handlePrintOrder(selectedOrder)}
                style={{ backgroundColor: '#555', color: '#fff' }}
              >
                <Printer size={14} style={{ marginRight: '6px', display: 'inline-block', verticalAlign: 'middle' }} />
                In hóa đơn
              </button>
              {getOrderNextStatus(selectedOrder.status) && (
                <button
                  className="btn primary"
                  onClick={() => handleAdvanceOrder(selectedOrder.id, selectedOrder.status)}
                >
                  {getOrderNextActionLabel(selectedOrder.status)}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* CUSTOMER DETAIL DRAWER */}
      {customerDrawerOpen && selectedCustomer && (
        <div className="drawer-backdrop open" id="customerDrawer">
          <div className="drawer">
            <div className="drawer-head">
              <div>
                <h2>Hồ sơ khách hàng</h2>
                <span className={`tag ${selectedCustomer.tag === 'VIP' ? 'hot' : selectedCustomer.tag === 'Khách mới' ? 'new' : ''}`}>
                  {selectedCustomer.tag}
                </span>
              </div>
              <button className="close-btn" onClick={() => setCustomerDrawerOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <div className="drawer-body">
              <div className="customer-profile-card" style={{ display: 'flex', gap: '15px', alignItems: 'center', padding: '15px', background: 'var(--panel-2)', borderRadius: '12px', marginBottom: '20px' }}>
                <span className="customer-avatar" style={{ width: '56px', height: '56px', fontSize: '18px', borderRadius: '16px' }}>{selectedCustomer.avatar}</span>
                <div>
                  <h3 style={{ margin: '0 0 4px', fontSize: '16px', fontWeight: 'bold' }}>{selectedCustomer.name}</h3>
                  <p style={{ margin: '0', color: 'var(--muted)', fontSize: '12px' }}>{selectedCustomer.email}</p>
                  <p style={{ margin: '4px 0 0', color: 'var(--muted)', fontSize: '12px' }}>SĐT: {selectedCustomer.phone}</p>
                </div>
              </div>

              <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
                <div style={{ padding: '12px', background: 'var(--panel-2)', borderRadius: '12px' }}>
                  <small style={{ color: 'var(--muted)', display: 'block', fontSize: '10px' }}>Tổng đơn hàng</small>
                  <strong style={{ fontSize: '16px' }}>{selectedCustomer.ordersCount} đơn</strong>
                </div>
                <div style={{ padding: '12px', background: 'var(--panel-2)', borderRadius: '12px' }}>
                  <small style={{ color: 'var(--muted)', display: 'block', fontSize: '10px' }}>Tổng chi tiêu</small>
                  <strong style={{ fontSize: '16px', color: 'var(--green)' }}>{formatMoney(selectedCustomer.totalSpent)}</strong>
                </div>
                <div style={{ padding: '12px', background: 'var(--panel-2)', borderRadius: '12px' }}>
                  <small style={{ color: 'var(--muted)', display: 'block', fontSize: '10px' }}>Điểm tích lũy</small>
                  <strong style={{ fontSize: '16px', color: 'var(--yellow)' }}>{selectedCustomer.points} điểm</strong>
                </div>
                <div style={{ padding: '12px', background: 'var(--panel-2)', borderRadius: '12px' }}>
                  <small style={{ color: 'var(--muted)', display: 'block', fontSize: '10px' }}>Mua lần cuối</small>
                  <strong style={{ fontSize: '14px' }}>{selectedCustomer.lastPurchase}</strong>
                </div>
              </div>

              <div className="customer-orders" style={{ marginTop: '20px' }}>
                <h3 style={{ fontSize: '14px', margin: '0 0 10px' }}>Lịch sử đơn hàng mới nhất</h3>
                {orders.filter(o => o.customerPhone === selectedCustomer.phone).length === 0 ? (
                  <p style={{ color: 'var(--muted)', fontSize: '12px', fontStyle: 'italic' }}>Chưa có đơn hàng nào từ số điện thoại này trong hệ thống.</p>
                ) : (
                  orders.filter(o => o.customerPhone === selectedCustomer.phone).map(o => (
                    <div key={o.id} className="order-line" style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--line)' }}>
                      <div>
                        <strong style={{ fontSize: '12px', display: 'block' }}>{o.id}</strong>
                        <small style={{ color: 'var(--muted)' }}>{o.date} {o.time}</small>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span className={`status ${o.status}`} style={{ fontSize: '8px', padding: '3px 6px', display: 'inline-block', marginBottom: '3px' }}>
                          {orderStatusLabels[o.status]}
                        </span>
                        <strong style={{ display: 'block', fontSize: '12px' }}>{formatMoney(o.totalAmount)}</strong>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
            <div className="drawer-foot">
              <button className="btn primary" style={{ width: '100%' }} onClick={() => setCustomerDrawerOpen(false)}>
                Đóng hồ sơ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* GLOBAL TOAST NOTIFICATION */}
      <div className={`toast ${showToast ? 'show' : ''}`} id="toast">
        <i>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="m5 12 4 4L19 6" />
          </svg>
        </i>
        <span id="toastText">{toastText}</span>
      </div>
    </div>
  );
}
