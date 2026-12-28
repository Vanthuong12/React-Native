# BÀI TẬP 6: ỨNG DỤNG QUẢN LÝ GHI CHÚ OFFLINE (OfflineNoteApp)

**Sinh viên:** Cao Văn Thượng  
**Môn học:** Bài 3 – Sử dụng các API (Application Programming Interface)  
**Tên bài nộp:** OfflineNoteApp

## 1. Mục tiêu

Xây dựng ứng dụng quản lý ghi chú offline kết hợp `AsyncStorage`, `AppState`, `Clipboard`, `Keyboard`, `PanResponder` và `Alert` (kèm `Modal` xác nhận trên Web).

## 2. Các chức năng đã thực hiện

- Thêm, sửa, xóa, tìm kiếm và phân loại ghi chú (`Học tập`, `Công việc`, `Cá nhân`).
- Tự động lưu bản nháp đang soạn khi ứng dụng chuyển xuống `background` và khôi phục khi mở lại.
- Sao chép nội dung ghi chú và dán nội dung từ Clipboard.
- Vuốt sang trái để xóa, vuốt sang phải để đánh dấu ghi chú quan trọng bằng `PanResponder`.
- Hiển thị hộp thoại xác nhận trước khi xóa.
- Lưu trữ bền vững để dữ liệu không bị mất khi đóng ứng dụng.

## 3. Link ứng dụng Expo

[OfflineNoteApp trên Expo Snack](https://snack.expo.dev/@vanthuong/offlinenoteapp)

## 4. Hình ảnh minh chứng

| Tên file | Nội dung |
|---|---|
| `create-filter.png` | Thêm ghi chú, tìm kiếm và lọc theo danh mục |
| `draft-restore.png` | Tự động lưu và khôi phục bản nháp sau khi chuyển nền |
| `clipboard-swipe.png` | Sao chép/dán Clipboard & thao tác vuốt đánh dấu/xóa |
| `delete-confirm.png` | Hộp thoại xác nhận trước khi xóa ghi chú |

![Thêm và lọc ghi chú](images/create-filter.png)


![Khôi phục bản nháp](images/draft-restore.png)


![Clipboard và vuốt thẻ](images/clipboard-swipe.png)


![Xác nhận xóa](images/delete-confirm.png)


## 5. Kết luận

Ứng dụng OfflineNoteApp đã thực hiện được các chức năng:
- Thêm, sửa, xóa, tìm kiếm và phân loại ghi chú.
- Tự động lưu và khôi phục bản nháp khi chuyển `background` / mở lại ứng dụng.
- Sao chép và dán nội dung qua Clipboard.
- Vuốt trái xóa, vuốt phải đánh dấu quan trọng bằng `PanResponder` và xác nhận trước khi xóa.
- Lưu trữ offline qua `AsyncStorage` (kèm fallback `localStorage` trên Web).

**Sinh viên thực hiện: Cao Văn Thượng**
