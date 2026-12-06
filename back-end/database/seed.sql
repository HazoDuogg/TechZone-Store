USE techzone;

INSERT INTO danh_muc (ten, anh_dai_dien) VALUES
  ('CPU', 'danh-muc/cat-cpu'), ('Mainboard', 'danh-muc/cat-mainboard'), ('RAM', 'danh-muc/cat-ram'),
  ('VGA', 'danh-muc/cat-vga'), ('SSD', 'danh-muc/cat-ssd'), ('Nguồn', 'danh-muc/cat-nguon'),
  ('Case', 'danh-muc/cat-case'), ('Màn hình', 'danh-muc/cat-man-hinh'), ('Chuột', 'danh-muc/cat-chuot'),
  ('Tai nghe', 'san-pham/tai-nghe/headphone-razerkrakenv4pro-1');

INSERT INTO tai_khoan (email, mat_khau, vai_tro)
VALUES ('admin@techzone.vn', '$2b$10$0erJel02FkjIeildddtCLuZIItnSq5/K5YFVkhV2q//8qzAqCor6C', 'admin');
