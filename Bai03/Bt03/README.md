# BÀI TẬP 3: ỨNG DỤNG NHẬN DIỆN KÍCH THƯỚC MÀN HÌNH (ScreenApp)

**Sinh viên:** Cao Văn Thượng  
**Môn học:** Bài 3 – Sử dụng các API (Application Programming Interface)  
**Tên bài nộp:** ScreenApp

## 1. Mục tiêu

Sử dụng `useWindowDimensions` trong React Native để nhận diện kích thước vùng hiển thị, xác định hướng màn hình (ngang/dọc), tự động điều chỉnh số cột lưới sản phẩm responsive và hiển thị chi tiết sản phẩm qua `Modal` khi nhấn vào thẻ.

## 2. Giới thiệu ứng dụng

ScreenApp hiển thị chiều rộng, chiều cao, chế độ ngang/dọc, số cột hiện tại và danh sách 6 thẻ sản phẩm được tách riêng thành component `ProductCard`. Người dùng có thể nhấn vào từng thẻ để xem thông tin chi tiết và thay đổi kích thước cửa sổ để kiểm tra bố cục tự động cập nhật.

## 3. Các chức năng theo yêu cầu

- Hiển thị chiều rộng và chiều cao vùng hiển thị.
- Xác định giao diện đang ở chế độ ngang hay dọc.
- Thiết kế danh sách gồm sáu thẻ sản phẩm.
- Hiển thị 1 cột khi vùng hiển thị hẹp và 2 hoặc 3 cột khi vùng hiển thị rộng.
- Tự động cập nhật giao diện khi kích thước cửa sổ thay đổi.
- Tách mỗi thẻ sản phẩm thành một Component riêng (`ProductCard`).
- Nhấn vào thẻ sản phẩm để mở `Modal` xem chi tiết.

## 4. Các Component & State chính

- **ProductCard (`Pressable`):** Component riêng hiển thị màu nền/mã sản phẩm, tên, giá và phản hồi nhấn (`onPress`).
- **InfoGrid:** Hiển thị `roundedWidth`, `roundedHeight`, `orientation` và `numColumns`.
- **FlatList (`key={grid-${numColumns}}`):** Render lại lưới cột mượt mà khi đổi kích thước.
- **Detail Modal:** Hiển thị thông tin chi tiết và kích thước khung hiện tại của `selectedProduct`.

## 5. Kỹ thuật sử dụng

- `useWindowDimensions`.
- `useMemo`, `useState`, `Modal`, `Pressable`.
- `FlatList` & `Flexbox`.

## 6. Link ứng dụng Expo

[ScreenApp trên Expo Snack](https://snack.expo.dev/@vanthuong/screenapp)

## 7. Hình ảnh minh chứng

Các ảnh chụp trực tiếp từ ứng dụng đang chạy được lưu trong thư mục `images/` của repository:

| Tên file | Nội dung |
|---|---|
| `portrait-1col.png` | Vùng hiển thị hẹp (1 cột) & thông số kích thước |
| `tablet-2col.png` | Vùng hiển thị trung bình (2 cột) |
| `landscape-3col.png` | Vùng hiển thị rộng / chế độ ngang (3 cột) |
| `detail-modal.png` | Modal chi tiết khi nhấn vào thẻ sản phẩm |

### 7.1. Giao diện 1 cột (Portrait)
![Giao diện 1 cột ScreenApp](images/portrait-1col.png)

### 7.2. Giao diện 2 cột
![Giao diện 2 cột ScreenApp](images/tablet-2col.png)

### 7.3. Giao diện 3 cột (Landscape)
![Giao diện 3 cột ScreenApp](images/landscape-3col.png)

### 7.4. Modal chi tiết sản phẩm
![Modal chi tiết ScreenApp](images/detail-modal.png)

## 8. Kết luận

ScreenApp đáp ứng đầy đủ các yêu cầu của Bài tập 3 (Bài 3) với khả năng nhận diện kích thước theo thời gian thực, tách component rõ ràng, bố cục responsive ổn định và tương tác xem chi tiết trực quan.

**Sinh viên thực hiện: Cao Văn Thượng**