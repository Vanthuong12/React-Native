# BÀI 6: ỨNG DỤNG QUẢN LÝ THỜI KHÓA BIỂU CÁ NHÂN

- **Sinh viên:** Cao Văn Thượng
- **Môn học:** Xây dựng giao diện ứng dụng với React Native
- **Tên bài nộp / Ứng dụng:** `ScheduleApp`
- **Link ứng dụng trên Expo:** *(Cập nhật link Expo nếu có, hoặc chạy bằng Expo qua `npm run web` với tên ứng dụng `ScheduleApp`)*

## 1. Mục tiêu & Giới thiệu
Ứng dụng `ScheduleApp` được xây dựng bằng React Native và Expo giúp quản lý thời khóa biểu cá nhân, hiển thị lịch học theo từng ngày và cập nhật danh sách môn học khi đổi ngày.

## 2. Chức năng đã thực hiện
- Header hiển thị tên ứng dụng và tên sinh viên.
- Hiển thị 7 ngày trong tuần theo hàng ngang.
- Hiển thị ít nhất 5 lịch học gồm tên môn học, phòng học, giờ học và giảng viên.
- Dùng màu sắc để phân biệt các môn học.
- Khi chọn ngày, danh sách lịch học thay đổi tương ứng.
- Hiển thị thông báo khi ngày được chọn không có lịch học.

## 3. Các component & sự thay đổi giao diện
Chi tiết hình ảnh sự thay đổi giao diện của các thành phần/component khi chuyển ngày được lưu trong file `HinhAnh_Bt06.docx`:
- Khu vực Header: hiển thị tên ứng dụng và tên sinh viên.
- Thanh chọn 7 ngày: thay đổi trạng thái ngày đang được chọn khi nhấn vào từng ngày.
- Khu vực danh sách lịch học: cập nhật danh sách môn học theo ngày hoặc hiện thông báo khi không có lịch học.

## 4. Các đoạn code chính
Code chi tiết nằm trong file `App.js` của thư mục `Bt06` (quản lý ngày được chọn, dữ liệu lịch học, giao diện chọn ngày theo hàng ngang và hiển thị danh sách lịch học / thông báo trống).

## 5. Cách chạy ứng dụng
Mở Terminal tại thư mục `Bt06` và chạy:
```bash
npm install
npm run web
