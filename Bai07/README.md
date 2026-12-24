# Bài tập 7: Ứng dụng đặt lịch dịch vụ (BookingApp)

**Sinh viên:** Cao Văn Thượng  
**Môn học:** Bài 2 – Xây dựng giao diện ứng dụng với React Native  
**Tên ứng dụng:** BookingApp

## 1. Mục tiêu

Xây dựng ứng dụng nhiều màn hình, cho phép người dùng chọn dịch vụ và đặt lịch giả lập.

## 2. Yêu cầu thực hiện

- Thiết kế màn hình trang chủ có banner và danh sách dịch vụ.
- Mỗi dịch vụ hiển thị tên, hình ảnh, thời lượng và giá.
- Nhấn một dịch vụ để mở màn hình chi tiết.
- Tạo giao diện chọn ngày, giờ và nhập tên khách hàng.
- Nhấn **Xác nhận** để hiển thị thông tin đặt lịch.
- Có chức năng quay lại và thay đổi lịch hẹn trước khi xác nhận.

## 3. Các màn hình bắt buộc

- `HomeScreen`: Trang chủ, banner và danh sách dịch vụ.
- `ServiceDetailScreen`: Hiển thị thông tin chi tiết dịch vụ.
- `BookingScreen`: Chọn ngày, giờ và nhập tên khách hàng.
- `ConfirmationScreen`: Hiển thị thông tin đặt lịch đã xác nhận.

## 4. Các Component bắt buộc

- `ServiceCard`: Hiển thị thông tin dịch vụ.
- `DateSelector`: Chọn ngày đặt lịch.
- `TimeSlot`: Chọn khung giờ.
- `BookingSummary`: Tóm tắt thông tin đặt lịch.

## 5. Kỹ thuật sử dụng

- Stack Navigation.
- Truyền tham số giữa các màn hình.
- `TextInput`.
- `Pressable`.
- Props.
- `useState`.

## 6. Link ứng dụng Expo

[BookingApp trên Expo Snack](https://snack.expo.dev/@vanthuong/bookingapp)

## 7. Hình ảnh minh chứng

### 7.1. Giao diện trang chủ BookingApp
![BookingApp - trang chủ](images/home.png)

### 7.2. Giao diện trang chi tiết dịch vụ BookingApp
![BookingApp - trang chủ](images/detail.png)

### 7.3. Giao diện trang đặt lịch BookingApp
![BookingApp - trang chủ](images/booking.png)

### 7.4. Giao diện trang xác nhận đặt lịch BookingApp
![BookingApp - trang chủ](images/confirmation.png)

## 8. Kết quả

Ứng dụng BookingApp được xây dựng nhằm mô phỏng quy trình đặt lịch dịch vụ từ việc xem danh sách, chọn dịch vụ, chọn ngày giờ, nhập thông tin khách hàng đến xác nhận lịch hẹn.
