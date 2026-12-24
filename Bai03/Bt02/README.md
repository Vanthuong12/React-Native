# BÀI TẬP 2: ỨNG DỤNG SAO CHÉP VĂN BẢN (ClipboardApp)

**Sinh viên:** Cao Văn Thượng  
**Môn học:** Bài 3 – Sử dụng các API (Application Programming Interface)  
**Tên bài nộp:** ClipboardApp

## 1. Mục tiêu

Sử dụng Clipboard API (`expo-clipboard`) và `Keyboard` API trong React Native để xây dựng ứng dụng sao chép, dán, xóa văn bản có kiểm tra dữ liệu rỗng, đếm ký tự và cơ chế dự phòng cho trình duyệt Web.

## 2. Giới thiệu ứng dụng

ClipboardApp cung cấp ô nhập văn bản đa dòng, bộ đếm ký tự theo thời gian thực, 3 nút **Sao chép**, **Dán**, **Xóa**, tự động ẩn bàn phím khi sao chép và khu vực hiển thị nội dung lấy từ Clipboard.

## 3. Các chức năng theo yêu cầu

- Tạo ô nhập nội dung văn bản.
- Thiết kế các nút Sao chép, Dán và Xóa.
- Hiển thị nội dung được dán từ Clipboard.
- Tự động ẩn bàn phím sau khi thực hiện sao chép (`Keyboard.dismiss()`).
- Hiển thị số ký tự của nội dung đang nhập.
- Kiểm tra trường hợp người dùng chưa nhập nội dung.

## 4. Các thành phần / State chính

- **TextInput & Counter:** Nhập nội dung và cập nhật `inputText.length`.
- **ActionBar (`Sao chép`, `Dán`, `Xóa`):** Gọi `Clipboard.setStringAsync`, `Clipboard.getStringAsync`, kèm `fallbackClipboard` cho Web và nút xóa.
- **Feedback & PastedPanel:** Hiển thị thông báo trạng thái / cảnh báo lỗi và nội dung đã dán.

## 5. Kỹ thuật sử dụng

- `expo-clipboard` (`setStringAsync`, `getStringAsync`).
- `Keyboard.dismiss()`.
- `Platform.OS` & fallback Web Clipboard.
- `useState`, `Pressable` & `Flexbox`.

## 6. Link ứng dụng Expo

[ClipboardApp trên Expo Snack](https://snack.expo.dev/@vanthuong/clipboardapp)

## 7. Hình ảnh minh chứng

Các ảnh chụp trực tiếp từ ứng dụng đang chạy được lưu trong thư mục `images/` của repository:

| Tên file | Nội dung |
|---|---|
| `empty-warning.png` | Kiểm tra & thông báo khi chưa nhập nội dung |
| `copied.png` | Đếm ký tự, sao chép và tự động ẩn bàn phím |
| `pasted.png` | Nội dung được dán từ Clipboard hiển thị trên giao diện |

### 7.1. Kiểm tra chưa nhập nội dung
![Cảnh báo chưa nhập nội dung ClipboardApp](images/empty-warning.png)

### 7.2. Sau khi sao chép văn bản
![Sao chép văn bản ClipboardApp](images/copied.png)

### 7.3. Dán nội dung từ Clipboard
![Dán nội dung ClipboardApp](images/pasted.png)

## 8. Kết luận

ClipboardApp đáp ứng đầy đủ yêu cầu của Bài tập 2 (Bài 3) với thao tác sao chép/dán/xóa ổn định, phản hồi rõ ràng và trải nghiệm nhập liệu gọn gàng.

**Sinh viên thực hiện: Cao Văn Thượng**