
# BÀI TẬP 2: THIẾT KẾ TRANG CHỦ ỨNG DỤNG HỌC TẬP

## 1. Thông tin sinh viên

- Họ và tên: Cao Văn Thượng
- Môn học: Lập trình React Native
- Bài 02: Xây dựng giao diện ứng dụng với React Native
- Bài tập 02: Thiết kế trang chủ ứng dụng học tập
- Tên ứng dụng: LearningApp

## 2. Link ứng dụng Expo

[LearningApp - Expo Snack](https://snack.expo.dev/@vanthuong/learningapp)

## 3. Giới thiệu ứng dụng

LearningApp là ứng dụng học tập được xây dựng bằng React Native,
giúp sinh viên theo dõi danh sách môn học, số lượng khóa học
đã hoàn thành và tiến độ học tập.

Ứng dụng được thiết kế theo phong cách hiện đại, sử dụng
màu xanh tím chủ đạo, các thẻ thông tin bo góc, biểu tượng
minh họa và thanh tiến độ trực quan.

## 4. Các component sử dụng

| Component | Chức năng |
|---|---|
| Header | Hiển thị lời chào và thông tin sinh viên |
| StatCard | Hiển thị thống kê khóa học |
| CourseCard | Hiển thị thông tin và tiến độ môn học |
| BottomMenu | Hiển thị thanh menu giả lập |
| App | Kết hợp và quản lý các component |

## 5. Các thành phần React Native sử dụng

- View: Xây dựng bố cục giao diện.
- Text: Hiển thị nội dung văn bản.
- ScrollView: Cho phép cuộn nội dung.
- TouchableOpacity: Xử lý thao tác nhấn menu.
- StyleSheet: Định dạng giao diện.
- StatusBar: Tùy chỉnh thanh trạng thái.
- Ionicons: Hiển thị biểu tượng.
- useState: Quản lý trạng thái lựa chọn menu.
- Props: Truyền dữ liệu giữa các component.

## 6. Giao diện trước và sau khi cải thiện

| Before | After |
|---|---|
| <img src="images/before.png" width="300"> | <img src="images/after.png" width="300"> |

### Bảng so sánh

| Thành phần | Trước khi cải thiện | Sau khi cải thiện |
|---|---|---|
| Màu nền | Trắng | Xanh tím nhạt |
| Header | Văn bản đơn giản | Nền xanh tím, avatar và icon |
| StatCard | Khung viền vuông | Bo góc, đổ bóng và icon |
| CourseCard | Văn bản thông thường | Icon và thanh tiến độ |
| BottomMenu | Chỉ hiển thị chữ | Icon và trạng thái lựa chọn |
| Text | Kiểu chữ mặc định | Tùy chỉnh kích thước, màu sắc |
| Bố cục | Đơn giản | Phân chia nội dung rõ ràng |

## 7. Các thay đổi trong từng component

### 7.1. Component Header

Header hiển thị tên ứng dụng, lời chào và thông tin sinh viên.

#### Code trước khi cải thiện

```jsx
header: {
  marginBottom: 20,
},
```

#### Code sau khi cải thiện

```jsx
header: {
  backgroundColor: '#4F46E5',
  borderRadius: 24,
  padding: 20,
  overflow: 'hidden',
  marginBottom: 24,
},
```

#### Thay đổi giao diện

- Thêm màu nền xanh tím.
- Bo góc khung lời chào.
- Thêm avatar sinh viên.
- Thêm biểu tượng và họa tiết trang trí.
- Thay đổi màu sắc và kích thước chữ.

#### Hình ảnh minh họa

<img src="images/header.png" width="350">

### 7.2. Component StatCard

StatCard hiển thị số lượng khóa học, số khóa học đã
hoàn thành và tiến độ học tập trung bình.

#### Code trước khi cải thiện

```jsx
statCard: {
  flex: 1,
  borderWidth: 1,
  borderColor: '#999999',
  padding: 10,
  alignItems: 'center',
},
```

#### Code sau khi cải thiện

```jsx
statCard: {
  flex: 1,
  backgroundColor: '#FFFFFF',
  borderRadius: 18,
  padding: 13,
  elevation: 2,
  shadowColor: '#1E293B',
  shadowOpacity: 0.05,
  shadowRadius: 8,
  shadowOffset: {
    width: 0,
    height: 3,
  },
},
```

#### Thêm biểu tượng cho StatCard

```jsx
<Ionicons
  name={icon}
  size={20}
  color={color}
/>
```

#### Thay đổi giao diện

- Thêm nền trắng cho thẻ thống kê.
- Bo góc và tạo hiệu ứng đổ bóng.
- Sử dụng icon với màu sắc riêng.
- Làm nổi bật các giá trị thống kê.

#### Hình ảnh minh họa

<img src="images/statcard.png" width="350">

### 7.3. Component CourseCard

CourseCard hiển thị tên môn học, số bài học
và phần trăm tiến độ hoàn thành.

#### Code trước khi cải thiện

```jsx
courseCard: {
  borderWidth: 1,
  borderColor: '#999999',
  padding: 12,
  marginBottom: 10,
},
```

#### Code sau khi cải thiện

```jsx
courseCard: {
  backgroundColor: '#FFFFFF',
  borderRadius: 18,
  padding: 15,
  marginBottom: 12,
  elevation: 2,
  shadowColor: '#1E293B',
  shadowOpacity: 0.05,
  shadowRadius: 8,
  shadowOffset: {
    width: 0,
    height: 3,
  },
},
```

#### Thêm thanh tiến độ

```jsx
<View style={styles.progressBar}>
  <View
    style={[
      styles.progressFill,
      {
        width: `${progress}%`,
        backgroundColor: color,
      },
    ]}
  />
</View>
```

#### Định dạng thanh tiến độ

```jsx
progressBar: {
  height: 6,
  borderRadius: 10,
  backgroundColor: '#EDF0F5',
  marginTop: 14,
  overflow: 'hidden',
},

progressFill: {
  height: '100%',
  borderRadius: 10,
},
```

#### Thay đổi giao diện

- Thêm icon đại diện cho từng môn học.
- Bo góc và đổ bóng cho thẻ môn học.
- Hiển thị phần trăm tiến độ bằng màu sắc.
- Thêm thanh tiến độ trực quan.

#### Hình ảnh minh họa

<img src="images/coursecard.png" width="350">

### 7.4. Component BottomMenu

BottomMenu là thanh menu giả lập ở cuối màn hình,
gồm Trang chủ, Khóa học, Tiến độ và Cá nhân.

#### Code trước khi cải thiện

```jsx
bottomMenu: {
  flexDirection: 'row',
  borderTopWidth: 1,
  borderColor: '#999999',
  paddingVertical: 20,
},
```

#### Code sau khi cải thiện

```jsx
bottomMenu: {
  flexDirection: 'row',
  backgroundColor: '#FFFFFF',
  paddingTop: 10,
  paddingBottom: 18,
  borderTopWidth: 1,
  borderTopColor: '#E2E8F0',
  elevation: 10,
},
```

#### Xử lý trạng thái lựa chọn

```jsx
const [activeTab, setActiveTab] = useState(0);
```

```jsx
<TouchableOpacity
  style={styles.menuItem}
  onPress={() => setActiveTab(index)}
>
  <Ionicons
    name={active ? item.activeIcon : item.icon}
    size={23}
    color={active ? '#4F46E5' : '#94A3B8'}
  />

  <Text
    style={[
      styles.menuText,
      active && styles.activeMenuText,
    ]}
  >
    {item.title}
  </Text>
</TouchableOpacity>
```

#### Thay đổi giao diện

- Thêm icon cho từng mục menu.
- Sử dụng màu xanh tím khi được lựa chọn.
- Sử dụng màu xám cho các mục còn lại.
- Cố định thanh menu ở cuối màn hình.

#### Hình ảnh minh họa

<img src="images/bottommenu.png" width="350">

## 8. Dữ liệu học tập

| Môn học | Bài học | Tiến độ |
|---|---|---|
| Lập trình React Native | 8/10 | 80% |
| Lập trình Web | 6/10 | 60% |
| Cơ sở dữ liệu | 10/10 | 100% |
| Thiết kế UI/UX | 6/10 | 60% |

### Thống kê

- Tổng số khóa học: 4.
- Khóa học đã hoàn thành: 1.
- Tiến độ trung bình: 75%.

### Code tính toán thống kê

```jsx
const completed = courses.filter(
  course => course.progress === 100
).length;

const averageProgress = Math.round(
  courses.reduce(
    (total, course) => total + course.progress,
    0
  ) / courses.length
);
```

Dữ liệu môn học được sử dụng để minh họa giao diện.

## 9. Kết quả hoàn thiện

Ứng dụng đáp ứng các yêu cầu:

- Xây dựng trang chủ ứng dụng học tập.
- Hiển thị lời chào và thông tin sinh viên.
- Hiển thị thống kê khóa học.
- Hiển thị danh sách môn học.
- Hiển thị thanh tiến độ học tập.
- Có thanh menu giả lập ở cuối màn hình.
- Tách riêng 4 component theo yêu cầu.
- Giao diện hiện đại, trực quan và dễ sử dụng.

<img src="images/after.png" width="350">

## 10. Kết luận

Qua bài thực hành, sinh viên hiểu được cách xây dựng
giao diện ứng dụng bằng React Native, cách chia nhỏ
giao diện thành các component, truyền dữ liệu bằng
props và quản lý trạng thái bằng useState.

Ứng dụng LearningApp được hoàn thiện với bố cục rõ ràng,
màu sắc hài hòa và đáp ứng yêu cầu của bài thực hành.

---

**Sinh viên thực hiện: Cao Văn Thượng**
