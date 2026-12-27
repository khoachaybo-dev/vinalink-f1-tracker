# Vinalink F1 Tracker — Quản lý To-Do, Điểm CV & Sổ Hỗ Trợ Đội Nhóm

Ứng dụng web giúp quản lý sát sao từng F1 trong dự án **Vinalink**, đồng thời tạo **link riêng bảo mật cho từng F1** gửi qua Zalo để mỗi bạn tự tick hoàn thành việc hằng ngày và nắm rõ kế hoạch sắp tới.

## Tính năng chính
1. **To-Do List từng F1 theo lộ trình thời gian**:
   - Chia rõ **🔥 Hôm nay làm gì**, **📅 Ngày mai làm gì**, **🗓️ Kế hoạch tuần sau**, và **📌 Ghi chú dài hạn**.
   - Chuyển nhanh công việc giữa các khung thời gian, thêm/sửa/xóa, đính kèm link tài liệu, và xem báo cáo/ghi chú trực tiếp từ F1.
2. **Sổ Hỗ Trợ / Công Nợ (Tiền & Sản phẩm)**:
   - Ghi chi tiết từng khoản tiền (VNĐ) hoặc sản phẩm hỗ trợ, theo dõi trạng thái *Đang mở / Trả một phần / Đã hoàn tất*.
   - Nhận tín hiệu khi F1 bấm "Báo anh Khoa đã trả" để Leader xác nhận.
3. **Điểm CV & Tiến độ lên Gói Đồng / Bạc / Vàng**:
   - Cập nhật điểm CV hiện tại của từng F1 và tự động tính chính xác **còn thiếu bao nhiêu điểm CV** để đạt **Gói Đồng (2.000 CV)**, **Gói Bạc (4.000 CV)**, **Gói Vàng (10.000 CV)** (có thể tùy chỉnh mốc CV trong Cài đặt).
   - Tích hợp sẵn nút **✨ Copy Prompt hỏi AI chiến thuật** tự tổng hợp số liệu từng F1 để hỏi AI lên chiến lược tăng tốc.
4. **Link riêng tư cho từng F1 (`?f1=<id>&k=<token>`)**:
   - Mỗi F1 chỉ xem được việc cần làm, tiến độ CV và mục đối chiếu của riêng mình.
   - Tích hợp nút **💬 Copy tin nhắn Zalo** soạn sẵn lịch hôm nay + link check-in.

## Chạy cục bộ
```bash
python server.py
```
Mở trình duyệt tại: `http://127.0.0.1:8788`

## Triển khai Online (Vercel + Supabase Cloud)
- Dữ liệu đồng bộ trực tiếp qua **Supabase Cloud** (`public/config.js` + `supabase_schema.sql`).
- Triển khai production trên **Vercel** (`https://vinalink-f1-tracker.vercel.app`).
