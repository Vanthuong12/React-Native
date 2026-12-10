
# BÀI TẬP 5: THIẾT KẾ GIAO DIỆN CÓ HIỆU ỨNG ĐỘNG

## 1. Thông tin sinh viên

- Họ và tên: Cao Văn Thượng
- Môn học: Lập trình React Native
- Bài 2: Xây dựng giao diện ứng dụng với React Native
- Tên ứng dụng: AnimateApp
- Chủ đề: StudyGoal - Theo dõi mục tiêu học tập

## 2. Link ứng dụng Expo

[AnimateApp - Xem ứng dụng trên Expo Snack](https://snack.expo.dev/@vanthuong/animateapp)

## 3. Mục tiêu bài tập

- Xây dựng ứng dụng theo dõi mục tiêu học tập.
- Thiết kế thẻ hiển thị tiến độ.
- Xây dựng nút bắt đầu học tập.
- Hiển thị thông báo khi hoàn thành mục tiêu.
- Sử dụng Animated trong React Native.
- Tạo hiệu ứng xuất hiện, phóng to và di chuyển.
- Tách các component có khả năng tái sử dụng.
- Cải thiện giao diện và trải nghiệm người dùng.

## 4. Công nghệ sử dụng

- React Native
- Expo Snack
- JavaScript
- Animated API
- React Hooks: useState, useRef
- StyleSheet
- Ionicons
- Easing

## 5. Cấu trúc thư mục

```text
React-Native/
└── Bai02/
    └── Bt05/
        ├── App.js
        ├── package.json
        ├── Readme.md
        └── images/
            ├── before.png
            ├── after.png
            ├── progresscard.png
            ├── actionbutton.png
            ├── animatedmessage.png
            └── result.png
```

## 6. Giao diện trước và sau cải tiến

### 6.1. Giao diện trước cải tiến (Before)

Phiên bản ban đầu sử dụng các component cơ bản như
View, Text và TouchableOpacity.

Đặc điểm:

- Giao diện đơn giản.
- Màu nền trắng.
- Nút bấm màu xanh dương.
- Thanh tiến độ thay đổi ngay lập tức.
- Thông báo hoàn thành chưa có hiệu ứng động.
- Chưa có banner, biểu tượng và danh sách nhiệm vụ.

<img src="./images/before.png" width="350">

### 6.2. Giao diện sau cải tiến (After)

Phiên bản cải tiến sử dụng màu tím Indigo làm
màu chủ đạo và bổ sung các hiệu ứng động.

Đặc điểm:

- Giao diện hiện đại, bố cục rõ ràng.
- Bổ sung Header và Banner.
- Thẻ tiến độ được bo góc và đổ bóng.
- Thanh tiến độ chuyển động từ 0% đến 100%.
- Nút bắt đầu có hiệu ứng thu nhỏ và phóng to.
- Thông báo hoàn thành xuất hiện từ từ.
- Thông báo có hiệu ứng phóng to và di chuyển.
- Hiển thị danh sách 5 nhiệm vụ học tập.

<img src="./images/after.png" width="350">

## 7. Các component trong ứng dụng

| Component | Chức năng |
|---|---|
| Header | Hiển thị tên ứng dụng và sinh viên |
| Banner | Giới thiệu mục tiêu học tập |
| ProgressCard | Hiển thị tiến độ học tập |
| ActionButton | Xử lý thao tác bắt đầu |
| AnimatedMessage | Hiển thị thông báo có hiệu ứng |
| TaskList | Hiển thị danh sách nhiệm vụ |
| App | Quản lý trạng thái và hiệu ứng |

## 8. Các dòng code và sự thay đổi giao diện

### 8.1. Component ProgressCard

Component ProgressCard nhận dữ liệu tiến độ
thông qua props.

**Code trước cải tiến:**

```jsx
<View style={styles.progressTrack}>
  <View
    style={[
      styles.progressFill,
      { width: `${progress}%` },
    ]}
  />
</View>
```

Thanh tiến độ thay đổi chiều rộng trực tiếp,
chưa có hiệu ứng chuyển động.

**Code sau cải tiến:**

```jsx
const progressWidth = progressAnim.interpolate({
  inputRange: [0, 100],
  outputRange: ['0%', '100%'],
});
```

Sử dụng Animated.View để hiển thị thanh tiến độ:

```jsx
<View style={styles.progressTrack}>
  <Animated.View
    style={[
      styles.progressFill,
      { width: progressWidth },
    ]}
  />
</View>
```

**Khởi tạo giá trị Animated:**

```jsx
const progressAnim = useRef(
  new Animated.Value(0)
).current;
```

**Hiệu ứng chuyển động:**

```jsx
Animated.timing(progressAnim, {
  toValue: 100,
  duration: 4000,
  easing: Easing.linear,
  useNativeDriver: false,
});
```

Thanh tiến độ chuyển động từ 0% đến 100%
trong thời gian 4 giây.

**Cải tiến StyleSheet:**

```jsx
progressTrack: {
  height: 13,
  backgroundColor: '#E0E7FF',
  borderRadius: 10,
  overflow: 'hidden',
},

progressFill: {
  height: '100%',
  backgroundColor: PRIMARY,
  borderRadius: 10,
},

progressNumber: {
  fontSize: 40,
  fontWeight: 'bold',
  color: PRIMARY,
  marginTop: 18,
  marginBottom: 12,
},
```

**Kết quả:**

<img src="./images/progresscard.png" width="350">

### 8.2. Component ActionButton

Component ActionButton xử lý thao tác bắt đầu
và thực hiện lại quá trình cập nhật tiến độ.

**Code trước cải tiến:**

```jsx
<TouchableOpacity
  style={styles.button}
  onPress={onPress}
>
  <Text style={styles.buttonText}>
    {completed
      ? 'Bắt đầu lại'
      : 'Bắt đầu học tập'}
  </Text>
</TouchableOpacity>
```

Nút bấm chỉ xử lý sự kiện onPress,
chưa có hiệu ứng động.

**Code sau cải tiến:**

```jsx
const scale = useRef(
  new Animated.Value(1)
).current;
```

**Xử lý hiệu ứng khi nhấn nút:**

```jsx
const handlePress = () => {
  Animated.sequence([
    Animated.timing(scale, {
      toValue: 0.94,
      duration: 100,
      useNativeDriver: true,
    }),

    Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }),
  ]).start();

  onPress();
};
```

Sử dụng Animated.View để thay đổi kích thước:

```jsx
<Animated.View
  style={{
    transform: [{ scale }],
  }}
>
  <TouchableOpacity
    style={[
      styles.actionButton,
      running && styles.disabledButton,
    ]}
    onPress={handlePress}
    disabled={running}
    activeOpacity={0.85}
  >
    <Text style={styles.actionText}>
      {running
        ? 'Đang cập nhật tiến độ...'
        : completed
        ? 'Bắt đầu lại'
        : 'Bắt đầu học tập'}
    </Text>
  </TouchableOpacity>
</Animated.View>
```

**Cải tiến StyleSheet:**

```jsx
actionButton: {
  backgroundColor: PRIMARY,
  borderRadius: 16,
  padding: 16,
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 10,
  marginBottom: 18,
},

actionText: {
  fontSize: 16,
  fontWeight: 'bold',
  color: '#FFFFFF',
},
```

Nút bấm thu nhỏ khi nhấn và trở về kích thước
ban đầu bằng hiệu ứng Animated.spring.

**Kết quả:**

<img src="./images/actionbutton.png" width="350">

### 8.3. Component AnimatedMessage

Component AnimatedMessage hiển thị thông báo
khi tiến độ đạt 100%.

**Code trước cải tiến:**

```jsx
function AnimatedMessage({ visible }) {
  if (!visible) return null;

  return (
    <View style={styles.message}>
      <Text style={styles.messageText}>
        Hoàn thành mục tiêu!
      </Text>

      <Text style={styles.text}>
        Chúc mừng Cao Văn Thượng!
      </Text>
    </View>
  );
}
```

Thông báo xuất hiện ngay lập tức,
chưa có hiệu ứng động.

**Code sau cải tiến:**

Khởi tạo các giá trị hiệu ứng:

```jsx
const messageOpacity = useRef(
  new Animated.Value(0)
).current;

const messageScale = useRef(
  new Animated.Value(0.6)
).current;

const messageY = useRef(
  new Animated.Value(30)
).current;
```

Sử dụng Animated.View:

```jsx
<Animated.View
  style={[
    styles.messageCard,
    {
      opacity,
      transform: [
        { scale },
        { translateY },
      ],
    },
  ]}
>
  <Text style={styles.messageTitle}>
    Hoàn thành mục tiêu!
  </Text>

  <Text style={styles.messageText}>
    Chúc mừng Cao Văn Thượng!
  </Text>
</Animated.View>
```

**Kết hợp nhiều hiệu ứng động:**

```jsx
Animated.parallel([
  Animated.timing(messageOpacity, {
    toValue: 1,
    duration: 500,
    useNativeDriver: true,
  }),

  Animated.spring(messageScale, {
    toValue: 1,
    friction: 5,
    useNativeDriver: true,
  }),

  Animated.timing(messageY, {
    toValue: 0,
    duration: 500,
    useNativeDriver: true,
  }),
]).start();
```

Các hiệu ứng được thực hiện đồng thời:

- Opacity: xuất hiện từ từ.
- Scale: phóng to thông báo.
- TranslateY: di chuyển thông báo lên trên.

**Cải tiến StyleSheet:**

```jsx
messageCard: {
  backgroundColor: '#ECFDF5',
  borderWidth: 1,
  borderColor: '#BBF7D0',
  borderRadius: 20,
  padding: 20,
  alignItems: 'center',
  marginBottom: 18,
},

messageTitle: {
  fontSize: 20,
  fontWeight: 'bold',
  color: '#166534',
  marginBottom: 8,
  textAlign: 'center',
},
```

**Kết quả:**

<img src="./images/animatedmessage.png" width="350">

### 8.4. Component Header và Banner

Phiên bản After bổ sung Header và Banner
để cải thiện giao diện ứng dụng.

Header hiển thị:

- Logo ứng dụng.
- Tên StudyGoal.
- Tên sinh viên Cao Văn Thượng.
- Avatar sinh viên.

Banner hiển thị mục tiêu học tập trong ngày.

**Code cải tiến StyleSheet:**

```jsx
banner: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: PRIMARY,
  borderRadius: 24,
  padding: 20,
  marginBottom: 20,
  overflow: 'hidden',
},
```

### 8.5. Component TaskList

Component TaskList hiển thị 5 nhiệm vụ:

1. Đọc tài liệu bài học.
2. Ôn tập kiến thức.
3. Thực hành React Native.
4. Hoàn thành bài tập.
5. Tổng kết nội dung học.

Mỗi nhiệm vụ tương ứng với 20% tiến độ.

**Code kiểm tra trạng thái nhiệm vụ:**

```jsx
const done = progress >= (index + 1) * 20;
```

**Thay đổi biểu tượng theo tiến độ:**

```jsx
<Ionicons
  name={
    done
      ? 'checkmark-circle'
      : 'ellipse-outline'
  }
  size={23}
  color={
    done ? '#16A34A' : '#CBD5E1'
  }
/>
```

**Thay đổi giao diện nhiệm vụ hoàn thành:**

```jsx
taskDone: {
  color: '#16A34A',
  textDecorationLine: 'line-through',
},
```

## 9. Quản lý trạng thái ứng dụng

Sử dụng useState để quản lý tiến độ,
trạng thái đang chạy và trạng thái hoàn thành.

```jsx
const [progress, setProgress] = useState(0);

const [running, setRunning] = useState(false);

const [completed, setCompleted] = useState(false);
```

Sử dụng addListener để cập nhật phần trăm
trong quá trình chạy hiệu ứng.

```jsx
const listener = progressAnim.addListener(
  ({ value }) => {
    setProgress(Math.round(value));
  }
);
```

Khi hoàn thành hiệu ứng, cập nhật trạng thái
và xóa listener.

```jsx
progressAnim.removeListener(listener);

setRunning(false);

if (!finished) return;

setProgress(100);
setCompleted(true);
```

## 10. Các kỹ thuật Animation sử dụng

| Kỹ thuật | Chức năng |
|---|---|
| Animated.Value | Khởi tạo giá trị hiệu ứng |
| Animated.View | Hiển thị thành phần chuyển động |
| Animated.timing | Chuyển động theo thời gian |
| Animated.spring | Tạo hiệu ứng đàn hồi |
| Animated.sequence | Chạy hiệu ứng lần lượt |
| Animated.parallel | Chạy nhiều hiệu ứng đồng thời |
| interpolate | Chuyển giá trị thành chiều rộng |
| Opacity | Hiệu ứng xuất hiện |
| Scale | Hiệu ứng phóng to, thu nhỏ |
| TranslateY | Hiệu ứng di chuyển |
| Easing.linear | Chuyển động với tốc độ đều |

## 11. Quy trình hoạt động

```text
Khởi động ứng dụng
        |
Tiến độ ban đầu 0%
        |
Nhấn Bắt đầu học tập
        |
Nút bấm thu nhỏ và phóng to
        |
Thanh tiến độ chạy từ 0% đến 100%
        |
Cập nhật trạng thái 5 nhiệm vụ
        |
Tiến độ đạt 100%
        |
Hiển thị thông báo hoàn thành
        |
Opacity + Scale + TranslateY
        |
Nhấn Bắt đầu lại
```

## 12. So sánh trước và sau cải tiến

| Thành phần | Before | After |
|---|---|---|
| Giao diện | Đơn giản | Hiện đại |
| Màu sắc | Trắng, xanh dương | Tím Indigo |
| Header | Văn bản | Logo và avatar |
| Banner | Không | Có |
| ProgressCard | Tiến độ tĩnh | Tiến độ động |
| ActionButton | Nút thông thường | Hiệu ứng Scale |
| AnimatedMessage | Xuất hiện tức thì | Hiệu ứng động |
| Danh sách nhiệm vụ | Không | Có 5 nhiệm vụ |
| Icon | Không | Có |
| Bo góc và đổ bóng | Không | Có |

## 13. Kết quả thực hiện

Ứng dụng đáp ứng các nội dung:

- Thiết kế ứng dụng theo dõi mục tiêu học tập.
- Hiển thị thẻ tiến độ.
- Có nút bắt đầu học tập.
- Có thông báo hoàn thành.
- Tách riêng ProgressCard.
- Tách riêng ActionButton.
- Tách riêng AnimatedMessage.
- Sử dụng hiệu ứng phóng to, thu nhỏ.
- Sử dụng hiệu ứng xuất hiện và di chuyển.
- Có chức năng bắt đầu lại.

Ứng dụng mô phỏng quá trình hoàn thành mục tiêu
trong 4 giây nhằm minh họa các hiệu ứng động.

**Hình ảnh kết quả:**

<img src="./images/result.png" width="350">

## 14. Kết luận

Qua bài tập, sinh viên hiểu thêm cách sử dụng
Animated API trong React Native, quản lý trạng thái
bằng useState và lưu trữ giá trị hiệu ứng bằng useRef.

Ứng dụng StudyGoal được cải tiến từ giao diện
đơn giản thành giao diện hiện đại, có hiệu ứng động
và các component có khả năng tái sử dụng.

---

**Sinh viên thực hiện: Cao Văn Thượng**

**Ứng dụng: AnimateApp**
