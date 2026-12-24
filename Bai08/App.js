
import 'react-native-gesture-handler';
import React, { createContext, useContext, useState } from 'react';
import {
  View, Text, Image, ScrollView, FlatList,
  StyleSheet, Pressable, TextInput
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

const FavoriteContext = createContext();

const destinations = [
  {
    id: '1',
    name: 'Vịnh Hạ Long',
    location: 'Quảng Ninh, Việt Nam',
    price: '1.500.000đ',
    category: 'Biển',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=800',
    description: 'Vịnh Hạ Long nổi tiếng với hàng nghìn hòn đảo đá vôi tuyệt đẹp, là điểm đến du lịch nổi tiếng của Việt Nam.'
  },
  {
    id: '2',
    name: 'Đà Lạt',
    location: 'Lâm Đồng, Việt Nam',
    price: '1.200.000đ',
    category: 'Núi',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800',
    description: 'Đà Lạt là thành phố ngàn hoa với khí hậu mát mẻ, phong cảnh lãng mạn và nhiều địa điểm tham quan hấp dẫn.'
  },
  {
    id: '3',
    name: 'Đà Nẵng',
    location: 'Đà Nẵng, Việt Nam',
    price: '1.800.000đ',
    category: 'Biển',
    image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800',
    description: 'Đà Nẵng hấp dẫn với bãi biển đẹp, cầu Rồng và nhiều địa điểm vui chơi nổi tiếng.'
  },
  {
    id: '4',
    name: 'Phú Quốc',
    location: 'Kiên Giang, Việt Nam',
    price: '2.500.000đ',
    category: 'Biển',
    image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=800',
    description: 'Phú Quốc nổi bật với biển xanh, cát trắng và những khu nghỉ dưỡng tuyệt đẹp.'
  },
  {
    id: '5',
    name: 'Sa Pa',
    location: 'Lào Cai, Việt Nam',
    price: '1.600.000đ',
    category: 'Núi',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
    description: 'Sa Pa có núi non hùng vĩ, ruộng bậc thang và bản sắc văn hóa dân tộc đặc sắc.'
  },
  {
    id: '6',
    name: 'Hội An',
    location: 'Quảng Nam, Việt Nam',
    price: '1.400.000đ',
    category: 'Thành phố',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=800',
    description: 'Hội An là phố cổ nổi tiếng với những ngôi nhà cổ, đèn lồng và nét văn hóa truyền thống.'
  }
];

// COMPONENT: TravelHeader
function TravelHeader({ navigation, title = 'TravellingApp' }) {
  return (
    <View style={styles.header}>
      <Pressable onPress={() => navigation.openDrawer()}>
        <Ionicons name="menu" size={28} color="#fff" />
      </Pressable>
      <Text style={styles.headerTitle}>{title}</Text>
      <Ionicons name="airplane" size={25} color="#fff" />
    </View>
  );
}

// COMPONENT: CategoryList
function CategoryList({ selected, onSelect }) {
  const categories = ['Tất cả', 'Biển', 'Núi', 'Thành phố'];

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}
      style={{ marginVertical: 15 }}>
      {categories.map(item => (
        <Pressable key={item}
          onPress={() => onSelect(item)}
          style={[
            styles.category,
            selected === item && styles.categoryActive
          ]}>
          <Text style={{
            color: selected === item ? '#fff' : '#24594F',
            fontWeight: 'bold'
          }}>{item}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

// COMPONENT: DestinationCard
function DestinationCard({ item, onPress }) {
  const { favorites, toggleFavorite } = useContext(FavoriteContext);
  const isFavorite = favorites.some(f => f.id === item.id);

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View>
        <Image source={{ uri: item.image }} style={styles.cardImage} />
        <Pressable
          style={styles.heart}
          onPress={() => toggleFavorite(item)}>
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={23}
            color={isFavorite ? '#E74C3C' : '#fff'}
          />
        </Pressable>
      </View>
      <View style={styles.cardInfo}>
        <Text style={styles.cardName}>{item.name}</Text>
        <Text style={styles.location}>
          <Ionicons name="location-outline" size={14} /> {item.location}
        </Text>
        <Text style={styles.price}>Từ {item.price}</Text>
      </View>
    </Pressable>
  );
}

// COMPONENT: FavoriteCard
function FavoriteCard({ item, onPress }) {
  return <DestinationCard item={item} onPress={onPress} />;
}

// COMPONENT: ProfileInfo
function ProfileInfo({ icon, label, value }) {
  return (
    <View style={styles.profileRow}>
      <Ionicons name={icon} size={23} color="#168675" />
      <View style={{ marginLeft: 15 }}>
        <Text style={styles.profileLabel}>{label}</Text>
        <Text style={styles.profileValue}>{value}</Text>
      </View>
    </View>
  );
}

// HOME SCREEN
function HomeScreen({ navigation }) {
  const [category, setCategory] = useState('Tất cả');
  const [search, setSearch] = useState('');

  const filtered = destinations.filter(item =>
    (category === 'Tất cả' || item.category === category) &&
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.screen}>
      <TravelHeader navigation={navigation} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.welcome}>
          <Text style={styles.welcomeSmall}>KHÁM PHÁ THẾ GIỚI</Text>
          <Text style={styles.welcomeTitle}>Đi để trải nghiệm!</Text>
          <Text style={styles.welcomeDesc}>
            Khám phá những địa điểm tuyệt đẹp cùng chúng tôi.
          </Text>
        </View>

        <View style={styles.searchBox}>
          <Ionicons name="search" size={21} color="#777" />
          <TextInput
            placeholder="Tìm địa điểm du lịch..."
            value={search}
            onChangeText={setSearch}
            style={{ flex: 1, marginLeft: 10 }}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Danh mục du lịch</Text>
          <CategoryList selected={category} onSelect={setCategory} />

          <Text style={styles.sectionTitle}>Điểm đến nổi bật</Text>
          <FlatList
            data={filtered}
            scrollEnabled={false}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <DestinationCard
                item={item}
                onPress={() => navigation.navigate('DestinationDetail', { item })}
              />
            )}
            ListEmptyComponent={
              <Text style={{ padding: 20 }}>Không tìm thấy địa điểm.</Text>
            }
          />
        </View>
      </ScrollView>
    </View>
  );
}

// FAVORITES SCREEN
function FavoritesScreen({ navigation }) {
  const { favorites } = useContext(FavoriteContext);

  return (
    <View style={styles.screen}>
      <TravelHeader navigation={navigation} title="Yêu thích" />
      <ScrollView>
        <Text style={styles.pageTitle}>Địa điểm yêu thích ❤️</Text>
        {favorites.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="heart-outline" size={65} color="#aaa" />
            <Text style={styles.emptyText}>
              Bạn chưa có địa điểm yêu thích.
            </Text>
            <Text style={styles.location}>
              Hãy khám phá và nhấn biểu tượng trái tim nhé!
            </Text>
          </View>
        ) : (
          favorites.map(item => (
            <FavoriteCard
              key={item.id}
              item={item}
              onPress={() => navigation.navigate('DestinationDetail', { item })}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

// PROFILE SCREEN
function ProfileScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <TravelHeader navigation={navigation} title="Cá nhân" />
      <ScrollView>
        <View style={styles.profileTop}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={55} color="#168675" />
          </View>
          <Text style={styles.profileName}>Cao Văn Thượng</Text>
          <Text style={styles.location}>Thành viên TravellingApp</Text>
        </View>

        <View style={styles.profileBox}>
          <ProfileInfo icon="person-outline" label="Họ và tên" value="Cao Văn Thượng" />
          <ProfileInfo icon="mail-outline" label="Email" value="thanhvien@example.com" />
          <ProfileInfo icon="call-outline" label="Điện thoại" value="Chưa cập nhật" />
          <ProfileInfo icon="location-outline" label="Địa chỉ" value="Việt Nam" />
        </View>
      </ScrollView>
    </View>
  );
}

// DESTINATION DETAIL SCREEN
function DestinationDetailScreen({ route, navigation }) {
  const { item } = route.params;
  const { favorites, toggleFavorite } = useContext(FavoriteContext);
  const isFavorite = favorites.some(f => f.id === item.id);

  return (
    <ScrollView style={styles.screen}>
      <Image source={{ uri: item.image }} style={styles.detailImage} />
      <View style={styles.detailContent}>
        <View style={styles.detailTitleRow}>
          <Text style={styles.detailTitle}>{item.name}</Text>
          <Pressable onPress={() => toggleFavorite(item)}>
            <Ionicons name={isFavorite ? 'heart' : 'heart-outline'}
              size={30} color="#E74C3C" />
          </Pressable>
        </View>
        <Text style={styles.location}>
          <Ionicons name="location-outline" size={17} /> {item.location}
        </Text>
        <Text style={styles.price}>Giá tham khảo: {item.price}</Text>
        <Text style={styles.sectionTitle}>Giới thiệu địa điểm</Text>
        <Text style={styles.description}>{item.description}</Text>

        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Quay lại khám phá</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

// DRAWER SCREENS
function AboutScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <TravelHeader navigation={navigation} title="Giới thiệu" />
      <View style={styles.simpleContent}>
        <Ionicons name="airplane" size={65} color="#168675" />
        <Text style={styles.detailTitle}>TravellingApp</Text>
        <Text style={styles.description}>
          Ứng dụng giúp bạn khám phá các địa điểm du lịch,
          lưu lại những điểm đến yêu thích và tìm cảm hứng cho chuyến đi.
        </Text>
      </View>
    </View>
  );
}

function SettingsScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <TravelHeader navigation={navigation} title="Cài đặt" />
      <View style={styles.simpleContent}>
        <Ionicons name="settings-outline" size={55} color="#168675" />
        <Text style={styles.detailTitle}>Cài đặt ứng dụng</Text>
        <Text style={styles.description}>
          Quản lý các tùy chọn và thông tin sử dụng TravellingApp.
        </Text>
      </View>
    </View>
  );
}

function ContactScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <TravelHeader navigation={navigation} title="Liên hệ" />
      <View style={styles.simpleContent}>
        <Ionicons name="mail-outline" size={55} color="#168675" />
        <Text style={styles.detailTitle}>Liên hệ với chúng tôi</Text>
        <Text style={styles.description}>
          Email: support@travellingapp.vn
        </Text>
        <Text style={styles.description}>Điện thoại: 0123 456 789</Text>
      </View>
    </View>
  );
}

// TAB NAVIGATION
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#168675',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: { height: 62, paddingBottom: 7, paddingTop: 5 },
        tabBarIcon: ({ color, size }) => {
          let icon = 'home-outline';
          if (route.name === 'Yêu thích') icon = 'heart-outline';
          if (route.name === 'Cá nhân') icon = 'person-outline';
          return <Ionicons name={icon} size={size} color={color} />;
        }
      })}
    >
      <Tab.Screen name="Trang chủ" component={HomeScreen} />
      <Tab.Screen name="Yêu thích" component={FavoritesScreen} />
      <Tab.Screen name="Cá nhân" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// DRAWER NAVIGATION
function MainDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: '#168675',
        drawerLabelStyle: { fontSize: 15 },
      }}
    >
      <Drawer.Screen
        name="Trang chính"
        component={MainTabs}
        options={{ drawerIcon: ({ color }) =>
          <Ionicons name="home-outline" size={21} color={color} /> }}
      />
      <Drawer.Screen
        name="Giới thiệu"
        component={AboutScreen}
        options={{ drawerIcon: ({ color }) =>
          <Ionicons name="information-circle-outline" size={21} color={color} /> }}
      />
      <Drawer.Screen
        name="Cài đặt"
        component={SettingsScreen}
        options={{ drawerIcon: ({ color }) =>
          <Ionicons name="settings-outline" size={21} color={color} /> }}
      />
      <Drawer.Screen
        name="Liên hệ"
        component={ContactScreen}
        options={{ drawerIcon: ({ color }) =>
          <Ionicons name="mail-outline" size={21} color={color} /> }}
      />
    </Drawer.Navigator>
  );
}

// MAIN APP
export default function App() {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = item => {
    setFavorites(old =>
      old.some(f => f.id === item.id)
        ? old.filter(f => f.id !== item.id)
        : [...old, item]
    );
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <FavoriteContext.Provider value={{ favorites, toggleFavorite }}>
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen
              name="Main"
              component={MainDrawer}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="DestinationDetail"
              component={DestinationDetailScreen}
              options={{
                title: 'Chi tiết địa điểm',
                headerTintColor: '#168675',
                headerStyle: { backgroundColor: '#fff' }
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </FavoriteContext.Provider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F5F8F7' },

  header: {
    backgroundColor: '#167568',
    height: 58,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  headerTitle: { color: '#fff', fontSize: 19, fontWeight: 'bold' },

  welcome: {
    margin: 15,
    padding: 23,
    borderRadius: 18,
    backgroundColor: '#167568',
    minHeight: 155,
    justifyContent: 'center'
  },
  welcomeSmall: { color: '#C9F0E8', fontSize: 12, fontWeight: 'bold' },
  welcomeTitle: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginTop: 8 },
  welcomeDesc: { color: '#E0F5F0', fontSize: 14, marginTop: 8 },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 15,
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 48
  },
  section: { paddingHorizontal: 15, paddingBottom: 20 },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#205B50',
    marginTop: 18
  },

  category: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#E5EFEC',
    borderRadius: 22,
    marginRight: 9
  },
  categoryActive: { backgroundColor: '#167568' },

  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    overflow: 'hidden',
    marginTop: 15,
    elevation: 3
  },
  cardImage: { width: '100%', height: 180 },
  cardInfo: { padding: 13 },
  cardName: { fontSize: 19, fontWeight: 'bold', color: '#205B50' },
  location: { color: '#777', marginTop: 7, fontSize: 13 },
  price: { color: '#E47735', fontSize: 16, fontWeight: 'bold', marginTop: 9 },
  heart: {
    position: 'absolute',
    right: 12,
    top: 12,
    backgroundColor: '#0006',
    padding: 8,
    borderRadius: 25
  },

  pageTitle: { fontSize: 22, fontWeight: 'bold', color: '#205B50', margin: 18 },
  empty: { alignItems: 'center', marginTop: 90, padding: 20 },
  emptyText: { fontSize: 17, fontWeight: 'bold', marginTop: 15, color: '#555' },

  profileTop: { alignItems: 'center', padding: 28 },
  avatar: {
    width: 105, height: 105, borderRadius: 55,
    backgroundColor: '#DCEFEA',
    alignItems: 'center', justifyContent: 'center'
  },
  profileName: { fontSize: 22, fontWeight: 'bold', marginTop: 12, color: '#205B50' },
  profileBox: { backgroundColor: '#fff', margin: 15, borderRadius: 15, padding: 18 },
  profileRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 0.5, borderBottomColor: '#ddd' },
  profileLabel: { color: '#888', fontSize: 12 },
  profileValue: { color: '#333', fontSize: 15, fontWeight: 'bold', marginTop: 4 },

  detailImage: { width: '100%', height: 270 },
  detailContent: { padding: 20 },
  detailTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  detailTitle: { fontSize: 25, fontWeight: 'bold', color: '#205B50', marginBottom: 10 },
  description: { fontSize: 16, lineHeight: 25, color: '#555', marginTop: 12 },
  backButton: { backgroundColor: '#167568', padding: 15, borderRadius: 12, marginTop: 25, alignItems: 'center' },
  backButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },

  simpleContent: { alignItems: 'center', padding: 30, marginTop: 40 },
});
