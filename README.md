# TechZone Store

Web quản lý bán hàng linh kiện và thiết bị công nghệ: bán hàng, kho theo số serial, bảo hành, báo cáo, build PC và trợ lý AI.

| Phần | Công nghệ |
|---|---|
| `front-end/` | React, TypeScript, Vite, Tailwind CSS |
| `back-end/` | NestJS, TypeORM |
| Cơ sở dữ liệu | MySQL |
| Dịch vụ ngoài | Gemini (trợ lý AI), VietMap (địa chỉ), SMTP (email) |

## Chạy dự án

1. Nạp cơ sở dữ liệu bằng MySQL, theo đúng thứ tự: `back-end/database/schema.sql`, `seed.sql`, `seed-san-pham.sql`.
2. Chép `.env.example` thành `.env` trong cả `back-end/` và `front-end/`, rồi điền giá trị.
3. Chạy back-end (cổng 3000):

   ```bash
   cd back-end
   npm install
   npm run start:dev
   ```

4. Chạy front-end (cổng 5173):

   ```bash
   cd front-end
   npm install
   npm run dev
   ```

## Cấu trúc

```
back-end/src/
  modules/<chức năng>/   controller (nhận yêu cầu), service (xử lý), dto (kiểm tra dữ liệu), entities (bảng)
  common/                guard, decorator, validator, enum dùng chung

front-end/src/
  page/          trang theo vai trò: nguoi-dung, nhan-vien, quan-tri
  components/    thành phần giao diện dùng lại
  hooks/         logic dùng lại (tải dữ liệu, gửi form...)
  store/         trạng thái toàn cục (giỏ hàng, thông báo)
  lib/ types/ constants/
```
