# BÀI TẬP 4: ỨNG DỤNG HỒ SƠ CÁ NHÂN (ProfileApp)

**Sinh viên:** Cao Văn Thượng  
**Môn học:** Bài 3 – Sử dụng các API (Application Programming Interface)  
**Tên bài nộp:** ProfileApp

## 1. Mục tiêu

Sử dụng `@react-native-async-storage/async-storage` (kèm fallback `localStorage` cho trình duyệt Web) kết hợp kiểm tra dữ liệu bắt buộc và hộp thoại xác nhận để xây dựng ứng dụng lưu trữ, khôi phục, cập nhật và xóa hồ sơ sinh viên.

## 2. Giới thiệu ứng dụng

ProfileApp cung cấp biểu mẫu nhập **Mã sinh viên**, **Họ tên**, **Lớp**, **Email** và **Sở thích**, tự động đọc dữ liệu đã lưu khi mở lại ứng dụng, cho phép cập nhật, khôi phục bản lưu và yêu cầu xác nhận trước khi xóa.

## 3. Các chức năng theo yêu cầu

- Thiết kế form nhập mã sinh viên, họ tên, lớp, email và sở thích.
- Kiểm tra dữ liệu bắt buộc trước khi lưu (và kiểm tra định dạng email).
- Lưu thông tin bằng `AsyncStorage`.
- Tự động đọc và hiển thị thông tin đã lưu khi mở lại ứng dụng.
- Cho phép cập nhật và xóa hồ sơ.
- Hiển thị hộp thoại xác nhận trước khi xóa.

## 4. Các thành phần & State chính

- **ProfileForm (`TextInput`):** Quản lý `form`, nút **Lưu hồ sơ / Cập nhật hồ sơ**, **Xóa hồ sơ** và **Khôi phục bản lưu**.
- **Storage Adapter (`useEffect` + `AsyncStorage` / `localStorage`):** Đọc, ghi và xóa khóa `@profile_app_student_v1`, hoạt động ổn định trên cả thiết bị di động và Expo Snack Web.
- **Confirm Delete (`Alert.alert` & `Modal`):** Xác nhận trước khi xóa hồ sơ.
- **StoredProfileCard:** Hiển thị bản hồ sơ đang lưu trữ cùng thời điểm cập nhật.

## 5. Kỹ thuật sử dụng

- `@react-native-async-storage/async-storage`.
- `useEffect`, `useState`, `KeyboardAvoidingView`, `ScrollView`.
- `Alert`, `Modal` & `Platform.OS` (tương thích Web/Native).

## 6. Link ứng dụng Expo

[ProfileApp trên Expo Snack](https://snack.expo.dev/@vanthuong/-profileapp)

## 7. Hình ảnh minh chứng

Các ảnh chụp trực tiếp từ ứng dụng đang chạy được lưu trong thư mục `images/` của repository:

| Tên file | Nội dung |
|---|---|
| `validation-error.png` | Kiểm tra dữ liệu bắt buộc trước khi lưu |
| `saved-profile.png` | Hồ sơ đã lưu & tự động hiển thị sau khi tải lại |
| `delete-confirm.png` | Hộp thoại xác nhận trước khi xóa hồ sơ |
| `after-delete.png` | Trạng thái sau khi xóa hồ sơ |

### 7.1. Kiểm tra dữ liệu bắt buộc
![Kiểm tra dữ liệu ProfileApp](images/validation-error.png)

### 7.2. Hồ sơ sau khi lưu / cập nhật
![Hồ sơ đã lưu ProfileApp](images/saved-profile.png)

### 7.3. Hộp thoại xác nhận xóa
![Xác nhận xóa ProfileApp](images/delete-confirm.png)

### 7.4. Sau khi xóa hồ sơ
![Sau khi xóa ProfileApp](images/after-delete.png)

## 8. Kết luận

ProfileApp đáp ứng đầy đủ yêu cầu của Bài tập 4 (Bài 3) với luồng lưu trữ bền vững qua `AsyncStorage`, xác thực đầu vào rõ ràng và thao tác cập nhật/xóa an toàn.

**Sinh viên thực hiện: Cao Văn Thượng**
