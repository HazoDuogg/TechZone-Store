export const KHAI_BAO_CONG_CU = [
  {
    name: 'tim_san_pham',
    description: 'Tìm sản phẩm đang bán trong cửa hàng theo từ khóa, danh mục, khoảng giá. Dùng mỗi khi cần biết sản phẩm nào có, giá và tồn kho hiện tại.',
    parameters: {
      type: 'OBJECT',
      properties: {
        tuKhoa: { type: 'STRING', description: 'Tên hoặc thương hiệu, ví dụ "RTX 4060" hoặc "Kingston". Bỏ trống nếu chỉ lọc theo danh mục.' },
        danhMuc: { type: 'STRING', description: 'Tên danh mục, ví dụ CPU, Mainboard, RAM, VGA, SSD, Nguồn, Case, Màn hình, Chuột.' },
        giaTu: { type: 'INTEGER', description: 'Giá thấp nhất, đơn vị đồng.' },
        giaDen: { type: 'INTEGER', description: 'Giá cao nhất, đơn vị đồng.' },
        conHang: { type: 'BOOLEAN', description: 'true nếu chỉ lấy sản phẩm còn hàng.' },
        sapXep: { type: 'STRING', description: 'moi, gia-tang hoặc gia-giam.' },
        soLuong: { type: 'INTEGER', description: 'Số kết quả tối đa, từ 1 đến 8. Mặc định 5.' },
      },
    },
  },
  {
    name: 'xem_san_pham',
    description: 'Xem chi tiết một sản phẩm theo mã: thông số, giá, tồn kho, bảo hành, mô tả.',
    parameters: {
      type: 'OBJECT',
      properties: { id: { type: 'INTEGER', description: 'Mã sản phẩm lấy từ kết quả tìm kiếm.' } },
      required: ['id'],
    },
  },
  {
    name: 'so_sanh_san_pham',
    description: 'Lấy thông tin của 2 đến 3 sản phẩm cùng lúc để so sánh.',
    parameters: {
      type: 'OBJECT',
      properties: { cacMa: { type: 'ARRAY', description: 'Danh sách mã sản phẩm cần so sánh.', items: { type: 'INTEGER' } } },
      required: ['cacMa'],
    },
  },
  {
    name: 'goi_y_cau_hinh',
    description: 'Ghép sẵn một bộ máy tính hoàn chỉnh (CPU, mainboard, RAM, VGA, SSD, nguồn, case) tương thích với nhau, còn hàng, trong ngân sách. Chỉ dùng khi khách muốn build cả bộ máy.',
    parameters: {
      type: 'OBJECT',
      properties: {
        nganSach: { type: 'INTEGER', description: 'Ngân sách tối đa, đơn vị đồng, từ 5.000.000 đến 200.000.000.' },
        nhuCau: { type: 'STRING', description: 'choi_game, do_hoa hoặc van_phong.' },
      },
      required: ['nganSach', 'nhuCau'],
    },
  },
]
