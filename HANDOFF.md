# HANDOFF — TechZone

## 1. Trạng thái
2026-12-06 10:54 — Mọi chức năng (admin, nhân viên, khách hàng, trợ lý AI Gemini) đã xong; đang ở giai đoạn clean code rồi cùng user ôn code từng chức năng.

## 2. Đã xong
- Trợ lý AI: `back-end/src/modules/tro-ly/` (4 công cụ, chat FE `front-end/src/components/KhungTroLy.tsx`)
- Model dự phòng Gemini (thử lần lượt, đổi khi 404/429/5xx/lỗi mạng): `back-end/src/modules/tro-ly/gemini.client.ts`
- Xóa mềm sản phẩm/danh mục: `san-pham.service.ts` (`xoaSanPham`), `danh-muc.service.ts` (`xoaDanhMuc`)
- Schema đủ 18 bảng + cột mới (`quyen_them`, `id_phieu_nhap`, `da_xoa`, enum `da_xoa`): `back-end/database/schema.sql`
- Đã thử nạp schema + seed trên DB tạm: DB sạch có 9 danh mục, 1 admin, 34 sản phẩm, 392 serial
- Mật khẩu admin seed đã hash lại (`admin@techzone.vn`, mật khẩu do user chọn): `back-end/database/seed.sql`
- Đổi tên biến `gan` → `cacLanTrongCuaSo`: `back-end/src/modules/tro-ly/gioi-han-tro-chuyen.guard.ts`
- Tổng hợp để ôn tập (Artifact, đã publish): https://claude.ai/artifact/Cetx1mQQmMQRTcTxsEKP6i

## 3. Bước tiếp theo
1. Clean code lần cuối: tên biến/hàm/file dễ hiểu, cấu trúc thư mục, KHÔNG comment trong code.
2. Sửa các phát hiện của `/code-review` chưa xử lý:
   - `phieu-kho.service.ts`: `xuatKho` và `timSerialTrongKho` chưa loại sản phẩm `da_xoa`.
   - `san-pham.service.ts` `xoaSanPham` và `danh-muc.service.ts` `xoaDanhMuc`: kiểm tra + xóa chưa nằm trong một transaction (race).
   - `ChiTietSanPham.tsx`: nên rẽ nhánh theo HTTP 410, không so chuỗi "ngừng kinh doanh".
   - `cong-cu-tro-ly.service.ts`: tìm danh mục bằng LIKE chưa escape `%`/`_`, chưa ưu tiên khớp chính xác.
   - Trợ lý: chat đang chạy khi đăng xuất vẫn append kết quả vào cuộc mới; rate-limit theo IP trong bộ nhớ.
3. Chạy lại kiểm tra: BE `npx tsc --noEmit -p tsconfig.build.json --incremental false` + `npx oxlint --type-aware src/ test/`; FE `tsc -b`, `eslint src`, `prettier --check`, `vite build`.
4. Hướng dẫn user ôn code theo từng chức năng.

## 4. Chờ user quyết định
- Có sửa các lỗi `/code-review` ở mục 3.2 ngay không, hay chỉ clean code.
- Có thêm kịch bản chương 4 cho trợ lý AI và xóa mềm không.
- Khi nào commit/push (user tự commit; chỉ push khi được đồng ý rõ).

## 5. Bẫy đã gặp
- DB thật phải nạp lại từ `schema.sql` + `seed.sql` + `seed-san-pham.sql`; thiếu cột thì lỗi `Unknown column ...`. `synchronize:false` nên entity đổi là phải ALTER.
- `GEMINI_MODEL` trong `.env` ghi đè danh sách mặc định trong code (cách nhau bằng dấu phẩy). Tên model chưa kiểm chứng; Google từng trả 404 (hết model) và 503 (quá tải). Chưa gọi Gemini thật đầy đủ để đánh giá chất lượng.
- Test: tạo DB tạm `tz_thu_*`, biên dịch BE ra thư mục tạm với `--incremental false` (nếu không sẽ không emit), không thử trên DB thật. Script test nằm ở scratchpad và có thể mất.
- Không in giá trị `.env`/API key; không đưa dấu vết AI vào file dự án; không thêm bảng DB mới (thêm cột thì phải báo ALTER).
- Một số file đang có chỉnh sửa chưa commit của user (`la-so-serial.ts`, `tiep-nhan-bao-hanh.dto.ts`, `cong-cu-tro-ly.service.ts`, `TrangChu.tsx`): chạy `git diff` xem trước khi sửa tiếp.
- Hạn chế đã biết: đổi mật khẩu không vô hiệu token cũ; chưa giới hạn tra cứu đơn; serial `loi` chưa có đường khôi phục; không có chức năng khôi phục sản phẩm/danh mục đã xóa.
- File này nằm ở thư mục gốc repo: đừng commit nó.
