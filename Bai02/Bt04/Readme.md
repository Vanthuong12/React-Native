
# BÀI TẬP 4: XÂY DỰNG ỨNG DỤNG NHIỀU MÀN HÌNH

## 1. Thông tin sinh viên

- Họ và tên: Cao Văn Thượng
- Môn học: Lập trình React Native
- Bài 2: Xây dựng giao diện ứng dụng với React Native
- Tên ứng dụng: MultiScreenApp
- Chủ đề: Ứng dụng cửa hàng công nghệ TechStore

## 2. Link ứng dụng Expo

[MultiScreenApp - Xem ứng dụng trên Expo Snack](https://snack.expo.dev/@vanthuong/multiscreenapp)

## 3. Mục tiêu bài tập

- Xây dựng ứng dụng React Native có nhiều màn hình.
- Sử dụng Stack Navigation để điều hướng.
- Truyền dữ liệu từ màn hình danh sách sang màn hình chi tiết.
- Sử dụng nút quay lại màn hình trước.
- Bổ sung Bottom Tab Navigation.
- Xây dựng các component có khả năng tái sử dụng.
- Cải thiện giao diện và trải nghiệm người dùng.

## 4. Công nghệ sử dụng

- React Native
- Expo Snack
- JavaScript
- React Navigation
- Native Stack Navigation
- Bottom Tab Navigation
- Ionicons
- FlatList
- StyleSheet
- React Hooks (useState)

## 5. Cấu trúc thư mục

```text
React-Native/
└── Bai02/
    └── Bt04/
        ├── App.js
        ├── package.json
        ├── Readme.md
        └── images/
            ├── before.png
            ├── after.png
            ├── list.png
            ├── detail.png
            ├── profile.png
            └── tab.png
```

## 6. Giao diện trước và sau cải tiến

### 6.1. Giao diện trước cải tiến (Before)

Giao diện ban đầu sử dụng các thành phần cơ bản như View, Text, TouchableOpacity và FlatList.

- Giao diện đơn giản.
- Chưa có hình ảnh sản phẩm.
- Chưa có thanh điều hướng Tab.
- Chưa có chức năng tìm kiếm và lọc sản phẩm.
- Có Stack Navigation giữa ba màn hình.

<img src="./images/before.png" width="350">

### 6.2. Giao diện sau cải tiến (After)

Giao diện được thiết kế lại theo phong cách hiện đại với màu tím Indigo làm màu chủ đạo.

- Bổ sung banner giới thiệu.
- Hiển thị danh mục sản phẩm.
- Bổ sung hình ảnh và biểu tượng.
- Sử dụng các thẻ sản phẩm bo góc.
- Bổ sung tìm kiếm và lọc sản phẩm.
- Bổ sung Tab Navigation và màn hình cá nhân.

<img src="./images/after.png" width="350">

## 7. Các component và sự thay đổi giao diện

### 7.1. HomeScreen

Màn hình trang chủ giới thiệu ứng dụng, hiển thị danh mục và các sản phẩm nổi bật.

**Code trước cải tiến:**

```jsx
<Text style={styles.title}>TechStore</Text>

<TouchableOpacity
  style={styles.button}
  onPress={() => navigation.navigate('List')}
>
  <Text style={styles.buttonText}>
    Xem danh sách sản phẩm
  </Text>
</TouchableOpacity>
```

**Code sau cải tiến:**

```jsx
<TouchableOpacity
  style={styles.exploreButton}
  onPress={() =>
    navigation.navigate('List', {
      category: 'Tất cả',
    })
  }
>
  <Text style={styles.exploreButtonText}>
    Khám phá ngay
  </Text>

  <Ionicons
    name="arrow-forward"
    size={16}
    color="#4F46E5"
  />
</TouchableOpacity>
```

**Cải tiến StyleSheet:**

```jsx
banner: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: PRIMARY,
  borderRadius: 24,
  padding: 20,
  overflow: 'hidden',
  marginBottom: 25,
},
```

**Kết quả:**

<img src="./images/after.png" width="350">

### 7.2. ProductCard

Component ProductCard có khả năng tái sử dụng để hiển thị thông tin sản phẩm.

**Code trước cải tiến:**

```jsx
function ProductCard({ product, onPress }) {
  return (
    <TouchableOpacity
      style={styles.product}
      onPress={onPress}
    >
      <Text style={styles.productName}>
        {product.name}
      </Text>

      <Text style={styles.text}>
        Giá: {product.price}
      </Text>
    </TouchableOpacity>
  );
}
```

**Code sau cải tiến:**

```jsx
function ProductCard({ product, onPress }) {
  return (
    <TouchableOpacity
      style={styles.productCard}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <ProductImage
        uri={product.image}
        style={styles.productImage}
      />

      <View style={styles.productInfo}>
        <Text style={styles.categoryText}>
          {product.category}
        </Text>

        <Text style={styles.productName}>
          {product.name}
        </Text>

        <Text
          style={styles.description}
          numberOfLines={2}
        >
          {product.description}
        </Text>

        <Text style={styles.price}>
          {formatPrice(product.price)}
        </Text>
      </View>

      <Ionicons
        name="chevron-forward"
        size={20}
        color={PRIMARY}
      />
    </TouchableOpacity>
  );
}
```

**Cải tiến StyleSheet:**

```jsx
productCard: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#FFFFFF',
  borderRadius: 18,
  padding: 12,
  marginBottom: 12,
  elevation: 2,
  shadowColor: '#1E293B',
  shadowOpacity: 0.06,
  shadowRadius: 8,
  shadowOffset: {
    width: 0,
    height: 3,
  },
},

productImage: {
  width: 90,
  height: 100,
  borderRadius: 12,
  backgroundColor: '#E2E8F0',
},
```

### 7.3. ListScreen

Màn hình hiển thị danh sách gồm 6 sản phẩm công nghệ.

Các chức năng:

- Hiển thị danh sách bằng FlatList.
- Tìm kiếm sản phẩm theo tên.
- Lọc sản phẩm theo danh mục.
- Chọn sản phẩm để xem chi tiết.

**Code trước cải tiến:**

```jsx
<FlatList
  data={products}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <ProductCard
      product={item}
      onPress={() =>
        navigation.navigate('Detail', {
          product: item,
        })
      }
    />
  )}
/>
```

**Code sau cải tiến:**

```jsx
const [search, setSearch] = useState('');

const category =
  route.params?.category || 'Tất cả';

const filteredProducts = products.filter(
  (product) =>
    (
      category === 'Tất cả' ||
      product.category === category
    ) &&
    product.name
      .toLowerCase()
      .includes(search.trim().toLowerCase())
);
```

**Hiển thị danh sách sau khi lọc:**

```jsx
<FlatList
  data={filteredProducts}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <ProductCard
      product={item}
      onPress={() =>
        navigation.navigate('Detail', {
          productId: item.id,
        })
      }
    />
  )}
/>
```

**Kết quả:**

<img src="./images/list.png" width="350">

### 7.4. DetailScreen

Màn hình hiển thị thông tin chi tiết của sản phẩm được chọn.

- Hình ảnh sản phẩm.
- Tên sản phẩm.
- Giá bán.
- Danh mục.
- Mô tả sản phẩm.
- Thông tin bảo hành và giao hàng minh họa.
- Nút quay lại.

**Code trước cải tiến:**

```jsx
const { product } = route.params;

<Text style={styles.title}>
  {product.name}
</Text>

<Text style={styles.text}>
  Giá: {product.price}
</Text>
```

**Code sau cải tiến:**

```jsx
const product = products.find(
  (item) => item.id === route.params?.productId
);
```

**Hiển thị thông tin sản phẩm:**

```jsx
<ProductImage
  uri={product.image}
  style={styles.detailImage}
/>

<Text style={styles.detailTitle}>
  {product.name}
</Text>

<Text style={styles.detailPrice}>
  {formatPrice(product.price)}
</Text>
```

**Xử lý chức năng quay lại:**

```jsx
<TouchableOpacity
  style={styles.backButton}
  onPress={() => navigation.goBack()}
>
  <Ionicons
    name="arrow-back"
    size={20}
    color="#FFFFFF"
  />

  <Text style={styles.backButtonText}>
    Quay lại
  </Text>
</TouchableOpacity>
```

**Cải tiến StyleSheet:**

```jsx
detailImage: {
  width: '100%',
  height: 270,
  borderRadius: 22,
  backgroundColor: '#E2E8F0',
  marginBottom: 20,
},

detailTitle: {
  fontSize: 27,
  fontWeight: 'bold',
  color: '#1E293B',
  marginBottom: 10,
},

detailPrice: {
  fontSize: 26,
  fontWeight: 'bold',
  color: PRIMARY,
  marginBottom: 22,
},
```

**Kết quả:**

<img src="./images/detail.png" width="350">

### 7.5. ProfileScreen

Màn hình cá nhân được bổ sung trong phiên bản After.

Hiển thị các thông tin:

- Họ và tên: Cao Văn Thượng.
- Vai trò: Sinh viên.
- Môn học: Lập trình React Native.
- Bài thực hành: Bài tập 4 - MultiScreenApp.

**Code cải tiến giao diện:**

```jsx
profileBanner: {
  backgroundColor: PRIMARY,
  borderRadius: 24,
  alignItems: 'center',
  padding: 28,
  marginBottom: 25,
},
```

**Kết quả:**

<img src="./images/profile.png" width="350">

## 8. Stack Navigation

Stack Navigation được sử dụng để chuyển đổi giữa các màn hình và quay lại màn hình trước đó.

**Code trước cải tiến:**

```jsx
<Stack.Navigator initialRouteName="Home">
  <Stack.Screen
    name="Home"
    component={HomeScreen}
  />

  <Stack.Screen
    name="List"
    component={ListScreen}
  />

  <Stack.Screen
    name="Detail"
    component={DetailScreen}
  />
</Stack.Navigator>
```

**Code sau cải tiến:**

```jsx
<NavigationContainer>
  <Stack.Navigator>
    <Stack.Screen
      name="Main"
      component={MainTabs}
      options={{ headerShown: false }}
    />

    <Stack.Screen
      name="Detail"
      component={DetailScreen}
      options={{
        title: 'Chi tiết sản phẩm',
      }}
    />
  </Stack.Navigator>
</NavigationContainer>
```

Ứng dụng kết hợp Stack Navigation với Bottom Tab Navigation để tổ chức các màn hình khoa học hơn.

## 9. Bottom Tab Navigation

Phiên bản Before chưa có thanh điều hướng Tab.

Phiên bản After bổ sung ba tab:

- Trang chủ.
- Danh sách.
- Cá nhân.

**Code bổ sung:**

```jsx
<Tab.Navigator
  screenOptions={{
    headerShown: false,
    tabBarActiveTintColor: '#4F46E5',
    tabBarInactiveTintColor: '#94A3B8',
  }}
>
  <Tab.Screen
    name="Home"
    component={HomeScreen}
    options={{ title: 'Trang chủ' }}
  />

  <Tab.Screen
    name="List"
    component={ListScreen}
    options={{ title: 'Danh sách' }}
  />

  <Tab.Screen
    name="Profile"
    component={ProfileScreen}
    options={{ title: 'Cá nhân' }}
  />
</Tab.Navigator>
```

**Kết quả:**

<img src="./images/tab.png" width="350">

## 10. Sơ đồ điều hướng

```text
NavigationContainer
        |
  Stack Navigator
        |
        +-- MainTabs
        |      |
        |      +-- HomeScreen
        |      +-- ListScreen
        |      +-- ProfileScreen
        |
        +-- DetailScreen
```

Người dùng có thể chuyển đổi giữa các tab, chọn sản phẩm để xem chi tiết và quay lại màn hình trước đó.

## 11. So sánh trước và sau cải tiến

| Thành phần | Before | After |
|---|---|---|
| Trang chủ | Đơn giản | Banner và danh mục |
| Danh sách | Tên và giá | Hình ảnh, giá và mô tả |
| Chi tiết | Văn bản | Hình ảnh và thông tin đầy đủ |
| Màu sắc | Trắng, xanh dương | Tím Indigo |
| Stack Navigation | Có | Có |
| Tab Navigation | Không | Có |
| Tìm kiếm | Không | Có |
| Lọc danh mục | Không | Có |
| Trang cá nhân | Không | Có |
| Icon | Không | Có |
| Bo góc và đổ bóng | Không | Có |

## 12. Thư viện sử dụng

Cấu hình dependencies trên Expo Snack:

```json
{
  "dependencies": {
    "@expo/vector-icons": "^15.0.2",
    "react-native-screens": "4.4.0",
    "@react-navigation/native": "7.0.14",
    "@react-navigation/bottom-tabs": "7.2.0",
    "@react-navigation/native-stack": "7.2.0",
    "react-native-safe-area-context": "~5.7.0"
  }
}
```

Lưu ý: Phiên bản react-native-screens 4.4.0 được sử dụng để tránh lỗi biên dịch gặp phải trên Expo Snack SDK 56. Phiên bản này vẫn có cảnh báo tương thích SDK.

## 13. Kết quả thực hiện

Ứng dụng được xây dựng với các nội dung:

- Thiết kế ba màn hình chính theo yêu cầu.
- Bổ sung màn hình cá nhân.
- Sử dụng Stack Navigation.
- Sử dụng Bottom Tab Navigation.
- Truyền dữ liệu giữa các màn hình.
- Xây dựng component ProductCard tái sử dụng.
- Hiển thị danh sách 6 sản phẩm.
- Bổ sung tìm kiếm và lọc danh mục.
- Cải thiện giao diện trước và sau.

## 14. Kết luận

Qua bài tập, sinh viên hiểu thêm cách xây dựng ứng dụng nhiều màn hình trong React Native, sử dụng Stack Navigation, Bottom Tab Navigation và truyền dữ liệu giữa các màn hình.

Ứng dụng TechStore được cải tiến về giao diện, bố cục, màu sắc và chức năng nhằm nâng cao trải nghiệm người dùng.

---

**Sinh viên thực hiện: Cao Văn Thượng**

**Ứng dụng: MultiScreenApp**
