
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  FlatList,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

// DỮ LIỆU SẢN PHẨM
const products = [
  {
    id: '1',
    name: 'Tai nghe Bluetooth',
    price: 590000,
    description: 'Âm thanh sống động, kết nối không dây.',
    category: 'Âm thanh',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
  },
  {
    id: '2',
    name: 'Bàn phím cơ',
    price: 890000,
    description: 'Gõ phím êm, thiết kế hiện đại.',
    category: 'Phụ kiện',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
  },
  {
    id: '3',
    name: 'Chuột không dây',
    price: 350000,
    description: 'Thiết kế nhỏ gọn, độ nhạy cao.',
    category: 'Phụ kiện',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
  },
  {
    id: '4',
    name: 'Đồng hồ thông minh',
    price: 1290000,
    description: 'Theo dõi sức khỏe và vận động.',
    category: 'Thiết bị',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
  },
  {
    id: '5',
    name: 'Loa Bluetooth',
    price: 690000,
    description: 'Âm thanh mạnh mẽ, pin lâu.',
    category: 'Âm thanh',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
  },
  {
    id: '6',
    name: 'Điện thoại thông minh',
    price: 4990000,
    description: 'Màn hình sắc nét, hiệu năng ổn định.',
    category: 'Thiết bị',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
  },
];

const categories = [
  'Tất cả',
  'Âm thanh',
  'Phụ kiện',
  'Thiết bị',
];

// ĐỊNH DẠNG GIÁ TIỀN
const formatPrice = price =>
  price.toLocaleString('vi-VN') + 'đ';

// COMPONENT 1: PRODUCTCARD
function ProductCard({
  name,
  price,
  description,
  image,
  category,
  onAdd,
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <View style={styles.productCard}>

      {/* Hình ảnh sản phẩm */}
      <View style={styles.imageBox}>
        {imageError ? (
          <Ionicons
            name="image-outline"
            size={45}
            color="#94A3B8"
          />
        ) : (
          <Image
            source={{ uri: image }}
            style={styles.productImage}
            resizeMode="cover"
            onError={() => setImageError(true)}
          />
        )}
      </View>

      {/* Thông tin sản phẩm */}
      <View style={styles.productInfo}>
        <Text style={styles.productCategory}>
          {category}
        </Text>

        <Text
          style={styles.productName}
          numberOfLines={2}
        >
          {name}
        </Text>

        <Text
          style={styles.productDescription}
          numberOfLines={2}
        >
          {description}
        </Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>
            {formatPrice(price)}
          </Text>

          <TouchableOpacity
            style={styles.addButton}
            activeOpacity={0.7}
            onPress={onAdd}
            accessibilityLabel={`Thêm ${name} vào giỏ hàng`}
          >
            <Ionicons
              name="add"
              size={22}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

// COMPONENT 2: HEADER
function Header({ cartCount }) {
  return (
    <View style={styles.header}>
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

      <View style={styles.cartButton}>
        <Ionicons
          name="cart-outline"
          size={25}
          color="#4F46E5"
        />

        <View style={styles.cartBadge}>
          <Text style={styles.cartCount}>
            {cartCount}
          </Text>
        </View>
      </View>
    </View>
  );
}

// COMPONENT 3: BANNER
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

// COMPONENT 4: CATEGORYMENU
function CategoryMenu({ selected, onSelect }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.categoryRow}
    >
      {categories.map(category => (
        <TouchableOpacity
          key={category}
          style={[
            styles.categoryButton,
            selected === category &&
              styles.activeCategory,
          ]}
          onPress={() => onSelect(category)}
          activeOpacity={0.7}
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
    </ScrollView>
  );
}

// COMPONENT CHÍNH
export default function App() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState('Tất cả');
  const [cartCount, setCartCount] = useState(0);

  // LỌC VÀ TÌM KIẾM SẢN PHẨM
  const filteredProducts = products.filter(product => {
    const matchCategory =
      selected === 'Tất cả' ||
      product.category === selected;

    const matchSearch = product.name
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F5F6FC"
      />

      <FlatList
        data={filteredProducts}
        keyExtractor={item => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.productRow}

        ListHeaderComponent={
          <View>
            <Header cartCount={cartCount} />

            <Banner />

            {/* THANH TÌM KIẾM */}
            <View style={styles.searchBox}>
              <Ionicons
                name="search-outline"
                size={22}
                color="#94A3B8"
              />

              <TextInput
                style={styles.searchInput}
                placeholder="Tìm kiếm sản phẩm..."
                placeholderTextColor="#94A3B8"
                value={search}
                onChangeText={setSearch}
              />

              {search !== '' && (
                <TouchableOpacity
                  onPress={() => setSearch('')}
                >
                  <Ionicons
                    name="close-circle"
                    size={20}
                    color="#94A3B8"
                  />
                </TouchableOpacity>
              )}
            </View>

            <CategoryMenu
              selected={selected}
              onSelect={setSelected}
            />

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                Sản phẩm nổi bật
              </Text>

              <Text style={styles.productCount}>
                {filteredProducts.length} sản phẩm
              </Text>
            </View>
          </View>
        }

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

        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons
              name="search-outline"
              size={45}
              color="#94A3B8"
            />

            <Text style={styles.emptyText}>
              Không tìm thấy sản phẩm
            </Text>
          </View>
        }

        ListFooterComponent={
          <Text style={styles.footer}>
            ProductApp · Cao Văn Thượng
          </Text>
        }
      />
    </View>
  );
}

// ĐỊNH DẠNG GIAO DIỆN
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FC',
    paddingTop: StatusBar.currentHeight || 44,
  },

  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 30,
    width: '100%',
    maxWidth: 650,
    alignSelf: 'center',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 22,
  },

  logo: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerInfo: {
    flex: 1,
    marginLeft: 12,
  },

  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    letterSpacing: -0.8,
  },

  author: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 3,
  },

  cartButton: {
    width: 44,
    height: 44,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  cartBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    minWidth: 19,
    height: 19,
    borderRadius: 10,
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },

  cartCount: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },

  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4F46E5',
    borderRadius: 22,
    padding: 20,
    overflow: 'hidden',
    marginBottom: 20,
  },

  bannerContent: {
    flex: 1,
    marginRight: 10,
  },

  bannerLabel: {
    color: '#C7D2FE',
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.2,
    marginBottom: 10,
  },

  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    lineHeight: 30,
  },

  bannerDescription: {
    color: '#E0E7FF',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 9,
  },

  circleOne: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -50,
    right: -40,
  },

  circleTwo: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(255,255,255,0.06)',
    bottom: -75,
    left: -30,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 14,
    marginBottom: 16,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1E293B',
    marginLeft: 10,
    paddingVertical: 14,
  },

  categoryRow: {
    gap: 8,
    paddingBottom: 20,
  },

  categoryButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },

  activeCategory: {
    backgroundColor: '#4F46E5',
  },

  categoryText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },

  activeCategoryText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  productCount: {
    fontSize: 12,
    color: '#94A3B8',
  },

  productRow: {
    gap: 12,
    marginBottom: 14,
  },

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

  productInfo: {
    paddingHorizontal: 3,
    paddingTop: 11,
    paddingBottom: 3,
  },

  productCategory: {
    fontSize: 10,
    color: '#94A3B8',
    marginBottom: 5,
  },

  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E293B',
    minHeight: 38,
    lineHeight: 19,
  },

  productDescription: {
    fontSize: 11,
    color: '#64748B',
    lineHeight: 16,
    minHeight: 32,
    marginTop: 5,
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 13,
  },

  price: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4F46E5',
  },

  addButton: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyBox: {
    alignItems: 'center',
    paddingVertical: 50,
  },

  emptyText: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 12,
  },

  footer: {
    textAlign: 'center',
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 15,
  },
});

