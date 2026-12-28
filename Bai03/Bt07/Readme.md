# BÀI TẬP 7: ỨNG DỤNG NHẬT KÝ HÀNH TRÌNH GPS (GPSApp)

**Sinh viên:** Cao Văn Thượng  
**Môn học:** Bài 3 – Sử dụng các API (Application Programming Interface)  
**Tên bài nộp:** GPSApp

## 1. Mục tiêu

Xây dựng ứng dụng nhật ký hành trình GPS sử dụng `expo-location`, `AsyncStorage`, `AppState`, `Clipboard` và `Alert` (kèm `Modal` và chế độ mô phỏng tuyến cho máy bàn cố định không có GPS phần cứng).

## 2. Các chức năng đã thực hiện

- Yêu cầu quyền truy cập vị trí thiết bị và xử lý khi bị từ chối quyền.
- Hiển thị tọa độ hiện tại (`Lat`/`Lon`), độ chính xác (`±m`) và thời gian ghi nhận.
- Bắt đầu và kết thúc hành trình, theo dõi vị trí khi ứng dụng đang hoạt động.
- Tính tổng quãng đường di chuyển bằng công thức Haversine.
- Lưu lịch sử hành trình trên thiết bị (`AsyncStorage` + fallback `localStorage` trên Web).
- Sao chép thông tin hành trình để chia sẻ qua Clipboard.

## 3. Link ứng dụng Expo

[GPSApp trên Expo Snack](https://snack.expo.dev/@vanthuong/gpsapp)

## 4. Hình ảnh minh chứng

| Tên file | Nội dung |
|---|---|
| `tracking-active.png` | Đang theo dõi hành trình, tọa độ, độ chính xác & quãng đường |
| `permission-denied.png` | Xử lý trường hợp từ chối quyền vị trí |
| `history-copied.png` | Lịch sử hành trình đã lưu & trạng thái sao chép Clipboard |



![Đang theo dõi hành trình](images/tracking-active.png)


![Từ chối quyền vị trí](images/permission-denied.png)


![Lịch sử và sao chép](images/history-copied.png)


## 5. Kết luận

Ứng dụng GPSApp đã thực hiện được các chức năng:
- Xin quyền và xử lý khi từ chối quyền vị trí.
- Hiển thị tọa độ hiện tại, độ chính xác, thời gian ghi nhận và tổng quãng đường.
- Bắt đầu/kết thúc hành trình, theo dõi vị trí khi ứng dụng hoạt động.
- Lưu lịch sử hành trình và sao chép thông tin chia sẻ qua Clipboard.

**Sinh viên thực hiện: Cao Văn Thượng**
