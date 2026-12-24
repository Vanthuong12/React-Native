# BÀI TẬP 10: ỨNG DỤNG GIỎ HÀNG MINI VỚI REDUX (MiniCartApp)

**Sinh viên:** Cao Văn Thượng  
**Môn học:** Bài 2 – Xây dựng giao diện ứng dụng với React Native  
**Tên bài nộp:** MiniCartApp

## 1. Mục tiêu

Xây dựng ứng dụng mua sắm nhiều màn hình, sử dụng Redux (`@reduxjs/toolkit` + `react-redux`) quản lý trạng thái giỏ hàng xuyên suốt quá trình chuyển màn hình.

## 2. Giới thiệu ứng dụng

MiniCartApp cho phép người dùng duyệt danh sách 8 sản phẩm, xem chi tiết, thêm/tăng/giảm/xóa sản phẩm trong giỏ hàng, theo dõi số lượng trên biểu tượng giỏ hàng và thanh toán giả lập.

## 3. Các chức năng theo yêu cầu

- Danh sách ít nhất 8 sản phẩm.
- Màn hình xem chi tiết sản phẩm.
- Thêm sản phẩm vào giỏ hàng.
- Tăng, giảm số lượng và xóa sản phẩm khỏi giỏ.
- Tự động tính tổng số lượng và tổng tiền.
- Hiển thị số lượng sản phẩm trên biểu tượng giỏ hàng (`CartBadge`).
- Dùng Redux quản lý dữ liệu giỏ hàng khi chuyển màn hình.
- Màn hình thanh toán giả lập hiển thị thông báo đặt hàng thành công.

## 4. Các Component bắt buộc

- **ProductCard:** Thẻ hiển thị sản phẩm trong lưới danh sách.
- **ProductDetail:** Xem chi tiết, số lượng đang có trong giỏ và thêm vào giỏ.
- **CartItem:** Điều chỉnh số lượng (`+`/`-`) và xóa sản phẩm.
- **CartBadge:** Hiển thị tổng số lượng sản phẩm trên giỏ hàng.
- **CartSummary:** Tổng số lượng, tổng tiền và nút chuyển sang thanh toán.

## 5. Kỹ thuật sử dụng

- Redux Toolkit (`configureStore`, `createSlice`, `Provider`, `useSelector`, `useDispatch`).
- FlatList & Flexbox.

## 6. Link ứng dụng Expo

[MiniCartApp trên Expo Snack](https://snack.expo.dev/@vanthuong/MiniCartApp)

## 7. Hình ảnh minh chứng

| Tên file | Nội dung |
|---|---|
| `products.png` | Danh sách 8 sản phẩm & biểu tượng giỏ hàng |
| `detail.png` | Màn hình chi tiết sản phẩm |
| `cart.png` | Giỏ hàng, tổng kết & thanh toán giả lập |

### 7.1. Danh sách sản phẩm (ProductCard & CartBadge)
![Danh sách sản phẩm MiniCartApp](images/products.png)

### 7.2. Chi tiết sản phẩm (ProductDetail)
![Chi tiết sản phẩm MiniCartApp](images/detail.png)

### 7.3. Giỏ hàng & Thanh toán (CartItem & CartSummary)
![Giỏ hàng MiniCartApp](images/cart.png)

## 8. Kết luận

MiniCartApp đáp ứng đầy đủ các yêu cầu của Bài tập 10 với kiến trúc Redux rõ ràng, đồng bộ số lượng và tổng tiền giữa mọi màn hình.

**Sinh viên thực hiện: Cao Văn Thượng**