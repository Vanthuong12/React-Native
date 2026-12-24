# BÀI TẬP 9: ỨNG DỤNG FLASHCARD HỌC TỪ VỰNG (FlashCardApp)

**Sinh viên:** Cao Văn Thượng  
**Môn học:** Bài 2 – Xây dựng giao diện ứng dụng với React Native  
**Tên bài nộp:** FlashCardApp

## 1. Mục tiêu

Vận dụng `Animated` API trong React Native để xây dựng ứng dụng học từ vựng flashcard có tương tác lật thẻ, theo dõi tiến độ học, đánh giá mức độ nhớ và hiển thị hiệu ứng hoàn thành.

## 2. Giới thiệu ứng dụng

FlashCardApp là ứng dụng học từ vựng cho phép người dùng chọn bộ từ vựng, nhấn vào thẻ để lật 3D xem nghĩa tiếng Việt, đánh dấu "Đã nhớ" / "Cần ôn tập", theo dõi tiến độ học và xem bảng tổng kết khi hoàn thành.

## 3. Các chức năng theo yêu cầu

- Thiết kế màn hình chọn bộ từ vựng.
- Hiển thị một Flashcard gồm từ tiếng Anh và nghĩa tiếng Việt.
- Nhấn thẻ để lật và hiển thị mặt còn lại bằng hiệu ứng động.
- Có nút "Tiếp theo" và "Quay lại".
- Hiển thị tiến độ học (ví dụ: `3/6` thẻ).
- Bổ sung nút "Đã nhớ" và "Cần ôn tập".
- Tạo hiệu ứng hoàn thành khi học hết bộ từ.

## 4. Các màn hình

- **Decks:** Màn hình chọn bộ từ vựng.
- **Study:** Màn hình học từ vựng, lật thẻ và điều khiển tiến độ.
- **ResultSummary:** Màn hình tổng kết và hiệu ứng hoàn thành bộ từ.

## 5. Các Component bắt buộc

- **DeckCard:** Thẻ hiển thị thông tin và tiến độ của từng bộ từ vựng.
- **Flashcard:** Thẻ từ vựng lật 3D bằng `Animated.spring` (`rotateY`).
- **ProgressBar:** Thanh và chỉ số tiến độ học (`Animated.timing`).
- **StudyControls:** Cụm nút "Đã nhớ", "Cần ôn tập", "Quay lại" và "Tiếp theo".
- **ResultSummary:** Màn hình tổng kết kết quả và nút ôn lại từ cần nhớ.

## 6. Kỹ thuật sử dụng

- Animated API (`Animated.spring`, `Animated.timing`, `Animated.parallel`, `interpolate`).
- FlatList.
- Pressable & State Management.
- Flexbox.

## 7. Link ứng dụng Expo

[FlashCardApp trên Expo Snack](https://snack.expo.dev/@vanthuong/FlashCardApp)

## 8. Hình ảnh minh chứng

Các ảnh chụp trực tiếp từ ứng dụng đang chạy được lưu trong thư mục `images/` của repository:

| Tên file | Nội dung |
|---|---|
| `decks.png` | Màn hình chọn bộ từ vựng (`DeckCard`) |
| `flashcard.png` | Giao diện học từ vựng, lật thẻ và nút điều khiển |
| `summary.png` | Màn hình hoàn thành và tổng kết kết quả |

### 8.1. Giao diện chọn bộ từ vựng (DeckCard)
![Chọn bộ từ FlashCardApp](images/decks.png)

### 8.2. Giao diện học và lật thẻ (Flashcard)
![Học và lật thẻ FlashCardApp](images/flashcard.png)

### 8.3. Giao diện hoàn thành bộ từ (ResultSummary)
![Hoàn thành FlashCardApp](images/summary.png)

## 9. Kết luận

FlashCardApp đáp ứng đầy đủ các yêu cầu của Bài tập 9 với hệ thống component rõ ràng, hiệu ứng lật thẻ mượt mà bằng `Animated` API và trải nghiệm ôn tập trực quan.

**Sinh viên thực hiện: Cao Văn Thượng**