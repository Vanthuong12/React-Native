# BÀI TẬP 1: ỨNG DỤNG XÁC NHẬN THAO TÁC (AllertApp)

**Sinh viên:** Cao Văn Thượng  
**Môn học:** Bài 3 – Sử dụng các API (Application Programming Interface)  
**Tên bài nộp:** AllertApp

## 1. Mục tiêu

Làm quen với `Alert` API trong React Native để xây dựng các hộp thoại thông báo và xác nhận thao tác, đồng thời phản hồi kết quả lựa chọn của người dùng trên giao diện (kèm `Modal` dự phòng để hiển thị đầy đủ hộp thoại khi chạy trên Expo Snack Web).

## 2. Giới thiệu ứng dụng

AllertApp cung cấp giao diện gồm tiêu đề, 3 nút chức năng (**Lưu thông tin**, **Xóa dữ liệu**, **Thoát**) và khung hiển thị trạng thái / kết quả lựa chọn ngay trên màn hình.

## 3. Các chức năng theo yêu cầu

- Thiết kế giao diện có tiêu đề và 3 nút: Lưu thông tin, Xóa dữ liệu, Thoát.
- Nhấn **Lưu thông tin** hiển thị thông báo thành công.
- Nhấn **Xóa dữ liệu** hiển thị hộp thoại xác nhận với hai lựa chọn **Đồng ý** và **Hủy bỏ**.
- Nhấn **Thoát** hiển thị hộp thoại xác nhận kết thúc phiên làm việc.
- Hiển thị kết quả lựa chọn của người dùng trên giao diện.

## 4. Các thành phần / State chính

- **ActionButtons (`Pressable`):** Kích hoạt `handleSave`, `handleDelete`, `handleExit`.
- **Confirm Dialog (`Alert.alert` & `Modal`):** Xác nhận lưu, xóa và kết thúc phiên làm việc (hỗ trợ cả Web và Android/iOS).
- **ResultPanel:** Hiển thị `lastAction`, `statusText` và nút mở lại phiên làm việc sau khi thoát.

## 5. Kỹ thuật sử dụng

- React Native `Alert` API & `Modal`.
- `Platform.OS` xử lý tương thích Web/Native.
- `useState` quản lý trạng thái phiên làm việc và kết quả.
- `Pressable` & `Flexbox`.

## 6. Link ứng dụng Expo

[AllertApp trên Expo Snack](https://snack.expo.dev/@vanthuong/allertapp)

## 7. Hình ảnh minh chứng

Các ảnh chụp trực tiếp từ ứng dụng đang chạy được lưu trong thư mục `images/` của repository:

| Tên file | Nội dung |
|---|---|
| `home.png` | Giao diện chính và 3 nút thao tác |
| `delete-alert.png` | Hộp thoại xác nhận xóa dữ liệu |
| `result.png` | Kết quả lựa chọn hiển thị trên giao diện |

### 7.1. Giao diện chính (AllertApp)
![Giao diện chính AllertApp](images/home.png)

### 7.2. Hộp thoại xác nhận xóa
![Hộp thoại xác nhận xóa AllertApp](images/delete-alert.png)

### 7.3. Kết quả sau khi chọn thao tác
![Kết quả AllertApp](images/result.png)

## 8. Kết luận

AllertApp đáp ứng đầy đủ yêu cầu của Bài tập 1 (Bài 3) với luồng xác nhận rõ ràng, an toàn và cập nhật kết quả trực quan trên giao diện.

**Sinh viên thực hiện: Cao Văn Thượng**