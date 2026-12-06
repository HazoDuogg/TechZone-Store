USE techzone;

INSERT INTO nha_san_xuat (ten) VALUES
  ('AMD'), ('ASUS'), ('Corsair'), ('Cooler Master'), ('Dell'), ('G.Skill'), ('Gigabyte'), ('Intel'), ('Kingston'), ('LG'), ('Logitech'), ('MSI'), ('NZXT'), ('Razer'), ('Samsung'), ('Sapphire'), ('Seasonic'), ('Western Digital'), ('Xigmatek');

INSERT INTO san_pham (id_danh_muc, ten, thuong_hieu, gia, gia_niem_yet, thong_so, so_thang_bao_hanh, trang_thai) VALUES
  ((SELECT id FROM danh_muc WHERE ten = 'CPU'), 'AMD Ryzen 5 5600', 'AMD', 2890000, 3290000, '{"Socket":"AM4","Nhân / luồng":"6 / 12","Xung nhịp":"3.5 - 4.4 GHz","Đồ họa tích hợp":"Không"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'CPU'), 'AMD Ryzen 5 5600G', 'AMD', 3190000, NULL, '{"Socket":"AM4","Nhân / luồng":"6 / 12","Xung nhịp":"3.9 - 4.4 GHz","Đồ họa tích hợp":"Có"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'CPU'), 'AMD Ryzen 5 7600', 'AMD', 5190000, 5690000, '{"Socket":"AM5","Nhân / luồng":"6 / 12","Xung nhịp":"3.8 - 5.1 GHz","Đồ họa tích hợp":"Có"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'CPU'), 'AMD Ryzen 7 7800X3D', 'AMD', 11490000, NULL, '{"Socket":"AM5","Nhân / luồng":"8 / 16","Xung nhịp":"4.2 - 5.0 GHz","Đồ họa tích hợp":"Có"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'CPU'), 'Intel Core i3-12100', 'Intel', 2490000, NULL, '{"Socket":"LGA1700","Nhân / luồng":"4 / 8","Xung nhịp":"3.3 - 4.3 GHz","Đồ họa tích hợp":"Có"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'CPU'), 'Intel Core i5-13400F', 'Intel', 4350000, 4690000, '{"Socket":"LGA1700","Nhân / luồng":"10 / 16","Xung nhịp":"2.5 - 4.6 GHz","Đồ họa tích hợp":"Không"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'CPU'), 'Intel Core i7-14700K', 'Intel', 10290000, NULL, '{"Socket":"LGA1700","Nhân / luồng":"20 / 28","Xung nhịp":"3.4 - 5.6 GHz","Đồ họa tích hợp":"Có"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Mainboard'), 'MSI B550M PRO-VDH WIFI', 'MSI', 2190000, NULL, '{"Socket":"AM4","Chipset":"B550","Loại RAM":"DDR4","Kích thước":"Micro-ATX"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Mainboard'), 'Gigabyte B650M K', 'Gigabyte', 3090000, 3390000, '{"Socket":"AM5","Chipset":"B650","Loại RAM":"DDR5","Kích thước":"Micro-ATX"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Mainboard'), 'ASUS ROG STRIX B650-A GAMING WIFI', 'ASUS', 6490000, NULL, '{"Socket":"AM5","Chipset":"B650","Loại RAM":"DDR5","Kích thước":"ATX"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Mainboard'), 'ASUS PRIME H610M-K D4', 'ASUS', 1890000, NULL, '{"Socket":"LGA1700","Chipset":"H610","Loại RAM":"DDR4","Kích thước":"Micro-ATX"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Mainboard'), 'ASUS PRIME B760M-A D4', 'ASUS', 3590000, NULL, '{"Socket":"LGA1700","Chipset":"B760","Loại RAM":"DDR4","Kích thước":"Micro-ATX"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Mainboard'), 'MSI MAG Z790 TOMAHAWK WIFI', 'MSI', 7890000, 8290000, '{"Socket":"LGA1700","Chipset":"Z790","Loại RAM":"DDR5","Kích thước":"ATX"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'RAM'), 'Kingston Fury Beast 16GB (2x8GB) DDR4 3200', 'Kingston', 1090000, NULL, '{"Loại RAM":"DDR4","Dung lượng":"16GB","Bus":"3200 MHz","CAS Latency":"CL16"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'RAM'), 'Corsair Vengeance LPX 32GB (2x16GB) DDR4 3200', 'Corsair', 1890000, 2090000, '{"Loại RAM":"DDR4","Dung lượng":"32GB","Bus":"3200 MHz","CAS Latency":"CL16"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'RAM'), 'Kingston Fury Beast 16GB DDR5 5600', 'Kingston', 1590000, NULL, '{"Loại RAM":"DDR5","Dung lượng":"16GB","Bus":"5600 MHz","CAS Latency":"CL36"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'RAM'), 'Corsair Vengeance 32GB (2x16GB) DDR5 5600', 'Corsair', 2790000, 2990000, '{"Loại RAM":"DDR5","Dung lượng":"32GB","Bus":"5600 MHz","CAS Latency":"CL36"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'RAM'), 'G.Skill Trident Z5 RGB 32GB (2x16GB) DDR5 6000', 'G.Skill', 3490000, NULL, '{"Loại RAM":"DDR5","Dung lượng":"32GB","Bus":"6000 MHz","CAS Latency":"CL30"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'VGA'), 'ASUS Dual GeForce RTX 3050 6GB', 'ASUS', 4290000, NULL, '{"Chip":"RTX 3050","VRAM":"6GB GDDR6","Công suất":"70W","Nguồn đề nghị":"450W"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'VGA'), 'Sapphire Pulse Radeon RX 7600 8GB', 'Sapphire', 6490000, 6890000, '{"Chip":"RX 7600","VRAM":"8GB GDDR6","Công suất":"165W","Nguồn đề nghị":"550W"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'VGA'), 'MSI GeForce RTX 4060 VENTUS 2X 8GB', 'MSI', 8190000, 8690000, '{"Chip":"RTX 4060","VRAM":"8GB GDDR6","Công suất":"115W","Nguồn đề nghị":"550W"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'VGA'), 'Gigabyte GeForce RTX 4070 SUPER WINDFORCE 12GB', 'Gigabyte', 16490000, NULL, '{"Chip":"RTX 4070 SUPER","VRAM":"12GB GDDR6X","Công suất":"220W","Nguồn đề nghị":"650W"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'SSD'), 'WD Blue SN580 500GB NVMe', 'Western Digital', 1190000, NULL, '{"Dung lượng":"500GB","Chuẩn":"PCIe 4.0 x4","Đọc / ghi":"4000 / 3600 MB/s"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'SSD'), 'Kingston NV3 1TB NVMe', 'Kingston', 1890000, 2090000, '{"Dung lượng":"1TB","Chuẩn":"PCIe 4.0 x4","Đọc / ghi":"6000 / 4000 MB/s"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'SSD'), 'Samsung 980 PRO 1TB NVMe', 'Samsung', 2690000, NULL, '{"Dung lượng":"1TB","Chuẩn":"PCIe 4.0 x4","Đọc / ghi":"7000 / 5000 MB/s"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Nguồn'), 'Cooler Master MWE 550W 80 Plus Bronze', 'Cooler Master', 1090000, NULL, '{"Công suất":"550W","Chứng nhận":"80 Plus Bronze"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Nguồn'), 'Corsair RM750e 750W 80 Plus Gold', 'Corsair', 2590000, 2790000, '{"Công suất":"750W","Chứng nhận":"80 Plus Gold"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Nguồn'), 'Seasonic Focus GX-850 850W 80 Plus Gold', 'Seasonic', 3290000, NULL, '{"Công suất":"850W","Chứng nhận":"80 Plus Gold"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Case'), 'Xigmatek Gaming X 3 quạt', 'Xigmatek', 790000, NULL, '{"Hỗ trợ":"ATX / Micro-ATX","Quạt kèm theo":"3 quạt"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Case'), 'NZXT H5 Flow', 'NZXT', 1990000, 2190000, '{"Hỗ trợ":"ATX / Micro-ATX","Quạt kèm theo":"2 quạt"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Màn hình'), 'LG 24GN600 24" IPS 144Hz', 'LG', 3190000, 3590000, '{"Kích thước":"24\\"","Tấm nền":"IPS","Tần số quét":"144Hz","Độ phân giải":"1920x1080"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Màn hình'), 'Dell S2722DGM 27" VA 165Hz 2K', 'Dell', 5990000, NULL, '{"Kích thước":"27\\"","Tấm nền":"VA cong","Tần số quét":"165Hz","Độ phân giải":"2560x1440"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Chuột'), 'Logitech G102 Lightsync', 'Logitech', 390000, 450000, '{"Kết nối":"Có dây","DPI":"8000","Số nút":"6"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Chuột'), 'Razer DeathAdder V3', 'Razer', 1790000, NULL, '{"Kết nối":"Có dây","DPI":"30000","Số nút":"6"}', 36, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Tai nghe'), 'Tai nghe nhét tai EarBuds S3', NULL, 190000, 250000, '{"Kiểu đeo":"Nhét tai","Kết nối":"Có dây","Micro":"Có","Màu sắc":"Đen"}', 12, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Tai nghe'), 'ASUS ROG Cetra', 'ASUS', 1290000, 1490000, '{"Kiểu đeo":"Nhét tai","Kết nối":"Có dây","Màu sắc":"Đen"}', 24, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Tai nghe'), 'ASUS ROG Open Wireless', 'ASUS', 2990000, NULL, '{"Kiểu đeo":"Móc tai","Kết nối":"Không dây","Màu sắc":"Đen"}', 24, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Tai nghe'), 'ASUS ROG Pelta WL', 'ASUS', 3490000, 3990000, '{"Kiểu đeo":"Chụp tai","Kết nối":"Không dây","Micro":"Có","Màu sắc":"Đen"}', 24, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Tai nghe'), 'Logitech G PRO X3', 'Logitech', 4990000, 5490000, '{"Kiểu đeo":"Chụp tai","Micro":"Có","Màu sắc":"Hồng"}', 24, 'dang_ban'),
  ((SELECT id FROM danh_muc WHERE ten = 'Tai nghe'), 'Razer Kraken V4 Pro', 'Razer', 6990000, 7990000, '{"Kiểu đeo":"Chụp tai","Kết nối":"Không dây","Micro":"Có","Đèn RGB":"Có","Màu sắc":"Đen"}', 24, 'dang_ban');

UPDATE san_pham sp JOIN nha_san_xuat n ON n.ten = sp.thuong_hieu SET sp.id_nha_san_xuat = n.id WHERE sp.id > 0;

SET @sp = (SELECT id FROM san_pham WHERE ten = 'AMD Ryzen 5 5600');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/cpu/cpu-5600-1', 1, 1),
  (@sp, 'san-pham/cpu/cpu-5600-2', 0, 2),
  (@sp, 'san-pham/cpu/cpu-5600-3', 0, 3),
  (@sp, 'san-pham/cpu/cpu-5600-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-CPU-0001', 'trong_kho'),
  (@sp, 'SN-CPU-0002', 'trong_kho'),
  (@sp, 'SN-CPU-0003', 'trong_kho'),
  (@sp, 'SN-CPU-0004', 'trong_kho'),
  (@sp, 'SN-CPU-0005', 'trong_kho'),
  (@sp, 'SN-CPU-0006', 'trong_kho'),
  (@sp, 'SN-CPU-0007', 'trong_kho'),
  (@sp, 'SN-CPU-0008', 'trong_kho'),
  (@sp, 'SN-CPU-0009', 'trong_kho'),
  (@sp, 'SN-CPU-0010', 'trong_kho'),
  (@sp, 'SN-CPU-0011', 'trong_kho'),
  (@sp, 'SN-CPU-0012', 'trong_kho'),
  (@sp, 'SN-CPU-0013', 'trong_kho'),
  (@sp, 'SN-CPU-0014', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'AMD Ryzen 5 5600G');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/cpu/cpu-5600g-1', 1, 1),
  (@sp, 'san-pham/cpu/cpu-5600g-2', 0, 2),
  (@sp, 'san-pham/cpu/cpu-5600g-3', 0, 3),
  (@sp, 'san-pham/cpu/cpu-5600g-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-CPU-0015', 'trong_kho'),
  (@sp, 'SN-CPU-0016', 'trong_kho'),
  (@sp, 'SN-CPU-0017', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'AMD Ryzen 5 7600');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/cpu/cpu-7600-1', 1, 1),
  (@sp, 'san-pham/cpu/cpu-7600-2', 0, 2),
  (@sp, 'san-pham/cpu/cpu-7600-3', 0, 3),
  (@sp, 'san-pham/cpu/cpu-7600-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-CPU-0018', 'trong_kho'),
  (@sp, 'SN-CPU-0019', 'trong_kho'),
  (@sp, 'SN-CPU-0020', 'trong_kho'),
  (@sp, 'SN-CPU-0021', 'trong_kho'),
  (@sp, 'SN-CPU-0022', 'trong_kho'),
  (@sp, 'SN-CPU-0023', 'trong_kho'),
  (@sp, 'SN-CPU-0024', 'trong_kho'),
  (@sp, 'SN-CPU-0025', 'trong_kho'),
  (@sp, 'SN-CPU-0026', 'trong_kho'),
  (@sp, 'SN-CPU-0027', 'trong_kho'),
  (@sp, 'SN-CPU-0028', 'trong_kho'),
  (@sp, 'SN-CPU-0029', 'trong_kho'),
  (@sp, 'SN-CPU-0030', 'trong_kho'),
  (@sp, 'SN-CPU-0031', 'trong_kho'),
  (@sp, 'SN-CPU-0032', 'trong_kho'),
  (@sp, 'SN-CPU-0033', 'trong_kho'),
  (@sp, 'SN-CPU-0034', 'trong_kho'),
  (@sp, 'SN-CPU-0035', 'trong_kho'),
  (@sp, 'SN-CPU-0036', 'trong_kho'),
  (@sp, 'SN-CPU-0037', 'trong_kho'),
  (@sp, 'SN-CPU-0038', 'trong_kho'),
  (@sp, 'SN-CPU-0039', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'AMD Ryzen 7 7800X3D');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/cpu/cpu-7800x3d-1', 1, 1),
  (@sp, 'san-pham/cpu/cpu-7800x3d-2', 0, 2),
  (@sp, 'san-pham/cpu/cpu-7800x3d-3', 0, 3),
  (@sp, 'san-pham/cpu/cpu-7800x3d-4', 0, 4);

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Intel Core i3-12100');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/cpu/cpu-12100-1', 1, 1),
  (@sp, 'san-pham/cpu/cpu-12100-2', 0, 2),
  (@sp, 'san-pham/cpu/cpu-12100-3', 0, 3),
  (@sp, 'san-pham/cpu/cpu-12100-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-CPU-0040', 'trong_kho'),
  (@sp, 'SN-CPU-0041', 'trong_kho'),
  (@sp, 'SN-CPU-0042', 'trong_kho'),
  (@sp, 'SN-CPU-0043', 'trong_kho'),
  (@sp, 'SN-CPU-0044', 'trong_kho'),
  (@sp, 'SN-CPU-0045', 'trong_kho'),
  (@sp, 'SN-CPU-0046', 'trong_kho'),
  (@sp, 'SN-CPU-0047', 'trong_kho'),
  (@sp, 'SN-CPU-0048', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Intel Core i5-13400F');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/cpu/cpu-13400f-1', 1, 1),
  (@sp, 'san-pham/cpu/cpu-13400f-2', 0, 2),
  (@sp, 'san-pham/cpu/cpu-13400f-3', 0, 3),
  (@sp, 'san-pham/cpu/cpu-13400f-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-CPU-0049', 'trong_kho'),
  (@sp, 'SN-CPU-0050', 'trong_kho'),
  (@sp, 'SN-CPU-0051', 'trong_kho'),
  (@sp, 'SN-CPU-0052', 'trong_kho'),
  (@sp, 'SN-CPU-0053', 'trong_kho'),
  (@sp, 'SN-CPU-0054', 'trong_kho'),
  (@sp, 'SN-CPU-0055', 'trong_kho'),
  (@sp, 'SN-CPU-0056', 'trong_kho'),
  (@sp, 'SN-CPU-0057', 'trong_kho'),
  (@sp, 'SN-CPU-0058', 'trong_kho'),
  (@sp, 'SN-CPU-0059', 'trong_kho'),
  (@sp, 'SN-CPU-0060', 'trong_kho'),
  (@sp, 'SN-CPU-0061', 'trong_kho'),
  (@sp, 'SN-CPU-0062', 'trong_kho'),
  (@sp, 'SN-CPU-0063', 'trong_kho'),
  (@sp, 'SN-CPU-0064', 'trong_kho'),
  (@sp, 'SN-CPU-0065', 'trong_kho'),
  (@sp, 'SN-CPU-0066', 'trong_kho'),
  (@sp, 'SN-CPU-0067', 'trong_kho'),
  (@sp, 'SN-CPU-0068', 'trong_kho'),
  (@sp, 'SN-CPU-0069', 'trong_kho'),
  (@sp, 'SN-CPU-0070', 'trong_kho'),
  (@sp, 'SN-CPU-0071', 'trong_kho'),
  (@sp, 'SN-CPU-0072', 'trong_kho'),
  (@sp, 'SN-CPU-0073', 'trong_kho'),
  (@sp, 'SN-CPU-0074', 'trong_kho'),
  (@sp, 'SN-CPU-0075', 'trong_kho'),
  (@sp, 'SN-CPU-0076', 'trong_kho'),
  (@sp, 'SN-CPU-0077', 'trong_kho'),
  (@sp, 'SN-CPU-0078', 'trong_kho'),
  (@sp, 'SN-CPU-0079', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Intel Core i7-14700K');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/cpu/cpu-14700k-1', 1, 1),
  (@sp, 'san-pham/cpu/cpu-14700k-2', 0, 2),
  (@sp, 'san-pham/cpu/cpu-14700k-3', 0, 3),
  (@sp, 'san-pham/cpu/cpu-14700k-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-CPU-0080', 'trong_kho'),
  (@sp, 'SN-CPU-0081', 'trong_kho'),
  (@sp, 'SN-CPU-0082', 'trong_kho'),
  (@sp, 'SN-CPU-0083', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'MSI B550M PRO-VDH WIFI');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/mainboard/mb-b550m-1', 1, 1),
  (@sp, 'san-pham/mainboard/mb-b550m-2', 0, 2),
  (@sp, 'san-pham/mainboard/mb-b550m-3', 0, 3),
  (@sp, 'san-pham/mainboard/mb-b550m-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-MAINBOARD-0001', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0002', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0003', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0004', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0005', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0006', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0007', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0008', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0009', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0010', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0011', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0012', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0013', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0014', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0015', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0016', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0017', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0018', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Gigabyte B650M K');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/mainboard/mb-b650m-1', 1, 1),
  (@sp, 'san-pham/mainboard/mb-b650m-2', 0, 2),
  (@sp, 'san-pham/mainboard/mb-b650m-3', 0, 3),
  (@sp, 'san-pham/mainboard/mb-b650m-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-MAINBOARD-0019', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0020', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'ASUS ROG STRIX B650-A GAMING WIFI');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/mainboard/mb-b650a-1', 1, 1),
  (@sp, 'san-pham/mainboard/mb-b650a-2', 0, 2),
  (@sp, 'san-pham/mainboard/mb-b650a-3', 0, 3),
  (@sp, 'san-pham/mainboard/mb-b650a-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-MAINBOARD-0021', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0022', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0023', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0024', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0025', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0026', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0027', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0028', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0029', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0030', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0031', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0032', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0033', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0034', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'ASUS PRIME H610M-K D4');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/mainboard/mb-h610-1', 1, 1),
  (@sp, 'san-pham/mainboard/mb-h610-2', 0, 2),
  (@sp, 'san-pham/mainboard/mb-h610-3', 0, 3),
  (@sp, 'san-pham/mainboard/mb-h610-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-MAINBOARD-0035', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0036', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0037', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'ASUS PRIME B760M-A D4');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/mainboard/mb-b760m-1', 1, 1),
  (@sp, 'san-pham/mainboard/mb-b760m-2', 0, 2),
  (@sp, 'san-pham/mainboard/mb-b760m-3', 0, 3),
  (@sp, 'san-pham/mainboard/mb-b760m-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-MAINBOARD-0038', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0039', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0040', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0041', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0042', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0043', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0044', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0045', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0046', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0047', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0048', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0049', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0050', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0051', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0052', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0053', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0054', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0055', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0056', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0057', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0058', 'trong_kho'),
  (@sp, 'SN-MAINBOARD-0059', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'MSI MAG Z790 TOMAHAWK WIFI');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/mainboard/mb-z790-1', 1, 1),
  (@sp, 'san-pham/mainboard/mb-z790-2', 0, 2),
  (@sp, 'san-pham/mainboard/mb-z790-3', 0, 3),
  (@sp, 'san-pham/mainboard/mb-z790-4', 0, 4);

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Kingston Fury Beast 16GB (2x8GB) DDR4 3200');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/ram/ram-d4-16-1', 1, 1),
  (@sp, 'san-pham/ram/ram-d4-16-2', 0, 2),
  (@sp, 'san-pham/ram/ram-d4-16-3', 0, 3),
  (@sp, 'san-pham/ram/ram-d4-16-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-RAM-0001', 'trong_kho'),
  (@sp, 'SN-RAM-0002', 'trong_kho'),
  (@sp, 'SN-RAM-0003', 'trong_kho'),
  (@sp, 'SN-RAM-0004', 'trong_kho'),
  (@sp, 'SN-RAM-0005', 'trong_kho'),
  (@sp, 'SN-RAM-0006', 'trong_kho'),
  (@sp, 'SN-RAM-0007', 'trong_kho'),
  (@sp, 'SN-RAM-0008', 'trong_kho'),
  (@sp, 'SN-RAM-0009', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Corsair Vengeance LPX 32GB (2x16GB) DDR4 3200');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/ram/ram-d4-32-1', 1, 1),
  (@sp, 'san-pham/ram/ram-d4-32-2', 0, 2),
  (@sp, 'san-pham/ram/ram-d4-32-3', 0, 3),
  (@sp, 'san-pham/ram/ram-d4-32-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-RAM-0010', 'trong_kho'),
  (@sp, 'SN-RAM-0011', 'trong_kho'),
  (@sp, 'SN-RAM-0012', 'trong_kho'),
  (@sp, 'SN-RAM-0013', 'trong_kho'),
  (@sp, 'SN-RAM-0014', 'trong_kho'),
  (@sp, 'SN-RAM-0015', 'trong_kho'),
  (@sp, 'SN-RAM-0016', 'trong_kho'),
  (@sp, 'SN-RAM-0017', 'trong_kho'),
  (@sp, 'SN-RAM-0018', 'trong_kho'),
  (@sp, 'SN-RAM-0019', 'trong_kho'),
  (@sp, 'SN-RAM-0020', 'trong_kho'),
  (@sp, 'SN-RAM-0021', 'trong_kho'),
  (@sp, 'SN-RAM-0022', 'trong_kho'),
  (@sp, 'SN-RAM-0023', 'trong_kho'),
  (@sp, 'SN-RAM-0024', 'trong_kho'),
  (@sp, 'SN-RAM-0025', 'trong_kho'),
  (@sp, 'SN-RAM-0026', 'trong_kho'),
  (@sp, 'SN-RAM-0027', 'trong_kho'),
  (@sp, 'SN-RAM-0028', 'trong_kho'),
  (@sp, 'SN-RAM-0029', 'trong_kho'),
  (@sp, 'SN-RAM-0030', 'trong_kho'),
  (@sp, 'SN-RAM-0031', 'trong_kho'),
  (@sp, 'SN-RAM-0032', 'trong_kho'),
  (@sp, 'SN-RAM-0033', 'trong_kho'),
  (@sp, 'SN-RAM-0034', 'trong_kho'),
  (@sp, 'SN-RAM-0035', 'trong_kho'),
  (@sp, 'SN-RAM-0036', 'trong_kho'),
  (@sp, 'SN-RAM-0037', 'trong_kho'),
  (@sp, 'SN-RAM-0038', 'trong_kho'),
  (@sp, 'SN-RAM-0039', 'trong_kho'),
  (@sp, 'SN-RAM-0040', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Kingston Fury Beast 16GB DDR5 5600');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/ram/ram-d5-16-1', 1, 1),
  (@sp, 'san-pham/ram/ram-d5-16-2', 0, 2),
  (@sp, 'san-pham/ram/ram-d5-16-3', 0, 3),
  (@sp, 'san-pham/ram/ram-d5-16-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-RAM-0041', 'trong_kho'),
  (@sp, 'SN-RAM-0042', 'trong_kho'),
  (@sp, 'SN-RAM-0043', 'trong_kho'),
  (@sp, 'SN-RAM-0044', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Corsair Vengeance 32GB (2x16GB) DDR5 5600');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/ram/ram-d5-32-1', 1, 1),
  (@sp, 'san-pham/ram/ram-d5-32-2', 0, 2),
  (@sp, 'san-pham/ram/ram-d5-32-3', 0, 3),
  (@sp, 'san-pham/ram/ram-d5-32-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-RAM-0045', 'trong_kho'),
  (@sp, 'SN-RAM-0046', 'trong_kho'),
  (@sp, 'SN-RAM-0047', 'trong_kho'),
  (@sp, 'SN-RAM-0048', 'trong_kho'),
  (@sp, 'SN-RAM-0049', 'trong_kho'),
  (@sp, 'SN-RAM-0050', 'trong_kho'),
  (@sp, 'SN-RAM-0051', 'trong_kho'),
  (@sp, 'SN-RAM-0052', 'trong_kho'),
  (@sp, 'SN-RAM-0053', 'trong_kho'),
  (@sp, 'SN-RAM-0054', 'trong_kho'),
  (@sp, 'SN-RAM-0055', 'trong_kho'),
  (@sp, 'SN-RAM-0056', 'trong_kho'),
  (@sp, 'SN-RAM-0057', 'trong_kho'),
  (@sp, 'SN-RAM-0058', 'trong_kho'),
  (@sp, 'SN-RAM-0059', 'trong_kho'),
  (@sp, 'SN-RAM-0060', 'trong_kho'),
  (@sp, 'SN-RAM-0061', 'trong_kho'),
  (@sp, 'SN-RAM-0062', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'G.Skill Trident Z5 RGB 32GB (2x16GB) DDR5 6000');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/ram/ram-d5-32z-1', 1, 1),
  (@sp, 'san-pham/ram/ram-d5-32z-2', 0, 2),
  (@sp, 'san-pham/ram/ram-d5-32z-3', 0, 3),
  (@sp, 'san-pham/ram/ram-d5-32z-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-RAM-0063', 'trong_kho'),
  (@sp, 'SN-RAM-0064', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'ASUS Dual GeForce RTX 3050 6GB');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/vga/vga-3050-1', 1, 1),
  (@sp, 'san-pham/vga/vga-3050-2', 0, 2),
  (@sp, 'san-pham/vga/vga-3050-3', 0, 3),
  (@sp, 'san-pham/vga/vga-3050-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-VGA-0001', 'trong_kho'),
  (@sp, 'SN-VGA-0002', 'trong_kho'),
  (@sp, 'SN-VGA-0003', 'trong_kho'),
  (@sp, 'SN-VGA-0004', 'trong_kho'),
  (@sp, 'SN-VGA-0005', 'trong_kho'),
  (@sp, 'SN-VGA-0006', 'trong_kho'),
  (@sp, 'SN-VGA-0007', 'trong_kho'),
  (@sp, 'SN-VGA-0008', 'trong_kho'),
  (@sp, 'SN-VGA-0009', 'trong_kho'),
  (@sp, 'SN-VGA-0010', 'trong_kho'),
  (@sp, 'SN-VGA-0011', 'trong_kho'),
  (@sp, 'SN-VGA-0012', 'trong_kho'),
  (@sp, 'SN-VGA-0013', 'trong_kho'),
  (@sp, 'SN-VGA-0014', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Sapphire Pulse Radeon RX 7600 8GB');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/vga/vga-7600-1', 1, 1),
  (@sp, 'san-pham/vga/vga-7600-2', 0, 2),
  (@sp, 'san-pham/vga/vga-7600-3', 0, 3),
  (@sp, 'san-pham/vga/vga-7600-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-VGA-0015', 'trong_kho'),
  (@sp, 'SN-VGA-0016', 'trong_kho'),
  (@sp, 'SN-VGA-0017', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'MSI GeForce RTX 4060 VENTUS 2X 8GB');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/vga/vga-4060-1', 1, 1),
  (@sp, 'san-pham/vga/vga-4060-2', 0, 2),
  (@sp, 'san-pham/vga/vga-4060-3', 0, 3),
  (@sp, 'san-pham/vga/vga-4060-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-VGA-0018', 'trong_kho'),
  (@sp, 'SN-VGA-0019', 'trong_kho'),
  (@sp, 'SN-VGA-0020', 'trong_kho'),
  (@sp, 'SN-VGA-0021', 'trong_kho'),
  (@sp, 'SN-VGA-0022', 'trong_kho'),
  (@sp, 'SN-VGA-0023', 'trong_kho'),
  (@sp, 'SN-VGA-0024', 'trong_kho'),
  (@sp, 'SN-VGA-0025', 'trong_kho'),
  (@sp, 'SN-VGA-0026', 'trong_kho'),
  (@sp, 'SN-VGA-0027', 'trong_kho'),
  (@sp, 'SN-VGA-0028', 'trong_kho'),
  (@sp, 'SN-VGA-0029', 'trong_kho'),
  (@sp, 'SN-VGA-0030', 'trong_kho'),
  (@sp, 'SN-VGA-0031', 'trong_kho'),
  (@sp, 'SN-VGA-0032', 'trong_kho'),
  (@sp, 'SN-VGA-0033', 'trong_kho'),
  (@sp, 'SN-VGA-0034', 'trong_kho'),
  (@sp, 'SN-VGA-0035', 'trong_kho'),
  (@sp, 'SN-VGA-0036', 'trong_kho'),
  (@sp, 'SN-VGA-0037', 'trong_kho'),
  (@sp, 'SN-VGA-0038', 'trong_kho'),
  (@sp, 'SN-VGA-0039', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Gigabyte GeForce RTX 4070 SUPER WINDFORCE 12GB');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/vga/vga-4070s-1', 1, 1),
  (@sp, 'san-pham/vga/vga-4070s-2', 0, 2),
  (@sp, 'san-pham/vga/vga-4070s-3', 0, 3),
  (@sp, 'san-pham/vga/vga-4070s-4', 0, 4);

SET @sp = (SELECT id FROM san_pham WHERE ten = 'WD Blue SN580 500GB NVMe');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/ssd/ssd-sn580-1', 1, 1),
  (@sp, 'san-pham/ssd/ssd-sn580-2', 0, 2),
  (@sp, 'san-pham/ssd/ssd-sn580-3', 0, 3),
  (@sp, 'san-pham/ssd/ssd-sn580-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-SSD-0001', 'trong_kho'),
  (@sp, 'SN-SSD-0002', 'trong_kho'),
  (@sp, 'SN-SSD-0003', 'trong_kho'),
  (@sp, 'SN-SSD-0004', 'trong_kho'),
  (@sp, 'SN-SSD-0005', 'trong_kho'),
  (@sp, 'SN-SSD-0006', 'trong_kho'),
  (@sp, 'SN-SSD-0007', 'trong_kho'),
  (@sp, 'SN-SSD-0008', 'trong_kho'),
  (@sp, 'SN-SSD-0009', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Kingston NV3 1TB NVMe');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/ssd/ssd-nv3-1', 1, 1),
  (@sp, 'san-pham/ssd/ssd-nv3-2', 0, 2),
  (@sp, 'san-pham/ssd/ssd-nv3-3', 0, 3),
  (@sp, 'san-pham/ssd/ssd-nv3-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-SSD-0010', 'trong_kho'),
  (@sp, 'SN-SSD-0011', 'trong_kho'),
  (@sp, 'SN-SSD-0012', 'trong_kho'),
  (@sp, 'SN-SSD-0013', 'trong_kho'),
  (@sp, 'SN-SSD-0014', 'trong_kho'),
  (@sp, 'SN-SSD-0015', 'trong_kho'),
  (@sp, 'SN-SSD-0016', 'trong_kho'),
  (@sp, 'SN-SSD-0017', 'trong_kho'),
  (@sp, 'SN-SSD-0018', 'trong_kho'),
  (@sp, 'SN-SSD-0019', 'trong_kho'),
  (@sp, 'SN-SSD-0020', 'trong_kho'),
  (@sp, 'SN-SSD-0021', 'trong_kho'),
  (@sp, 'SN-SSD-0022', 'trong_kho'),
  (@sp, 'SN-SSD-0023', 'trong_kho'),
  (@sp, 'SN-SSD-0024', 'trong_kho'),
  (@sp, 'SN-SSD-0025', 'trong_kho'),
  (@sp, 'SN-SSD-0026', 'trong_kho'),
  (@sp, 'SN-SSD-0027', 'trong_kho'),
  (@sp, 'SN-SSD-0028', 'trong_kho'),
  (@sp, 'SN-SSD-0029', 'trong_kho'),
  (@sp, 'SN-SSD-0030', 'trong_kho'),
  (@sp, 'SN-SSD-0031', 'trong_kho'),
  (@sp, 'SN-SSD-0032', 'trong_kho'),
  (@sp, 'SN-SSD-0033', 'trong_kho'),
  (@sp, 'SN-SSD-0034', 'trong_kho'),
  (@sp, 'SN-SSD-0035', 'trong_kho'),
  (@sp, 'SN-SSD-0036', 'trong_kho'),
  (@sp, 'SN-SSD-0037', 'trong_kho'),
  (@sp, 'SN-SSD-0038', 'trong_kho'),
  (@sp, 'SN-SSD-0039', 'trong_kho'),
  (@sp, 'SN-SSD-0040', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Samsung 980 PRO 1TB NVMe');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/ssd/ssd-980pro-1', 1, 1),
  (@sp, 'san-pham/ssd/ssd-980pro-2', 0, 2),
  (@sp, 'san-pham/ssd/ssd-980pro-3', 0, 3),
  (@sp, 'san-pham/ssd/ssd-980pro-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-SSD-0041', 'trong_kho'),
  (@sp, 'SN-SSD-0042', 'trong_kho'),
  (@sp, 'SN-SSD-0043', 'trong_kho'),
  (@sp, 'SN-SSD-0044', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Cooler Master MWE 550W 80 Plus Bronze');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/nguon/psu-mwe550-1', 1, 1),
  (@sp, 'san-pham/nguon/psu-mwe550-2', 0, 2),
  (@sp, 'san-pham/nguon/psu-mwe550-3', 0, 3),
  (@sp, 'san-pham/nguon/psu-mwe550-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-NGUON-0001', 'trong_kho'),
  (@sp, 'SN-NGUON-0002', 'trong_kho'),
  (@sp, 'SN-NGUON-0003', 'trong_kho'),
  (@sp, 'SN-NGUON-0004', 'trong_kho'),
  (@sp, 'SN-NGUON-0005', 'trong_kho'),
  (@sp, 'SN-NGUON-0006', 'trong_kho'),
  (@sp, 'SN-NGUON-0007', 'trong_kho'),
  (@sp, 'SN-NGUON-0008', 'trong_kho'),
  (@sp, 'SN-NGUON-0009', 'trong_kho'),
  (@sp, 'SN-NGUON-0010', 'trong_kho'),
  (@sp, 'SN-NGUON-0011', 'trong_kho'),
  (@sp, 'SN-NGUON-0012', 'trong_kho'),
  (@sp, 'SN-NGUON-0013', 'trong_kho'),
  (@sp, 'SN-NGUON-0014', 'trong_kho'),
  (@sp, 'SN-NGUON-0015', 'trong_kho'),
  (@sp, 'SN-NGUON-0016', 'trong_kho'),
  (@sp, 'SN-NGUON-0017', 'trong_kho'),
  (@sp, 'SN-NGUON-0018', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Corsair RM750e 750W 80 Plus Gold');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/nguon/psu-rm750-1', 1, 1),
  (@sp, 'san-pham/nguon/psu-rm750-2', 0, 2),
  (@sp, 'san-pham/nguon/psu-rm750-3', 0, 3),
  (@sp, 'san-pham/nguon/psu-rm750-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-NGUON-0019', 'trong_kho'),
  (@sp, 'SN-NGUON-0020', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Seasonic Focus GX-850 850W 80 Plus Gold');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/nguon/psu-ss850-1', 1, 1),
  (@sp, 'san-pham/nguon/psu-ss850-2', 0, 2),
  (@sp, 'san-pham/nguon/psu-ss850-3', 0, 3),
  (@sp, 'san-pham/nguon/psu-ss850-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-NGUON-0021', 'trong_kho'),
  (@sp, 'SN-NGUON-0022', 'trong_kho'),
  (@sp, 'SN-NGUON-0023', 'trong_kho'),
  (@sp, 'SN-NGUON-0024', 'trong_kho'),
  (@sp, 'SN-NGUON-0025', 'trong_kho'),
  (@sp, 'SN-NGUON-0026', 'trong_kho'),
  (@sp, 'SN-NGUON-0027', 'trong_kho'),
  (@sp, 'SN-NGUON-0028', 'trong_kho'),
  (@sp, 'SN-NGUON-0029', 'trong_kho'),
  (@sp, 'SN-NGUON-0030', 'trong_kho'),
  (@sp, 'SN-NGUON-0031', 'trong_kho'),
  (@sp, 'SN-NGUON-0032', 'trong_kho'),
  (@sp, 'SN-NGUON-0033', 'trong_kho'),
  (@sp, 'SN-NGUON-0034', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Xigmatek Gaming X 3 quạt');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/case/case-xig-1', 1, 1),
  (@sp, 'san-pham/case/case-xig-2', 0, 2),
  (@sp, 'san-pham/case/case-xig-3', 0, 3),
  (@sp, 'san-pham/case/case-xig-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-CASE-0001', 'trong_kho'),
  (@sp, 'SN-CASE-0002', 'trong_kho'),
  (@sp, 'SN-CASE-0003', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'NZXT H5 Flow');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/case/case-h5-1', 1, 1),
  (@sp, 'san-pham/case/case-h5-2', 0, 2),
  (@sp, 'san-pham/case/case-h5-3', 0, 3),
  (@sp, 'san-pham/case/case-h5-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-CASE-0004', 'trong_kho'),
  (@sp, 'SN-CASE-0005', 'trong_kho'),
  (@sp, 'SN-CASE-0006', 'trong_kho'),
  (@sp, 'SN-CASE-0007', 'trong_kho'),
  (@sp, 'SN-CASE-0008', 'trong_kho'),
  (@sp, 'SN-CASE-0009', 'trong_kho'),
  (@sp, 'SN-CASE-0010', 'trong_kho'),
  (@sp, 'SN-CASE-0011', 'trong_kho'),
  (@sp, 'SN-CASE-0012', 'trong_kho'),
  (@sp, 'SN-CASE-0013', 'trong_kho'),
  (@sp, 'SN-CASE-0014', 'trong_kho'),
  (@sp, 'SN-CASE-0015', 'trong_kho'),
  (@sp, 'SN-CASE-0016', 'trong_kho'),
  (@sp, 'SN-CASE-0017', 'trong_kho'),
  (@sp, 'SN-CASE-0018', 'trong_kho'),
  (@sp, 'SN-CASE-0019', 'trong_kho'),
  (@sp, 'SN-CASE-0020', 'trong_kho'),
  (@sp, 'SN-CASE-0021', 'trong_kho'),
  (@sp, 'SN-CASE-0022', 'trong_kho'),
  (@sp, 'SN-CASE-0023', 'trong_kho'),
  (@sp, 'SN-CASE-0024', 'trong_kho'),
  (@sp, 'SN-CASE-0025', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'LG 24GN600 24" IPS 144Hz');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/man-hinh/mon-lg24-1', 1, 1),
  (@sp, 'san-pham/man-hinh/mon-lg24-2', 0, 2),
  (@sp, 'san-pham/man-hinh/mon-lg24-3', 0, 3),
  (@sp, 'san-pham/man-hinh/mon-lg24-4', 0, 4);

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Dell S2722DGM 27" VA 165Hz 2K');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/man-hinh/mon-dell27-1', 1, 1),
  (@sp, 'san-pham/man-hinh/mon-dell27-2', 0, 2),
  (@sp, 'san-pham/man-hinh/mon-dell27-3', 0, 3),
  (@sp, 'san-pham/man-hinh/mon-dell27-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-MANHINH-0001', 'trong_kho'),
  (@sp, 'SN-MANHINH-0002', 'trong_kho'),
  (@sp, 'SN-MANHINH-0003', 'trong_kho'),
  (@sp, 'SN-MANHINH-0004', 'trong_kho'),
  (@sp, 'SN-MANHINH-0005', 'trong_kho'),
  (@sp, 'SN-MANHINH-0006', 'trong_kho'),
  (@sp, 'SN-MANHINH-0007', 'trong_kho'),
  (@sp, 'SN-MANHINH-0008', 'trong_kho'),
  (@sp, 'SN-MANHINH-0009', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Logitech G102 Lightsync');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/chuot/mouse-g102-1', 1, 1),
  (@sp, 'san-pham/chuot/mouse-g102-2', 0, 2),
  (@sp, 'san-pham/chuot/mouse-g102-3', 0, 3),
  (@sp, 'san-pham/chuot/mouse-g102-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-CHUOT-0001', 'trong_kho'),
  (@sp, 'SN-CHUOT-0002', 'trong_kho'),
  (@sp, 'SN-CHUOT-0003', 'trong_kho'),
  (@sp, 'SN-CHUOT-0004', 'trong_kho'),
  (@sp, 'SN-CHUOT-0005', 'trong_kho'),
  (@sp, 'SN-CHUOT-0006', 'trong_kho'),
  (@sp, 'SN-CHUOT-0007', 'trong_kho'),
  (@sp, 'SN-CHUOT-0008', 'trong_kho'),
  (@sp, 'SN-CHUOT-0009', 'trong_kho'),
  (@sp, 'SN-CHUOT-0010', 'trong_kho'),
  (@sp, 'SN-CHUOT-0011', 'trong_kho'),
  (@sp, 'SN-CHUOT-0012', 'trong_kho'),
  (@sp, 'SN-CHUOT-0013', 'trong_kho'),
  (@sp, 'SN-CHUOT-0014', 'trong_kho'),
  (@sp, 'SN-CHUOT-0015', 'trong_kho'),
  (@sp, 'SN-CHUOT-0016', 'trong_kho'),
  (@sp, 'SN-CHUOT-0017', 'trong_kho'),
  (@sp, 'SN-CHUOT-0018', 'trong_kho'),
  (@sp, 'SN-CHUOT-0019', 'trong_kho'),
  (@sp, 'SN-CHUOT-0020', 'trong_kho'),
  (@sp, 'SN-CHUOT-0021', 'trong_kho'),
  (@sp, 'SN-CHUOT-0022', 'trong_kho'),
  (@sp, 'SN-CHUOT-0023', 'trong_kho'),
  (@sp, 'SN-CHUOT-0024', 'trong_kho'),
  (@sp, 'SN-CHUOT-0025', 'trong_kho'),
  (@sp, 'SN-CHUOT-0026', 'trong_kho'),
  (@sp, 'SN-CHUOT-0027', 'trong_kho'),
  (@sp, 'SN-CHUOT-0028', 'trong_kho'),
  (@sp, 'SN-CHUOT-0029', 'trong_kho'),
  (@sp, 'SN-CHUOT-0030', 'trong_kho'),
  (@sp, 'SN-CHUOT-0031', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Razer DeathAdder V3');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/chuot/mouse-da3-1', 1, 1),
  (@sp, 'san-pham/chuot/mouse-da3-2', 0, 2),
  (@sp, 'san-pham/chuot/mouse-da3-3', 0, 3),
  (@sp, 'san-pham/chuot/mouse-da3-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-CHUOT-0032', 'trong_kho'),
  (@sp, 'SN-CHUOT-0033', 'trong_kho'),
  (@sp, 'SN-CHUOT-0034', 'trong_kho'),
  (@sp, 'SN-CHUOT-0035', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Tai nghe nhét tai EarBuds S3');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/tai-nghe/headphone-earbusds3-1', 1, 1),
  (@sp, 'san-pham/tai-nghe/headphone-earbusds3-2', 0, 2),
  (@sp, 'san-pham/tai-nghe/headphone-earbusds3-3', 0, 3),
  (@sp, 'san-pham/tai-nghe/headphone-earbusds3-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-TAINGHE-0001', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0002', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0003', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0004', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0005', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0006', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0007', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0008', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0009', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0010', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0011', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0012', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'ASUS ROG Cetra');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/tai-nghe/headphone-rog-1', 1, 1),
  (@sp, 'san-pham/tai-nghe/headphone-rog-2', 0, 2),
  (@sp, 'san-pham/tai-nghe/headphone-rog-3', 0, 3),
  (@sp, 'san-pham/tai-nghe/headphone-rog-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-TAINGHE-0013', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0014', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0015', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0016', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0017', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0018', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0019', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0020', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'ASUS ROG Open Wireless');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/tai-nghe/headphone-rogopenwireless-1', 1, 1),
  (@sp, 'san-pham/tai-nghe/headphone-rogopenwireless-2', 0, 2),
  (@sp, 'san-pham/tai-nghe/headphone-rogopenwireless-3', 0, 3),
  (@sp, 'san-pham/tai-nghe/headphone-rogopenwireless-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-TAINGHE-0021', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0022', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0023', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0024', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0025', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0026', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'ASUS ROG Pelta WL');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/tai-nghe/headphone-rogpeltawl-1', 1, 1),
  (@sp, 'san-pham/tai-nghe/headphone-rogpeltawl-2', 0, 2),
  (@sp, 'san-pham/tai-nghe/headphone-rogpeltawl-3', 0, 3),
  (@sp, 'san-pham/tai-nghe/headphone-rogpeltawl-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-TAINGHE-0027', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0028', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0029', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0030', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0031', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0032', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0033', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0034', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0035', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0036', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Logitech G PRO X3');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/tai-nghe/headphone-prox3-1', 1, 1),
  (@sp, 'san-pham/tai-nghe/headphone-prox3-2', 0, 2),
  (@sp, 'san-pham/tai-nghe/headphone-prox3-3', 0, 3),
  (@sp, 'san-pham/tai-nghe/headphone-prox3-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-TAINGHE-0037', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0038', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0039', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0040', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0041', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0042', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0043', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0044', 'trong_kho');

SET @sp = (SELECT id FROM san_pham WHERE ten = 'Razer Kraken V4 Pro');
INSERT INTO anh_san_pham (id_san_pham, duong_dan, anh_chinh, thu_tu) VALUES
  (@sp, 'san-pham/tai-nghe/headphone-razerkrakenv4pro-1', 1, 1),
  (@sp, 'san-pham/tai-nghe/headphone-razerkrakenv4pro-2', 0, 2),
  (@sp, 'san-pham/tai-nghe/headphone-razerkrakenv4pro-3', 0, 3),
  (@sp, 'san-pham/tai-nghe/headphone-razerkrakenv4pro-4', 0, 4);
INSERT INTO chi_tiet_san_pham (id_san_pham, so_serial, trang_thai) VALUES
  (@sp, 'SN-TAINGHE-0045', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0046', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0047', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0048', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0049', 'trong_kho'),
  (@sp, 'SN-TAINGHE-0050', 'trong_kho');

INSERT INTO ma_giam_gia (ma, loai, gia_tri, don_toi_thieu, ngay_het_han, hoat_dong) VALUES
  ('TECH10', 'phan_tram', 10, 2000000, '2026-12-31', 1),
  ('GIAM200K', 'so_tien', 200000, 3000000, '2026-11-30', 1),
  ('NEWUSER', 'phan_tram', 5, 0, '2026-09-30', 0);
