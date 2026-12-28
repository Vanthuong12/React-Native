# BÀI TẬP 5: ỨNG DỤNG GIÁM SÁT TRẠNG THÁI THIẾT BỊ (DeviceStateApp)

**Sinh viên:** Cao Văn Thượng  
**Môn học:** Bài 3 – Sử dụng các API (Application Programming Interface)  
**Tên bài nộp:** DeviceStateApp

## 1. Mục tiêu

Sử dụng `AppState` và `@react-native-community/netinfo` trong React Native để giám sát trạng thái vòng đời ứng dụng và kết nối mạng theo thời gian thực, hiển thị lịch sử 5 sự kiện gần nhất và hủy toàn bộ listener khi component unmount.

## 2. Giới thiệu ứng dụng

DeviceStateApp hiển thị trạng thái kết nối mạng (màu xanh khi có mạng, màu đỏ khi mất kết nối), loại kết nối, trạng thái hoạt động hiện tại (`active` / `background` / `inactive`), thời điểm chuyển sang `background` / quay lại `foreground` và danh sách tối đa 5 sự kiện gần nhất. Giao diện được giới hạn chiều rộng tối đa (`maxWidth: 720`, `overflow: 'hidden'`) để không bị kéo giãn hoặc tràn ngang trên Expo Snack Web.

## 3. Các chức năng theo yêu cầu

- Hiển thị trạng thái hoạt động hiện tại của ứng dụng.
- Hiển thị trạng thái kết nối mạng và loại kết nối.
- Sử dụng màu xanh khi có kết nối mạng, màu đỏ khi mất kết nối.
- Ghi nhận thời điểm ứng dụng chuyển sang `background` và quay lại `foreground`.
- Hiển thị lịch sử 5 sự kiện gần nhất.
- Cập nhật thông tin tự động và hủy các listener khi component bị unmount.

## 4. Các thành phần & State chính

- **NetworkCard:** Đổi nền xanh (`#15803D`) / đỏ (`#DC2626`) theo `isConnected`, hiển thị `networkType` và nút **Kiểm tra lại kết nối**.
- **AppStateCard:** Hiển thị `appState`, `lastBackgroundAt` và `lastForegroundAt`.
- **HistoryList:** Lưu tối đa 5 sự kiện (`MAX_HISTORY = 5`) kèm mốc thời gian và màu phân loại (`success`, `error`, `warn`, `info`).
- **Lifecycle Listeners (`useEffect`):** Đăng ký `AppState.addEventListener`, `NetInfo.addEventListener` và `visibilitychange` (Web), dọn dẹp đầy đủ trong hàm cleanup.

## 5. Kỹ thuật sử dụng

- `AppState` (`currentState`, `addEventListener`).
- `@react-native-community/netinfo` (`addEventListener`, `fetch`).
- `useEffect`, `useRef`, `useState`, `Platform.OS`, `ScrollView`, `Pressable`.

## 6. Link ứng dụng Expo

[DeviceStateApp trên Expo Snack](https://snack.expo.dev/@vanthuong/devicestateapp)

## 7. Hình ảnh minh chứng

Các ảnh chụp trực tiếp từ ứng dụng đang chạy được lưu trong thư mục `images/` của repository:

| Tên file | Nội dung |
|---|---|
| `online.png` | Trạng thái có kết nối mạng (nền xanh), loại kết nối và `active` |
| `offline.png` | Trạng thái mất kết nối mạng (nền đỏ) và ghi nhận sự kiện mất mạng |
| `history.png` | Thời điểm Background/Foreground và lịch sử 5 sự kiện gần nhất |

### 7.1. Trạng thái có kết nối mạng (Màu xanh)
![Trạng thái online DeviceStateApp](images/online.png)

### 7.2. Trạng thái mất kết nối mạng (Màu đỏ)
![Trạng thái offline DeviceStateApp](images/offline.png)

### 7.3. Thời điểm Background/Foreground & lịch sử 5 sự kiện
![Lịch sử sự kiện DeviceStateApp](images/history.png)

## 8. Kết luận
Ứng dụng DeviceStateApp đã thực hiện được các chức năng:
- Hiển thị trạng thái hoạt động hiện tại của ứng dụng (`active` / `background` / `inactive`).
- Hiển thị trạng thái kết nối mạng (màu xanh khi có mạng, màu đỏ khi mất kết nối) và loại kết nối.
- Ghi nhận thời điểm ứng dụng chuyển sang `background` và quay lại `foreground`.
- Lưu và hiển thị lịch sử 5 sự kiện gần nhất.
- Tự động cập nhật dữ liệu và hủy các listener khi component bị unmount.
