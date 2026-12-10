
# BÀI TẬP 3: THIẾT KẾ DANH SÁCH SẢN PHẨM CÓ THỂ TÁI SỬ DỤNG

## 1. Thông tin sinh viên

- Họ và tên: Cao Văn Thượng
- Môn học: Lập trình React Native
- Bài 02: Xây dựng giao diện ứng dụng với React Native
- Bài tập 03: Thiết kế danh sách sản phẩm có thể tái sử dụng
- Tên ứng dụng: ProductApp

## 2. Link ứng dụng Expo

[ProductApp - Expo Snack](https://snack.expo.dev/@vanthuong/productapp)

## 3. Giới thiệu ứng dụng

ProductApp là ứng dụng bán thiết bị công nghệ được xây dựng
bằng React Native với tên cửa hàng TechStore.

Ứng dụng hiển thị danh sách 6 sản phẩm với đầy đủ hình ảnh,
tên sản phẩm, giá bán và mô tả.

Giao diện được thiết kế theo phong cách hiện đại, sử dụng
màu xanh tím chủ đạo, các thẻ sản phẩm bo góc, bố cục
hai cột và các biểu tượng trực quan.

## 4. Các component sử dụng

| Component | Chức năng |
|---|---|
| ProductCard | Hiển thị thông tin sản phẩm thông qua props |
| Header | Hiển thị tên cửa hàng và thông tin ứng dụng |
| Banner | Hiển thị nội dung giới thiệu cửa hàng |
| CategoryMenu | Lọc sản phẩm theo danh mục |
| App | Quản lý dữ liệu và kết hợp các component |

## 5. Các thành phần React Native sử dụng

- View: Xây dựng bố cục giao diện.
- Text: Hiển thị tên, giá và mô tả sản phẩm.
- Image: Hiển thị hình ảnh sản phẩm.
- FlatList: Kết xuất danh sách sản phẩm.
- TextInput: Nhập từ khóa tìm kiếm.
- ScrollView: Cuộn danh sách danh mục.
- TouchableOpacity: Xử lý thao tác nhấn.
- StyleSheet: Định dạng giao diện.
- Ionicons: Hiển thị biểu tượng.
- useState: Quản lý trạng thái ứng dụng.
- Props: Truyền dữ liệu vào component ProductCard.

## 6. Giao diện trước và sau khi cải thiện

| Before | After |
|---|---|
| <img src="images/before.png" width="300"> | <img src="images/after.png" width="300"> |

### Bảng so sánh giao diện

| Thành phần | Before | After |
|---|---|---|
| Màu nền | Trắng | Xanh tím nhạt |
| Header | Văn bản đơn giản | Logo và tên cửa hàng |
| ProductCard | Khung viền vuông | Bo góc và đổ bóng |
| FlatList | Danh sách một cột | Danh sách hai cột |
| Image | Hình chữ nhật | Hình ảnh bo góc |
| Giá sản phẩm | Chữ thông thường | Chữ đậm màu xanh tím |
| Banner | Không có | Banner giới thiệu |
| Tìm kiếm | Không có | Thanh tìm kiếm sản phẩm |
| Danh mục | Không có | Bộ lọc danh mục |

## 7. Các thay đổi trong component và giao diện

### 7.1. Thay đổi màu nền ứng dụng

#### Before

```jsx
container: {
  flex: 1,
  backgroundColor: '#FFFFFF',
  paddingTop: StatusBar.currentHeight || 44,
},
```

#### After

```jsx
container: {
  flex: 1,
  backgroundColor: '#F5F6FC',
  paddingTop: StatusBar.currentHeight || 44,
},
```

Màu nền được chuyển từ trắng sang xanh tím nhạt,
giúp làm nổi bật các thẻ sản phẩm.

### 7.2. Component Header

#### Before

```jsx
function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>
        ProductApp
      </Text>
      <Text>Cửa hàng thiết bị công nghệ</Text>
      <Text>Cao Văn Thượng</Text>
    </View>
  );
}
```

#### After

```jsx
<View style={styles.logo}>
  <Ionicons
    name="bag-handle-outline"
    size={25}
    color="#FFFFFF"
  />
</View>

<View style={styles.headerInfo}>
  <Text style={styles.appName}>
    TechStore.
  </Text>

  <Text style={styles.author}>
    ProductApp · Cao Văn Thượng
  </Text>
</View>
```

#### Thay đổi

- Thêm logo cửa hàng.
- Tùy chỉnh kích thước và độ đậm của chữ.
- Sắp xếp các thành phần theo chiều ngang.
- Sử dụng màu sắc đồng bộ với giao diện.

### 7.3. Component ProductCard

ProductCard là component có thể tái sử dụng để hiển thị
thông tin của nhiều sản phẩm khác nhau.

#### Nhận dữ liệu thông qua props

```jsx
function ProductCard({
  name,
  price,
  description,
  image,
  category,
  onAdd,
}) {
```

Các props được sử dụng:

| Props | Ý nghĩa |
|---|---|
| name | Tên sản phẩm |
| price | Giá sản phẩm |
| description | Mô tả sản phẩm |
| image | Đường dẫn hình ảnh |
| category | Danh mục sản phẩm |
| onAdd | Hàm xử lý khi nhấn nút thêm |

#### Định dạng ProductCard trước khi cải thiện

```jsx
productCard: {
  borderWidth: 1,
  borderColor: '#999999',
  padding: 10,
  marginBottom: 15,
},
```

#### Định dạng ProductCard sau khi cải thiện

```jsx
productCard: {
  flex: 1,
  maxWidth: '49%',
  backgroundColor: '#FFFFFF',
  borderRadius: 18,
  padding: 9,
  elevation: 3,
  shadowColor: '#1E293B',
  shadowOpacity: 0.06,
  shadowRadius: 8,
  shadowOffset: {
    width: 0,
    height: 3,
  },
},
```

#### Thay đổi

- Bo góc thẻ sản phẩm.
- Thêm hiệu ứng đổ bóng.
- Điều chỉnh kích thước thẻ.
- Sắp xếp nội dung rõ ràng.
- Tái sử dụng cùng một component cho 6 sản phẩm.

### 7.4. Thay đổi hình ảnh sản phẩm

#### Before

```jsx
productImage: {
  width: '100%',
  height: 130,
  marginBottom: 10,
},
```

#### After

```jsx
imageBox: {
  height: 135,
  backgroundColor: '#F1F5F9',
  borderRadius: 12,
  overflow: 'hidden',
  alignItems: 'center',
  justifyContent: 'center',
},

productImage: {
  width: '100%',
  height: '100%',
},
```

Hình ảnh được đặt trong khung bo góc, giúp giao diện
đồng nhất và đẹp mắt hơn.

### 7.5. Thay đổi cách hiển thị giá sản phẩm

#### Before

```jsx
price: {
  fontSize: 14,
  marginBottom: 5,
},
```

#### After

```jsx
price: {
  fontSize: 14,
  fontWeight: 'bold',
  color: '#4F46E5',
},
```

#### Định dạng giá tiền Việt Nam

```jsx
const formatPrice = price =>
  price.toLocaleString('vi-VN') + 'đ';
```

Giá sản phẩm được hiển thị bằng chữ đậm màu xanh tím
và định dạng theo đơn vị tiền Việt Nam.

### Hình ảnh ProductCard sau khi cải thiện

<img src="images/productcard.png" width="350">

### 7.6. Kết xuất danh sách bằng FlatList

#### Before

```jsx
<FlatList
  data={products}
  keyExtractor={item => item.id}
  renderItem={({ item }) => (
    <ProductCard
      name={item.name}
      price={item.price}
      description={item.description}
      image={item.image}
    />
  )}
/>
```

#### After

```jsx
<FlatList
  data={filteredProducts}
  keyExtractor={item => item.id}
  numColumns={2}
  columnWrapperStyle={styles.productRow}
  showsVerticalScrollIndicator={false}

  renderItem={({ item }) => (
    <ProductCard
      name={item.name}
      price={item.price}
      description={item.description}
      image={item.image}
      category={item.category}
      onAdd={() => setCartCount(count => count + 1)}
    />
  )}
/>
```

#### Thay đổi

- Chuyển danh sách từ một cột sang hai cột.
- Truyền dữ liệu sản phẩm thông qua props.
- Sử dụng id làm khóa cho từng sản phẩm.
- Hiển thị danh sách theo kết quả tìm kiếm và bộ lọc.
- Tăng khả năng tái sử dụng component.

### 7.7. Component Banner

Banner được bổ sung để giới thiệu cửa hàng và tạo
điểm nhấn cho trang chủ.

```jsx
function Banner() {
  return (
    <View style={styles.banner}>
      <View style={styles.circleOne} />
      <View style={styles.circleTwo} />

      <View style={styles.bannerContent}>
        <Text style={styles.bannerLabel}>
          KHÁM PHÁ CÔNG NGHỆ
        </Text>

        <Text style={styles.bannerTitle}>
          Nâng cấp trải nghiệm.
        </Text>

        <Text style={styles.bannerDescription}>
          Thiết bị hiện đại cho cuộc sống của bạn.
        </Text>
      </View>

      <Ionicons
        name="headset-outline"
        size={76}
        color="#C7D2FE"
      />
    </View>
  );
}
```

Banner sử dụng nền xanh tím, chữ trắng, biểu tượng
tai nghe và các họa tiết trang trí.

### 7.8. Chức năng tìm kiếm sản phẩm

Sử dụng TextInput và useState để quản lý từ khóa tìm kiếm.

```jsx
const [search, setSearch] = useState('');
```

```jsx
<TextInput
  style={styles.searchInput}
  placeholder="Tìm kiếm sản phẩm..."
  placeholderTextColor="#94A3B8"
  value={search}
  onChangeText={setSearch}
/>
```

#### Xử lý tìm kiếm

```jsx
const matchSearch = product.name
  .toLowerCase()
  .includes(search.trim().toLowerCase());
```

Danh sách sản phẩm được cập nhật khi người dùng
nhập từ khóa tìm kiếm.

#### Hình ảnh minh họa

<img src="images/search.png" width="350">

### 7.9. Component CategoryMenu

CategoryMenu cho phép người dùng lọc sản phẩm
theo từng nhóm danh mục.

```jsx
const categories = [
  'Tất cả',
  'Âm thanh',
  'Phụ kiện',
  'Thiết bị',
];
```

#### Quản lý danh mục được chọn

```jsx
const [selected, setSelected] = useState('Tất cả');
```

#### Kết xuất danh mục bằng map()

```jsx
{categories.map(category => (
  <TouchableOpacity
    key={category}
    style={[
      styles.categoryButton,
      selected === category &&
        styles.activeCategory,
    ]}
    onPress={() => onSelect(category)}
  >
    <Text
      style={[
        styles.categoryText,
        selected === category &&
          styles.activeCategoryText,
      ]}
    >
      {category}
    </Text>
  </TouchableOpacity>
))}
```

#### Xử lý lọc sản phẩm

```jsx
const filteredProducts = products.filter(product => {
  const matchCategory =
    selected === 'Tất cả' ||
    product.category === selected;

  const matchSearch = product.name
    .toLowerCase()
    .includes(search.trim().toLowerCase());

  return matchCategory && matchSearch;
});
```

#### Hình ảnh minh họa

<img src="images/category.png" width="350">

## 8. Danh sách sản phẩm

| STT | Tên sản phẩm | Giá bán | Danh mục |
|---|---|---|---|
| 1 | Tai nghe Bluetooth | 590.000đ | Âm thanh |
| 2 | Bàn phím cơ | 890.000đ | Phụ kiện |
| 3 | Chuột không dây | 350.000đ | Phụ kiện |
| 4 | Đồng hồ thông minh | 1.290.000đ | Thiết bị |
| 5 | Loa Bluetooth | 690.000đ | Âm thanh |
| 6 | Điện thoại thông minh | 4.990.000đ | Thiết bị |

Dữ liệu và giá bán sản phẩm được sử dụng để minh họa
cho bài thực hành.

## 9. Kết quả hoàn thiện

Ứng dụng đáp ứng các yêu cầu của bài thực hành:

- Xây dựng giao diện cửa hàng thiết bị công nghệ.
- Hiển thị đầy đủ 6 sản phẩm.
- Có tên, hình ảnh, giá và mô tả sản phẩm.
- Tạo component ProductCard có thể tái sử dụng.
- Truyền dữ liệu thông qua props.
- Kết xuất danh sách bằng FlatList.
- Bổ sung chức năng tìm kiếm sản phẩm.
- Bổ sung chức năng lọc danh mục.
- Giao diện hiện đại, trực quan và dễ sử dụng.

<img src="images/after.png" width="350">

## 10. Kết luận

Qua bài thực hành, sinh viên hiểu được cách xây dựng
danh sách sản phẩm bằng React Native, cách tạo component
có thể tái sử dụng, truyền dữ liệu thông qua props
và kết xuất danh sách bằng FlatList.

Ứng dụng ProductApp được thiết kế với bố cục rõ ràng,
màu sắc hài hòa và đáp ứng yêu cầu của bài thực hành.

---

**Sinh viên thực hiện: Cao Văn Thượng**

