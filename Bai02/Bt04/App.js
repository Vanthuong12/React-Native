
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

import {
  NavigationContainer,
} from '@react-navigation/native';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const PRIMARY = '#4F46E5';

// DỮ LIỆU SẢN PHẨM
const products = [
  {
    id: '1',
    name: 'Tai nghe Bluetooth',
    price: 590000,
    category: 'Âm thanh',
    description:
      'Âm thanh sống động, kết nối không dây tiện lợi, thiết kế hiện đại và thoải mái khi sử dụng.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
  },
  {
    id: '2',
    name: 'Bàn phím cơ',
    price: 890000,
    category: 'Phụ kiện',
    description:
      'Bàn phím cơ với thiết kế hiện đại, cảm giác gõ êm ái, phù hợp học tập và làm việc.',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600',
  },
  {
    id: '3',
    name: 'Chuột không dây',
    price: 350000,
    category: 'Phụ kiện',
    description:
      'Thiết kế nhỏ gọn, độ nhạy cao, kết nối không dây ổn định và dễ dàng mang theo.',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600',
  },
  {
    id: '4',
    name: 'Đồng hồ thông minh',
    price: 1290000,
    category: 'Thiết bị',
    description:
      'Theo dõi hoạt động thể thao, sức khỏe và hỗ trợ nhận thông báo từ điện thoại.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
  },
  {
    id: '5',
    name: 'Loa Bluetooth',
    price: 690000,
    category: 'Âm thanh',
    description:
      'Âm thanh mạnh mẽ, thiết kế nhỏ gọn, kết nối Bluetooth và thời lượng pin lâu.',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600',
  },
  {
    id: '6',
    name: 'Điện thoại thông minh',
    price: 4990000,
    category: 'Thiết bị',
    description:
      'Màn hình sắc nét, hiệu năng ổn định, đáp ứng nhu cầu học tập và giải trí.',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600',
  },
];

const formatPrice = price =>
  price.toLocaleString('vi-VN') + 'đ';

// COMPONENT HÌNH ẢNH
function ProductImage({ uri, style }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <View style={[style, styles.imageFallback]}>
        <Ionicons
          name="image-outline"
          size={35}
          color="#94A3B8"
        />
      </View>
    );
  }

  return (
    <Image
      source={{ uri }}
      style={style}
      resizeMode="cover"
      onError={() => setError(true)}
    />
  );
}

// COMPONENT HEADER
function Header({ title, subtitle, icon }) {
  return (
    <View style={styles.header}>
      <View style={styles.logo}>
        <Ionicons
          name={icon}
          size={25}
          color="#FFFFFF"
        />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.headerTitle}>
          {title}
        </Text>

        <Text style={styles.headerSubtitle}>
          {subtitle}
        </Text>
      </View>
    </View>
  );
}

// COMPONENT PRODUCTCARD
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

// MÀN HÌNH 1: HOME SCREEN
function HomeScreen({ navigation }) {
  const categories = [
    {
      name: 'Âm thanh',
      icon: 'headset-outline',
      color: '#4F46E5',
      background: '#EEF2FF',
    },
    {
      name: 'Phụ kiện',
      icon: 'hardware-chip-outline',
      color: '#0284C7',
      background: '#E0F2FE',
    },
    {
      name: 'Thiết bị',
      icon: 'phone-portrait-outline',
      color: '#059669',
      background: '#ECFDF5',
    },
  ];

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top']}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Header
          title="TechStore."
          subtitle="MultiScreenApp · Cao Văn Thượng"
          icon="bag-handle-outline"
        />

        <Text style={styles.greeting}>
          Xin chào, Thượng! 👋
        </Text>

        <View style={styles.banner}>
          <View style={styles.circle} />

          <View style={{ flex: 1 }}>
            <Text style={styles.bannerLabel}>
              KHÁM PHÁ CÔNG NGHỆ
            </Text>

            <Text style={styles.bannerTitle}>
              Nâng cấp trải nghiệm.
            </Text>

            <Text style={styles.bannerDescription}>
              Thiết bị hiện đại cho cuộc sống của bạn.
            </Text>

            <TouchableOpacity
              style={styles.exploreButton}
              onPress={() =>
                navigation.navigate('List', {
                  category: 'Tất cả',
                })
              }
            >
              <Text style={styles.exploreText}>
                Khám phá ngay
              </Text>

              <Ionicons
                name="arrow-forward"
                size={16}
                color={PRIMARY}
              />
            </TouchableOpacity>
          </View>

          <Ionicons
            name="headset-outline"
            size={65}
            color="#C7D2FE"
          />
        </View>

        <Text style={styles.sectionTitle}>
          Danh mục sản phẩm
        </Text>

        <View style={styles.categoryRow}>
          {categories.map(item => (
            <TouchableOpacity
              key={item.name}
              style={styles.categoryCard}
              onPress={() =>
                navigation.navigate('List', {
                  category: item.name,
                })
              }
            >
              <View
                style={[
                  styles.categoryIcon,
                  {
                    backgroundColor: item.background,
                  },
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={25}
                  color={item.color}
                />
              </View>

              <Text style={styles.categoryName}>
                {item.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>
            Sản phẩm nổi bật
          </Text>

          <TouchableOpacity
            onPress={() =>
              navigation.navigate('List', {
                category: 'Tất cả',
              })
            }
          >
            <Text style={styles.linkText}>
              Xem tất cả
            </Text>
          </TouchableOpacity>
        </View>

        {products.slice(0, 2).map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onPress={() =>
              navigation.navigate('Detail', {
                productId: product.id,
              })
            }
          />
        ))}

        <Text style={styles.footer}>
          MultiScreenApp · Cao Văn Thượng
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

// MÀN HÌNH 2: LIST SCREEN
function ListScreen({ navigation, route }) {
  const [search, setSearch] = useState('');

  const category =
    route.params?.category || 'Tất cả';

  const filteredProducts = products.filter(
    product =>
      (category === 'Tất cả' ||
        product.category === category) &&
      product.name
        .toLowerCase()
        .includes(search.trim().toLowerCase())
  );

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top']}
    >
      <FlatList
        data={filteredProducts}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"

        ListHeaderComponent={
          <View>
            <Header
              title="Sản phẩm"
              subtitle="Khám phá thiết bị công nghệ"
              icon="grid-outline"
            />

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

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={
                styles.filterRow
              }
            >
              {[
                'Tất cả',
                'Âm thanh',
                'Phụ kiện',
                'Thiết bị',
              ].map(item => (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.filterButton,
                    category === item &&
                      styles.activeFilter,
                  ]}
                  onPress={() =>
                    navigation.setParams({
                      category: item,
                    })
                  }
                >
                  <Text
                    style={{
                      color:
                        category === item
                          ? '#FFFFFF'
                          : '#64748B',
                      fontSize: 12,
                    }}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.productCount}>
              {filteredProducts.length} sản phẩm
            </Text>
          </View>
        }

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

        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons
              name="search-outline"
              size={45}
              color="#94A3B8"
            />
            <Text style={styles.description}>
              Không tìm thấy sản phẩm
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

// MÀN HÌNH 3: DETAIL SCREEN
function DetailScreen({ navigation, route }) {
  const product = products.find(
    item => item.id === route.params?.productId
  );

  if (!product) {
    return (
      <View style={styles.emptyBox}>
        <Text>Không tìm thấy sản phẩm</Text>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>
            Quay lại
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView
      style={styles.container}
      edges={['bottom']}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ProductImage
          uri={product.image}
          style={styles.detailImage}
        />

        <View style={styles.detailCategory}>
          <Text style={styles.detailCategoryText}>
            {product.category.toUpperCase()}
          </Text>
        </View>

        <Text style={styles.detailTitle}>
          {product.name}
        </Text>

        <Text style={styles.detailPrice}>
          {formatPrice(product.price)}
        </Text>

        <View style={styles.detailCard}>
          <Text style={styles.sectionTitle}>
            Mô tả sản phẩm
          </Text>

          <Text style={styles.detailDescription}>
            {product.description}
          </Text>
        </View>

        <View style={styles.detailCard}>
          <View style={styles.benefitRow}>
            <View style={styles.benefitIcon}>
              <Ionicons
                name="shield-checkmark-outline"
                size={23}
                color="#059669"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.benefitTitle}>
                Bảo hành 12 tháng
              </Text>

              <Text style={styles.description}>
                Hỗ trợ khách hàng
              </Text>
            </View>
          </View>

          <View style={styles.benefitRow}>
            <View style={styles.benefitIcon}>
              <Ionicons
                name="car-outline"
                size={23}
                color={PRIMARY}
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.benefitTitle}>
                Giao hàng toàn quốc
              </Text>

              <Text style={styles.description}>
                Nhanh chóng và tiện lợi
              </Text>
            </View>
          </View>
        </View>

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
      </ScrollView>
    </SafeAreaView>
  );
}

// MÀN HÌNH 4: PROFILE SCREEN
function ProfileScreen() {
  const information = [
    {
      icon: 'person-outline',
      label: 'Họ và tên',
      value: 'Cao Văn Thượng',
    },
    {
      icon: 'school-outline',
      label: 'Vai trò',
      value: 'Sinh viên',
    },
    {
      icon: 'code-slash-outline',
      label: 'Môn học',
      value: 'Lập trình React Native',
    },
    {
      icon: 'layers-outline',
      label: 'Bài thực hành',
      value: 'Bài tập 4 - MultiScreenApp',
    },
  ];

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top']}
    >
      <ScrollView
        contentContainerStyle={styles.content}
      >
        <Header
          title="Cá nhân"
          subtitle="Thông tin sinh viên"
          icon="person-outline"
        />

        <View style={styles.profileBanner}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              VT
            </Text>
          </View>

          <Text style={styles.profileName}>
            Cao Văn Thượng
          </Text>

          <Text style={styles.profileRole}>
            Sinh viên
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          Thông tin cá nhân
        </Text>

        <View style={styles.detailCard}>
          {information.map(item => (
            <View
              key={item.label}
              style={styles.profileRow}
            >
              <View style={styles.benefitIcon}>
                <Ionicons
                  name={item.icon}
                  size={22}
                  color={PRIMARY}
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.description}>
                  {item.label}
                </Text>

                <Text style={styles.benefitTitle}>
                  {item.value}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <Text style={styles.footer}>
          MultiScreenApp · Phiên bản 1.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

// TAB NAVIGATION
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: PRIMARY,
        tabBarInactiveTintColor: '#94A3B8',

        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E2E8F0',
          paddingTop: 6,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },

        tabBarIcon: ({ focused, color, size }) => {
          const icons = {
            Home: focused
              ? 'home'
              : 'home-outline',

            List: focused
              ? 'grid'
              : 'grid-outline',

            Profile: focused
              ? 'person'
              : 'person-outline',
          };

          return (
            <Ionicons
              name={icons[route.name]}
              size={size}
              color={color}
            />
          );
        },
      })}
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
  );
}

// STACK NAVIGATION
export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />

      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerTintColor: PRIMARY,
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            headerShadowVisible: false,
            headerStyle: {
              backgroundColor: '#F5F6FC',
            },
          }}
        >
          <Stack.Screen
            name="Main"
            component={MainTabs}
            options={{
              headerShown: false,
            }}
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
    </SafeAreaProvider>
  );
}

// ĐỊNH DẠNG GIAO DIỆN
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FC',
  },

  content: {
    padding: 18,
    paddingBottom: 30,
    width: '100%',
    maxWidth: 650,
    alignSelf: 'center',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 22,
  },

  logo: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  headerSubtitle: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 3,
  },

  greeting: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 14,
  },

  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: PRIMARY,
    borderRadius: 24,
    padding: 20,
    overflow: 'hidden',
    marginBottom: 25,
  },

  circle: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.08)',
    right: -65,
    top: -40,
  },

  bannerLabel: {
    fontSize: 10,
    color: '#C7D2FE',
    fontWeight: '600',
    letterSpacing: 1,
    marginBottom: 10,
  },

  bannerTitle: {
    fontSize: 25,
    lineHeight: 31,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  bannerDescription: {
    fontSize: 12,
    lineHeight: 19,
    color: '#E0E7FF',
    marginTop: 10,
  },

  exploreButton: {
    backgroundColor: '#FFFFFF',
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    padding: 11,
    borderRadius: 10,
    marginTop: 18,
  },

  exploreText: {
    color: PRIMARY,
    fontSize: 12,
    fontWeight: 'bold',
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 14,
  },

  sectionRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },

  linkText: {
    color: PRIMARY,
    fontSize: 12,
    fontWeight: '600',
  },

  categoryRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 25,
  },

  categoryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
  },

  categoryIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },

  categoryName: {
    fontSize: 12,
    color: '#334155',
    fontWeight: '600',
  },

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

  imageFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E2E8F0',
  },

  productInfo: {
    flex: 1,
    marginHorizontal: 12,
  },

  categoryText: {
    fontSize: 10,
    color: '#94A3B8',
    marginBottom: 5,
  },

  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  description: {
    fontSize: 12,
    lineHeight: 18,
    color: '#64748B',
    marginTop: 4,
  },

  price: {
    fontSize: 15,
    fontWeight: 'bold',
    color: PRIMARY,
    marginTop: 8,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 15,
  },

  searchInput: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 10,
    color: '#1E293B',
    fontSize: 14,
  },

  filterRow: {
    gap: 8,
    paddingBottom: 18,
  },

  filterButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },

  activeFilter: {
    backgroundColor: PRIMARY,
  },

  productCount: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 14,
  },

  detailImage: {
    width: '100%',
    height: 270,
    borderRadius: 22,
    backgroundColor: '#E2E8F0',
    marginBottom: 20,
  },

  detailCategory: {
    backgroundColor: '#EEF2FF',
    borderRadius: 8,
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginBottom: 12,
  },

  detailCategoryText: {
    color: PRIMARY,
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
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

  detailCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 17,
    marginBottom: 15,
  },

  detailDescription: {
    fontSize: 14,
    lineHeight: 23,
    color: '#64748B',
  },

  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 9,
  },

  benefitIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },

  benefitTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },

  backButton: {
    backgroundColor: PRIMARY,
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 5,
  },

  backButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  profileBanner: {
    backgroundColor: PRIMARY,
    borderRadius: 24,
    alignItems: 'center',
    padding: 28,
    marginBottom: 25,
  },

  avatar: {
    width: 85,
    height: 85,
    borderRadius: 43,
    backgroundColor: '#818CF8',
    borderWidth: 3,
    borderColor: '#C7D2FE',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },

  avatarText: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
  },

  profileName: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  profileRole: {
    color: '#C7D2FE',
    fontSize: 14,
    marginTop: 6,
  },

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },

  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    gap: 10,
  },

  footer: {
    fontSize: 11,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 15,
  },
});
