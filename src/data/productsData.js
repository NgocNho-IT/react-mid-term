// Import tất cả ảnh dựa trên danh sách file của mày
import iphone13Mini from '../assets/images/iPhone_13_mini.png';
import iphone14Pro from '../assets/images/iPhone_14_Pro.webp';
import iphone15Plus from '../assets/images/iPhone_15_Plus.webp';
import iphone15ProMax from '../assets/images/iPhone_15_Pro_Max.png';
import ssM54 from '../assets/images/Samsung_Galaxy_M54.webp';
import ssS23FE from '../assets/images/Samsung_Galaxy_S23_FE.webp';
import ssS24Ultra from '../assets/images/Samsung_Galaxy_S24_Ultra.webp';
import ssZFlip5 from '../assets/images/Samsung_Galaxy_Z_Flip5.png';
import xiaomi14Pro from '../assets/images/Xiaomi_14_Pro.webp';
import xiaomiPocoF5 from '../assets/images/Xiaomi_Poco_F5_Pro.webp';
import xiaomi13C from '../assets/images/Xiaomi_Redmi_13C.jpg';
import xiaomiNote13Pro from '../assets/images/Xiaomi_Redmi_Note_13_Pro.webp';

export const products = [
  // --- IPHONE ---
  {
    id: 1,
    name: 'iPhone 15 Pro Max',
    category: 'iPhone',
    image: iphone15ProMax,
    price: 29900000,
    isSale: true,
    description: 'Khung viền Titan siêu nhẹ, chip A17 Pro đỉnh cao.',
    screen: '6.7 inch, Super Retina XDR',
    os: 'iOS 17',
    cpu: 'Apple A17 Pro',
    battery: '4441 mAh',
    variants: [
      { id: 101, capacity: '256GB', network: '5G', price: 34990000, salePrice: 29900000, is_sale: true },
      { id: 102, capacity: '512GB', network: '5G', price: 40990000, is_sale: false }
    ]
  },
  {
    id: 2,
    name: 'iPhone 15 Plus',
    category: 'iPhone',
    image: iphone15Plus,
    price: 22900000,
    isSale: false,
    description: 'Màn hình lớn, pin cực trâu, Dynamic Island mới.',
    screen: '6.7 inch, OLED',
    os: 'iOS 17',
    cpu: 'Apple A16 Bionic',
    battery: '4383 mAh',
    variants: [
      { id: 201, capacity: '128GB', network: '5G', price: 22900000, is_sale: false }
    ]
  },
  {
    id: 3,
    name: 'iPhone 14 Pro',
    category: 'iPhone',
    image: iphone14Pro,
    price: 21500000,
    isSale: true,
    description: 'Camera 48MP, màn hình Always-on Display.',
    screen: '6.1 inch, OLED 120Hz',
    os: 'iOS 16',
    cpu: 'Apple A16 Bionic',
    battery: '3200 mAh',
    variants: [
      { id: 301, capacity: '128GB', network: '5G', price: 24500000, salePrice: 21500000, is_sale: true }
    ]
  },
  {
    id: 4,
    name: 'iPhone 13 Mini',
    category: 'iPhone',
    image: iphone13Mini,
    price: 12500000,
    isSale: false,
    description: 'Nhỏ gọn trong lòng bàn tay, hiệu năng vẫn rất mượt.',
    screen: '5.4 inch, OLED',
    os: 'iOS 15',
    cpu: 'Apple A15 Bionic',
    battery: '2438 mAh',
    variants: [
      { id: 401, capacity: '128GB', network: '5G', price: 12500000, is_sale: false }
    ]
  },

  // --- SAMSUNG ---
  {
    id: 5,
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Samsung',
    image: ssS24Ultra,
    price: 26990000,
    isSale: true,
    description: 'Quyền năng Galaxy AI, bút S-Pen đa năng.',
    screen: '6.8 inch, Dynamic AMOLED 2X',
    os: 'Android 14',
    cpu: 'Snapdragon 8 Gen 3 for Galaxy',
    battery: '5000 mAh',
    variants: [
      { id: 501, capacity: '256GB', network: '5G', price: 33990000, salePrice: 26990000, is_sale: true },
      { id: 502, capacity: '512GB', network: '5G', price: 30990000, is_sale: false }
    ]
  },
  {
    id: 6,
    name: 'Samsung Galaxy Z Flip5',
    category: 'Samsung',
    image: ssZFlip5,
    price: 15990000,
    isSale: true,
    description: 'Màn hình ngoài Flex Window cực lớn, gập mở thời thượng.',
    screen: '6.7 inch (Chính) & 3.4 inch (Phụ)',
    os: 'Android 13',
    cpu: 'Snapdragon 8 Gen 2',
    battery: '3700 mAh',
    variants: [
      { id: 601, capacity: '256GB', network: '5G', price: 19990000, salePrice: 15990000, is_sale: true }
    ]
  },
  {
    id: 7,
    name: 'Samsung Galaxy M54',
    category: 'Samsung',
    image: ssM54,
    price: 8500000,
    isSale: true,
    description: 'Pin 6000mAh dùng cả ngày dài, camera 108MP.',
    screen: '6.7 inch, Super AMOLED 120Hz',
    os: 'Android 13',
    cpu: 'Exynos 1380',
    battery: '6000 mAh',
    variants: [
      { id: 701, capacity: '128GB', network: '5G', price: 9500000, salePrice: 8500000, is_sale: true }
    ]
  },
  {
    id: 8,
    name: 'Samsung Galaxy S23 FE',
    category: 'Samsung',
    image: ssS23FE,
    price: 10990000,
    isSale: false,
    description: 'Cấu hình cận cao cấp, thiết kế trẻ trung.',
    screen: '6.4 inch, AMOLED',
    os: 'Android 13',
    cpu: 'Exynos 2200',
    battery: '4500 mAh',
    variants: [
      { id: 801, capacity: '128GB', network: '5G', price: 10990000, is_sale: false }
    ]
  },

  // --- XIAOMI ---
  {
    id: 9,
    name: 'Xiaomi 14 Pro',
    category: 'Xiaomi',
    image: xiaomi14Pro,
    price: 17500000,
    isSale: false,
    description: 'Ống kính Leica thế hệ mới, sạc siêu nhanh 120W.',
    screen: '6.73 inch, LTPO AMOLED',
    os: 'HyperOS (Android 14)',
    cpu: 'Snapdragon 8 Gen 3',
    battery: '4880 mAh',
    variants: [
      { id: 901, capacity: '256GB', network: '5G', price: 17500000, is_sale: false }
    ]
  },
  {
    id: 10,
    name: 'Poco F5 Pro',
    category: 'Xiaomi',
    image: xiaomiPocoF5,
    price: 11200000,
    isSale: true,
    description: 'Quái vật hiệu năng trong tầm giá.',
    screen: '6.67 inch, 2K AMOLED',
    os: 'Android 13',
    cpu: 'Snapdragon 8+ Gen 1',
    battery: '5160 mAh',
    variants: [
      { id: 1001, capacity: '256GB', network: '5G', price: 12900000, salePrice: 11200000, is_sale: true }
    ]
  },
  {
    id: 11,
    name: 'Redmi Note 13 Pro',
    category: 'Xiaomi',
    image: xiaomiNote13Pro,
    price: 7200000,
    isSale: false,
    description: 'Camera 200MP siêu nét, màn hình viền mỏng.',
    screen: '6.67 inch, AMOLED 1.5K',
    os: 'Android 13',
    cpu: 'Snapdragon 7s Gen 2',
    battery: '5100 mAh',
    variants: [
      { id: 1101, capacity: '128GB', network: '5G', price: 7200000, is_sale: false }
    ]
  },
  {
    id: 12,
    name: 'Redmi 13C',
    category: 'Xiaomi',
    image: xiaomi13C,
    price: 2990000,
    isSale: false,
    description: 'Giá rẻ, màn hình lớn 90Hz mượt mà.',
    screen: '6.74 inch, IPS LCD',
    os: 'Android 13',
    cpu: 'MediaTek Helio G85',
    battery: '5000 mAh',
    variants: [
      { id: 1201, capacity: '128GB', network: '4G', price: 2990000, is_sale: false }
    ]
  }
];