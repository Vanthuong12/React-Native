
# Bài 02: Xây dựng giao diện ứng dụng với React Native

## Bài tập 01: Thiết kế giao diện

### Thông tin sinh viên

- Họ và tên: Cao Văn Thượng
- Tên ứng dụng: MyApp_V2

## 1. Link ứng dụng Expo

[MyApp_V2](https://snack.expo.dev/@vanthuong/myapp_v2)

## 2. Giới thiệu ứng dụng

MyApp_V2 là ứng dụng giới thiệu thông tin sinh viên
được xây dựng bằng React Native trên Expo Snack.

Ứng dụng sử dụng giao diện hiện đại với tông màu
xanh tím, các thành phần được bo góc, đổ bóng
và bố trí hợp lý.

Ứng dụng cho phép người dùng nhập họ tên,
gửi lời chào và xóa nội dung đã nhập.

## 3. Các component sử dụng

- View: Xây dựng bố cục giao diện.
- Text: Hiển thị nội dung văn bản.
- Image: Hiển thị ảnh đại diện.
- TextInput: Nhập thông tin người dùng.
- TouchableOpacity: Tạo nút bấm tương tác.
- ScrollView: Cho phép cuộn màn hình.
- StatusBar: Tùy chỉnh thanh trạng thái.
- Ionicons: Hiển thị các biểu tượng.
- StyleSheet: Định dạng giao diện.

## 4. Các thay đổi giao diện

### 4.1. Thay đổi màu nền

```javascript
container: {
  flex: 1,
  backgroundColor: '#F5F6FC',
}
```

### 4.2. Thiết kế Header

Thay đổi màu nền, khoảng cách và bo góc.

```javascript
header: {
  backgroundColor: '#4F46E5',
  paddingTop: 55,
  paddingHorizontal: 24,
  paddingBottom: 55,
  borderBottomLeftRadius: 30,
  borderBottomRightRadius: 30,
  overflow: 'hidden',
}
```

### 4.3. Thay đổi giao diện Text

Thay đổi kích thước, màu sắc và độ đậm chữ.

```javascript
studentName: {
  fontSize: 21,
  fontWeight: 'bold',
  color: '#1E293B',
}
```

### 4.4. Thay đổi giao diện Image

Điều chỉnh kích thước, bo tròn và thêm viền
cho ảnh đại diện.

```javascript
avatar: {
  width: 80,
  height: 80,
  borderRadius: 40,
  borderWidth: 3,
  borderColor: '#C7D2FE',
  backgroundColor: '#EEF2FF',
}
```

### 4.5. Thiết kế thẻ thông tin

Sử dụng View để tạo thẻ thông tin có nền trắng,
bo góc và hiệu ứng đổ bóng.

```javascript
card: {
  backgroundColor: '#FFFFFF',
  borderRadius: 22,
  padding: 20,
  marginBottom: 18,
  elevation: 4,
  shadowColor: '#1E293B',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.07,
  shadowRadius: 12,
}
```

### 4.6. Thay đổi giao diện TextInput

Thêm màu nền, đường viền và bo góc ô nhập liệu.

```javascript
inputBox: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#F8FAFC',
  borderWidth: 1,
  borderColor: '#E2E8F0',
  borderRadius: 12,
  paddingHorizontal: 14,
  marginBottom: 14,
}
```

### 4.7. Thay đổi giao diện nút bấm

Thay đổi màu nền, bo góc và thêm hiệu ứng đổ bóng.

```javascript
button: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#4F46E5',
  paddingVertical: 15,
  borderRadius: 12,
  elevation: 3,
  shadowColor: '#4F46E5',
  shadowOpacity: 0.2,
  shadowRadius: 6,
  shadowOffset: { width: 0, height: 3 },
}
```

### 4.8. Thêm biểu tượng Ionicons

```jsx
<Ionicons
  name="book-outline"
  size={22}
  color="#4F46E5"
/>
```

### 4.9. Xử lý sự kiện nút bấm

Sử dụng useState để lưu dữ liệu nhập vào
và hiển thị lời chào.

```javascript
const [name, setName] = useState('');
const [result, setResult] = useState('');

const handleSubmit = () => {
  if (name.trim() === '') {
    setResult('Vui lòng nhập họ tên!');
  } else {
    setResult(`Xin chào, ${name.trim()}! 👋`);
  }
};
```

## 5. Hình ảnh giao diện

### Giao diện trước khi thay đổi

<img src="images/before.png" width="300">

### Giao diện sau khi thay đổi

<img src="images/after.png" width="300">

### Giao diện khi thực hiện chức năng gửi lời chào

<img src="images/result.png" width="300">

## 6. Kết luận

Qua bài thực hành, em đã biết cách sử dụng
các component cơ bản trong React Native,
tùy chỉnh giao diện bằng StyleSheet,
sử dụng Flexbox để bố trí các thành phần
và xử lý sự kiện tương tác với người dùng.
