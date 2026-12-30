# Bài tập 1: Ứng dụng cài đặt cá nhân (`SettingsApp`)

- **Học phần:** Bài 4 — Cơ sở dữ liệu và lưu trữ trên thiết bị di động
- **Tên bài nộp Expo:** `SettingsApp`
- **Repository:** `React-Native/Bai04/Bt01`
- **Link ứng dụng Expo:** `https://snack.expo.dev/@vanthuong/settingsapp`

## 1. Yêu cầu đã hoàn thành
- Giao diện cài đặt thông tin cá nhân gồm **Họ tên**, **Email**, **Ngôn ngữ** (`Tiếng Việt` / `English`) và **Cỡ chữ** (`Nhỏ` / `Vừa` / `Lớn`).
- Chuyển đổi giao diện **Sáng / Tối** (Dark Mode).
- Bật / tắt **Thông báo** bằng `Switch`.
- Lưu toàn bộ cấu hình bằng `@react-native-async-storage/async-storage`.
- Tự động khôi phục cấu hình khi mở lại ứng dụng.
- Khôi phục cài đặt mặc định kèm **hộp thoại xác nhận** (`Modal`).

## 2. Cấu trúc thư mục
```text
React-Native/Bai04/Bt01/
├── images/
│   ├── 01-dark-mode.png
│   ├── 02-light-font.png
│   ├── 03-lang-switch.png
│   ├── 04-reset-modal.png
│   └── 05-reopen-persisted.png
├── App.js
├── package.json
└── README.md
```

## 3. Các đoạn code chính

### Khởi tạo & tải cấu hình khi mở app
```javascript
useEffect(() => {
  const loadSettings = async () => {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw) {
      const merged = { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
      setSettings(merged);
      setLastSaved(merged);
    }
    setLoading(false);
  };
  loadSettings();
}, []);
```

### Lưu cấu hình vào `AsyncStorage`
```javascript
const persistSettings = async (nextSettings, messageKey) => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextSettings));
  setSettings(nextSettings);
  setLastSaved(nextSettings);
};
```

### Hộp thoại xác nhận khôi phục mặc định
```javascript
const handleConfirmReset = async () => {
  setResetModalVisible(false);
  await persistSettings(DEFAULT_SETTINGS, 'resetDoneMsg');
};
```

## 4. Hình ảnh sự thay đổi giao diện & kiểm thử
1. **Giao diện mặc định (Dark Mode):**
   ![Dark Mode](./images/01-dark-mode.png)
2. **Chuyển sang Light Mode & thay đổi cỡ chữ:**
   ![Light Mode & Font](./images/02-light-font.png)
3. **Đổi ngôn ngữ (English) & bật/tắt Switch thông báo:**
   ![Language & Switch](./images/03-lang-switch.png)
4. **Hộp thoại xác nhận khôi phục mặc định:**
   ![Reset Modal](./images/04-reset-modal.png)
5. **Kiểm thử đóng và mở lại app (dữ liệu vẫn giữ nguyên):**
   ![Reopen Persisted](./images/05-reopen-persisted.png)

## 5. Kiểm thử
1. Nhập họ tên, email, chọn ngôn ngữ/cỡ chữ, bật/tắt theme và `Switch`.
2. Bấm **Lưu cấu hình** (hoặc kiểm tra trạng thái đã đồng bộ).
3. Tải lại Expo Snack / đóng mở lại ứng dụng và xác nhận cấu hình giữ nguyên.