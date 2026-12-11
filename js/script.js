{
const CATS = [
  {id: 'phone', name: 'Điện thoại', art: 'phone', keys: ['Màn hình', 'Chip', 'RAM / bộ nhớ', 'Camera sau', 'Pin']},
  {id: 'laptop', name: 'Laptop', art: 'laptop', keys: ['Màn hình', 'CPU', 'RAM', 'Ổ cứng', 'Trọng lượng']},
  {id: 'tablet', name: 'Máy tính bảng', art: 'tablet', keys: ['Màn hình', 'Chip', 'Bộ nhớ', 'Bút hỗ trợ']},
  {id: 'speaker', name: 'Loa', art: 'speaker', keys: ['Công suất', 'Thời lượng pin', 'Chống nước']},
  {id: 'audio', name: 'Tai nghe', art: 'headphones', keys: ['Kiểu đeo', 'Chống ồn', 'Thời lượng pin']},
  {id: 'watch', name: 'Đồng hồ', art: 'watch', keys: ['Màn hình', 'Thời lượng pin', 'Chống nước']},
  {id: 'acc', name: 'Phụ kiện', art: 'charger', keys: ['Loại', 'Thông số', 'Cổng / kết nối']}
]

const COL = {
  den: ['Đen', '#2a2b2f'], trang: ['Trắng', '#f0f0ed'], bac: ['Bạc', '#d3d6da'], xam: ['Xám', '#7e8288'],
  cam: ['Cam vũ trụ', '#e5793f'], xdam: ['Xanh đậm', '#34405a'], tim: ['Tím', '#c4b5e0'], xo: ['Xanh xô thơm', '#a9bba1'],
  suong: ['Xanh sương mù', '#a8bfd6'], vang: ['Vàng nhạt', '#e9d9ae'], hong: ['Hồng', '#eebccb'], ngoc: ['Xanh mòng két', '#5c8f8b'],
  navy: ['Xanh navy', '#2d3753'], titan: ['Titan xám', '#8b8e92'], txanh: ['Titan xanh', '#7c92a5'], do: ['Đỏ', '#c4382f'],
  duong: ['Xanh dương', '#2f67b2'], sao: ['Ánh sao', '#e3dccc'], dem: ['Xanh đêm', '#2e3441'], troi: ['Xanh da trời', '#b5cae0'],
  la: ['Xanh lá', '#6a9668'], kem: ['Kem', '#e6dfce'], cam2: ['Cam', '#ee7b37'], nau: ['Nâu', '#7a5a43']
}

const VOUCHERS = {
  VOLTIX10: {name: 'Giảm 10%, tối đa 1.000.000₫', pct: 10, max: 1e6},
  GIAM5: {name: 'Giảm 5%, tối đa 500.000₫', pct: 5, max: 5e5},
  GIAM100K: {name: 'Giảm 100.000₫ cho đơn từ 1 triệu', amt: 1e5, min: 1e6},
  GIAM200K: {name: 'Giảm 200.000₫ cho đơn từ 2 triệu', amt: 2e5, min: 2e6},
  GIAM500K: {name: 'Giảm 500.000₫ cho đơn từ 10 triệu', amt: 5e5, min: 1e7},
  FREESHIP: {name: 'Miễn phí giao hàng', ship: 1},
  NOEL26: {name: 'Quà Noel: giảm 12%, tối đa 1.500.000₫', pct: 12, max: 1.5e6}
}

const GAMING = /ROG|Alienware|Legion|Victus|Nitro|Katana/
const num = s => parseInt(s.replace(/^\D+/, ''))
const NEEDS = [
  {id: 'game', name: 'Chơi game', sub: 'Laptop gaming, điện thoại chip mạnh', art: ['laptop', '#2a2b2f'], txt: 'Cấu hình mạnh, chơi game nặng vẫn mượt.', f: p => (p.cat === 'laptop' && GAMING.test(p.line)) || (p.cat === 'phone' && /8 Elite|A19 Pro|9400/.test(p.specs[1]))},
  {id: 'study', name: 'Học tập, văn phòng', sub: 'Máy nhẹ, pin lâu, giá vừa túi', art: ['laptop', '#cdd0d4'], txt: 'Gọn nhẹ, hợp mang đi học và làm việc.', f: p => (p.cat === 'laptop' && !GAMING.test(p.line) && p.price < 3e7) || (p.cat === 'tablet' && p.price < 17e6) || /Chuột|Bàn phím/.test(p.line)},
  {id: 'battery', name: 'Pin trâu', sub: 'Dùng cả ngày không lo sạc', art: ['bank', '#2a2b2f'], txt: 'Pin bền, dùng thoải mái cả ngày.', f: p => (p.cat === 'phone' && num(p.specs[4]) >= 5500) || (p.cat === 'watch' && /ngày/.test(p.specs[1]) && num(p.specs[1]) >= 14) || (p.cat === 'audio' && num(p.specs[2]) >= 30) || (p.cat === 'speaker' && num(p.specs[1]) >= 20) || p.line === 'Sạc dự phòng'},
  {id: 'photo', name: 'Chụp ảnh đẹp', sub: 'Camera Leica, ZEISS, cảm biến 200MP', art: ['phone', '#8b8e92', 'round'], txt: 'Cụm camera tốt, chụp ảnh và quay video đẹp.', f: p => p.cat === 'phone' && /Leica|ZEISS|200MP|4 camera|3 camera/.test(p.specs[3])},
  {id: 'fold', name: 'Màn hình gập', sub: 'Gập dọc gọn túi, gập ngang như tablet', art: ['phone', '#2d3753', 'fold'], txt: 'Màn hình gập, mở ra rộng như máy tính bảng nhỏ.', f: p => /gập/.test(p.specs[0])},
  {id: 'cheap', name: 'Dưới 5 triệu', sub: 'Tai nghe, loa, đồng hồ, phụ kiện', art: ['buds', '#f0f0ed'], txt: 'Giá dễ chịu, hợp làm quà hoặc mua thêm.', f: p => p.price < 5e6}
]
const CAT_TXT = {
  phone: 'Máy chạy mượt cho nhu cầu hằng ngày: lướt web, mạng xã hội, xem phim.',
  laptop: 'Cấu hình cân bằng cho học tập, làm việc và giải trí.',
  tablet: 'Màn hình lớn, hợp xem phim, ghi chú và học online.',
  speaker: 'Âm thanh rõ, dễ mang theo cho những buổi đi chơi.',
  audio: 'Đeo êm, kết nối nhanh với điện thoại và laptop.',
  watch: 'Theo dõi luyện tập và nhận thông báo ngay trên cổ tay.',
  acc: 'Phụ kiện chính hãng, dùng bền và an toàn cho thiết bị.'
}

const PRIZES = [
  {top: 'Giảm', big: '10%', code: 'VOLTIX10', w: 16},
  {top: 'Miễn phí', big: 'ship', code: 'FREESHIP', w: 18},
  {top: 'Giảm', big: '200K', code: 'GIAM200K', w: 12},
  {top: 'Chúc bạn', big: 'may mắn', code: '', w: 14},
  {top: 'Giảm', big: '5%', code: 'GIAM5', w: 18},
  {top: 'Giảm', big: '500K', code: 'GIAM500K', w: 4},
  {top: 'Thêm', big: '1 lượt', code: 'AGAIN', w: 6},
  {top: 'Giảm', big: '100K', code: 'GIAM100K', w: 12}
]

const P = [
  {id: 1, cat: 'phone', brand: 'Apple', line: 'iPhone 17 Series', name: 'iPhone 17 Pro Max 256GB', price: 34490000, old: 37990000, colors: 'cam xdam bac', opt: 'sq', spec: '6.9" OLED 120Hz|A19 Pro|12GB / 256GB|3 camera 48MP|Đến 37 giờ xem video', isNew: 1, flash: [38, 50]},
  {id: 2, cat: 'phone', brand: 'Apple', line: 'iPhone 17 Series', name: 'iPhone 17 Pro 256GB', price: 31490000, old: 34990000, colors: 'cam xdam bac', opt: 'sq', spec: '6.3" OLED 120Hz|A19 Pro|12GB / 256GB|3 camera 48MP|Đến 33 giờ xem video', isNew: 1},
  {id: 3, cat: 'phone', brand: 'Apple', line: 'iPhone 17 Series', name: 'iPhone 17 256GB', price: 23490000, old: 24990000, colors: 'tim xo suong trang den', opt: 'sq2', spec: '6.3" OLED 120Hz|A19|8GB / 256GB|2 camera 48MP|Đến 30 giờ xem video', isNew: 1},
  {id: 4, cat: 'phone', brand: 'Apple', line: 'iPhone 17 Series', name: 'iPhone Air 256GB', price: 27990000, old: 31990000, colors: 'troi vang trang den', opt: 'one', spec: '6.5" OLED 120Hz|A19 Pro|12GB / 256GB|1 camera 48MP|Đến 27 giờ xem video', isNew: 1},
  {id: 5, cat: 'phone', brand: 'Apple', line: 'iPhone 16 Series', name: 'iPhone 16 128GB', price: 18990000, old: 22990000, colors: 'ngoc hong trang den', opt: 'sq2', spec: '6.1" OLED|A18|8GB / 128GB|48MP + 12MP|Đến 22 giờ xem video'},
  {id: 6, cat: 'phone', brand: 'Apple', line: 'iPhone 16 Series', name: 'iPhone 16e 128GB', price: 14490000, old: 16990000, colors: 'trang den', opt: 'one', spec: '6.1" OLED|A18|8GB / 128GB|1 camera 48MP|Đến 26 giờ xem video'},
  {id: 7, cat: 'phone', brand: 'Samsung', line: 'Galaxy S', name: 'Galaxy S25 Ultra 256GB', price: 26990000, old: 33990000, colors: 'titan den txanh bac', opt: 'pill', spec: '6.9" AMOLED 120Hz|Snapdragon 8 Elite|12GB / 256GB|200MP + 3 camera|5000 mAh', flash: [41, 60]},
  {id: 8, cat: 'phone', brand: 'Samsung', line: 'Galaxy S', name: 'Galaxy S25 Edge 256GB', price: 21990000, old: 29990000, colors: 'bac den txanh', opt: 'pill', spec: '6.7" AMOLED 120Hz|Snapdragon 8 Elite|12GB / 256GB|200MP + 12MP|3900 mAh'},
  {id: 9, cat: 'phone', brand: 'Samsung', line: 'Galaxy S', name: 'Galaxy S25 FE 128GB', price: 12990000, old: 14990000, colors: 'troi den navy trang', opt: 'pill', spec: '6.7" AMOLED 120Hz|Exynos 2400|8GB / 128GB|50MP + 2 camera|4900 mAh', isNew: 1},
  {id: 10, cat: 'phone', brand: 'Samsung', line: 'Galaxy Z', name: 'Galaxy Z Fold7 256GB', price: 41990000, old: 46990000, colors: 'navy den bac', opt: 'fold', spec: '8" màn gập, 6.5" màn ngoài|Snapdragon 8 Elite|12GB / 256GB|200MP + 2 camera|4400 mAh', isNew: 1},
  {id: 11, cat: 'phone', brand: 'Samsung', line: 'Galaxy Z', name: 'Galaxy Z Flip7 256GB', price: 23990000, old: 28990000, colors: 'do den navy', opt: 'flip', spec: '6.9" màn gập, 4.1" màn ngoài|Exynos 2500|12GB / 256GB|50MP + 12MP|4300 mAh', isNew: 1, flash: [22, 40]},
  {id: 12, cat: 'phone', brand: 'Samsung', line: 'Galaxy A', name: 'Galaxy A56 5G 128GB', price: 9490000, old: 10490000, colors: 'den bac la hong', opt: 'pill', spec: '6.7" AMOLED 120Hz|Exynos 1580|8GB / 128GB|50MP + 2 camera|5000 mAh'},
  {id: 13, cat: 'phone', brand: 'Samsung', line: 'Galaxy A', name: 'Galaxy A36 5G 128GB', price: 7490000, old: 8290000, colors: 'den trang tim', opt: 'pill', spec: '6.7" AMOLED 120Hz|Snapdragon 6 Gen 3|8GB / 128GB|50MP + 2 camera|5000 mAh'},
  {id: 14, cat: 'phone', brand: 'Xiaomi', line: 'Xiaomi 15T Series', name: 'Xiaomi 15T Pro 512GB', price: 18490000, old: 19990000, colors: 'den xam vang', opt: 'sq', spec: '6.83" AMOLED 144Hz|Dimensity 9400+|12GB / 512GB|3 camera Leica|5500 mAh', isNew: 1},
  {id: 15, cat: 'phone', brand: 'Xiaomi', line: 'Xiaomi 15T Series', name: 'Xiaomi 15T 256GB', price: 12990000, old: 14490000, colors: 'den xam hong', opt: 'sq', spec: '6.83" AMOLED 120Hz|Dimensity 8400 Ultra|12GB / 256GB|3 camera Leica|5500 mAh', isNew: 1},
  {id: 16, cat: 'phone', brand: 'Xiaomi', line: 'Redmi Note', name: 'Redmi Note 14 Pro 5G 256GB', price: 8490000, old: 9490000, colors: 'den tim la', opt: 'sq', spec: '6.67" AMOLED 120Hz|Dimensity 7300 Ultra|8GB / 256GB|200MP + 2 camera|5110 mAh'},
  {id: 17, cat: 'phone', brand: 'Xiaomi', line: 'Redmi Note', name: 'Redmi Note 14 128GB', price: 4690000, old: 5290000, colors: 'den suong la', opt: 'sq', spec: '6.67" AMOLED 120Hz|Helio G99 Ultra|6GB / 128GB|108MP + 2 camera|5500 mAh'},
  {id: 18, cat: 'phone', brand: 'OPPO', line: 'Find', name: 'OPPO Find X8 Pro 512GB', price: 25990000, old: 29990000, colors: 'den trang', opt: 'round', spec: '6.78" AMOLED 120Hz|Dimensity 9400|16GB / 512GB|4 camera 50MP|5910 mAh'},
  {id: 19, cat: 'phone', brand: 'OPPO', line: 'Find', name: 'OPPO Find N5 512GB', price: 41990000, old: 44990000, colors: 'den trang', opt: 'fold', spec: '8.12" màn gập, 6.62" màn ngoài|Snapdragon 8 Elite|16GB / 512GB|3 camera 50MP|5600 mAh', isNew: 1},
  {id: 20, cat: 'phone', brand: 'OPPO', line: 'Reno', name: 'OPPO Reno14 5G 256GB', price: 14990000, old: 15990000, colors: 'trang la suong', opt: 'sq', spec: '6.59" AMOLED 120Hz|Dimensity 8350|12GB / 256GB|3 camera 50MP|6000 mAh', isNew: 1},
  {id: 21, cat: 'phone', brand: 'OPPO', line: 'Reno', name: 'OPPO Reno14 F 5G 256GB', price: 10490000, old: 11490000, colors: 'la troi', opt: 'sq', spec: '6.57" AMOLED 120Hz|Snapdragon 6 Gen 1|12GB / 256GB|50MP + 2 camera|6000 mAh'},
  {id: 22, cat: 'phone', brand: 'vivo', line: 'vivo X', name: 'vivo X200 Pro 512GB', price: 26990000, old: 29990000, colors: 'den titan', opt: 'round', spec: '6.78" AMOLED 120Hz|Dimensity 9400|16GB / 512GB|200MP ZEISS + 2 camera|6000 mAh'},
  {id: 23, cat: 'phone', brand: 'vivo', line: 'vivo V', name: 'vivo V50 5G 256GB', price: 12990000, old: 13990000, colors: 'titan do duong', opt: 'sq', spec: '6.77" AMOLED 120Hz|Snapdragon 7 Gen 3|12GB / 256GB|2 camera 50MP ZEISS|6000 mAh'},

  {id: 24, cat: 'laptop', brand: 'Apple', line: 'MacBook Air', name: 'MacBook Air M4 13 inch 16GB/256GB', price: 24490000, old: 26990000, colors: 'troi bac sao dem', spec: '13.6" Liquid Retina|Apple M4 10 nhân|16GB|256GB SSD|1,24 kg', isNew: 1, flash: [19, 30]},
  {id: 25, cat: 'laptop', brand: 'Apple', line: 'MacBook Air', name: 'MacBook Air M4 15 inch 16GB/512GB', price: 34990000, old: 37990000, colors: 'troi bac sao dem', spec: '15.3" Liquid Retina|Apple M4 10 nhân|16GB|512GB SSD|1,51 kg', isNew: 1},
  {id: 26, cat: 'laptop', brand: 'Apple', line: 'MacBook Pro', name: 'MacBook Pro 14 M5 16GB/512GB', price: 40990000, old: 42990000, colors: 'den bac', spec: '14.2" Liquid Retina XDR|Apple M5 10 nhân|16GB|512GB SSD|1,55 kg', isNew: 1},
  {id: 27, cat: 'laptop', brand: 'Apple', line: 'MacBook Pro', name: 'MacBook Pro 16 M4 Pro 24GB/512GB', price: 62990000, old: 65990000, colors: 'den bac', spec: '16.2" Liquid Retina XDR|Apple M4 Pro 14 nhân|24GB|512GB SSD|2,14 kg'},
  {id: 28, cat: 'laptop', brand: 'ASUS', line: 'ROG', name: 'ASUS ROG Zephyrus G14 (2025)', price: 52990000, old: 56990000, colors: 'xam bac', spec: '14" OLED 3K 120Hz|Ryzen AI 9 HX 370|32GB|1TB SSD|1,57 kg', isNew: 1},
  {id: 29, cat: 'laptop', brand: 'ASUS', line: 'ROG', name: 'ASUS ROG Strix G16 (2025)', price: 39990000, old: 44990000, colors: 'xam', spec: '16" 2.5K 240Hz|Core Ultra 9 275HX|16GB|1TB SSD|2,5 kg'},
  {id: 30, cat: 'laptop', brand: 'ASUS', line: 'Zenbook', name: 'ASUS Zenbook 14 OLED UX3405', price: 22990000, old: 25990000, colors: 'dem bac', spec: '14" OLED 3K 120Hz|Core Ultra 5 125H|16GB|512GB SSD|1,28 kg'},
  {id: 31, cat: 'laptop', brand: 'ASUS', line: 'Vivobook', name: 'ASUS Vivobook 15 X1504', price: 12990000, old: 14490000, colors: 'bac den', spec: '15.6" Full HD|Core i5-1235U|16GB|512GB SSD|1,7 kg', flash: [27, 40]},
  {id: 32, cat: 'laptop', brand: 'Dell', line: 'Inspiron', name: 'Dell Inspiron 14 5440', price: 17490000, old: 19490000, colors: 'bac troi', spec: '14" FHD+ 16:10|Core 5 120U|16GB|512GB SSD|1,54 kg'},
  {id: 33, cat: 'laptop', brand: 'Dell', line: 'Inspiron', name: 'Dell Inspiron 15 3530', price: 13490000, old: 14990000, colors: 'den bac', spec: '15.6" FHD 120Hz|Core i5-1334U|8GB|512GB SSD|1,62 kg'},
  {id: 34, cat: 'laptop', brand: 'Dell', line: 'Alienware', name: 'Alienware 16 Aurora (2025)', price: 44990000, old: 48990000, colors: 'xam', spec: '16" 2.5K 120Hz|Core 7 240H|16GB|1TB SSD|2,5 kg'},
  {id: 35, cat: 'laptop', brand: 'Lenovo', line: 'ThinkPad', name: 'ThinkPad X1 Carbon Gen 13', price: 45990000, old: 49990000, colors: 'den', spec: '14" 2.8K OLED|Core Ultra 7 258V|32GB|1TB SSD|0,99 kg', isNew: 1},
  {id: 36, cat: 'laptop', brand: 'Lenovo', line: 'ThinkPad', name: 'ThinkPad E14 Gen 6', price: 19490000, old: 21990000, colors: 'den', spec: '14" WUXGA|Core Ultra 5 125U|16GB|512GB SSD|1,44 kg'},
  {id: 37, cat: 'laptop', brand: 'Lenovo', line: 'Legion', name: 'Lenovo Legion 5 Gen 10', price: 34990000, old: 37990000, colors: 'xam', spec: '15.1" OLED 2.5K 165Hz|Ryzen 7 260|16GB|1TB SSD|1,85 kg', isNew: 1},
  {id: 38, cat: 'laptop', brand: 'Lenovo', line: 'IdeaPad', name: 'Lenovo IdeaPad Slim 5 14', price: 16990000, old: 18490000, colors: 'xam bac', spec: '14" WUXGA OLED|Core Ultra 5 125H|16GB|512GB SSD|1,46 kg'},
  {id: 39, cat: 'laptop', brand: 'HP', line: 'OmniBook', name: 'HP OmniBook 5 14', price: 18990000, old: 20990000, colors: 'bac', spec: '14" 2K OLED|Core Ultra 5 125U|16GB|512GB SSD|1,34 kg', isNew: 1},
  {id: 40, cat: 'laptop', brand: 'HP', line: 'Victus', name: 'HP Victus 15', price: 18490000, old: 20990000, colors: 'bac duong', spec: '15.6" FHD 144Hz|Core i5-13420H|16GB|512GB SSD|2,29 kg'},
  {id: 41, cat: 'laptop', brand: 'Acer', line: 'Nitro', name: 'Acer Nitro V 15', price: 19990000, old: 22990000, colors: 'den', spec: '15.6" FHD 165Hz|Core i5-13420H|16GB|512GB SSD|2,1 kg', flash: [31, 50]},
  {id: 42, cat: 'laptop', brand: 'Acer', line: 'Swift', name: 'Acer Swift Go 14', price: 17990000, old: 19990000, colors: 'bac', spec: '14" 2.8K OLED|Core Ultra 5 125H|16GB|512GB SSD|1,32 kg'},
  {id: 43, cat: 'laptop', brand: 'MSI', line: 'Katana', name: 'MSI Katana 15 B13V', price: 21990000, old: 25990000, colors: 'den', spec: '15.6" FHD 144Hz|Core i7-13620H|16GB|512GB SSD|2,25 kg'},
  {id: 44, cat: 'laptop', brand: 'MSI', line: 'Modern', name: 'MSI Modern 14 C13M', price: 11990000, old: 13490000, colors: 'bac den', spec: '14" Full HD|Core i5-1335U|16GB|512GB SSD|1,4 kg'},

  {id: 45, cat: 'tablet', brand: 'Apple', line: 'iPad Pro', name: 'iPad Pro M5 11 inch WiFi 256GB', price: 28490000, old: 29990000, colors: 'den bac', spec: '11" Tandem OLED 120Hz|Apple M5|256GB|Apple Pencil Pro', isNew: 1},
  {id: 46, cat: 'tablet', brand: 'Apple', line: 'iPad Pro', name: 'iPad Pro M5 13 inch WiFi 256GB', price: 37490000, old: 39990000, colors: 'den bac', spec: '13" Tandem OLED 120Hz|Apple M5|256GB|Apple Pencil Pro', isNew: 1},
  {id: 47, cat: 'tablet', brand: 'Apple', line: 'iPad Air', name: 'iPad Air M3 11 inch WiFi 128GB', price: 15990000, old: 16990000, colors: 'troi tim sao xam', spec: '11" Liquid Retina|Apple M3|128GB|Apple Pencil Pro', flash: [26, 40]},
  {id: 48, cat: 'tablet', brand: 'Apple', line: 'iPad Air', name: 'iPad Air M3 13 inch WiFi 128GB', price: 21490000, old: 22990000, colors: 'troi tim sao xam', spec: '13" Liquid Retina|Apple M3|128GB|Apple Pencil Pro'},
  {id: 49, cat: 'tablet', brand: 'Apple', line: 'iPad', name: 'iPad A16 WiFi 128GB', price: 9290000, old: 9990000, colors: 'troi hong vang bac', spec: '11" Liquid Retina|A16|128GB|Apple Pencil USB-C'},
  {id: 50, cat: 'tablet', brand: 'Apple', line: 'iPad mini', name: 'iPad mini A17 Pro WiFi 128GB', price: 13490000, old: 14490000, colors: 'tim troi sao xam', spec: '8.3" Liquid Retina|A17 Pro|128GB|Apple Pencil Pro'},
  {id: 51, cat: 'tablet', brand: 'Samsung', line: 'Galaxy Tab S', name: 'Galaxy Tab S11 Ultra 256GB', price: 29990000, old: 32990000, colors: 'xam bac', spec: '14.6" AMOLED 120Hz|Dimensity 9400+|12GB / 256GB|S Pen kèm máy', isNew: 1},
  {id: 52, cat: 'tablet', brand: 'Samsung', line: 'Galaxy Tab S', name: 'Galaxy Tab S10 FE 128GB', price: 10990000, old: 12490000, colors: 'xam bac troi', spec: '10.9" LCD 90Hz|Exynos 1580|8GB / 128GB|S Pen kèm máy'},
  {id: 53, cat: 'tablet', brand: 'Samsung', line: 'Galaxy Tab A', name: 'Galaxy Tab A9+ 64GB', price: 5290000, old: 5990000, colors: 'xam bac', spec: '11" LCD 90Hz|Snapdragon 695|4GB / 64GB|Không hỗ trợ'},
  {id: 54, cat: 'tablet', brand: 'Xiaomi', line: 'Xiaomi Pad', name: 'Xiaomi Pad 7 128GB', price: 9490000, old: 9990000, colors: 'xam xo troi', spec: '11.2" LCD 3.2K 144Hz|Snapdragon 7+ Gen 3|8GB / 128GB|Focus Pen (mua thêm)'},
  {id: 55, cat: 'tablet', brand: 'Xiaomi', line: 'Redmi Pad', name: 'Redmi Pad Pro 128GB', price: 6490000, old: 6990000, colors: 'xam xo tim', spec: '12.1" LCD 2.5K 120Hz|Snapdragon 7s Gen 2|6GB / 128GB|Redmi Smart Pen (mua thêm)'},

  {id: 56, cat: 'speaker', brand: 'JBL', line: 'Charge', name: 'JBL Charge 6', price: 4290000, old: 4990000, colors: 'duong den do', spec: '45W|Đến 28 giờ|IP68', isNew: 1, flash: [45, 60]},
  {id: 57, cat: 'speaker', brand: 'JBL', line: 'Flip', name: 'JBL Flip 7', price: 3190000, old: 3590000, colors: 'den duong do', spec: '35W|Đến 16 giờ|IP68', isNew: 1},
  {id: 58, cat: 'speaker', brand: 'JBL', line: 'Go', name: 'JBL Go 4', price: 1090000, old: 1290000, colors: 'do duong hong den', spec: '4.2W|Đến 7 giờ|IP67'},
  {id: 59, cat: 'speaker', brand: 'JBL', line: 'PartyBox', name: 'JBL PartyBox Club 120', price: 9490000, old: 10990000, colors: 'den', art: 'box', spec: '160W|Đến 12 giờ|IPX4'},
  {id: 60, cat: 'speaker', brand: 'Marshall', line: 'Loa di động', name: 'Marshall Emberton III', price: 4490000, old: 4990000, colors: 'den kem', art: 'box', spec: '38W|Hơn 32 giờ|IP67'},
  {id: 61, cat: 'speaker', brand: 'Marshall', line: 'Loa để bàn', name: 'Marshall Acton III', price: 7490000, old: 7990000, colors: 'den kem', art: 'box', spec: '60W|Cắm điện|Không'},
  {id: 62, cat: 'speaker', brand: 'Marshall', line: 'Loa để bàn', name: 'Marshall Stanmore III', price: 9990000, old: 10990000, colors: 'den kem', art: 'box', spec: '80W|Cắm điện|Không'},
  {id: 63, cat: 'speaker', brand: 'Sony', line: 'ULT Field', name: 'Sony ULT Field 1', price: 2790000, old: 3490000, colors: 'den trang cam2', spec: 'Loa kép, nút ULT|Đến 12 giờ|IP67'},
  {id: 64, cat: 'speaker', brand: 'Sony', line: 'ULT Field', name: 'Sony ULT Field 7', price: 11990000, old: 13990000, colors: 'den', art: 'box', spec: '8 loa, đèn LED|Đến 30 giờ|IP67'},
  {id: 65, cat: 'speaker', brand: 'Bose', line: 'SoundLink', name: 'Bose SoundLink Flex (Gen 2)', price: 3690000, old: 3990000, colors: 'den troi trang', spec: 'Tự chỉnh âm theo hướng đặt|Đến 12 giờ|IP67'},
  {id: 66, cat: 'speaker', brand: 'Bose', line: 'SoundLink', name: 'Bose SoundLink Max', price: 9490000, old: 10490000, colors: 'den troi', spec: 'Stereo, 2 loa trầm|Đến 20 giờ|IP67'},
  {id: 67, cat: 'speaker', brand: 'Harman Kardon', line: 'Onyx Studio', name: 'Harman Kardon Onyx Studio 9', price: 6290000, old: 6990000, colors: 'den xam', art: 'box', opt: 'round', spec: '50W|Đến 8 giờ|Không'},
  {id: 68, cat: 'speaker', brand: 'Harman Kardon', line: 'Aura Studio', name: 'Harman Kardon Aura Studio 4', price: 6990000, old: 7990000, colors: 'den', art: 'box', opt: 'round', spec: '130W|Cắm điện|Không'},

  {id: 69, cat: 'audio', brand: 'Apple', line: 'AirPods', name: 'AirPods Pro 3', price: 6290000, old: 6790000, colors: 'trang', art: 'buds', spec: 'Nhét tai|Chủ động (ANC)|Đến 8 giờ', isNew: 1, flash: [52, 80]},
  {id: 70, cat: 'audio', brand: 'Apple', line: 'AirPods', name: 'AirPods 4 chống ồn', price: 4390000, old: 4990000, colors: 'trang', art: 'buds', spec: 'Nhét tai mở|Chủ động (ANC)|Đến 5 giờ'},
  {id: 71, cat: 'audio', brand: 'Apple', line: 'AirPods', name: 'AirPods 4', price: 3390000, old: 3690000, colors: 'trang', art: 'buds', spec: 'Nhét tai mở|Không|Đến 5 giờ'},
  {id: 72, cat: 'audio', brand: 'Apple', line: 'AirPods Max', name: 'AirPods Max (USB-C)', price: 12490000, old: 13990000, colors: 'dem troi tim cam2 sao', spec: 'Chụp tai|Chủ động (ANC)|Đến 20 giờ'},
  {id: 73, cat: 'audio', brand: 'Sony', line: 'Chụp tai WH', name: 'Sony WH-1000XM6', price: 9490000, old: 10490000, colors: 'den bac navy', spec: 'Chụp tai|Chủ động (ANC)|Đến 30 giờ', isNew: 1},
  {id: 74, cat: 'audio', brand: 'Sony', line: 'Chụp tai WH', name: 'Sony WH-CH720N', price: 2690000, old: 3290000, colors: 'den trang troi', spec: 'Chụp tai|Chủ động (ANC)|Đến 35 giờ'},
  {id: 75, cat: 'audio', brand: 'Sony', line: 'Nhét tai WF', name: 'Sony WF-1000XM5', price: 5490000, old: 6490000, colors: 'den bac', art: 'buds', spec: 'Nhét tai|Chủ động (ANC)|Đến 8 giờ'},
  {id: 76, cat: 'audio', brand: 'Sony', line: 'Nhét tai WF', name: 'Sony WF-C710N', price: 2190000, old: 2490000, colors: 'den trang hong troi', art: 'buds', spec: 'Nhét tai|Chủ động (ANC)|Đến 8,5 giờ'},
  {id: 77, cat: 'audio', brand: 'Samsung', line: 'Galaxy Buds', name: 'Galaxy Buds3 Pro', price: 4490000, old: 5490000, colors: 'bac trang', art: 'buds', spec: 'Nhét tai|Chủ động (ANC)|Đến 6 giờ'},
  {id: 78, cat: 'audio', brand: 'Samsung', line: 'Galaxy Buds', name: 'Galaxy Buds3', price: 2990000, old: 3990000, colors: 'bac trang', art: 'buds', spec: 'Nhét tai mở|Chủ động (ANC)|Đến 5 giờ'},
  {id: 79, cat: 'audio', brand: 'JBL', line: 'Tune', name: 'JBL Tune 770NC', price: 1990000, old: 2490000, colors: 'den trang duong tim', spec: 'Chụp tai|Chủ động (ANC)|Đến 70 giờ'},
  {id: 80, cat: 'audio', brand: 'JBL', line: 'Live', name: 'JBL Live 770NC', price: 3190000, old: 3990000, colors: 'den bac duong', spec: 'Chụp tai|ANC thích ứng|Đến 65 giờ'},

  {id: 81, cat: 'watch', brand: 'Apple', line: 'Apple Watch Series', name: 'Apple Watch Series 11 GPS 42mm', price: 10490000, old: 11490000, colors: 'den bac hong', spec: '1.65" OLED LTPO3|Đến 24 giờ|WR50, IP6X', isNew: 1, flash: [17, 30]},
  {id: 82, cat: 'watch', brand: 'Apple', line: 'Apple Watch SE', name: 'Apple Watch SE 3 GPS 40mm', price: 6290000, old: 6990000, colors: 'den sao', spec: '1.57" OLED|Đến 18 giờ|WR50', isNew: 1},
  {id: 83, cat: 'watch', brand: 'Apple', line: 'Apple Watch Ultra', name: 'Apple Watch Ultra 3 49mm', price: 21490000, old: 22990000, colors: 'titan den', spec: '1.98" OLED LTPO3|Đến 42 giờ|WR100, IP6X', isNew: 1},
  {id: 84, cat: 'watch', brand: 'Samsung', line: 'Galaxy Watch', name: 'Galaxy Watch8 40mm', price: 7490000, old: 8490000, colors: 'den bac', opt: 'round', spec: '1.34" AMOLED|Đến 40 giờ|5ATM, IP68', isNew: 1},
  {id: 85, cat: 'watch', brand: 'Samsung', line: 'Galaxy Watch', name: 'Galaxy Watch8 Classic 46mm', price: 9990000, old: 10990000, colors: 'den trang', opt: 'round', spec: '1.34" AMOLED, vòng xoay|Đến 40 giờ|5ATM, IP68', isNew: 1},
  {id: 86, cat: 'watch', brand: 'Samsung', line: 'Galaxy Watch Ultra', name: 'Galaxy Watch Ultra 47mm', price: 14990000, old: 16990000, colors: 'titan bac', opt: 'round', spec: '1.5" AMOLED|Đến 100 giờ|10ATM, IP68'},
  {id: 87, cat: 'watch', brand: 'Garmin', line: 'Forerunner', name: 'Garmin Forerunner 265', price: 9490000, old: 10990000, colors: 'den trang', opt: 'round', spec: '1.3" AMOLED|Đến 13 ngày|5ATM'},
  {id: 88, cat: 'watch', brand: 'Garmin', line: 'Forerunner', name: 'Garmin Forerunner 970', price: 17990000, old: 18990000, colors: 'den trang', opt: 'round', spec: '1.4" AMOLED|Đến 15 ngày|5ATM', isNew: 1},
  {id: 89, cat: 'watch', brand: 'Garmin', line: 'Venu', name: 'Garmin Venu 3', price: 10490000, old: 11990000, colors: 'den trang', opt: 'round', spec: '1.4" AMOLED|Đến 14 ngày|5ATM'},
  {id: 90, cat: 'watch', brand: 'Xiaomi', line: 'Smart Band', name: 'Xiaomi Smart Band 10', price: 990000, old: 1190000, colors: 'den bac hong', opt: 'band', spec: '1.72" AMOLED|Đến 21 ngày|5ATM', isNew: 1},
  {id: 91, cat: 'watch', brand: 'Xiaomi', line: 'Redmi Watch', name: 'Redmi Watch 5', price: 2190000, old: 2490000, colors: 'den bac', spec: '2.07" AMOLED|Đến 24 ngày|5ATM'},
  {id: 92, cat: 'watch', brand: 'Huawei', line: 'Watch GT', name: 'Huawei Watch GT 5 46mm', price: 5490000, old: 6490000, colors: 'den nau', opt: 'round', spec: '1.43" AMOLED|Đến 14 ngày|5ATM'},
  {id: 93, cat: 'watch', brand: 'Huawei', line: 'Watch Fit', name: 'Huawei Watch Fit 4', price: 3290000, old: 3690000, colors: 'den trang tim', spec: '1.82" AMOLED|Đến 10 ngày|5ATM', isNew: 1},

  {id: 94, cat: 'acc', brand: 'Anker', line: 'Sạc dự phòng', name: 'Anker Prime 20000mAh 200W', price: 2490000, old: 2990000, colors: 'den', art: 'bank', spec: 'Sạc dự phòng|20.000 mAh, 200W|2 USB-C, 1 USB-A'},
  {id: 95, cat: 'acc', brand: 'Anker', line: 'Sạc dự phòng', name: 'Anker Nano 10000mAh 30W', price: 890000, old: 1090000, colors: 'den trang troi', art: 'bank', spec: 'Sạc dự phòng|10.000 mAh, 30W|Cáp USB-C liền thân', flash: [63, 100]},
  {id: 96, cat: 'acc', brand: 'Anker', line: 'Củ sạc', name: 'Anker Prime 100W GaN', price: 1590000, old: 1890000, colors: 'den', spec: 'Củ sạc GaN|100W, 3 cổng|2 USB-C, 1 USB-A'},
  {id: 97, cat: 'acc', brand: 'Anker', line: 'Củ sạc', name: 'Anker Nano 65W', price: 790000, old: 990000, colors: 'trang', spec: 'Củ sạc GaN|65W, 3 cổng|2 USB-C, 1 USB-A'},
  {id: 98, cat: 'acc', brand: 'Apple', line: 'Sạc và cáp', name: 'Củ sạc Apple 20W USB-C', price: 490000, old: 550000, colors: 'trang', spec: 'Củ sạc|20W|1 USB-C'},
  {id: 99, cat: 'acc', brand: 'Apple', line: 'Sạc và cáp', name: 'Sạc MagSafe 25W (1m)', price: 1090000, old: 1190000, colors: 'trang', art: 'puck', spec: 'Sạc không dây|25W|USB-C, dây 1m'},
  {id: 100, cat: 'acc', brand: 'Apple', line: 'Apple Pencil', name: 'Apple Pencil Pro', price: 3190000, old: 3490000, colors: 'trang', art: 'pencil', spec: 'Bút cảm ứng|Bóp, xoay, rung phản hồi|Hút nam châm'},
  {id: 101, cat: 'acc', brand: 'Logitech', line: 'Chuột', name: 'Logitech MX Master 3S', price: 2190000, old: 2490000, colors: 'den xam', art: 'mouse', spec: 'Chuột không dây|8000 DPI, click êm|Bluetooth, Bolt'},
  {id: 102, cat: 'acc', brand: 'Logitech', line: 'Chuột', name: 'Logitech MX Anywhere 3S', price: 1690000, old: 1890000, colors: 'den hong xam', art: 'mouse', spec: 'Chuột không dây|8000 DPI, nhỏ gọn|Bluetooth'},
  {id: 103, cat: 'acc', brand: 'Logitech', line: 'Bàn phím', name: 'Logitech MX Keys S', price: 2490000, old: 2790000, colors: 'den xam', art: 'keyboard', spec: 'Bàn phím không dây|Đèn nền tự động|Bluetooth, Bolt'},
  {id: 104, cat: 'acc', brand: 'Logitech', line: 'Bàn phím', name: 'Logitech Pebble Keys 2 K380s', price: 690000, old: 790000, colors: 'den hong trang', art: 'keyboard', spec: 'Bàn phím không dây|Gọn nhẹ, 3 thiết bị|Bluetooth'},
  {id: 105, cat: 'acc', brand: 'Baseus', line: 'Sạc dự phòng', name: 'Baseus Blade 20000mAh 100W', price: 1190000, old: 1490000, colors: 'den', art: 'bank', spec: 'Sạc dự phòng|20.000 mAh, 100W|2 USB-C, 2 USB-A'},
  {id: 106, cat: 'acc', brand: 'Baseus', line: 'Cáp sạc', name: 'Cáp Baseus USB-C 100W 1m', price: 149000, old: 199000, colors: 'den trang', art: 'cable', spec: 'Cáp sạc|100W, 480 Mbps|USB-C sang USB-C'}
]

// ===== ảnh thật của sản phẩm =====
// Bỏ ảnh vào thư mục img/ cạnh index.html rồi ghi vào đây theo id sản phẩm.
// Ví dụ: 1: 'img/1.jpg'  hoặc mỗi màu một ảnh: 1: {cam: 'img/1-cam.jpg', bac: 'img/1-bac.jpg'}
// Sản phẩm chưa có ảnh (hoặc ảnh bị lỗi) thì tự dùng hình vẽ.
const PHOTO = {}

// ===== hàm phụ =====
const $ = s => document.querySelector(s)
const $$ = s => document.querySelectorAll(s)
const byId = id => P.find(p => p.id === id)
const catOf = id => CATS.find(c => c.id === id)
const money = n => n.toLocaleString('vi-VN') + '₫'
const tr = n => n >= 1e6 ? (n / 1e6).toLocaleString('vi-VN', {maximumFractionDigits: 1}) + ' triệu' : (n / 1e3).toLocaleString('vi-VN') + ' nghìn'
const short = n => n >= 1e6 ? (n / 1e6).toLocaleString('vi-VN', {maximumFractionDigits: 1}) + ' tr' : n / 1e3 + 'k'
const off = p => p.old ? Math.round((1 - p.price / p.old) * 100) : 0
const icon = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase()
const esc = s => s.replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c])
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const canHover = matchMedia('(hover: hover)').matches

P.forEach(p => {
  p.colors = p.colors.split(' ')
  p.specs = p.spec.split('|')
  p.key = norm(`${p.name} ${p.brand} ${p.line} ${catOf(p.cat).name}`)
})
NEEDS.forEach(n => { n.ids = new Set(P.filter(n.f).map(p => p.id)) })
const needOf = id => NEEDS.find(n => n.id === id)
const inNeed = p => !st.need || needOf(st.need).ids.has(p.id)

function groupBy(list, k) {
  const m = new Map()
  list.forEach(p => {
    if (!m.has(p[k])) m.set(p[k], [])
    m.get(p[k]).push(p)
  })
  return [...m]
}

function lineTitle(b, l) {
  if (l.toLowerCase().startsWith(b.toLowerCase())) return l
  if (/^(Loa|Sạc|Củ|Cáp|Chuột|Bàn|Chụp|Nhét)/.test(l)) return l + ' ' + b
  return b + ' ' + l
}

function load(k, d) {
  try { return JSON.parse(localStorage.getItem(k)) || d } catch (e) { return d }
}
function save() {
  try {
    localStorage.setItem('vx-cart', JSON.stringify(cart))
    localStorage.setItem('vx-fav', JSON.stringify(fav))
    localStorage.setItem('vx-recent', JSON.stringify(recent))
    localStorage.setItem('vx-voucher', JSON.stringify(voucher))
  } catch (e) {}
}

// ===== vẽ hình sản phẩm bằng SVG =====
function shade(hex, p) {
  const n = parseInt(hex.slice(1), 16), t = p < 0 ? 0 : 255, k = Math.abs(p)
  const f = x => Math.round(x + (t - x) * k)
  return '#' + ((1 << 24) + (f(n >> 16) << 16) + (f((n >> 8) & 255) << 8) + f(n & 255)).toString(16).slice(1)
}
function light(hex) {
  const n = parseInt(hex.slice(1), 16)
  return (n >> 16) * .3 + ((n >> 8) & 255) * .59 + (n & 255) * .11 > 150
}
function lens(x, y, r) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#0f1013" stroke="#3a3e45" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r * .45}" fill="#263142"/><circle cx="${x - r * .3}" cy="${y - r * .32}" r="${r * .2}" fill="#fff" fill-opacity=".75"/>`
}

// mũ ông già Noel đội lên sản phẩm
function hat(x, y, r, k) {
  return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><path d="M-24 3C-22-18-8-34 10-36C22-37 32-30 35-17C28-22 21-19 19-10L22 3Z" fill="#d0183a"/><path d="M-8-29C0-33 10-34 18-31" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/><rect x="-28" y="-3" width="54" height="13" rx="6.5" fill="#f7f7f3"/><circle cx="35" cy="-16" r="7.5" fill="#f7f7f3"/></g>`
}
const HATS = {phone: [124, 10, 16, .8], laptop: [206, 9, 14, .9], tablet: [138, 12, 14, .85], speaker: [156, 25, 10, .8], headphones: [112, 52, 8, .75]}

let uid = 0
function drawArt(type, c, o, h) {
  const g = 'g' + (++uid), hi = shade(c, .38), lo = shade(c, -.25), ed = shade(c, -.45)
  const B = `url(#${g}b)`, W = `url(#${g}w)`, R = `url(#${g}r)`, D = `url(#${g}p)`
  const defs = `<defs><linearGradient id="${g}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${hi}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${lo}"/></linearGradient><linearGradient id="${g}w" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="${shade(c, .1)}"/><stop offset=".6" stop-color="${shade(c, -.55)}"/><stop offset="1" stop-color="#0a0b0d"/></linearGradient><radialGradient id="${g}r"><stop offset="0" stop-color="${shade(c, .6)}" stop-opacity=".85"/><stop offset="1" stop-color="${shade(c, .6)}" stop-opacity="0"/></radialGradient><pattern id="${g}p" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1" fill="#000" fill-opacity=".25"/></pattern></defs>`
  let v = '0 0 200 200', s = ''

  if (type === 'phone') {
    v = '0 0 150 230'
    const fw = o === 'fold' ? 112 : 78, bx = o === 'fold' ? 62 : 56, half = (fw - 20) / 2 - 3
    s = `<rect x="6" y="22" width="${fw}" height="184" rx="15" fill="${ed}"/><rect x="10" y="26" width="${fw - 8}" height="176" rx="12" fill="${W}"/><circle cx="${10 + (fw - 8) * .4}" cy="78" r="${o === 'fold' ? 44 : 32}" fill="${R}"/><rect x="${6 + fw / 2 - 10}" y="32" width="20" height="6" rx="3" fill="#050506"/><rect x="16" y="150" width="${half}" height="40" rx="8" fill="#fff" fill-opacity=".14"/><rect x="${16 + half + 6}" y="150" width="${half}" height="40" rx="8" fill="#fff" fill-opacity=".14"/>`
    if (o === 'fold') s += `<path d="M${6 + fw / 2} 27v174" stroke="#000" stroke-opacity=".3"/>`
    s += `<rect x="${bx}" y="8" width="84" height="190" rx="16" fill="${B}" stroke="${ed}" stroke-width="1.5"/><rect x="${bx + 3}" y="11" width="78" height="184" rx="13" fill="none" stroke="#fff" stroke-opacity=".3"/><rect x="${bx + 84}" y="54" width="2.6" height="26" rx="1.3" fill="${ed}"/>`
    if (o === 'flip') {
      s += `<path d="M${bx} 104h84" stroke="${ed}" stroke-width="2"/><rect x="${bx + 8}" y="16" width="68" height="74" rx="11" fill="${W}"/>${lens(bx + 22, 32, 7)}${lens(bx + 22, 54, 7)}`
    } else if (o === 'pill' || o === 'fold') {
      s += lens(bx + 17, 27, 7) + lens(bx + 17, 47, 7) + lens(bx + 17, 67, 7) + `<circle cx="${bx + 33}" cy="27" r="2.6" fill="#f6ead0"/>`
    } else if (o === 'round') {
      s += `<circle cx="${bx + 42}" cy="52" r="29" fill="${shade(c, -.12)}" stroke="${ed}"/><circle cx="${bx + 42}" cy="52" r="24" fill="#16181b"/>${lens(bx + 33, 43, 6.5)}${lens(bx + 51, 43, 6.5)}${lens(bx + 33, 61, 6.5)}${lens(bx + 51, 61, 6.5)}`
    } else {
      const n = o === 'one' ? 1 : o === 'sq2' ? 2 : 3, w = n === 1 ? 28 : 42
      s += `<rect x="${bx + 7}" y="16" width="${w}" height="${w}" rx="11" fill="${shade(c, -.1)}" stroke="${ed}" stroke-opacity=".6"/>`
      s += n === 1 ? lens(bx + 21, 30, 7.5) : n === 2 ? lens(bx + 19, 28, 6.5) + lens(bx + 37, 46, 6.5) : lens(bx + 19, 28, 6.5) + lens(bx + 19, 46, 6.5) + lens(bx + 37, 37, 6.5)
      s += `<circle cx="${n === 1 ? bx + 44 : bx + 38}" cy="${n === 1 ? 24 : 23}" r="2.4" fill="#f6ead0"/>`
    }
  } else if (type === 'laptop') {
    v = '0 0 260 170'
    s = `<rect x="36" y="6" width="188" height="130" rx="9" fill="${shade(c, -.15)}"/><rect x="40" y="10" width="180" height="122" rx="6" fill="#0a0b0d"/><rect x="44" y="14" width="172" height="114" rx="3" fill="${W}"/><circle cx="100" cy="56" r="46" fill="${R}"/><rect x="92" y="114" width="76" height="9" rx="4.5" fill="#fff" fill-opacity=".2"/><path d="M8 136H252L245 151Q243 155 237 155H23Q17 155 15 151Z" fill="${B}" stroke="${ed}" stroke-width="1.2"/><path d="M10 137.5H250" stroke="#fff" stroke-opacity=".6" stroke-width="1.5"/><rect x="108" y="136" width="44" height="5" rx="2.5" fill="${lo}"/>`
  } else if (type === 'tablet') {
    v = '0 0 190 230'
    s = `<rect x="16" y="8" width="146" height="210" rx="16" fill="${B}" stroke="${ed}" stroke-width="1.5"/><rect x="23" y="15" width="132" height="196" rx="10" fill="#0a0b0d"/><rect x="26" y="18" width="126" height="190" rx="8" fill="${W}"/><circle cx="72" cy="72" r="52" fill="${R}"/><rect x="36" y="152" width="50" height="44" rx="9" fill="#fff" fill-opacity=".14"/><rect x="92" y="152" width="50" height="44" rx="9" fill="#fff" fill-opacity=".14"/><circle cx="89" cy="11.5" r="1.5" fill="#22262b"/><g transform="rotate(-7 170 120)"><rect x="165" y="26" width="9" height="180" rx="4.5" fill="#f3f4f2" stroke="#c4c8cd"/><path d="M165 205L169.5 221L174 205Z" fill="#dcdfe3"/></g>`
  } else if (type === 'speaker') {
    v = '0 0 240 140'
    const cap = light(c) ? '#3a3c41' : shade(c, -.5)
    s = `<rect x="12" y="22" width="216" height="98" rx="49" fill="${B}"/><rect x="12" y="22" width="216" height="98" rx="49" fill="${D}"/><path d="M61 22A49 49 0 0 0 61 120H73V22Z" fill="${cap}"/><path d="M179 22A49 49 0 0 1 179 120H167V22Z" fill="${cap}"/><circle cx="40" cy="71" r="18" fill="${shade(cap, .12)}" stroke="#000" stroke-opacity=".3"/><rect x="98" y="63" width="44" height="16" rx="8" fill="${shade(c, -.4)}"/><rect x="80" y="27" width="80" height="9" rx="4.5" fill="#fff" fill-opacity=".25"/><rect x="92" y="118" width="56" height="6" rx="3" fill="#1c1d20"/>`
  } else if (type === 'box') {
    v = '0 0 200 190'
    if (o === 'round') {
      s = `<path d="M56 40Q100 -2 144 40" fill="none" stroke="${shade(c, -.25)}" stroke-width="11" stroke-linecap="round"/><circle cx="100" cy="106" r="78" fill="${B}" stroke="${ed}"/><circle cx="100" cy="106" r="64" fill="${shade(c, -.35)}"/><circle cx="100" cy="106" r="64" fill="${D}"/><circle cx="100" cy="106" r="20" fill="${shade(c, -.5)}"/><circle cx="92" cy="98" r="5" fill="#fff" fill-opacity=".25"/>`
    } else {
      s = `<rect x="16" y="12" width="168" height="166" rx="18" fill="${B}" stroke="${ed}"/><rect x="28" y="42" width="144" height="124" rx="12" fill="${shade(c, -.4)}"/><rect x="28" y="42" width="144" height="124" rx="12" fill="${D}"/><circle cx="100" cy="110" r="40" fill="#121315" stroke="${shade(c, -.15)}" stroke-width="3"/><circle cx="100" cy="110" r="27" fill="#2a2d32"/><circle cx="100" cy="110" r="9" fill="#0b0c0d"/><circle cx="100" cy="60" r="9" fill="#121315" stroke="${shade(c, -.15)}" stroke-width="2"/><rect x="40" y="21" width="120" height="13" rx="6.5" fill="${shade(c, -.25)}"/>`
      s += [64, 88, 112, 136].map(x => `<circle cx="${x}" cy="27.5" r="4.5" fill="${light(c) ? '#3a3c41' : '#c9ccd0'}"/>`).join('')
    }
  } else if (type === 'headphones') {
    v = '0 0 210 200'
    s = `<path d="M38 124C38 30 172 30 172 124" fill="none" stroke="${ed}" stroke-width="16" stroke-linecap="round"/><path d="M38 124C38 30 172 30 172 124" fill="none" stroke="${B}" stroke-width="12" stroke-linecap="round"/><path d="M50 112C52 52 158 52 160 112" fill="none" stroke="#1b1c1f" stroke-width="7" stroke-linecap="round" stroke-opacity=".8"/><rect x="30" y="106" width="16" height="30" rx="5" fill="${shade(c, -.2)}"/><rect x="164" y="106" width="16" height="30" rx="5" fill="${shade(c, -.2)}"/><rect x="12" y="124" width="52" height="70" rx="24" fill="${B}" stroke="${ed}"/><rect x="52" y="130" width="16" height="58" rx="8" fill="#1b1c1f"/><rect x="146" y="124" width="52" height="70" rx="24" fill="${B}" stroke="${ed}"/><rect x="142" y="130" width="16" height="58" rx="8" fill="#1b1c1f"/><rect x="22" y="134" width="9" height="34" rx="4.5" fill="#fff" fill-opacity=".3"/>`
  } else if (type === 'buds') {
    v = '0 0 190 150'
    const bud = (x, f) => `<g transform="translate(${x} 92)${f ? ' scale(-1 1)' : ''}"><rect x="-6" y="2" width="12" height="44" rx="6" fill="${B}" stroke="${ed}"/><circle r="17" fill="${B}" stroke="${ed}"/><ellipse cx="9" cy="-2" rx="8" ry="9.5" fill="#2a2c30"/></g>`
    s = `<rect x="44" y="26" width="102" height="88" rx="32" fill="${B}" stroke="${ed}"/><path d="M46 58H144" stroke="${ed}" stroke-opacity=".6"/><circle cx="95" cy="92" r="2.6" fill="#7bd88f"/><rect x="60" y="32" width="70" height="9" rx="4.5" fill="#fff" fill-opacity=".35"/>${bud(30)}${bud(160, 1)}`
  } else if (type === 'watch') {
    v = '0 0 140 230'
    const cs = light(c) ? shade(c, -.22) : shade(c, .14)
    const rings = (x, y) => [[27, '#d93a52', .75], [19, '#e9eaec', .6], [11, shade(c, .55), .85]].map(([r, col, k]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-opacity=".18" stroke-width="6"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${(2 * Math.PI * r * k).toFixed(1)} 400" transform="rotate(-90 ${x} ${y})"/>`).join('')
    if (o === 'band') {
      s = `<rect x="50" y="0" width="40" height="230" rx="20" fill="${B}"/><rect x="45" y="58" width="50" height="114" rx="24" fill="#111214" stroke="${ed}"/><rect x="51" y="66" width="38" height="98" rx="18" fill="${W}"/><rect x="58" y="96" width="24" height="5" rx="2.5" fill="#fff" fill-opacity=".85"/><rect x="58" y="106" width="16" height="5" rx="2.5" fill="#d93a52"/><rect x="58" y="116" width="20" height="5" rx="2.5" fill="#fff" fill-opacity=".45"/>`
    } else if (o === 'round') {
      s = `<rect x="44" y="0" width="52" height="230" rx="12" fill="${B}"/><circle cx="70" cy="115" r="56" fill="${cs}" stroke="${ed}" stroke-width="1.5"/><circle cx="70" cy="115" r="49" fill="#1a1b1e"/><circle cx="70" cy="115" r="42" fill="#07080a"/>${rings(70, 115)}<rect x="124" y="98" width="8" height="12" rx="3" fill="${cs}"/><rect x="124" y="120" width="8" height="12" rx="3" fill="${cs}"/>`
    } else {
      s = `<rect x="44" y="0" width="52" height="230" rx="12" fill="${B}"/><rect x="24" y="54" width="92" height="122" rx="28" fill="${cs}" stroke="${ed}" stroke-width="1.5"/><rect x="31" y="61" width="78" height="108" rx="22" fill="#07080a"/>${rings(70, 115)}<rect x="114" y="88" width="8" height="18" rx="3.5" fill="${cs}"/><rect x="115" y="114" width="5" height="24" rx="2.5" fill="${cs}"/>`
    }
  } else if (type === 'bank') {
    v = '0 0 150 220'
    s = `<rect x="30" y="12" width="90" height="198" rx="16" fill="${B}" stroke="${ed}" stroke-width="1.5"/><rect x="44" y="32" width="62" height="32" rx="7" fill="#0b0c0e"/><rect x="51" y="42" width="36" height="12" rx="3" fill="#d93a52"/><rect x="90" y="45" width="8" height="6" rx="1.5" fill="#4b5058"/><rect x="50" y="186" width="20" height="7" rx="3.5" fill="#121316"/><rect x="80" y="186" width="20" height="7" rx="3.5" fill="#121316"/>`
    s += [96, 110, 124, 138, 152].map(y => `<path d="M46 ${y}H104" stroke="#fff" stroke-opacity=".18" stroke-width="2" stroke-linecap="round"/>`).join('')
  } else if (type === 'charger') {
    v = '0 0 160 210'
    s = `<rect x="61" y="8" width="8" height="36" rx="3" fill="#b9bdc3"/><rect x="91" y="8" width="8" height="36" rx="3" fill="#b9bdc3"/><path d="M80 132C80 170 128 160 126 202" fill="none" stroke="${light(c) ? '#e2e4e7' : '#2b2d31'}" stroke-width="8" stroke-linecap="round"/><rect x="34" y="36" width="92" height="98" rx="20" fill="${B}" stroke="${ed}" stroke-width="1.5"/><rect x="44" y="43" width="72" height="9" rx="4.5" fill="#fff" fill-opacity=".4"/><rect x="66" y="96" width="28" height="9" rx="4.5" fill="#121316"/><rect x="66" y="112" width="28" height="9" rx="4.5" fill="#121316"/>`
  } else if (type === 'mouse') {
    v = '0 0 140 220'
    s = `<path d="M70 12C114 12 126 62 124 122C122 182 102 208 70 208C38 208 18 182 16 122C14 62 26 12 70 12Z" fill="${B}" stroke="${ed}" stroke-width="1.5"/><path d="M70 12V94M18 96C46 104 94 104 122 96" fill="none" stroke="${ed}" stroke-opacity=".7" stroke-width="1.5"/><rect x="63" y="34" width="14" height="34" rx="7" fill="#17181b"/><path d="M66 42H74M66 50H74M66 58H74" stroke="#4a4e55" stroke-width="2"/><path d="M30 42C34 28 48 19 60 17" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/>`
  } else if (type === 'keyboard') {
    v = '0 0 280 132'
    const kc = light(c) ? shade(c, -.12) : shade(c, .18)
    let k = ''
    for (let r = 0; r < 4; r++) for (let i = 0; i < 13; i++) k += `<rect x="${20 + i * 19}" y="${30 + r * 19}" width="16" height="15" rx="3.5" fill="${kc}"/>`
    for (const x of [20, 39, 58, 210, 229, 248]) k += `<rect x="${x}" y="106" width="16" height="15" rx="3.5" fill="${kc}"/>`
    s = `<rect x="8" y="18" width="264" height="110" rx="14" fill="${B}" stroke="${ed}" stroke-width="1.5"/>${k}<rect x="77" y="106" width="130" height="15" rx="3.5" fill="${kc}"/>`
  } else if (type === 'pencil') {
    v = '0 0 80 230'
    s = `<g transform="rotate(14 40 115)"><rect x="32" y="8" width="16" height="190" rx="8" fill="${B}" stroke="${ed}"/><path d="M32 196L40 222L48 196Z" fill="${shade(c, -.08)}"/><path d="M38 216L40 222L42 216Z" fill="#2a2b2e"/><rect x="35" y="30" width="3" height="140" rx="1.5" fill="#fff" fill-opacity=".6"/></g>`
  } else if (type === 'cable') {
    v = '0 0 170 210'
    const d = 'M40 52C40 140 132 70 132 140C132 196 52 188 64 134C72 98 128 104 128 52'
    s = `<path d="${d}" fill="none" stroke="${ed}" stroke-width="10" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${light(c) ? '#eceef0' : shade(c, .1)}" stroke-width="7" stroke-linecap="round"/>`
    s += [40, 128].map(x => `<rect x="${x - 9}" y="20" width="18" height="34" rx="5" fill="${B}" stroke="${ed}"/><rect x="${x - 6}" y="8" width="12" height="14" rx="3" fill="#c9cdd2"/>`).join('')
  } else if (type === 'puck') {
    v = '0 0 190 210'
    s = `<path d="M95 150C95 184 150 172 158 204" fill="none" stroke="#e2e4e7" stroke-width="7" stroke-linecap="round"/><circle cx="95" cy="88" r="64" fill="${B}" stroke="${ed}" stroke-width="1.5"/><circle cx="95" cy="88" r="52" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="2"/><circle cx="95" cy="88" r="24" fill="none" stroke="${shade(c, -.18)}" stroke-width="2"/>`
  }
  if (h && HATS[type]) s += hat(...HATS[type])
  return `<svg viewBox="${v}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${defs}${s}</svg>`
}

const badImg = new Set()
function art(p, k) {
  const f = PHOTO[p.id], src = f && (typeof f === 'string' ? f : f[k] || Object.values(f)[0])
  if (src && !badImg.has(src)) return `<img src="${src}" alt="" data-id="${p.id}" data-c="${k}" draggable="false">`
  return drawArt(p.art || catOf(p.cat).art, COL[k][1], p.opt)
}

// ===== trạng thái =====
let cart = load('vx-cart', []).filter(x => byId(x.id) && COL[x.c])
let fav = load('vx-fav', []).filter(id => byId(id))
let cmp = []
let pick = {}
let voucher = load('vx-voucher', '')
if (!VOUCHERS[voucher]) voucher = ''
let recent = load('vx-recent', []).filter(id => byId(id))
let vmsg = ''
let dtab = 'cart'
let qvId = 0, qvC = '', qvQ = 1, qvV = 0
let dId = 0, dC = '', dV = 0, dQ = 1, homeY = 0, ignoreHash = false
const st = {cat: 'all', brand: 'all', line: 'all', need: '', q: '', sale: false, sort: 'pop', group: true, view: 'grid', min: 0, max: 0, top: 0, step: 1e6, shown: 12}

const q = $('#q'), sugg = $('#sugg'), top = $('#top'), pMin = $('#pMin'), pMax = $('#pMax')

// ===== phiên bản, gợi ý, mô tả =====
function versions(p) {
  const s = p.cat === 'laptop' ? p.specs[3] : p.cat === 'phone' || p.cat === 'tablet' ? p.specs[2] : ''
  const m = s.match(/(\d+(?:GB|TB))(?!.*(?:GB|TB))/)
  const sizes = ['64GB', '128GB', '256GB', '512GB', '1TB', '2TB']
  const i = m ? sizes.indexOf(m[1]) : -1
  if (i < 0) return []
  const step = Math.round(p.price * .12 / 1e5) * 1e5
  return sizes.slice(i, Math.min(i + 3, p.cat === 'laptop' ? 6 : 5)).map((label, k) => ({label, add: k * step}))
}
function unit(x) {
  const p = byId(x.id), v = versions(p)[x.v || 0]
  return p.price + (v ? v.add : 0)
}
function vName(p, v) {
  const vs = versions(p)
  return v && vs[v] && p.name.includes(vs[0].label) ? p.name.replace(vs[0].label, vs[v].label) : p.name
}
function related(p) {
  const a = P.filter(x => x.id !== p.id && x.brand === p.brand && x.line === p.line)
  const b = P.filter(x => x.id !== p.id && x.cat === p.cat && x.brand === p.brand && x.line !== p.line)
  const c = P.filter(x => x.cat === p.cat && x.brand !== p.brand && Math.abs(x.price - p.price) < p.price * .3)
  return [...a, ...b, ...c].slice(0, 4)
}
function upsell() {
  const cats = cart.map(x => byId(x.id).cat), has = cart.map(x => x.id)
  const want = cats.includes('laptop') ? /Chuột|Bàn phím/ : cats.includes('tablet') ? /Apple Pencil|Bàn phím/ : /Sạc|Củ|Cáp/
  return P.filter(p => p.cat === 'acc' && !has.includes(p.id)).sort((a, b) => want.test(b.line) - want.test(a.line) || a.price - b.price).slice(0, 3)
}
function inst(n) {
  return n >= 3e6 ? `Trả góp 0%: khoảng ${money(Math.ceil(n / 12 / 1000) * 1000)} mỗi tháng trong 12 tháng` : 'Giao nhanh 2 giờ nội thành, miễn phí giao từ 500.000₫'
}
function promos(p) {
  const a = ['Gói quà Giáng sinh miễn phí, kèm thiệp chúc mừng']
  if (p.price >= 3e6) a.push(`Trả góp 0% qua thẻ tín dụng, khoảng ${money(Math.ceil(p.price / 12 / 1000) * 1000)} mỗi tháng`)
  if (['phone', 'laptop', 'tablet', 'watch'].includes(p.cat)) a.push('Thu cũ đổi mới, trợ giá đến 3 triệu')
  a.push('Nhập mã VOLTIX10 giảm thêm 10%, tối đa 1.000.000₫')
  a.push('Giao nhanh 2 giờ nội thành, miễn phí giao từ 500.000₫')
  a.push(`Bảo hành chính hãng ${p.cat === 'laptop' ? 24 : 12} tháng, lỗi do nhà sản xuất được đổi mới trong 30 ngày`)
  return a
}
function describe(p) {
  const ns = NEEDS.filter(n => n.ids.has(p.id) && n.id !== 'cheap'), vs = versions(p)
  const t1 = `${p.name} thuộc dòng ${p.line} của ${p.brand}. ${ns.length ? ns.map(n => n.txt).join(' ') : CAT_TXT[p.cat]}`
  const t2 = `Có ${p.colors.length} màu: ${p.colors.map(k => COL[k][0].toLowerCase()).join(', ')}.${vs.length ? ` Phiên bản: ${vs.map(v => v.label).join(', ')}.` : ''} Hàng chính hãng, mới nguyên hộp, đủ phụ kiện theo máy.`
  return `<p>${t1}</p><p>${t2}</p>`
}

// ===== thẻ sản phẩm =====
function card(p, i, flash) {
  const c = pick[p.id] || p.colors[0], o = off(p), f = fav.includes(p.id), m = cmp.includes(p.id), left = p.flash ? p.flash[1] - p.flash[0] : 0
  return `<article class="card" data-id="${p.id}" style="--i:${Math.min(i || 0, 12)}">
  <div class="pic" data-act="detail" data-id="${p.id}">
    <div class="badges">${o ? `<span class="badge">-${o}%</span>` : ''}${p.isNew ? '<span class="badge new">Mới</span>' : ''}</div>
    <div class="acts">
      <button class="ib${f ? ' on' : ''}" data-act="fav" data-id="${p.id}" aria-pressed="${f}" aria-label="Yêu thích ${p.name}">${icon('heart')}</button>
      <button class="ib${m ? ' on' : ''}" data-act="cmp" data-id="${p.id}" aria-pressed="${m}" aria-label="So sánh ${p.name}">${icon('cmp')}</button>
      <button class="ib qvb" data-act="qv" data-id="${p.id}" aria-label="Xem nhanh ${p.name}">${icon('eye')}</button>
    </div>
    <span class="art">${art(p, c)}</span>
  </div>
  <div class="info">
    <p class="meta"><b>${p.brand}</b><span>${p.line}</span></p>
    <h3><a href="#sp-${p.id}">${p.name}</a></h3>
    <div class="dots">${p.colors.map(k => `<button class="dot${k === c ? ' on' : ''}" style="--c:${COL[k][1]}" data-act="color" data-id="${p.id}" data-c="${k}" title="${COL[k][0]}" aria-label="Màu ${COL[k][0]}"></button>`).join('')}</div>
    <ul class="specs">${catOf(p.cat).keys.slice(0, 3).map((k, j) => `<li><span>${k}</span>${p.specs[j]}</li>`).join('')}</ul>
    ${flash ? `<div class="sold"><i style="width:${Math.round(p.flash[0] / p.flash[1] * 100)}%"></i></div><p class="sold-t"><span>Đã bán ${p.flash[0]}/${p.flash[1]}</span><span class="${left <= 12 ? 'low' : ''}">Còn ${left}</span></p>` : ''}
    <div class="buy"><b class="now">${money(p.price)}</b>${p.old ? `<s>${money(p.old)}</s>` : ''}<button class="add" data-act="add" data-id="${p.id}" aria-label="Thêm ${p.name} vào giỏ">${icon('bag')}</button></div>
  </div>
</article>`
}

// ===== kệ trưng bày, flash sale, thương hiệu =====
const BENCH = [
  ['phone', 'phone', '#b3142f', 'sq', 110, 1.3, 1],
  ['laptop', 'laptop', '#cdd0d4', '', 210, .6, 1],
  ['tablet', 'tablet', '#1d6b45', '', 130, 1, 0],
  ['speaker', 'speaker', '#5d6168', '', 170, .8, 1],
  ['audio', 'headphones', '#ece8dc', '', 140, 1.2, 1],
  ['watch', 'watch', '#2a2b2f', '', 90, 1.5, 0],
  ['acc', 'charger', '#f0f0ed', '', 100, .9, 0]
]
function renderBench() {
  $('#shelf').innerHTML = BENCH.map(([cat, type, c, o, w, d, h], i) => `<button class="bay" data-act="cat" data-v="${cat}" style="--i:${i};--w:${w}px;--d:${d}" aria-label="Xem ${catOf(cat).name}"><span class="bay-art"><span class="bubble">Từ ${tr(Math.min(...P.filter(p => p.cat === cat).map(p => p.price)))}</span>${drawArt(type, c, o, h)}</span><span class="tag"><b>${catOf(cat).name}</b><small>${P.filter(p => p.cat === cat).length} mẫu</small></span></button>`).join('')
}

function renderFlash() {
  $('#flist').innerHTML = P.filter(p => p.flash).map((p, i) => card(p, i, true)).join('')
}

function renderMarquee() {
  const one = groupBy(P, 'brand').map(([b, l]) => `<button data-act="brand" data-c="all" data-v="${b}">${b}<small>${l.length}</small></button>`).join('')
  $('#btrack').innerHTML = `<div class="b-set">${one}</div><div class="b-set" aria-hidden="true">${one.replaceAll('<button', '<button tabindex="-1"')}</div>`
}

function tick() {
  const now = new Date(), end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
  const s = Math.max(0, Math.floor((end - now) / 1000))
  const t = [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(n => String(n).padStart(2, '0')).join('')
  $$('#clock span').forEach((d, i) => {
    if (d.textContent === t[i]) return
    d.textContent = t[i]
    d.classList.remove('tk')
    void d.offsetWidth
    d.classList.add('tk')
  })
  xmasTick(now)
}

// ===== menu lớn + menu điện thoại =====
function megaHTML(cat) {
  const items = P.filter(p => p.cat === cat), f = items.find(p => p.flash) || items[0]
  const cols = groupBy(items, 'brand').map(([b, list]) => `<div class="mg"><button class="mg-b" data-act="brand" data-c="${cat}" data-v="${b}">${b}<small>${list.length}</small></button><ul>${groupBy(list, 'line').map(([l, x]) => `<li><button data-act="line" data-c="${cat}" data-b="${b}" data-v="${l}">${l}<small>${x.length} mẫu, từ ${tr(Math.min(...x.map(p => p.price)))}</small></button></li>`).join('')}</ul></div>`).join('')
  return `<div class="wrap mega-in"><div class="mega-cols">${cols}</div><div class="feat"><span class="art" data-act="detail" data-id="${f.id}">${art(f, f.colors[0])}</span><p class="meta"><b>${f.brand}</b><span>Đang giảm ${off(f)}%</span></p><h4>${f.name}</h4><p class="now">${money(f.price)}</p><button class="btn sm" data-act="detail" data-id="${f.id}">Xem chi tiết</button></div></div>`
}
let megaT
function openMega(cat) {
  if (top.classList.contains('mega-open') && $('#mega').dataset.cat === cat) return
  $('#mega').dataset.cat = cat
  $('#mega').innerHTML = megaHTML(cat)
  top.classList.add('mega-open')
  $$('#nav button').forEach(b => b.classList.toggle('on', b.dataset.v === cat))
}
function closeMega() {
  top.classList.remove('mega-open')
  $('#mega').dataset.cat = ''
  $$('#nav button').forEach(b => b.classList.remove('on'))
}

function renderMenu() {
  $('#mBody').innerHTML = CATS.map(c => {
    const items = P.filter(p => p.cat === c.id)
    return `<details><summary>${c.name}<small>${items.length} mẫu</small></summary><div class="m-cat"><button class="link" data-act="cat" data-v="${c.id}">Xem tất cả ${c.name.toLowerCase()}</button>${groupBy(items, 'brand').map(([b, list]) => `<div class="m-brand"><button data-act="brand" data-c="${c.id}" data-v="${b}"><b>${b}</b><small>${list.length} mẫu</small></button><div class="m-lines">${groupBy(list, 'line').map(([l]) => `<button data-act="line" data-c="${c.id}" data-b="${b}" data-v="${l}">${l}</button>`).join('')}</div></div>`).join('')}</div></details>`
  }).join('')
}

function renderFooter() {
  $('#fCats').innerHTML = CATS.map(c => `<li><button data-act="cat" data-v="${c.id}">${c.name}</button></li>`).join('')
  $('#fBrands').innerHTML = ['Apple', 'Samsung', 'Xiaomi', 'ASUS', 'Lenovo', 'Sony', 'JBL', 'Garmin'].map(b => `<li><button data-act="brand" data-c="all" data-v="${b}">${b}</button></li>`).join('')
}

function renderNeeds() {
  $('#nGrid').innerHTML = NEEDS.map(n => `<button class="need" data-act="need" data-v="${n.id}"><span class="n-txt"><b>${n.name}</b><small>${n.sub}</small><em>${n.ids.size} sản phẩm</em></span><span class="n-art">${drawArt(n.art[0], n.art[1], n.art[2])}</span></button>`).join('')
}
function renderRecent() {
  $('#recent').hidden = !recent.length
  $('#rlist').innerHTML = recent.map((id, i) => card(byId(id), i)).join('')
}

// ===== lọc sản phẩm =====
function scope() {
  return P.filter(p => (st.cat === 'all' || p.cat === st.cat) && (st.brand === 'all' || p.brand === st.brand) && (st.line === 'all' || p.line === st.line) && inNeed(p))
}
function base() {
  const ws = st.q ? norm(st.q).split(/\s+/).filter(Boolean) : []
  return scope().filter(p => (!st.sale || off(p) >= 10) && ws.every(w => p.key.includes(w)))
}
const SORTS = {
  pop: (a, b) => a.id - b.id,
  asc: (a, b) => a.price - b.price,
  desc: (a, b) => b.price - a.price,
  off: (a, b) => off(b) - off(a),
  new: (a, b) => (b.isNew || 0) - (a.isNew || 0) || a.id - b.id
}
function filtered() {
  return base().filter(p => p.price >= st.min && p.price <= st.max).sort(SORTS[st.sort])
}

function resetScale() {
  const mx = Math.max(1e5, ...scope().map(p => p.price))
  st.step = [1e5, 2e5, 5e5, 1e6, 2e6, 5e6, 1e7].find(s => mx / s <= 9) || 1e7
  st.top = Math.ceil(mx / st.step) * st.step
  st.min = 0
  st.max = st.top
  for (const r of [pMin, pMax]) {
    r.min = 0
    r.max = st.top
    r.step = st.step / 10
  }
  pMin.value = 0
  pMax.value = st.top
}

function renderScale() {
  const n = Math.round(st.top / st.step)
  let t = ''
  for (let i = 0; i <= n; i++) {
    const v = i * st.step, x = v / st.top * 100
    t += `<i style="left:${x}%"></i><span class="${(n - i) % 2 ? 'odd' : ''}" style="left:${x}%">${v ? short(v) : '0'}</span>`
    if (i < n) t += `<i class="mn" style="left:${(v + st.step / 2) / st.top * 100}%"></i>`
  }
  $('#mTicks').innerHTML = t
  renderMarks()
}
function renderMarks() {
  // biểu đồ cột: mỗi cột là số sản phẩm trong một khoảng giá nhỏ
  const N = 28, cnt = Array(N).fill(0)
  base().forEach(p => cnt[Math.min(N - 1, Math.floor(p.price / st.top * N))]++)
  const most = Math.max(1, ...cnt)
  $('#mMarks').innerHTML = cnt.map((c, i) => `<i class="${(i + 1) / N * st.top > st.min && i / N * st.top < st.max ? 'in' : ''}" style="height:${c ? Math.max(12, c / most * 100) : 0}%"></i>`).join('')
  const a = st.min / st.top * 100, b = st.max / st.top * 100
  $('#mSel').style.left = a + '%'
  $('#mSel').style.width = (b - a) + '%'
  $('#pRead').textContent = st.min === 0 && st.max === st.top ? `Mọi mức giá, đến ${tr(st.top)}` : st.min === 0 ? `Dưới ${tr(st.max)}` : `Từ ${tr(st.min)} đến ${tr(st.max)}`
  // nút "Giá" trên thanh lọc
  const all = st.min === 0 && st.max === st.top
  $('#pfLab').textContent = all ? 'Tất cả' : rangeTxt(st.min, st.max)
  $('#pfBtn').classList.toggle('on', !all)
  $('#pfN').textContent = `Xem ${filtered().length} sản phẩm`
  $$('#pfQuick .chip').forEach(c => c.classList.toggle('on', +c.dataset.a === st.min && +c.dataset.b === st.max))
}

// ===== lọc giá gọn =====
const rangeTxt = (a, b) => a === 0 ? `Dưới ${tr(b)}` : b >= st.top ? `Trên ${tr(a)}` : a >= 1e6 ? `${(a / 1e6).toLocaleString('vi-VN')} – ${tr(b)}` : `${tr(a)} – ${tr(b)}`
// chia khoảng giá chọn nhanh theo giá cao nhất của danh mục
function presets() {
  const marks = [5e5, 1e6, 2e6, 5e6, 1e7, 2e7, 3e7, 5e7].filter(b => b < st.top * .9).slice(-4), r = []
  let lo = 0
  marks.forEach(b => { r.push([lo, b]); lo = b })
  r.push([lo, st.top])
  return r
}
function renderQuick() {
  const list = base()
  $('#pfQuick').innerHTML = presets().map(([a, b]) => {
    const n = list.filter(p => p.price >= a && p.price <= b).length
    return `<button class="chip${st.min === a && st.max === b ? ' on' : ''}" data-act="pq" data-a="${a}" data-b="${b}"${n ? '' : ' disabled'}>${rangeTxt(a, b)}<small>${n}</small></button>`
  }).join('')
}
function placePf() {
  const p = $('#pfPanel')
  p.style.left = ''
  p.style.width = ''
  if (innerWidth <= 600 || p.hidden) return
  // giữ bảng nằm gọn trong màn hình
  const w = Math.min(440, innerWidth - 32), r = $('#pf').getBoundingClientRect(), b = $('#pfBtn').getBoundingClientRect()
  const left = Math.max(16, Math.min(b.right - w, innerWidth - 16 - w))
  p.style.width = w + 'px'
  p.style.left = left - r.left + 'px'
}
function pfOpen(on) {
  const p = $('#pfPanel')
  if (p.hidden === !on) return
  p.hidden = !on
  $('#pfBtn').setAttribute('aria-expanded', on)
  const sheet = innerWidth <= 600
  document.body.classList.toggle('pfo', on && sheet)
  if (on) {
    renderQuick()
    renderMarks()
    placePf()
    if (sheet) lock()
    else p.scrollIntoView({block: 'nearest', behavior: calm ? 'auto' : 'smooth'})
  } else unlock()
}
function setPrice(a, b) {
  st.min = a
  st.max = b
  pMin.value = a
  pMax.value = b
  renderMarks()
  renderActive()
  renderResults()
}

function renderShop(skel) {
  const c = st.cat === 'all' ? null : catOf(st.cat)
  let cr = `<button data-act="crumb" data-lv="0">Tất cả</button>`
  if (c) cr += `<i>/</i>` + (st.brand === 'all' ? `<span>${c.name}</span>` : `<button data-act="crumb" data-lv="1">${c.name}</button>`)
  if (st.brand !== 'all') cr += `<i>/</i>` + (st.line === 'all' ? `<span>${st.brand}</span>` : `<button data-act="crumb" data-lv="2">${st.brand}</button>`)
  if (st.line !== 'all') cr += `<i>/</i><span>${st.line}</span>`
  $('#crumbs').innerHTML = cr

  let t = c ? c.name : 'Tất cả sản phẩm'
  if (st.brand !== 'all') t = c ? `${c.name} ${st.brand}` : `Sản phẩm ${st.brand}`
  if (st.line !== 'all') t = lineTitle(st.brand, st.line)
  if (st.need) t = needOf(st.need).name + (c ? ': ' + c.name.toLowerCase() : '')
  if (st.q) t = `Kết quả cho “${st.q}”`
  $('#sTitle').textContent = t

  const ws = st.q ? norm(st.q).split(/\s+/).filter(Boolean) : []
  const pool = P.filter(p => inNeed(p) && ws.every(w => p.key.includes(w)))
  $('#tabs').innerHTML = [{id: 'all', name: 'Tất cả'}, ...CATS].map(x => {
    const n = x.id === 'all' ? pool.length : pool.filter(p => p.cat === x.id).length
    return n || st.cat === x.id ? `<button class="tab${st.cat === x.id ? ' on' : ''}" data-act="cat" data-v="${x.id}">${x.name}<small>${n}</small></button>` : ''
  }).join('')

  const inCat = pool.filter(p => st.cat === 'all' || p.cat === st.cat)
  $('#brandChips').innerHTML = `<span class="lab">Hãng</span><button class="chip${st.brand === 'all' ? ' on' : ''}" data-act="brand" data-v="all">Tất cả<small>${inCat.length}</small></button>` + groupBy(inCat, 'brand').map(([b, l]) => `<button class="chip${st.brand === b ? ' on' : ''}" data-act="brand" data-v="${b}">${b}<small>${l.length}</small></button>`).join('')
  let lines = ''
  if (st.brand !== 'all') {
    lines = `<span class="lab">Dòng</span><button class="chip${st.line === 'all' ? ' on' : ''}" data-act="line" data-v="all">Tất cả dòng</button>` + groupBy(inCat.filter(p => p.brand === st.brand), 'line').map(([l, x]) => `<button class="chip${st.line === l ? ' on' : ''}" data-act="line" data-v="${l}">${l}<small>${x.length}</small></button>`).join('')
  }
  $('#lineChips').innerHTML = lines

  $('#grpL').textContent = st.cat === 'all' ? 'Nhóm theo loại' : 'Nhóm theo hãng'
  $$('#viewSeg button').forEach(b => {
    b.classList.toggle('on', b.dataset.v === st.view)
    b.setAttribute('aria-pressed', b.dataset.v === st.view)
  })
  $$('.need').forEach(b => b.classList.toggle('on', b.dataset.v === st.need))
  renderScale()
  if (skel) showResults()
  else renderResults()
}

function renderActive() {
  const a = []
  if (st.need) a.push(['need', needOf(st.need).name])
  if (st.q) a.push(['q', 'Tìm: ' + esc(st.q)])
  if (st.brand !== 'all') a.push(['brand', st.brand])
  if (st.line !== 'all') a.push(['line', st.line])
  if (st.min > 0 || st.max < st.top) a.push(['price', `${st.min ? short(st.min) : '0'} đến ${short(st.max)}`])
  if (st.sale) a.push(['sale', 'Giảm từ 10%'])
  $('#active').innerHTML = a.map(([k, t]) => `<button data-act="unset" data-k="${k}" aria-label="Bỏ lọc ${t}">${t}${icon('x')}</button>`).join('') + (a.length > 1 ? `<button class="link" data-act="clear">Xóa tất cả</button>` : '')
}

function renderResults() {
  const list = filtered(), cls = 'grid' + (st.view === 'list' ? ' list' : '')
  const nb = new Set(list.map(p => p.brand)).size
  $('#sSub').textContent = list.length ? `${list.length} sản phẩm${nb > 1 ? ` từ ${nb} hãng` : ''}` : ''
  renderActive()
  let h = ''
  if (!list.length) {
    h = `<div class="empty"><p><b>Không có sản phẩm nào khớp bộ lọc.</b></p><p>Thử bỏ bớt điều kiện hoặc kéo rộng khoảng giá.</p><button class="btn" data-act="clear">Xóa bộ lọc</button></div>`
  } else if (!st.group) {
    h = `<div class="${cls}">${list.slice(0, st.shown).map((p, i) => card(p, i)).join('')}</div>`
    if (list.length > st.shown) h += `<button class="btn alt more" data-act="more">Xem thêm ${Math.min(12, list.length - st.shown)} sản phẩm</button>`
  } else if (st.cat === 'all') {
    h = CATS.map(c => {
      const l = list.filter(p => p.cat === c.id)
      if (!l.length) return ''
      return `<section class="grp"><div class="g-head"><h3>${c.name}</h3><span>${l.length} sản phẩm</span><button class="link" data-act="cat" data-v="${c.id}">Xem tất cả</button><div class="g-brands">${groupBy(l, 'brand').map(([b, x]) => `<button data-act="brand" data-c="${c.id}" data-v="${b}">${b} ${x.length}</button>`).join('')}</div></div><div class="${cls}">${l.slice(0, 8).map((p, i) => card(p, i)).join('')}</div></section>`
    }).join('')
  } else {
    h = groupBy(list, 'brand').map(([b, l]) => `<section class="grp"><div class="g-head"><h3>${b}</h3><span>${l.length} sản phẩm</span>${st.brand === 'all' ? `<button class="link" data-act="brand" data-v="${b}">Chỉ xem ${b}</button>` : ''}</div>${groupBy(l, 'line').map(([ln, x]) => `<div class="g-line"><h4>${ln}<small>${x.length} mẫu, từ ${tr(Math.min(...x.map(p => p.price)))}</small></h4><div class="${cls}">${x.map((p, i) => card(p, i)).join('')}</div></div>`).join('')}</section>`).join('')
  }
  $('#results').innerHTML = h
}

let skT
function showResults() {
  if (calm) return renderResults()
  const list = filtered()
  $('#sSub').textContent = list.length ? `${list.length} sản phẩm` : ''
  renderActive()
  $('#results').innerHTML = `<div class="grid${st.view === 'list' ? ' list' : ''}">${'<div class="sk"><i></i><b></b><b></b><b class="s"></b></div>'.repeat(Math.min(8, Math.max(2, list.length)))}</div>`
  clearTimeout(skT)
  skT = setTimeout(renderResults, 280)
}

function go(b, cat, brand, line) {
  const inShop = b && b.closest('#shop')
  leaveDetail('shop')
  $$('dialog[open]').forEach(d => d.close())
  closeMega()
  closeMenu()
  closeSugg()
  const old = [st.cat, st.brand, st.line, st.need].join()
  if (!inShop) {
    st.q = ''
    q.value = ''
    st.need = ''
  }
  st.cat = cat
  st.brand = brand
  st.line = line
  st.shown = 12
  if (old !== [st.cat, st.brand, st.line, st.need].join()) resetScale()
  renderShop(true)
  const s = $('#shop')
  if (!inShop || s.getBoundingClientRect().top < 0) toShop()
}

function setNeed(v) {
  leaveDetail('shop')
  st.need = v
  st.cat = 'all'
  st.brand = 'all'
  st.line = 'all'
  st.q = ''
  q.value = ''
  st.shown = 12
  resetScale()
  renderShop(true)
  toShop()
}

function clearAll() {
  st.q = ''
  q.value = ''
  st.sale = false
  $('#onlySale').checked = false
  st.need = ''
  st.cat = 'all'
  st.brand = 'all'
  st.line = 'all'
  st.shown = 12
  resetScale()
  renderShop(true)
  const s = $('#shop')
  if (s.getBoundingClientRect().top < 0) s.scrollIntoView({behavior: calm ? 'auto' : 'smooth'})
}

// ===== tìm kiếm =====
function find(s) {
  const ws = norm(s).split(/\s+/).filter(Boolean)
  return P.filter(p => ws.every(w => p.key.includes(w)))
}
function hl(name, s) {
  const k = norm(s.trim()), i = norm(name).indexOf(k)
  if (!k || i < 0) return name
  return name.slice(0, i) + '<mark>' + name.slice(i, i + k.length) + '</mark>' + name.slice(i + k.length)
}
function showSugg(s) {
  if (!s) return closeSugg()
  const all = find(s), r = all.slice(0, 6)
  sugg.innerHTML = r.length
    ? r.map(p => `<button data-act="detail" data-id="${p.id}"><span class="mini">${art(p, p.colors[0])}</span><span><span class="nm">${hl(p.name, s)}</span><small>${p.brand} / ${p.line}</small></span><span class="pr1">${money(p.price)}</span></button>`).join('') + `<button class="all" data-act="search-all">Xem tất cả ${all.length} kết quả cho “${esc(s)}”</button>`
    : `<p class="none">Không tìm thấy “${esc(s)}”. Thử gõ iphone, macbook, loa hoặc tai nghe.</p>`
  sugg.classList.add('on')
}
function closeSugg() {
  sugg.classList.remove('on')
}
function doSearch(s) {
  leaveDetail('shop')
  closeSugg()
  top.classList.remove('ms')
  q.blur()
  st.q = s
  st.need = ''
  st.cat = 'all'
  st.brand = 'all'
  st.line = 'all'
  st.shown = 12
  resetScale()
  renderShop(true)
  toShop()
}

// ===== giỏ hàng, yêu thích, so sánh =====
function count() {
  return cart.reduce((s, x) => s + x.q, 0)
}
function totals() {
  const sub = cart.reduce((s, x) => s + unit(x) * x.q, 0), v = VOUCHERS[voucher]
  let dis = 0, ship = sub >= 500000 || !sub ? 0 : 30000, note = ''
  if (v && v.min && sub < v.min) note = `Mã ${voucher} dùng cho đơn từ ${money(v.min)}, bạn cần mua thêm ${money(v.min - sub)}.`
  else if (v && v.pct) dis = Math.min(Math.round(sub * v.pct / 100), v.max)
  else if (v && v.amt) dis = v.amt
  if (v && v.ship) ship = 0
  return {sub, dis, ship, note, total: sub - dis + ship}
}
function badges() {
  $('#cartN').textContent = count() || ''
  $('#favN').textContent = fav.length || ''
}
function bump(el) {
  el.classList.remove('bump')
  void el.offsetWidth
  el.classList.add('bump')
}
const BOX = '<svg class="flyer box" viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="16" width="30" height="21" rx="2.5" fill="#b3142f"/><rect x="3" y="11" width="34" height="8" rx="2" fill="#d2203f"/><rect x="17" y="11" width="6" height="26" fill="#e9b84f"/><path d="M20 11c-3-7-11-8-11-4s6 4 11 4zm0 0c3-7 11-8 11-4s-6 4-11 4z" fill="#e9b84f"/></svg>'
function jingle(el) {
  el.classList.remove('jingle')
  void el.offsetWidth
  el.classList.add('jingle')
}
function fly(svg) {
  const cb = $('#cartBtn')
  if (!svg || calm) return jingle(cb)
  const a = svg.getBoundingClientRect(), b = cb.getBoundingClientRect()
  if (!a.width) return jingle(cb)
  const host = $('dialog[open]') || document.body
  host.insertAdjacentHTML('beforeend', BOX)
  const f = host.lastElementChild, x = a.left + a.width / 2 - 23, y = a.top + a.height / 2 - 23
  f.style.cssText = `left:${x}px;top:${y}px`
  const dx = b.left + b.width / 2 - 23 - x, dy = b.top + b.height / 2 - 23 - y
  f.animate([
    {transform: 'translate(0,0) scale(.3) rotate(-20deg)', opacity: 0},
    {transform: 'translate(0,-24px) scale(1.25) rotate(6deg)', opacity: 1, offset: .2},
    {transform: `translate(${dx * .5}px,${dy * .5 - 110}px) scale(1) rotate(-8deg)`, opacity: 1, offset: .6},
    {transform: `translate(${dx}px,${dy}px) scale(.35) rotate(0)`, opacity: .6}
  ], {duration: 900, easing: 'cubic-bezier(.4,0,.5,1)'}).onfinish = () => {
    f.remove()
    jingle(cb)
    burst(b.left + b.width / 2, b.top + b.height / 2, 10)
  }
}
function addCart(id, c, n, svg, v) {
  const p = byId(id)
  c = c || pick[id] || p.colors[0]
  v = v || 0
  const it = cart.find(x => x.id === id && x.c === c && (x.v || 0) === v)
  if (it) it.q = Math.min(9, it.q + n)
  else cart.push({id, c, v, q: n})
  save()
  fly(svg)
  setTimeout(badges, calm ? 0 : 880)
  if (document.body.classList.contains('dr')) renderDrawer()
  toast(`Đã thêm ${vName(p, v)} vào giỏ`, 'gift')
}

function toggleFav(id) {
  const on = !fav.includes(id)
  fav = on ? [...fav, id] : fav.filter(x => x !== id)
  save()
  badges()
  $$(`.acts [data-act="fav"][data-id="${id}"]`).forEach(x => {
    x.classList.toggle('on', on)
    x.setAttribute('aria-pressed', on)
    if (on) popHeart(x)
  })
  toast(on ? 'Đã thêm vào yêu thích' : 'Đã bỏ khỏi yêu thích', on ? 'heart' : 'check')
  if ($('#qv').open && qvId === id) $('#qvFav').textContent = on ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'
  if ($('#dtFav') && dId === id) $('#dtFav').textContent = on ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'
  if (document.body.classList.contains('dr')) renderDrawer()
}
function popHeart(x) {
  x.classList.remove('pop')
  void x.offsetWidth
  x.classList.add('pop')
}

function toggleCmp(id) {
  const p = byId(id)
  if (cmp.includes(id)) cmp = cmp.filter(x => x !== id)
  else if (cmp.length && byId(cmp[0]).cat !== p.cat) return toast(`Chỉ so sánh được sản phẩm cùng loại (${catOf(byId(cmp[0]).cat).name.toLowerCase()})`, 'x')
  else if (cmp.length >= 3) return toast('So sánh tối đa 3 sản phẩm', 'x')
  else cmp.push(id)
  syncCmp()
}
function syncCmp() {
  $$('.acts [data-act="cmp"]').forEach(x => {
    const on = cmp.includes(+x.dataset.id)
    x.classList.toggle('on', on)
    x.setAttribute('aria-pressed', on)
  })
  if ($('#qv').open) $('#qvCmp').textContent = cmp.includes(qvId) ? 'Bỏ khỏi so sánh' : 'Thêm vào so sánh'
  if ($('#dtCmp')) $('#dtCmp').textContent = cmp.includes(dId) ? 'Bỏ khỏi so sánh' : 'Thêm vào so sánh'
  renderCmpBar()
}
function renderCmpBar() {
  document.body.classList.toggle('has-cmp', cmp.length > 0)
  const slots = [0, 1, 2].map(i => {
    const p = byId(cmp[i])
    return p ? `<button class="cb-slot f" data-act="cmp" data-id="${p.id}" aria-label="Bỏ ${p.name} khỏi so sánh">${art(p, pick[p.id] || p.colors[0])}</button>` : '<span class="cb-slot"></span>'
  }).join('')
  $('#cmpbar').innerHTML = `<div class="cb-slots">${slots}</div><div class="cb-txt"><b>So sánh ${cmp.length}/3</b>${cmp.length < 2 ? 'Chọn thêm sản phẩm cùng loại' : 'Bấm để xem bảng so sánh'}</div><button class="btn" data-act="cmp-open"${cmp.length < 2 ? ' disabled' : ''}>So sánh</button><button class="ib" data-act="cmp-clear" aria-label="Xóa danh sách so sánh">${icon('x')}</button>`
}
function openCmp() {
  const ps = cmp.map(byId), cat = catOf(ps[0].cat), low = Math.min(...ps.map(p => p.price))
  const row = (lab, f) => `<tr><th scope="row">${lab}</th>${ps.map(f).join('')}</tr>`
  $('#cmpBox').innerHTML = `<div class="dlg cmp"><button class="ib x" data-act="dlg-close" aria-label="Đóng">${icon('x')}</button>
  <h2 class="h2">So sánh ${cat.name.toLowerCase()}</h2>
  <div class="scroll"><table>
    <thead><tr><th></th>${ps.map(p => `<th scope="col"><div class="mini">${art(p, pick[p.id] || p.colors[0])}</div><a href="#sp-${p.id}">${p.name}</a></th>`).join('')}</tr></thead>
    <tbody>
      ${row('Giá', p => `<td class="${p.price === low ? 'best' : ''}">${money(p.price)}${p.price === low ? '<small>Rẻ nhất</small>' : ''}</td>`)}
      ${row('Đang giảm', p => `<td>${off(p) ? off(p) + '%' : 'Không'}</td>`)}
      ${row('Hãng', p => `<td>${p.brand}</td>`)}
      ${row('Dòng', p => `<td>${p.line}</td>`)}
      ${cat.keys.map((k, j) => row(k, p => `<td>${p.specs[j]}</td>`)).join('')}
      ${row('', p => `<td><button class="btn sm" data-act="add" data-id="${p.id}">Thêm vào giỏ</button></td>`)}
    </tbody>
  </table></div></div>`
  openDlg('#cmpDlg')
}

// ===== ngăn kéo giỏ hàng =====
function emptyBox(t, s) {
  return `<div class="d-empty"><p><b>${t}</b></p><p>${s}</p><button class="btn" data-act="go-shop">Xem sản phẩm</button></div>`
}
function renderDrawer() {
  const n = count()
  $('#dCartN').textContent = n ? `(${n})` : ''
  $('#dFavN').textContent = fav.length ? `(${fav.length})` : ''
  $$('#drawer .seg button').forEach(b => {
    b.classList.toggle('on', b.dataset.v === dtab)
    b.setAttribute('aria-selected', b.dataset.v === dtab)
  })
  const body = $('#dBody'), foot = $('#dFoot')
  if (dtab === 'cart') {
    if (!cart.length) {
      body.innerHTML = emptyBox('Giỏ hàng đang trống', 'Thêm vài món bạn thích rồi quay lại đây để đặt hàng.')
      foot.innerHTML = ''
      return
    }
    const t = totals(), ups = upsell()
    let h = cart.map((x, k) => {
      const p = byId(x.id), vs = versions(p)
      return `<div class="ci"><div class="mini">${art(p, x.c)}</div><div><h4><a href="#sp-${p.id}">${vName(p, x.v)}</a></h4><small>Màu ${COL[x.c][0].toLowerCase()}${vs.length ? ', ' + vs[x.v || 0].label : ''}</small><b class="now">${money(unit(x))}</b><div class="step"><button data-act="qty" data-k="${k}" data-d="-1" aria-label="Giảm số lượng">${icon('minus')}</button><output>${x.q}</output><button data-act="qty" data-k="${k}" data-d="1" aria-label="Tăng số lượng">${icon('plus')}</button></div></div><button class="ib" data-act="rm" data-k="${k}" aria-label="Xóa ${p.name} khỏi giỏ">${icon('trash')}</button></div>`
    }).join('')
    if (t.sub < 500000) h += `<div class="fs"><p>Mua thêm <b>${money(500000 - t.sub)}</b> để được miễn phí giao hàng</p><div class="sold"><i style="width:${Math.round(t.sub / 5000)}%"></i></div></div>`
    if (ups.length) h += `<div class="ups"><p>Mua kèm giá tốt</p>${ups.map(p => `<div class="up"><div class="mini">${art(p, p.colors[0])}</div><div><b>${p.name}</b><small>${money(p.price)}</small></div><button class="btn sm alt" data-act="add" data-id="${p.id}" aria-label="Thêm ${p.name} vào giỏ">Thêm</button></div>`).join('')}</div>`
    body.innerHTML = h
    const msg = vmsg || t.note
    foot.innerHTML = `<div class="vc"><label class="sr" for="vcode">Mã giảm giá</label><input id="vcode" placeholder="Nhập mã giảm giá" value="${voucher}" autocomplete="off"><button class="btn alt" data-act="voucher">Áp dụng</button></div>${msg ? `<p class="vmsg">${msg}</p>` : VOUCHERS[voucher] ? `<p class="vok">Đang dùng mã ${voucher}: ${VOUCHERS[voucher].name}</p>` : ''}<div class="sum"><div><span>Tạm tính</span><b>${money(t.sub)}</b></div>${t.dis ? `<div><span>Giảm giá (${voucher})</span><b>-${money(t.dis)}</b></div>` : ''}<div><span>Phí giao hàng</span><b>${t.ship ? money(t.ship) : 'Miễn phí'}</b></div><div class="tot"><span>Tổng cộng</span><b>${money(t.total)}</b></div></div><button class="btn" data-act="checkout">Đặt hàng</button>`
  } else {
    if (!fav.length) {
      body.innerHTML = emptyBox('Chưa có sản phẩm yêu thích', 'Bấm vào trái tim trên sản phẩm để lưu lại xem sau.')
      foot.innerHTML = ''
      return
    }
    body.innerHTML = fav.map(id => {
      const p = byId(id)
      return `<div class="ci"><div class="mini">${art(p, pick[id] || p.colors[0])}</div><div><h4><a href="#sp-${p.id}">${p.name}</a></h4><small>${p.brand} / ${p.line}</small><b class="now">${money(p.price)}</b></div><div class="ci-act"><button class="ib" data-act="add" data-id="${id}" aria-label="Thêm ${p.name} vào giỏ">${icon('bag')}</button><button class="ib" data-act="fav" data-id="${id}" aria-label="Bỏ ${p.name} khỏi yêu thích">${icon('trash')}</button></div></div>`
    }).join('')
    foot.innerHTML = `<button class="btn alt" data-act="fav-all">Thêm tất cả vào giỏ</button>`
  }
}
function lock() {
  document.documentElement.classList.add('lock')
}
function unlock() {
  if (!document.body.classList.contains('dr') && !document.body.classList.contains('mn') && !$('dialog[open]')) document.documentElement.classList.remove('lock')
}
function openDrawer(tab) {
  dtab = tab
  vmsg = ''
  closeMenu()
  renderDrawer()
  document.body.classList.add('dr')
  lock()
  setTimeout(() => $('#drawer .d-head .ib').focus(), 60)
}
function closeDrawer() {
  document.body.classList.remove('dr')
  unlock()
}
function openMenu() {
  document.body.classList.add('mn')
  lock()
}
function closeMenu() {
  document.body.classList.remove('mn')
  unlock()
}

// ===== hộp thoại: xem nhanh, đặt hàng =====
function openDlg(sel) {
  const d = $(sel)
  if (!d.open) d.showModal()
  lock()
}
function openQV(id) {
  const p = byId(id)
  qvId = id
  qvC = pick[id] || p.colors[0]
  qvQ = 1
  qvV = 0
  recent = [id, ...recent.filter(x => x !== id)].slice(0, 10)
  save()
  renderQV()
  openDlg('#qv')
  renderRecent()
}
function qvPrice(p) {
  const v = versions(p)[qvV], add = v ? v.add : 0
  return `<b>${money(p.price + add)}</b>${p.old ? `<s>${money(p.old + add)}</s>` : ''}`
}
function renderQV() {
  const p = byId(qvId), o = off(p), c = catOf(p.cat), vs = versions(p), rel = related(p)
  $('#qvBox').innerHTML = `<div class="dlg qv"><button class="ib x" data-act="dlg-close" aria-label="Đóng">${icon('x')}</button>
  <div class="qv-pic"><div class="badges">${o ? `<span class="badge">-${o}%</span>` : ''}${p.isNew ? '<span class="badge new">Mới</span>' : ''}</div><span class="art" id="qvArt">${art(p, qvC)}</span></div>
  <div class="qv-info">
    <nav class="crumbs" aria-label="Phân loại"><button data-act="cat" data-v="${p.cat}">${c.name}</button><i>/</i><button data-act="brand" data-c="${p.cat}" data-v="${p.brand}">${p.brand}</button><i>/</i><button data-act="line" data-c="${p.cat}" data-b="${p.brand}" data-v="${p.line}">${p.line}</button></nav>
    <h2 id="qvName">${vName(p, qvV)}</h2>
    <div class="qv-pr" id="qvPr">${qvPrice(p)}</div>
    <p class="inst" id="qvInst">${inst(p.price + (vs[qvV] ? vs[qvV].add : 0))}</p>
    <div class="opt"><p>Màu: <b id="qvCol">${COL[qvC][0]}</b></p><div class="dots">${p.colors.map(k => `<button class="dot${k === qvC ? ' on' : ''}" style="--c:${COL[k][1]}" data-act="qcolor" data-c="${k}" aria-label="Màu ${COL[k][0]}"></button>`).join('')}</div></div>
    ${vs.length ? `<div class="opt"><p>Phiên bản: <b id="qvVer">${vs[qvV].label}</b></p><div class="vers">${vs.map((v, i) => `<button class="ver${i === qvV ? ' on' : ''}" data-act="qver" data-v="${i}"><b>${v.label}</b><small>${money(p.price + v.add)}</small></button>`).join('')}</div></div>` : ''}
    <div class="qv-buy"><div class="step"><button data-act="qvq" data-d="-1" aria-label="Giảm số lượng">${icon('minus')}</button><output id="qvQ">${qvQ}</output><button data-act="qvq" data-d="1" aria-label="Tăng số lượng">${icon('plus')}</button></div><button class="btn" data-act="qv-add">Thêm vào giỏ</button><button class="btn alt" data-act="qv-buy">Mua ngay</button></div>
    <table class="spec"><tbody>${c.keys.map((k, j) => `<tr><th scope="row">${k}</th><td>${p.specs[j]}</td></tr>`).join('')}</tbody></table>
    <div class="qv-more"><a class="link" href="#sp-${p.id}">Xem chi tiết sản phẩm</a><button class="link" id="qvFav" data-act="fav" data-id="${p.id}">${fav.includes(p.id) ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'}</button><button class="link" id="qvCmp" data-act="cmp" data-id="${p.id}">${cmp.includes(p.id) ? 'Bỏ khỏi so sánh' : 'Thêm vào so sánh'}</button></div>
    ${rel.length ? `<div class="rel"><p class="rel-t">Có thể bạn cũng thích</p><div class="rel-list">${rel.map(x => `<button class="rel-i" data-act="qv" data-id="${x.id}"><span class="mini">${art(x, x.colors[0])}</span><span><b>${x.name}</b><small>${money(x.price)}</small></span></button>`).join('')}</div></div>` : ''}
  </div></div>`
}

function openCheckout() {
  if (!cart.length) return toast('Giỏ hàng đang trống', 'x')
  const t = totals()
  $('#coBox').innerHTML = `<div class="dlg"><button class="ib x" data-act="dlg-close" aria-label="Đóng">${icon('x')}</button>
  <form class="co" id="coForm" novalidate>
    <h2>Thông tin nhận hàng</h2>
    <p class="co-sum">${count()} sản phẩm, tổng thanh toán <b>${money(t.total)}</b></p>
    <div class="field"><label for="coName">Họ và tên</label><input id="coName" autocomplete="name"><p class="err"></p></div>
    <div class="field"><label for="coPhone">Số điện thoại</label><input id="coPhone" type="tel" inputmode="numeric" autocomplete="tel" placeholder="09xx xxx xxx"><p class="err"></p></div>
    <div class="field"><label for="coAddr">Địa chỉ nhận hàng</label><input id="coAddr" autocomplete="street-address" placeholder="Số nhà, đường, phường, tỉnh/thành"><p class="err"></p></div>
    <fieldset class="pay"><legend>Thanh toán</legend>
      <label><input type="radio" name="pay" value="cod" checked>Tiền mặt khi nhận hàng</label>
      <label><input type="radio" name="pay" value="bank">Chuyển khoản ngân hàng</label>
      <label><input type="radio" name="pay" value="inst">Trả góp 0% qua thẻ tín dụng</label>
    </fieldset>
    <button class="btn" type="submit">Xác nhận đặt hàng</button>
  </form></div>`
  openDlg('#coDlg')
}
function submitOrder(f) {
  let ok = true
  const set = (el, msg) => {
    el.nextElementSibling.textContent = msg
    el.setAttribute('aria-invalid', msg ? 'true' : 'false')
    if (msg) ok = false
  }
  const name = $('#coName'), phone = $('#coPhone'), addr = $('#coAddr')
  set(name, name.value.trim().length >= 2 ? '' : 'Nhập họ tên người nhận.')
  set(phone, /^0\d{9}$/.test(phone.value.replace(/[\s.]/g, '')) ? '' : 'Số điện thoại gồm 10 số và bắt đầu bằng 0.')
  set(addr, addr.value.trim().length >= 6 ? '' : 'Nhập địa chỉ cụ thể để shipper tìm được.')
  if (!ok) return f.querySelector('[aria-invalid=true]').focus()
  const t = totals(), n = count(), code = 'VX' + Math.floor(100000 + Math.random() * 900000)
  f.parentNode.innerHTML = `<div class="done"><div class="ok">${icon('check')}</div><h2 class="h2">Đặt hàng thành công</h2><p>Mã đơn <b>${code}</b>, ${n} sản phẩm, tổng <b>${money(t.total)}</b>.</p><p>Đây là trang demo nên không có đơn hàng thật nào được gửi đi.</p><button class="btn" data-act="dlg-close">Tiếp tục mua sắm</button></div>`
  confetti($('#coDlg'))
  cart = []
  voucher = ''
  save()
  badges()
  closeDrawer()
}

// ===== hiệu ứng nhỏ =====
function toast(msg, ic) {
  const box = $('#toasts'), host = $('dialog[open]') || document.body
  if (box.parentNode !== host) host.appendChild(box)
  const t = document.createElement('div')
  t.className = 'toast'
  t.innerHTML = icon(ic || 'check') + '<span></span>'
  t.lastChild.textContent = msg
  box.appendChild(t)
  while (box.children.length > 3) box.firstChild.remove()
  setTimeout(() => {
    t.classList.add('out')
    setTimeout(() => t.remove(), 300)
  }, 2400)
}
function confetti(host) {
  if (calm) return
  const box = document.createElement('div'), cols = ['#b3142f', '#17603d', '#e9b84f', '#fff', '#3fae73']
  box.className = 'confetti'
  for (let i = 0; i < 80; i++) {
    const s = document.createElement('i')
    s.style.cssText = `left:${Math.random() * 100}%;background:${cols[i % 5]};animation-delay:${Math.random() * .5}s;--x:${Math.round(Math.random() * 240 - 120)}px;--r:${Math.round(Math.random() * 900)}deg`
    box.appendChild(s)
  }
  ;(host || document.body).appendChild(box)
  setTimeout(() => box.remove(), 3000)
}

// ===== trang chi tiết sản phẩm =====
function jump(y) {
  const h = document.documentElement
  h.style.scrollBehavior = 'auto'
  scrollTo(0, y)
  h.style.scrollBehavior = ''
}
function onHash() {
  if (ignoreHash) {
    ignoreHash = false
    return
  }
  const m = location.hash.match(/^#sp-(\d+)$/), p = m && byId(+m[1])
  if (p) giftGo('Voltix gửi bạn', p.name, route)
  else if (document.body.classList.contains('on-detail')) giftGo('Quay về', 'Cửa hàng', route)
  else route()
}
function route() {
  const m = location.hash.match(/^#sp-(\d+)$/), p = m && byId(+m[1])
  $$('dialog[open]').forEach(d => d.close())
  closeDrawer()
  closeMenu()
  closeMega()
  closeSugg()
  top.classList.remove('ms')
  if (p) {
    if (!document.body.classList.contains('on-detail')) homeY = scrollY
    document.body.classList.add('on-detail')
    openDetail(p.id)
    jump(0)
  } else if (document.body.classList.contains('on-detail')) {
    document.body.classList.remove('on-detail')
    jump(homeY)
  }
}
function leaveDetail(target) {
  if (!document.body.classList.contains('on-detail')) return
  document.body.classList.remove('on-detail')
  if (/^#sp-/.test(location.hash)) {
    ignoreHash = true
    location.hash = target
  }
}
function openDetail(id) {
  const p = byId(id)
  dId = id
  dC = pick[id] || p.colors[0]
  dV = 0
  dQ = 1
  recent = [id, ...recent.filter(x => x !== id)].slice(0, 10)
  save()
  renderDetail()
  renderRecent()
}
function renderDetail() {
  const p = byId(dId), c = catOf(p.cat), vs = versions(p), add = vs[dV] ? vs[dV].add : 0, o = off(p)
  const same = P.filter(x => x.id !== p.id && x.brand === p.brand && x.line === p.line)
  const sim = P.filter(x => x.cat === p.cat && x.line !== p.line).sort((a, b) => Math.abs(a.price - p.price) - Math.abs(b.price - p.price)).slice(0, 8)
  const ns = NEEDS.filter(n => n.ids.has(p.id))
  const rows = [...c.keys.map((k, i) => [k, p.specs[i]]), ['Hãng', p.brand], ['Dòng', p.line], ['Màu sắc', p.colors.map(k => COL[k][0]).join(', ')], ...(vs.length ? [['Phiên bản', vs.map(v => v.label).join(', ')]] : []), ['Bảo hành', p.cat === 'laptop' ? '24 tháng' : '12 tháng']]
  $('#detail').innerHTML = `<div class="wrap">
  <div class="dt-top"><button class="back" data-act="back">${icon('left')}Quay lại</button><nav class="crumbs" aria-label="Vị trí đang xem"><button data-act="home">Trang chủ</button><i>/</i><button data-act="cat" data-v="${p.cat}">${c.name}</button><i>/</i><button data-act="brand" data-c="${p.cat}" data-v="${p.brand}">${p.brand}</button><i>/</i><button data-act="line" data-c="${p.cat}" data-b="${p.brand}" data-v="${p.line}">${p.line}</button></nav></div>
  <div class="dt">
    <div class="dt-gal">
      <div class="dt-stage"><div class="badges">${o ? `<span class="badge">-${o}%</span>` : ''}${p.isNew ? '<span class="badge new">Mới</span>' : ''}</div><span class="art" id="dtArt">${art(p, dC)}</span></div>
      <p class="dt-hint">Rê chuột hoặc kéo ngang trên ảnh để xoay máy</p>
      <div class="dt-thumbs">${p.colors.map(k => `<button class="dt-th${k === dC ? ' on' : ''}" data-act="dcolor" data-c="${k}" aria-label="Xem màu ${COL[k][0]}">${art(p, k)}</button>`).join('')}</div>
    </div>
    <div class="dt-info">
      <p class="meta"><b>${p.brand}</b><span>${p.line}</span></p>
      <h1 id="dtName">${vName(p, dV)}</h1>
      <div class="dt-pr"><b id="dtNow">${money(p.price + add)}</b>${p.old ? `<s id="dtOld">${money(p.old + add)}</s><span class="badge">-${o}%</span>` : ''}</div>
      <p class="inst" id="dtInst">${inst(p.price + add)}</p>
      <div class="opt"><p>Màu: <b id="dtCol">${COL[dC][0]}</b></p><div class="dots">${p.colors.map(k => `<button class="dot${k === dC ? ' on' : ''}" style="--c:${COL[k][1]}" data-act="dcolor" data-c="${k}" aria-label="Màu ${COL[k][0]}"></button>`).join('')}</div></div>
      ${vs.length ? `<div class="opt"><p>Phiên bản: <b id="dtVer">${vs[dV].label}</b></p><div class="vers">${vs.map((v, i) => `<button class="ver${i === dV ? ' on' : ''}" data-act="dver" data-v="${i}"><b>${v.label}</b><small>${money(p.price + v.add)}</small></button>`).join('')}</div></div>` : ''}
      <div class="dt-buy"><div class="step"><button data-act="dq" data-d="-1" aria-label="Giảm số lượng">${icon('minus')}</button><output id="dtQ">${dQ}</output><button data-act="dq" data-d="1" aria-label="Tăng số lượng">${icon('plus')}</button></div><button class="btn" data-act="d-add">Thêm vào giỏ</button><button class="btn alt" data-act="d-buy">Mua ngay</button></div>
      <div class="dt-more"><button class="link" id="dtFav" data-act="fav" data-id="${p.id}">${fav.includes(p.id) ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'}</button><button class="link" id="dtCmp" data-act="cmp" data-id="${p.id}">${cmp.includes(p.id) ? 'Bỏ khỏi so sánh' : 'Thêm vào so sánh'}</button></div>
      <div class="promo"><h3>Ưu đãi khi mua tại Voltix</h3><ul>${promos(p).map(x => `<li>${icon('check')}<span>${x}</span></li>`).join('')}</ul></div>
    </div>
  </div>
  <div class="dt-sec">
    <div class="dt-desc"><h2>Mô tả sản phẩm</h2>${describe(p)}${ns.length ? `<div class="dt-needs"><span class="lab">Phù hợp</span>${ns.map(n => `<button class="chip" data-act="need" data-v="${n.id}">${n.name}</button>`).join('')}</div>` : ''}</div>
    <div><h2>Thông số kỹ thuật</h2><table class="spec"><tbody>${rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}</tbody></table></div>
  </div>
  ${same.length ? `<div class="dt-row"><h2>Cùng dòng ${p.line}</h2><div class="f-list">${same.map((x, i) => card(x, i)).join('')}</div></div>` : ''}
  <div class="dt-row"><h2>Sản phẩm tương tự</h2><div class="f-list">${sim.map((x, i) => card(x, i)).join('')}</div></div>
</div>`
  renderMbuy()
}
function renderMbuy() {
  const p = byId(dId), v = versions(p)[dV]
  $('#mbuy').innerHTML = `<div><small>${vName(p, dV)}</small><b>${money(p.price + (v ? v.add : 0))}</b></div><button class="btn" data-act="d-add">Thêm vào giỏ</button>`
}
function setDColor(k) {
  dC = k
  pick[dId] = k
  const el = $('#dtArt')
  el.innerHTML = art(byId(dId), k)
  el.classList.remove('swap')
  void el.offsetWidth
  el.classList.add('swap')
  $('#dtCol').textContent = COL[k][0]
  $$('#detail .dt-info .dot, #detail .dt-th').forEach(d => d.classList.toggle('on', d.dataset.c === k))
}
function setDVer(i) {
  dV = i
  const p = byId(dId), v = versions(p)[i]
  $('#dtName').textContent = vName(p, i)
  $('#dtNow').textContent = money(p.price + v.add)
  if ($('#dtOld')) $('#dtOld').textContent = money(p.old + v.add)
  $('#dtInst').textContent = inst(p.price + v.add)
  $('#dtVer').textContent = v.label
  $$('#detail .ver').forEach(x => x.classList.toggle('on', +x.dataset.v === i))
  renderMbuy()
  pulse($('#dtNow'))
}
function pulse(el) {
  el.classList.remove('pulse')
  void el.offsetWidth
  el.classList.add('pulse')
}

// ===== nền sáng / tối =====
function curTheme() {
  return document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
}
function syncTheme() {
  const d = curTheme() === 'dark', b = $('#themeBtn')
  isDark = d
  b.classList.toggle('is-dark', d)
  b.setAttribute('aria-pressed', d)
  b.setAttribute('aria-label', d ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối')
}
function setTheme(t, x, y) {
  const apply = () => {
    document.documentElement.dataset.theme = t
    try { localStorage.setItem('vx-theme', JSON.stringify(t)) } catch (e) {}
    syncTheme()
  }
  if (!document.startViewTransition || calm) return apply()
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  document.startViewTransition(apply).ready.then(() => {
    document.documentElement.animate({clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`]}, {duration: 650, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)'})
  }).catch(() => {})
}

// ===== vòng quay may mắn =====
const today = () => {
  const d = new Date()
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
}
let spinRot = 0, spinning = false
function spinInfo() {
  const s = load('vx-spin', null)
  return s && s.d === today() ? s : null
}
function updateGift() {
  $('#gift').classList.toggle('ready', !spinInfo())
}
function wheelSVG() {
  const R = 160
  let s = '<circle r="182" fill="#0b2a1c"/>'
  PRIZES.forEach((p, i) => {
    const a = (i * 45 - 22.5) * Math.PI / 180, b = (i * 45 + 22.5) * Math.PI / 180
    const bg = i === 5 ? '#e9b84f' : i % 2 ? '#17603d' : '#b3142f', fg = i === 5 ? '#3a2306' : '#fff'
    s += `<path d="M0 0L${(R * Math.sin(a)).toFixed(2)} ${(-R * Math.cos(a)).toFixed(2)}A${R} ${R} 0 0 1 ${(R * Math.sin(b)).toFixed(2)} ${(-R * Math.cos(b)).toFixed(2)}Z" fill="${bg}"/><g transform="rotate(${i * 45})" fill="${fg}" text-anchor="middle"><text y="-124" font-size="15" font-weight="500">${p.top}</text><text y="-100" font-size="20" font-weight="700">${p.big}</text></g>`
  })
  for (let i = 0; i < 24; i++) {
    const a = i * 15 * Math.PI / 180
    s += `<circle class="${i % 2 ? 'b1' : 'b2'}" cx="${(171 * Math.sin(a)).toFixed(1)}" cy="${(-171 * Math.cos(a)).toFixed(1)}" r="4.5" fill="${i % 2 ? '#ffd76a' : '#fff'}"/>`
  }
  return `<svg viewBox="-185 -185 370 370" aria-hidden="true">${s}</svg>`
}
function resultText(code, before) {
  const pz = PRIZES.find(x => x.code === code)
  const reset = before ? '<button class="link" data-act="spin-reset">Cho quay lại (chế độ demo)</button>' : ''
  if (!code) return `<p><b>Chúc bạn may mắn lần sau.</b> Ngày mai quay tiếp nhé.</p>${reset}`
  return `<p>${before ? 'Hôm nay bạn đã trúng' : 'Bạn trúng'} <b>${pz.top.toLowerCase()} ${pz.big}</b>, mã <b>${code}</b>: ${VOUCHERS[code].name}.</p><p class="wh-note">Mã đã được áp vào giỏ hàng.</p><div class="wh-btns"><button class="btn" data-act="go-cart">Xem giỏ hàng</button>${reset}</div>`
}
function openWheel() {
  const done = spinInfo()
  $('#wheelBox').innerHTML = `<div class="dlg wh"><button class="ib x" data-act="dlg-close" aria-label="Đóng">${icon('x')}</button>
    <h2 class="h2">Vòng quay Giáng sinh</h2>
    <p class="wh-sub">Mỗi ngày 1 lượt. Trúng mã nào, mã đó được áp sẵn vào giỏ hàng.</p>
    <div class="wheel-wrap"><div class="wheel" id="wheel" style="transform:rotate(${spinRot}deg)">${wheelSVG()}</div><span class="needle"></span><button class="hub" data-act="spin"${done ? ' disabled' : ''}>${done ? 'Hết lượt' : 'Quay'}</button></div>
    <div class="wh-res" id="whRes" aria-live="polite">${done ? resultText(done.code, true) : ''}</div>
  </div>`
  openDlg('#wheelDlg')
}
function spin() {
  if (spinning || spinInfo()) return
  spinning = true
  const total = PRIZES.reduce((s, p) => s + p.w, 0)
  let r = Math.random() * total, i = 0
  while (r >= PRIZES[i].w) {
    r -= PRIZES[i].w
    i++
  }
  spinRot = spinRot - (spinRot % 360) + 360 * 6 + (360 - i * 45) % 360 + (Math.random() * 24 - 12)
  const box = $('#wheelBox .wh'), hub = $('#wheelBox .hub')
  hub.disabled = true
  hub.textContent = '...'
  box.classList.add('spinning')
  $('#whRes').innerHTML = ''
  $('#wheel').style.transform = `rotate(${spinRot}deg)`
  setTimeout(() => {
    spinning = false
    box.classList.remove('spinning')
    const pz = PRIZES[i]
    if (pz.code === 'AGAIN') {
      hub.disabled = false
      hub.textContent = 'Quay tiếp'
      $('#whRes').innerHTML = '<p><b>Bạn được thêm 1 lượt!</b> Bấm quay tiếp.</p>'
      return
    }
    try { localStorage.setItem('vx-spin', JSON.stringify({d: today(), code: pz.code})) } catch (e) {}
    hub.textContent = 'Hết lượt'
    if (pz.code) {
      voucher = pz.code
      vmsg = ''
      save()
      confetti($('#wheelDlg'))
      toast('Đã áp mã ' + pz.code + ' vào giỏ hàng', 'gift')
    }
    $('#whRes').innerHTML = resultText(pz.code, false)
    updateGift()
  }, calm ? 50 : 4700)
}

// ===== cảnh Giáng sinh ở đầu trang =====
// đầu ông già Noel kiểu hoạt hình (có viền), tâm ở giữa mặt (0,0)
function santaHead() {
  return `<g stroke="#3b1f1c" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">
<path d="M-30-16Q-46-18-46-4Q-52 6-42 14Q-38 20-30 14Z" fill="#fffdf8"/><path d="M30-16Q46-18 46-4Q52 6 42 14Q38 20 30 14Z" fill="#fffdf8"/>
<circle r="34" fill="#ffd7bd"/>
<path d="M-38-2C-48 8-46 20-40 24C-46 34-40 46-30 46C-28 58-14 62-6 56C0 66 14 64 16 56C26 60 38 52 34 42C44 40 48 28 40 22C48 14 46 2 38-2C30 6 18 12 0 14C-18 12-30 6-38-2Z" fill="#fffdf8"/>
<path d="M-24 32q7 4 4 12M0 36q5 5 1 12M22 30q-6 6-2 12" fill="none" stroke="#e3ddd2" stroke-width="2.6"/>
<ellipse cx="-22" cy="3" rx="7" ry="4.5" fill="#ff9a9a" stroke="none"/><ellipse cx="22" cy="3" rx="7" ry="4.5" fill="#ff9a9a" stroke="none"/>
<path d="M-26 1l-2 4M-22 1l-2 4M-18 1l-2 4M18 1l-2 4M22 1l-2 4M26 1l-2 4" stroke="#f06d6d" stroke-width="1.6"/>
<path d="M-10 18Q0 36 10 18Z" fill="#8a1f2b"/><path d="M-5 27Q0 23 5 27Q4 31 0 31Q-4 31-5 27Z" fill="#ff7b8a" stroke="none"/>
<path d="M0 14C-6 4-24 2-29 14C-20 21-8 21 0 17C8 21 20 21 29 14C24 2 6 4 0 14Z" fill="#fffdf8"/>
<circle cy="6" r="7.5" fill="#ff8f7f"/><circle cx="-2.6" cy="3.4" r="2.2" fill="#fff" stroke="none"/>
<path d="M-19-6Q-14-13-9-6M9-6Q14-13 19-6" fill="none" stroke-width="3.2"/>
<g fill="#fff" fill-opacity=".22" stroke-width="3.6"><circle cx="-14" cy="-6" r="12"/><circle cx="14" cy="-6" r="12"/></g><path d="M-2-8Q0-11 2-8" fill="none"/>
<path d="M-21-12q3-4 8-4M7-12q3-4 8-4" fill="none" stroke="#fff" stroke-width="2.2"/>
<path d="M-26-20Q-20-29-9-23Q-14-18-26-20ZM26-20Q20-29 9-23Q14-18 26-20Z" fill="#fffdf8" stroke-width="2.6"/>
<path d="M-36-46C-40-78-18-102 12-102C40-102 58-84 60-62L58-56C52-60 46-66 40-70C38-62 37-54 36-46Z" fill="#e1303f"/>
<path d="M38-48C38-58 39-66 40-70C46-66 52-60 57-57C57-72 50-86 40-93C45-78 43-62 38-48Z" fill="#b81f33" stroke="none"/>
<path d="M-22-78Q-12-92 4-95" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="5"/>
<path d="M-42-32Q-48-40-40-46Q-36-54-26-50Q-20-56-10-51Q0-57 10-51Q20-56 26-50Q36-54 40-46Q48-40 42-32Q36-26 28-30Q20-25 12-30Q2-25-6-30Q-14-25-22-30Q-30-26-36-30Q-40-28-42-32Z" fill="#fffdf8"/>
<circle class="pom" cx="60" cy="-52" r="12" fill="#fffdf8"/><path d="M54-56q4-4 9-3" fill="none" stroke="#e3ddd2" stroke-width="2.4"/>
</g>`
}

function sparkle(x, y, r, d) {
  return `<path class="spark" style="animation-delay:${d}s" d="M${x} ${y - r}Q${x + r * .18} ${y - r * .18} ${x + r} ${y}Q${x + r * .18} ${y + r * .18} ${x} ${y + r}Q${x - r * .18} ${y + r * .18} ${x - r} ${y}Q${x - r * .18} ${y - r * .18} ${x} ${y - r}Z" fill="#ffd54a" stroke="none"/>`
}

// ông già Noel hoạt hình: nhảy một chân, tay vẫy, tay cầm quà
function santaBody() {
  return `<g stroke="#3b1f1c" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">
<g class="kick"><path d="M6-42L32-36Q42-33 39-24L36-19Q32-14 25-17L2-26Z" fill="#e1303f"/><path d="M33-23Q34-40 49-45Q60-48 63-39Q64-30 55-27L44-15Q36-11 33-23Z" fill="#3b1f1c"/><path d="M28-28Q31-18 40-15" fill="none" stroke="#fffdf8" stroke-width="7"/><path d="M28-28Q31-18 40-15" fill="none" stroke-width="1.6"/></g>
<path d="M-24-38H-6V-14H-24Z" fill="#e1303f"/><path d="M-32 0Q-36 0-36-6Q-36-16-24-17H-3V0Z" fill="#3b1f1c"/><rect x="-28" y="-21" width="27" height="9" rx="4.5" fill="#fffdf8"/>
<path d="M-40-34C-50-58-42-86-18-94H18C42-86 50-58 40-34Q0-26-40-34Z" fill="#e1303f"/>
<path d="M22-92C40-84 48-60 40-36Q34-34 28-33C36-56 34-78 22-92Z" fill="#b81f33" stroke="none"/>
<path d="M-7-88H7V-42H-7Z" fill="#fffdf8"/>
<path d="M-46-62Q0-54 46-62L45-50Q0-42-45-50Z" fill="#3b1f1c"/><rect x="-10" y="-65" width="20" height="18" rx="4" fill="#f7c948"/><rect x="-5" y="-60" width="10" height="8" rx="2" fill="#3b1f1c" stroke="none"/>
<path d="M-46-38Q-46-46-38-46H38Q46-46 46-38Q46-31 40-30Q36-26 30-29Q24-25 17-29Q10-25 3-29Q-4-25-11-29Q-18-25-25-29Q-32-26-38-30Q-46-31-46-38Z" fill="#fffdf8"/>
<path d="M-34-90C-44-94-54-96-62-104L-67-92C-56-85-46-82-36-78Z" fill="#e1303f"/>
<g transform="rotate(-8 -83 -112)"><rect x="-100" y="-128" width="34" height="32" rx="3" fill="#f7c948"/><path d="M-87-128V-96M-79-128V-96" fill="none" stroke-width="2.4"/><rect x="-87" y="-128" width="8" height="32" fill="#e1303f" stroke="none"/><path d="M-100-114H-66" fill="none" stroke="#e1303f" stroke-width="6"/><path d="M-83-128c-5-11-18-12-17-3 1 5 9 5 17 3zm0 0c5-11 18-12 17-3-1 5-9 5-17 3z" fill="#e1303f" stroke-width="2.6"/></g>
<ellipse cx="-64" cy="-98" rx="6" ry="9" transform="rotate(20 -64 -98)" fill="#fffdf8"/><circle cx="-73" cy="-101" r="9" fill="#2f9d5c"/>
<g transform="translate(0-130)"><g class="hd">${santaHead()}</g></g>
<g class="wave"><path d="M28-92C40-100 50-112 54-128L67-124C64-104 52-88 38-80Z" fill="#e1303f"/><ellipse cx="61" cy="-128" rx="10" ry="6" transform="rotate(-20 61 -128)" fill="#fffdf8"/><ellipse cx="56" cy="-146" rx="4.5" ry="6.5" transform="rotate(-20 56 -146)" fill="#2f9d5c"/><ellipse cx="68" cy="-145" rx="11" ry="13" fill="#2f9d5c"/></g>
<path class="mline" d="M86-152q7 6 1 15M95-158q9 9 1 22" fill="none" stroke="#fff" stroke-width="3"/>
</g>${sparkle(-110, -140, 7, 0)}${sparkle(-56, -150, 5, -.5)}${sparkle(-116, -96, 4, -.9)}${sparkle(84, -100, 5, -.3)}`
}

function starPath(cx, cy, R, r) {
  let d = ''
  for (let i = 0; i < 10; i++) {
    const a = Math.PI / 5 * i - Math.PI / 2, k = i % 2 ? r : R
    d += (i ? 'L' : 'M') + (cx + k * Math.cos(a)).toFixed(1) + ' ' + (cy + k * Math.sin(a)).toFixed(1)
  }
  return d + 'Z'
}

// một tầng lá thông, mép dưới lượn sóng
function tierPath(cx, t0, b, w) {
  const n = Math.round(w / 24), my = (t0 + (b - t0) * .55).toFixed(1)
  let d = `M${cx} ${t0}Q${cx - w * .3} ${my} ${cx - w} ${b}`
  for (let i = 0; i < n; i++) {
    const x0 = cx - w + 2 * w / n * i, x1 = x0 + 2 * w / n
    d += `Q${((x0 + x1) / 2).toFixed(1)} ${b + 14} ${x1.toFixed(1)} ${b}`
  }
  return d + `Q${cx + w * .3} ${my} ${cx} ${t0}Z`
}

function gbox(x, y, w, h, c1, c2) {
  const m = x + w / 2
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c1}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="url(#bs)"/><rect x="${m - 5}" y="${y}" width="10" height="${h}" fill="${c2}"/><g class="lid"><rect x="${x - 4}" y="${y - 13}" width="${w + 8}" height="15" rx="3" fill="${c1}"/><rect x="${x - 4}" y="${y - 13}" width="${w + 8}" height="15" rx="3" fill="url(#bs)"/><rect x="${m - 5}" y="${y - 13}" width="10" height="15" fill="${c2}"/><path d="M${m} ${y - 13}c-6-12-22-14-21-5 1 6 13 6 21 5zm0 0c6-12 22-14 21-5-1 6-13 6-21 5z" fill="${c2}" stroke="#000" stroke-opacity=".15"/></g></g>`
}

function renderScene() {
  const cx = 380, T = [[228, 395, 152], [158, 300, 124], [96, 220, 96], [44, 140, 64]]
  const C = {r: '#d2203f', g: '#ecbd52', s: '#dfe6ee'}, LC = ['#ffd56b', '#ff5d6c', '#fff3cf', '#7fd7ff']
  const ORN = [
    [[290, 362, 10, 'r'], [345, 384, 9, 'g'], [420, 372, 10, 'r'], [478, 360, 9, 's'], [392, 334, 8, 's'], [322, 318, 8, 'g'], [452, 318, 9, 'r']],
    [[318, 278, 9, 'g'], [382, 266, 10, 'r'], [444, 282, 9, 's'], [352, 236, 8, 's'], [412, 232, 8, 'g']],
    [[345, 200, 8, 'r'], [408, 192, 9, 'g'], [378, 160, 7, 's']],
    [[364, 122, 7, 'g'], [398, 110, 7, 'r']]
  ]
  const orn = ([x, y, r, c]) => `<g class="orn"><path d="M${x} ${y - r - 7}v5" stroke="#d9c27a" stroke-width="1.2"/><rect x="${x - 2.8}" y="${y - r - 3}" width="5.6" height="4" rx="1" fill="#cdb56c"/><circle cx="${x}" cy="${y}" r="${r}" fill="${C[c]}"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#os)"/><circle cx="${(x - r * .35).toFixed(1)}" cy="${(y - r * .38).toFixed(1)}" r="${(r * .28).toFixed(1)}" fill="#fff" fill-opacity=".7"/></g>`
  let tree = ''
  T.forEach(([t0, b, w], k) => {
    const d = tierPath(cx, t0, b, w)
    tree += `<path d="${d}" transform="translate(0 9)" fill="#08321e" fill-opacity=".6"/><path d="${d}" fill="url(#tg)"/>`
    // dây kim tuyến + đèn
    const y1 = t0 + (b - t0) * .62, y2 = t0 + (b - t0) * .46, qy = Math.max(y1, y2) + 24
    const x1 = cx - w * (y1 - t0) / (b - t0) * .9, x2 = cx + w * (y2 - t0) / (b - t0) * .9
    const g = `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${cx} ${qy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`
    tree += `<path d="${g}" fill="none" stroke="#c9a24f" stroke-width="1"/><path d="${g}" fill="none" stroke="#f6d27a" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="0 9"/>`
    let lt = ''
    for (let i = 1; i < 6; i++) {
      const t = i / 6, u = 1 - t, x = u * u * x1 + 2 * u * t * cx + t * t * x2, y = u * u * y1 + 2 * u * t * qy + t * t * y2
      lt += `<circle class="lt k${(i + k) % 3}" cx="${x.toFixed(1)}" cy="${(y + 6).toFixed(1)}" r="4" fill="${LC[(i + k) % 4]}"/>`
    }
    tree += ORN[k].map(orn).join('') + `<g filter="url(#gl)">${lt}</g>`
  })
  const rays = Array.from({length: 8}, (_, k) => {
    const a = k * Math.PI / 4, p = s => `${(cx + 64 * Math.cos(a + s)).toFixed(1)} ${(34 + 64 * Math.sin(a + s)).toFixed(1)}`
    return `M${cx} 34L${p(-.07)}L${p(.07)}Z`
  }).join('')
  // nền tuyết kéo dài ra hai bên cho phủ hết chiều ngang
  const ground = 'M-2000 432C-1700 418-1450 428-1200 424S-700 410-450 422-150 432 0 428C60 426 100 424 150 426C230 420 300 410 380 407C460 404 520 412 600 418S800 428 1000 420 1200 426 1400 424'
  const gifts = gbox(262, 374, 58, 46, '#b3142f', '#e9b84f') + gbox(326, 396, 34, 26, '#e9b84f', '#b3142f') + gbox(414, 382, 50, 40, '#1d6b45', '#d2203f') + gbox(472, 362, 30, 60, '#eef1ee', '#c8102e')
  $('#scene').insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 560 460" aria-hidden="true"><defs>
<linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="#3b9e64"/><stop offset=".5" stop-color="#22784a"/><stop offset="1" stop-color="#124a2d"/></linearGradient>
<radialGradient id="os" cx=".35" cy=".3" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
<linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4bd"/><stop offset="1" stop-color="#eaa936"/></linearGradient>
<radialGradient id="rg" cx="${cx}" cy="34" r="64" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe7a0" stop-opacity=".8"/><stop offset="1" stop-color="#ffe7a0" stop-opacity="0"/></radialGradient>
<linearGradient id="sc" x1="0" x2="1"><stop offset="0" stop-color="#e3304f"/><stop offset=".5" stop-color="#c8102e"/><stop offset="1" stop-color="#9a0f28"/></linearGradient>
<linearGradient id="bs" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>
<filter id="gl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs><path class="rays" d="${rays}" fill="url(#rg)"/><rect x="368" y="384" width="24" height="34" rx="3" fill="#5b3a22"/>${tree}<g filter="url(#gl)"><path class="star" d="${starPath(cx, 34, 26, 11)}" fill="url(#sg)" stroke="#fff6d5" stroke-width="1.5" stroke-linejoin="round"/></g><path d="${ground}V520H-2000Z" style="fill:var(--bg)"/><path d="${ground}" transform="translate(0 6)" fill="none" stroke="#7d9bb8" stroke-opacity=".25" stroke-width="8"/><path d="${ground}" fill="none" style="stroke:var(--crest)" stroke-width="3"/>${gifts}<g transform="translate(150 428) scale(.9)"><ellipse rx="54" ry="7" fill="#06142a" fill-opacity=".3"/><g class="santa">${santaBody()}</g></g></svg>`)
}

// tuần lộc kéo xe bay qua trời
function deer(x, y, k) {
  return `<g transform="translate(${x} ${y})"><g class="deer${k ? ' d' + k : ''}"><path d="M9 4l8 9M6 5l3 12M-9 4l-10 8M-12 2l-6 11M-15-1l-5-3" fill="none" stroke-width="1.8"/><ellipse rx="15" ry="6.5"/><path d="M8-4l9-12 6 3-8 12z"/><ellipse cx="23" cy="-16" rx="6.5" ry="3.8" transform="rotate(-18 23 -16)"/><path d="M19-19l-4-8m2 4l-5-1m6-3l1-7m-1 4l4-3" fill="none" stroke-width="1.5"/></g></g>`
}
function sleighSVG() {
  const tr = [[-6, 62, 3], [-22, 57, 2.4], [-40, 64, 2], [-60, 56, 1.5], [-80, 62, 1.1]].map(([x, y, r], i) => `<path class="trail" style="animation-delay:${-i * .2}s" d="M${x} ${y - r * 2}L${x + r * .6} ${y - r * .6}L${x + r * 2} ${y}L${x + r * .6} ${y + r * .6}L${x} ${y + r * 2}L${x - r * .6} ${y + r * .6}L${x - r * 2} ${y}L${x - r * .6} ${y - r * .6}Z" fill="#ffe7a6" stroke="none"/>`).join('')
  return `<svg class="sleigh" viewBox="0 0 300 90"><g fill="#0d1b31" stroke="#f6d58b" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round">${tr}<path d="M78 50Q112 60 140 47M164 46Q186 42 196 44M220 44Q240 40 250 40" fill="none" stroke-width=".9"/><circle cx="26" cy="31" r="9"/><path d="M34 38c0-6 4-10 10-10s10 4 10 10z"/><circle cx="44" cy="26" r="6.5"/><path d="M38 23l11-2 8-11z"/><path d="M14 62c0-14 4-22 12-24h40c8 0 14 6 14 14l-2 10z"/><path d="M6 70c12 6 58 6 76 0 6-2 10-8 8-14M28 62v8M68 62v8" fill="none" stroke-width="1.6"/>${deer(150, 46)}${deer(205, 44, 2)}${deer(258, 40, 3)}</g></svg>`
}

function renderSky() {
  let s = ''
  for (let i = 0; i < 70; i++) {
    const z = Math.random() < .15 ? 2.6 : 1 + Math.random() * 1.2
    s += `<i style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 75).toFixed(1)}%;--z:${z.toFixed(1)}px;--d:${(-Math.random() * 3).toFixed(2)}s;opacity:${(.35 + Math.random() * .65).toFixed(2)}"></i>`
  }
  $('#stars').innerHTML = s
  $('#sky').insertAdjacentHTML('beforeend', sleighSVG())
}

// dây đèn nhấp nháy dưới thanh menu
function renderLights() {
  const n = Math.ceil(innerWidth / 56), cols = ['#ff4b5f', '#ffd055', '#45e08f', '#fff0c2']
  let d = 'M0 2', b = ''
  for (let i = 0; i < n; i++) {
    const x = i * 56
    d += `Q${x + 28} 16 ${x + 56} 2`
    b += `<i style="left:${x + 28}px;--c:${cols[i % 4]};--k:${i % 4};--r:${i % 2 ? 9 : -9}deg"></i>`
  }
  $('#lights').innerHTML = `<svg width="${n * 56}" height="20"><path d="${d}"/></svg>${b}`
}

function xmasTick(now) {
  const y = now.getFullYear()
  let end = new Date(y, 11, 25)
  if (now >= new Date(y, 11, 26)) end = new Date(y + 1, 11, 25)
  const box = $('#xmas')
  if (now >= end) {
    if (!box.querySelector('.x-done')) box.innerHTML = '<span class="x-done">Giáng sinh vui vẻ!</span>'
    return
  }
  const s = Math.floor((end - now) / 1000)
  $('#xD').textContent = Math.floor(s / 86400)
  $('#xH').textContent = String(Math.floor(s / 3600) % 24).padStart(2, '0')
  $('#xM').textContent = String(Math.floor(s / 60) % 60).padStart(2, '0')
  $('#xS').textContent = String(s % 60).padStart(2, '0')
}

// ===== tuyết rơi =====
const cv = $('#snow'), ctx = cv.getContext('2d')
let flakes = [], sparks = [], snowOn = load('vx-snow', !calm), snowRun = false, isDark = false, wind = 0, mx = -999, my = -999, lastT = 0, lastY = scrollY
function newFlake(y) {
  const big = Math.random() < .1
  return {x: Math.random() * innerWidth, y: y === undefined ? -12 : y, r: big ? 3 + Math.random() * 2.5 : .8 + Math.random() * 2, vy: big ? .35 + Math.random() * .3 : .45 + Math.random() * .8, vx: 0, ph: Math.random() * 7, rot: Math.random() * 7, big}
}
function sizeSnow() {
  const k = Math.min(devicePixelRatio || 1, 2)
  cv.width = innerWidth * k
  cv.height = innerHeight * k
  ctx.setTransform(k, 0, 0, k, 0, 0)
  const n = Math.round(Math.min(150, innerWidth * innerHeight / 9500))
  while (flakes.length < n) flakes.push(newFlake(Math.random() * innerHeight))
  flakes.length = n
}
function snowFrame(t) {
  if (!snowOn) {
    snowRun = false
    return
  }
  requestAnimationFrame(snowFrame)
  const dt = Math.min(3, (t - (lastT || t)) / 16.7)
  lastT = t
  ctx.clearRect(0, 0, innerWidth, innerHeight)
  wind *= .97
  ctx.beginPath()
  for (const f of flakes) {
    f.ph += .02 * dt
    f.x += (Math.sin(f.ph) * .35 + wind + f.vx) * dt
    f.y += f.vy * dt
    f.vx *= .92
    // tuyết né con trỏ chuột
    const dx = f.x - mx, dy = f.y - my, d2 = dx * dx + dy * dy
    if (d2 < 5000) {
      const d = Math.sqrt(d2) || 1
      f.vx += dx / d * .5
      f.y += dy / d * .4
    }
    if (f.y > innerHeight + 12) Object.assign(f, newFlake())
    if (f.x > innerWidth + 12) f.x = -12
    else if (f.x < -12) f.x = innerWidth + 12
    if (!f.big) {
      ctx.moveTo(f.x + f.r, f.y)
      ctx.arc(f.x, f.y, f.r, 0, 6.3)
    }
  }
  ctx.fillStyle = 'rgba(255,255,255,.92)'
  ctx.fill()
  if (!isDark) {
    ctx.strokeStyle = 'rgba(110,145,180,.55)'
    ctx.lineWidth = .8
    ctx.stroke()
  }
  // bông tuyết lớn 6 cánh
  ctx.strokeStyle = isDark ? 'rgba(255,255,255,.85)' : 'rgba(125,160,195,.95)'
  ctx.lineWidth = 1.2
  ctx.lineCap = 'round'
  for (const f of flakes) {
    if (!f.big) continue
    f.rot += .004 * dt
    ctx.save()
    ctx.translate(f.x, f.y)
    ctx.rotate(f.rot)
    ctx.beginPath()
    for (let k = 0; k < 6; k++) {
      ctx.moveTo(0, 0)
      ctx.lineTo(0, -f.r * 2.4)
      ctx.moveTo(0, -f.r * 1.4)
      ctx.lineTo(-f.r * .7, -f.r * 2)
      ctx.moveTo(0, -f.r * 1.4)
      ctx.lineTo(f.r * .7, -f.r * 2)
      ctx.rotate(Math.PI / 3)
    }
    ctx.stroke()
    ctx.restore()
  }
  // kim tuyến bay theo chuột ở đầu trang
  ctx.fillStyle = '#ffd877'
  sparks = sparks.filter(p => (p.life -= .028 * dt) > 0)
  for (const p of sparks) {
    p.x += p.vx * dt
    p.y += p.vy * dt
    const r = p.r * p.life
    ctx.globalAlpha = p.life
    ctx.beginPath()
    ctx.moveTo(p.x, p.y - r * 2)
    ctx.quadraticCurveTo(p.x, p.y, p.x + r * 2, p.y)
    ctx.quadraticCurveTo(p.x, p.y, p.x, p.y + r * 2)
    ctx.quadraticCurveTo(p.x, p.y, p.x - r * 2, p.y)
    ctx.quadraticCurveTo(p.x, p.y, p.x, p.y - r * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
}
function setSnow(on) {
  snowOn = on
  try { localStorage.setItem('vx-snow', JSON.stringify(on)) } catch (e) {}
  const b = $('#snowBtn')
  b.classList.toggle('off', !on)
  b.setAttribute('aria-pressed', on)
  b.setAttribute('aria-label', on ? 'Tắt tuyết rơi' : 'Bật tuyết rơi')
  cv.hidden = !on
  if (on && !snowRun) {
    snowRun = true
    lastT = 0
    requestAnimationFrame(snowFrame)
  }
}

// ===== hộp quà mỗi khi chuyển trang =====
let gBusy = false, gFn = null, gT
const FLAP = ['rotateX(96deg)', 'rotateY(96deg)', 'rotateX(-96deg)', 'rotateY(-96deg)']
function giftGo(top, label, fn) {
  if (calm || gBusy || !document.body.animate) return fn()
  gBusy = true
  gFn = fn
  clearTimeout(gT)
  gT = setTimeout(gEnd, 4000)
  $$('dialog[open]').forEach(d => d.close())
  closeSugg()
  $('#gtTop').textContent = top
  $('#gtLabel').textContent = label
  const g = $('#gt'), bow = $('#gt .gt-bow'), fl = [...$$('#gt .gt-f')]
  g.classList.add('on')
  const shut = fl.map((f, i) => f.animate([{transform: FLAP[i]}, {transform: 'none'}], {duration: 320, delay: i * 45, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'backwards'}))
  bow.animate([{transform: 'translateY(-60vh) rotate(-30deg) scale(.6)', opacity: 0}, {transform: 'translateY(10px) rotate(5deg) scale(1.05)', opacity: 1, offset: .7}, {transform: 'none', opacity: 1}], {duration: 420, delay: 200, easing: 'ease-out', fill: 'both'})
  Promise.all(shut.map(a => a.finished)).then(() => {
    runFn()
    setTimeout(openGift, 330)
  }, gEnd)
}
function runFn() {
  const f = gFn
  gFn = null
  if (f) try { f() } catch (e) { console.error(e) }
}
// dọn hộp quà; cũng chạy khi máy bận quá lâu để trang không bị kẹt
function gEnd() {
  clearTimeout(gT)
  runFn()
  $('#gt').classList.remove('on')
  document.documentElement.classList.remove('intro')
  $$('#gt .gt-bow, #gt .gt-f').forEach(el => el.getAnimations().forEach(a => a.cancel()))
  gBusy = false
}
function openGift() {
  const bow = $('#gt .gt-bow'), fl = [...$$('#gt .gt-f')]
  burst(innerWidth / 2, innerHeight / 2, 30)
  bow.animate([{transform: 'none', opacity: 1}, {transform: 'scale(1.25) rotate(-6deg)', opacity: 1, offset: .35}, {transform: 'scale(.2) rotate(35deg)', opacity: 0}], {duration: 380, easing: 'ease-in', fill: 'forwards'})
  const open = fl.map((f, i) => f.animate([{transform: 'none'}, {transform: FLAP[i]}], {duration: 460, delay: 140 + i * 45, easing: 'cubic-bezier(.55,0,.75,.3)', fill: 'forwards'}))
  Promise.all(open.map(a => a.finished)).then(gEnd, gEnd)
}
// lúc mới vào trang: cả trang là một hộp quà rồi mở ra
function intro() {
  const h = document.documentElement
  if (!h.classList.contains('intro')) return
  if (calm || !document.body.animate) return h.classList.remove('intro')
  gBusy = true
  gT = setTimeout(gEnd, 4000)
  setTimeout(openGift, 700)
}
function burst(x, y, n, host) {
  if (calm) return
  const box = document.createElement('div'), cols = ['#e9b84f', '#fff', '#e0364f', '#3fae73', '#ffd76a']
  box.className = 'burst'
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i'), a = Math.random() * Math.PI * 2, d = 50 + Math.random() * (n > 20 ? 260 : 80)
    s.style.cssText = `left:${x}px;top:${y}px;background:${cols[i % 5]}`
    if (i % 3 === 0) s.className = 'st'
    box.appendChild(s)
    s.animate([{transform: 'translate(-50%,-50%) scale(1)', opacity: 1}, {transform: `translate(calc(-50% + ${(Math.cos(a) * d).toFixed(1)}px),calc(-50% + ${(Math.sin(a) * d).toFixed(1)}px)) scale(.3) rotate(${Math.round(Math.random() * 360)}deg)`, opacity: 0}], {duration: 650 + Math.random() * 450, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards'})
  }
  ;(host || document.body).appendChild(box)
  setTimeout(() => box.remove(), 1300)
}
function toShop() {
  const s = $('#shop')
  if (gBusy || calm) jump(s.getBoundingClientRect().top + scrollY - 84)
  else s.scrollIntoView({behavior: 'smooth'})
}

// ===== ông già Noel ló ra tặng mã =====
let peekDone = false
try { peekDone = !!sessionStorage.getItem('vx-peek') } catch (e) {}
function peekSVG() {
  return `<svg class="pk-santa" viewBox="-92 -180 184 192" aria-hidden="true"><g stroke="#3b1f1c" stroke-width="3.4" stroke-linejoin="round"><path d="M-60 14C-60-20-40-36 0-36S60-20 60 14Z" fill="#e1303f"/><path d="M-7-36H7V14H-7Z" fill="#fffdf8"/><g class="pk-hand"><path d="M38-26C52-40 58-58 58-74L71-72C72-50 64-32 52-18Z" fill="#e1303f"/><ellipse cx="65" cy="-75" rx="10" ry="6" fill="#fffdf8"/><ellipse cx="57" cy="-92" rx="4.5" ry="6.5" transform="rotate(-20 57 -92)" fill="#2f9d5c"/><ellipse cx="68" cy="-92" rx="11" ry="13" fill="#2f9d5c"/></g></g><g transform="translate(-4 -70)">${santaHead()}</g></svg>`
}
function showPeek() {
  peekDone = true
  try { sessionStorage.setItem('vx-peek', '1') } catch (e) {}
  const p = $('#peek')
  p.hidden = false
  requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add('on')))
  // tự ẩn sau 10 giây nếu không ai bấm vào
  setTimeout(() => {
    if (p.classList.contains('on') && !p.matches(':hover') && !p.contains(document.activeElement)) hidePeek()
  }, 10000)
}
function hidePeek() {
  const p = $('#peek')
  p.classList.remove('on')
  setTimeout(() => { p.hidden = true }, 600)
}

// ===== sự kiện =====
document.addEventListener('click', e => {
  if (!e.target.closest('#search')) closeSugg()
  if (!e.target.closest('#pf') && !$('#pfPanel').hidden) pfOpen(false)
  const b = e.target.closest('[data-act]')
  if (!b) return
  const a = b.dataset.act, id = +b.dataset.id
  if (b.getAttribute('href') === '#') e.preventDefault()
  // bấm từ ngoài khu sản phẩm thì coi như chuyển trang, mở hộp quà
  const far = !b.closest('#shop'), gg = (label, fn) => far ? giftGo('Voltix gửi bạn', label, fn) : fn()
  if (a === 'cat') gg(catOf(b.dataset.v).name, () => go(b, b.dataset.v, 'all', 'all'))
  else if (a === 'brand') gg(b.dataset.v, () => go(b, b.dataset.c || st.cat, b.dataset.v, 'all'))
  else if (a === 'line') gg(b.dataset.v, () => go(b, b.dataset.c || st.cat, b.dataset.b || st.brand, b.dataset.v))
  else if (a === 'need') giftGo('Voltix gửi bạn', needOf(b.dataset.v).name, () => setNeed(b.dataset.v))
  else if (a === 'crumb') {
    const lv = +b.dataset.lv
    if (lv === 0) clearAll()
    else go(b, st.cat, lv === 1 ? 'all' : st.brand, 'all')
  } else if (a === 'unset') {
    const k = b.dataset.k
    if (k === 'q') { st.q = ''; q.value = '' }
    if (k === 'need') { st.need = ''; resetScale() }
    if (k === 'brand') { st.brand = 'all'; st.line = 'all'; resetScale() }
    if (k === 'line') { st.line = 'all'; resetScale() }
    if (k === 'price') { st.min = 0; st.max = st.top; pMin.value = 0; pMax.value = st.top }
    if (k === 'sale') { st.sale = false; $('#onlySale').checked = false }
    renderShop(true)
  } else if (a === 'clear') clearAll()
  else if (a === 'pf') pfOpen($('#pfPanel').hidden)
  else if (a === 'pf-close') pfOpen(false)
  else if (a === 'pf-reset') { setPrice(0, st.top); renderQuick() }
  else if (a === 'pq') { setPrice(+b.dataset.a, +b.dataset.b); pfOpen(false) }
  else if (a === 'more') { st.shown += 12; renderResults() }
  else if (a === 'view') { st.view = b.dataset.v; renderShop() }
  else if (a === 'add') {
    const holder = b.closest('.card, .ci, .up')
    addCart(id, null, 1, holder && holder.querySelector('.art > *, .mini > *'))
  } else if (a === 'fav') toggleFav(id)
  else if (a === 'cmp') toggleCmp(id)
  else if (a === 'detail') location.hash = 'sp-' + id
  else if (a === 'qv') { closeSugg(); closeMega(); top.classList.remove('ms'); openQV(id) }
  else if (a === 'color') {
    pick[id] = b.dataset.c
    $$(`.card[data-id="${id}"]`).forEach(cd => {
      const el = cd.querySelector('.art')
      el.innerHTML = art(byId(id), b.dataset.c)
      el.classList.remove('swap')
      void el.offsetWidth
      el.classList.add('swap')
      cd.querySelectorAll('.dot').forEach(d => d.classList.toggle('on', d.dataset.c === b.dataset.c))
    })
  } else if (a === 'qcolor') {
    qvC = b.dataset.c
    pick[qvId] = qvC
    const el = $('#qvArt')
    el.innerHTML = art(byId(qvId), qvC)
    el.classList.remove('swap')
    void el.offsetWidth
    el.classList.add('swap')
    $('#qvCol').textContent = COL[qvC][0]
    $$('#qv .dot').forEach(d => d.classList.toggle('on', d.dataset.c === qvC))
  } else if (a === 'qver') {
    qvV = +b.dataset.v
    const p = byId(qvId), v = versions(p)[qvV]
    $('#qvPr').innerHTML = qvPrice(p)
    $('#qvName').textContent = vName(p, qvV)
    $('#qvVer').textContent = v.label
    $('#qvInst').textContent = inst(p.price + v.add)
    $$('#qv .ver').forEach(x => x.classList.toggle('on', +x.dataset.v === qvV))
    pulse($('#qvPr'))
  } else if (a === 'qvq') {
    qvQ = Math.max(1, Math.min(9, qvQ + +b.dataset.d))
    $('#qvQ').textContent = qvQ
  } else if (a === 'qv-add') addCart(qvId, qvC, qvQ, $('#qvArt > *'), qvV)
  else if (a === 'qv-buy') { addCart(qvId, qvC, qvQ, null, qvV); $('#qv').close(); openDrawer('cart') }
  else if (a === 'dcolor') setDColor(b.dataset.c)
  else if (a === 'dver') setDVer(+b.dataset.v)
  else if (a === 'dq') {
    dQ = Math.max(1, Math.min(9, dQ + +b.dataset.d))
    $('#dtQ').textContent = dQ
  } else if (a === 'd-add') addCart(dId, dC, dQ, $('#dtArt > *'), dV)
  else if (a === 'd-buy') { addCart(dId, dC, dQ, null, dV); openDrawer('cart') }
  else if (a === 'home') {
    if (document.body.classList.contains('on-detail')) giftGo('Quay về', 'Trang chủ', () => { leaveDetail(''); jump(0) })
    else jump(0)
  } else if (a === 'back') giftGo('Quay về', 'Cửa hàng', () => { leaveDetail(''); jump(homeY) })
  else if (a === 'theme') {
    const r = b.getBoundingClientRect()
    setTheme(curTheme() === 'dark' ? 'light' : 'dark', r.left + r.width / 2, r.top + r.height / 2)
  } else if (a === 'wheel') openWheel()
  else if (a === 'snow') setSnow(!snowOn)
  else if (a === 'peek-x') hidePeek()
  else if (a === 'peek-get') {
    voucher = 'NOEL26'
    vmsg = ''
    save()
    const r = b.getBoundingClientRect()
    burst(r.left + r.width / 2, r.top + r.height / 2, 24)
    toast('Đã áp mã NOEL26 vào giỏ hàng', 'gift')
    $('#peek p').innerHTML = '<b>Giáng sinh vui vẻ!</b> Mã NOEL26 đã nằm sẵn trong giỏ hàng.'
    b.remove()
    setTimeout(hidePeek, 2400)
  }
  else if (a === 'spin') spin()
  else if (a === 'spin-reset') {
    try { localStorage.removeItem('vx-spin') } catch (er) {}
    updateGift()
    openWheel()
  } else if (a === 'go-cart') { $$('dialog[open]').forEach(d => d.close()); openDrawer('cart') }
  else if (a === 'recent-clear') { recent = []; save(); renderRecent() }
  else if (a === 'open-cart') openDrawer('cart')
  else if (a === 'open-fav') openDrawer('fav')
  else if (a === 'dtab') { dtab = b.dataset.v; renderDrawer() }
  else if (a === 'close') { closeDrawer(); closeMenu(); pfOpen(false) }
  else if (a === 'menu') openMenu()
  else if (a === 'msearch') {
    top.classList.toggle('ms')
    if (top.classList.contains('ms')) q.focus()
  } else if (a === 'qty') {
    const it = cart[+b.dataset.k]
    it.q += +b.dataset.d
    if (it.q < 1) cart.splice(+b.dataset.k, 1)
    if (it.q > 9) it.q = 9
    save(); badges(); renderDrawer()
  } else if (a === 'rm') {
    cart.splice(+b.dataset.k, 1)
    save(); badges(); renderDrawer()
  } else if (a === 'voucher') {
    const v = $('#vcode').value.trim().toUpperCase()
    if (VOUCHERS[v]) { voucher = v; vmsg = ''; toast('Đã áp dụng mã ' + v) }
    else { voucher = ''; vmsg = v ? 'Mã không hợp lệ. Mã dùng thử: VOLTIX10, FREESHIP hoặc NOEL26.' : '' }
    save()
    renderDrawer()
  } else if (a === 'fav-all') {
    fav.forEach(x => {
      const p = byId(x), c = pick[x] || p.colors[0], it = cart.find(y => y.id === x && y.c === c && !y.v)
      if (it) it.q = Math.min(9, it.q + 1)
      else cart.push({id: x, c, v: 0, q: 1})
    })
    save(); badges(); bump($('#cartBtn'))
    toast(`Đã thêm ${fav.length} sản phẩm vào giỏ`)
    dtab = 'cart'; renderDrawer()
  } else if (a === 'checkout') openCheckout()
  else if (a === 'go-shop') {
    closeDrawer()
    const f = () => { leaveDetail('shop'); toShop() }
    document.body.classList.contains('on-detail') ? giftGo('Voltix gửi bạn', 'Tất cả sản phẩm', f) : f()
  }
  else if (a === 'cmp-open') openCmp()
  else if (a === 'cmp-clear') { cmp = []; syncCmp() }
  else if (a === 'dlg-close') b.closest('dialog').close()
  else if (a === 'search-all') {
    const v = q.value.trim()
    giftGo('Kết quả tìm kiếm', '“' + v + '”', () => doSearch(v))
  }
  else if (a === 'fprev' || a === 'fnext') {
    const l = $('#flist')
    l.scrollBy({left: (a === 'fnext' ? 1 : -1) * l.clientWidth * .8, behavior: calm ? 'auto' : 'smooth'})
  } else if (a === 'totop') scrollTo({top: 0, behavior: calm ? 'auto' : 'smooth'})
  else if (a === 'copy') {
    const done = () => toast('Đã sao chép mã VOLTIX10')
    const fail = () => toast('Không sao chép được, hãy ghi lại mã VOLTIX10', 'x')
    try { navigator.clipboard.writeText('VOLTIX10').then(done, fail) } catch (er) { fail() }
  }
})

document.addEventListener('submit', e => {
  e.preventDefault()
  if (e.target.id === 'coForm') submitOrder(e.target)
  if (e.target.id === 'nl') {
    const em = $('#nlEmail').value.trim(), msg = $('#nlMsg')
    $('#nl .ticket') && $('#nl .ticket').remove()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
      msg.textContent = 'Email chưa đúng định dạng, ví dụ: ten@gmail.com'
      return
    }
    voucher = 'VOLTIX10'
    vmsg = ''
    save()
    msg.textContent = 'Mã đã được áp sẵn vào giỏ hàng. Trang demo nên không có email nào được gửi đi.'
    msg.insertAdjacentHTML('beforebegin', `<div class="ticket"><div><small>Mã giảm giá của bạn</small><b>VOLTIX10</b></div><button class="btn" type="button" data-act="copy">Sao chép mã</button></div>`)
  }
})

$$('dialog').forEach(d => {
  d.addEventListener('close', () => {
    document.body.appendChild($('#toasts'))
    unlock()
    if (document.body.classList.contains('dr')) renderDrawer()
  })
  d.addEventListener('click', e => { if (e.target === d) d.close() })
})

q.addEventListener('input', () => showSugg(q.value.trim()))
q.addEventListener('focus', () => q.value.trim() && showSugg(q.value.trim()))
q.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault()
    const v = q.value.trim()
    if (v) giftGo('Kết quả tìm kiếm', '“' + v + '”', () => doSearch(v))
  }
  if (e.key === 'ArrowDown') {
    const f = sugg.querySelector('button')
    if (f) { e.preventDefault(); f.focus() }
  }
})
sugg.addEventListener('keydown', e => {
  const items = [...sugg.querySelectorAll('button')], i = items.indexOf(document.activeElement)
  if (e.key === 'ArrowDown' && i < items.length - 1) { e.preventDefault(); items[i + 1].focus() }
  if (e.key === 'ArrowUp') { e.preventDefault(); (i > 0 ? items[i - 1] : q).focus() }
})

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (!$('#pfPanel').hidden) {
      pfOpen(false)
      $('#pfBtn').focus()
    }
    closeSugg()
    closeMega()
    top.classList.remove('ms')
    closeDrawer()
    closeMenu()
  }
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !$('dialog[open]')) {
    e.preventDefault()
    if (innerWidth <= 760) top.classList.add('ms')
    q.focus()
  }
})

$('#nav').addEventListener('pointerover', e => {
  const b = e.target.closest('button')
  if (!b || e.pointerType !== 'mouse') return
  clearTimeout(megaT)
  megaT = setTimeout(() => openMega(b.dataset.v), 90)
})
$('#nav').addEventListener('focusin', e => {
  const b = e.target.closest('button')
  if (b) openMega(b.dataset.v)
})
let closeT
top.addEventListener('pointerleave', () => {
  clearTimeout(megaT)
  closeT = setTimeout(closeMega, 160)
})
top.addEventListener('pointerenter', () => clearTimeout(closeT))
top.addEventListener('focusout', e => {
  if (!top.contains(e.relatedTarget)) closeMega()
})

$('#flist').addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault()
    e.currentTarget.scrollBy({left: (e.key === 'ArrowRight' ? 1 : -1) * 250, behavior: calm ? 'auto' : 'smooth'})
  }
})

let rt
function onRange(e) {
  let a = +pMin.value, b = +pMax.value
  if (a > b) {
    if (e.target === pMin) a = b
    else b = a
    pMin.value = a
    pMax.value = b
  }
  st.min = a
  st.max = b
  pMin.style.zIndex = a > st.top * .9 ? 3 : 1
  renderMarks()
  renderActive()
  clearTimeout(rt)
  rt = setTimeout(renderResults, 140)
}
pMin.addEventListener('input', onRange)
pMax.addEventListener('input', onRange)

$('#onlySale').addEventListener('change', e => { st.sale = e.target.checked; renderShop() })
$('#grp').addEventListener('change', e => { st.group = e.target.checked; st.shown = 12; renderResults() })
$('#sort').addEventListener('change', e => { st.sort = e.target.value; renderResults() })

let ticking = false
addEventListener('scroll', () => {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight
    top.classList.toggle('scrolled', y > 8)
    top.style.setProperty('--sp', (h > 0 ? Math.min(1, y / h) : 0).toFixed(3))
    $('#totop').classList.toggle('on', y > 700)
    $('#totop circle').style.strokeDashoffset = 150.8 * (1 - (h > 0 ? Math.min(1, y / h) : 0))
    // tuyết trôi ngược lại khi cuộn, nhìn có chiều sâu
    if (snowOn && y !== lastY) {
      flakes.forEach(f => {
        f.y -= (y - lastY) * f.r * .06
        if (f.y < -12) f.y += innerHeight + 24
        else if (f.y > innerHeight + 12) f.y -= innerHeight + 24
      })
    }
    lastY = y
    if (!peekDone && y > 1500 && !document.body.classList.contains('on-detail')) showPeek()
    ticking = false
  })
}, {passive: true})

let rzT
addEventListener('resize', () => {
  if (innerWidth > 760) top.classList.remove('ms')
  clearTimeout(rzT)
  rzT = setTimeout(() => {
    placePf()
    sizeSnow()
    renderLights()
  }, 150)
})

// gió và né chuột cho tuyết
document.addEventListener('pointermove', e => {
  mx = e.clientX
  my = e.clientY
  wind = Math.max(-1.5, Math.min(1.5, wind + (e.movementX || 0) * .004))
}, {passive: true})
document.addEventListener('pointerleave', () => { mx = my = -999 })
$('.hero').addEventListener('click', e => {
  if (!e.target.closest('a, button')) burst(e.clientX, e.clientY, 14)
})

// nghiêng thẻ + ánh sáng theo chuột (chỉ trên máy tính)
if (canHover && !calm) {
  let last = null
  document.addEventListener('pointermove', e => {
    const pic = e.target.closest && e.target.closest('.pic, .dt-stage')
    if (last && last !== pic) {
      last.style.removeProperty('--rx')
      last.style.removeProperty('--ry')
      last = null
    }
    if (!pic) return
    const r = pic.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    pic.style.setProperty('--mx', (x * 100).toFixed(1) + '%')
    pic.style.setProperty('--my', (y * 100).toFixed(1) + '%')
    pic.style.setProperty('--ry', ((x - .5) * 16).toFixed(2) + 'deg')
    pic.style.setProperty('--rx', ((.5 - y) * 12).toFixed(2) + 'deg')
    last = pic
  }, {passive: true})
  $('#bench').addEventListener('pointermove', e => {
    $('#bench').style.setProperty('--px', ((e.clientX / innerWidth - .5) * 2).toFixed(3))
  })
  const hero = $('.hero')
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect()
    hero.style.setProperty('--hx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%')
    hero.style.setProperty('--hy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%')
    if (snowOn && sparks.length < 70) sparks.push({x: e.clientX, y: e.clientY, vx: Math.random() - .5, vy: .3 + Math.random() * .6, r: 1.5 + Math.random() * 2.2, life: 1})
  })
}

// kéo để xoay máy ở trang chi tiết (điện thoại)
let drag = null
document.addEventListener('pointerdown', e => {
  const s = e.target.closest && e.target.closest('.dt-stage')
  if (s && e.pointerType !== 'mouse') drag = {s, x: e.clientX}
})
document.addEventListener('pointermove', e => {
  if (!drag) return
  const dx = e.clientX - drag.x
  drag.s.classList.add('drag')
  drag.s.style.setProperty('--ry', Math.max(-35, Math.min(35, dx * .3)).toFixed(1) + 'deg')
})
const endDrag = () => {
  if (!drag) return
  drag.s.classList.remove('drag')
  drag.s.style.removeProperty('--ry')
  drag = null
}
document.addEventListener('pointerup', endDrag)
document.addEventListener('pointercancel', endDrag)

// ảnh thật bị lỗi (sai tên, chưa có file) thì đổi lại hình vẽ
document.addEventListener('error', e => {
  const im = e.target
  if (im.tagName !== 'IMG' || !im.dataset.id) return
  badImg.add(im.getAttribute('src'))
  const p = byId(+im.dataset.id)
  im.outerHTML = drawArt(p.art || catOf(p.cat).art, COL[im.dataset.c][1], p.opt)
}, true)

// ===== chạy lần đầu =====
renderSky()
renderScene()
renderLights()
$('#peek').insertAdjacentHTML('beforeend', peekSVG())
sizeSnow()
renderBench()
renderFlash()
renderMarquee()
renderNeeds()
renderMenu()
renderFooter()
resetScale()
renderShop()
renderRecent()
badges()
renderCmpBar()
syncTheme()
updateGift()
tick()
setInterval(tick, 1000)
const themeWatch = new MutationObserver(syncTheme)
themeWatch.observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']})
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', syncTheme)
setSnow(snowOn)
addEventListener('hashchange', onHash)
route()
intro()
}
