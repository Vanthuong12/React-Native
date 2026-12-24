
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TextInput,
  Pressable,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

// DANH SÁCH DỊCH VỤ
const services = [
  {
    id: '1',
    name: 'Cắt tóc nam',
    price: '100.000đ',
    duration: '30 phút',
    description: 'Cắt tóc, tạo kiểu chuyên nghiệp.',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600',
  },
  {
    id: '2',
    name: 'Gội đầu dưỡng sinh',
    price: '150.000đ',
    duration: '45 phút',
    description: 'Thư giãn, chăm sóc tóc và da đầu.',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600',
  },
  {
    id: '3',
    name: 'Massage thư giãn',
    price: '250.000đ',
    duration: '60 phút',
    description: 'Giúp cơ thể thư giãn và giảm căng thẳng.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600',
  },
];

// COMPONENT: SERVICE CARD
function ServiceCard({ service, onPress }) {
  return (
    <Pressable style={styles.serviceCard} onPress={onPress}>
      <Image source={{ uri: service.image }} style={styles.serviceImage} />
      <View style={styles.serviceInfo}>
        <Text style={styles.serviceName}>{service.name}</Text>
        <Text style={styles.grayText}>Thời lượng: {service.duration}</Text>
        <Text style={styles.price}>{service.price}</Text>
        <Text style={styles.detailLink}>Xem chi tiết →</Text>
      </View>
    </Pressable>
  );
}

// COMPONENT: DATE SELECTOR
function DateSelector({ selectedDate, onSelect }) {
  const dates = [
    '24/12/2026',
    '25/12/2026',
    '26/12/2026',
    '27/12/2026',
    '28/12/2026',
  ];

  return (
    <View>
      <Text style={styles.sectionTitle}>Chọn ngày đặt lịch</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {dates.map((date) => (
          <Pressable
            key={date}
            onPress={() => onSelect(date)}
            style={[
              styles.dateItem,
              selectedDate === date && styles.selectedItem,
            ]}
          >
            <Text
              style={[
                styles.dateText,
                selectedDate === date && styles.selectedText,
              ]}
            >
              {date}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

// COMPONENT: TIME SLOT
function TimeSlot({ time, selected, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.timeItem, selected && styles.selectedItem]}
    >
      <Text style={[styles.timeText, selected && styles.selectedText]}>
        {time}
      </Text>
    </Pressable>
  );
}

// COMPONENT: BOOKING SUMMARY
function BookingSummary({ service, date, time, customer }) {
  return (
    <View style={styles.summary}>
      <Text style={styles.summaryTitle}>Thông tin đặt lịch</Text>
      <Text>Dịch vụ: {service.name}</Text>
      <Text>Ngày: {date}</Text>
      <Text>Giờ: {time}</Text>
      <Text>Khách hàng: {customer || 'Chưa nhập'}</Text>
      <Text style={styles.price}>Tổng tiền: {service.price}</Text>
    </View>
  );
}

// MÀN HÌNH 1: HOME
function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.logo}>BookingApp</Text>
          <Text style={styles.subtitle}>Đặt lịch dịch vụ nhanh chóng</Text>
        </View>

        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>CHĂM SÓC BẢN THÂN</Text>
          <Text style={styles.bannerText}>
            Đặt lịch ngay hôm nay - Trải nghiệm tuyệt vời
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Dịch vụ của chúng tôi</Text>

        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onPress={() =>
              navigation.navigate('ServiceDetail', { service })
            }
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

// MÀN HÌNH 2: CHI TIẾT DỊCH VỤ
function ServiceDetailScreen({ route, navigation }) {
  const { service } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Image source={{ uri: service.image }} style={styles.detailImage} />

        <View style={styles.padding}>
          <Text style={styles.detailTitle}>{service.name}</Text>
          <Text style={styles.description}>{service.description}</Text>
          <Text style={styles.infoText}>
            Thời lượng: {service.duration}
          </Text>
          <Text style={styles.price}>Giá: {service.price}</Text>

          <Pressable
            style={styles.button}
            onPress={() =>
              navigation.navigate('Booking', { service })
            }
          >
            <Text style={styles.buttonText}>ĐẶT LỊCH NGAY</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// MÀN HÌNH 3: ĐẶT LỊCH
function BookingScreen({ route, navigation }) {
  const { service } = route.params;

  const [date, setDate] = useState('24/12/2026');
  const [time, setTime] = useState('09:00');
  const [customer, setCustomer] = useState('');

  const times = [
    '08:00',
    '09:00',
    '10:00',
    '13:00',
    '14:00',
    '15:00',
    '16:00',
  ];

  const confirmBooking = () => {
    if (!customer.trim()) {
      alert('Vui lòng nhập tên khách hàng!');
      return;
    }

    navigation.navigate('Confirmation', {
      service,
      date,
      time,
      customer,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.padding}>
        <Text style={styles.detailTitle}>Đặt lịch dịch vụ</Text>

        <Text style={styles.infoText}>
          Dịch vụ: {service.name}
        </Text>

        <DateSelector selectedDate={date} onSelect={setDate} />

        <Text style={styles.sectionTitle}>Chọn giờ</Text>
        <View style={styles.timeContainer}>
          {times.map((item) => (
            <TimeSlot
              key={item}
              time={item}
              selected={time === item}
              onPress={() => setTime(item)}
            />
          ))}
        </View>

        <Text style={styles.sectionTitle}>Tên khách hàng</Text>
        <TextInput
          style={styles.input}
          placeholder="Nhập tên của bạn"
          value={customer}
          onChangeText={setCustomer}
        />

        <BookingSummary
          service={service}
          date={date}
          time={time}
          customer={customer}
        />

        <Pressable style={styles.button} onPress={confirmBooking}>
          <Text style={styles.buttonText}>XÁC NHẬN ĐẶT LỊCH</Text>
        </Pressable>

        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>← Quay lại</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

// MÀN HÌNH 4: XÁC NHẬN
function ConfirmationScreen({ route, navigation }) {
  const { service, date, time, customer } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.confirmContainer}>
        <Text style={styles.successIcon}>✓</Text>
        <Text style={styles.successTitle}>ĐẶT LỊCH THÀNH CÔNG!</Text>
        <Text style={styles.subtitle}>
          Cảm ơn bạn đã sử dụng dịch vụ.
        </Text>

        <BookingSummary
          service={service}
          date={date}
          time={time}
          customer={customer}
        />

        <Pressable
          style={styles.button}
          onPress={() =>
            navigation.popToTop()
          }
        >
          <Text style={styles.buttonText}>VỀ TRANG CHỦ</Text>
        </Pressable>

        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>← Thay đổi lịch hẹn</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

// APP CHÍNH - STACK NAVIGATION
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#176B60' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'BookingApp' }}
        />
        <Stack.Screen
          name="ServiceDetail"
          component={ServiceDetailScreen}
          options={{ title: 'Chi tiết dịch vụ' }}
        />
        <Stack.Screen
          name="Booking"
          component={BookingScreen}
          options={{ title: 'Đặt lịch' }}
        />
        <Stack.Screen
          name="Confirmation"
          component={ConfirmationScreen}
          options={{ title: 'Xác nhận đặt lịch' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// CSS STYLE
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7F7',
  },
  header: {
    backgroundColor: '#176B60',
    padding: 22,
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#777777',
    marginTop: 8,
    fontSize: 14,
  },
  banner: {
    backgroundColor: '#D9EEE8',
    margin: 15,
    padding: 25,
    borderRadius: 15,
  },
  bannerTitle: {
    color: '#176B60',
    fontSize: 21,
    fontWeight: 'bold',
  },
  bannerText: {
    color: '#444444',
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    margin: 15,
    color: '#176B60',
  },
  serviceCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
  },
  serviceImage: {
    width: '100%',
    height: 155,
  },
  serviceInfo: {
    padding: 15,
  },
  serviceName: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 8,
  },
  grayText: {
    color: '#777777',
    marginBottom: 7,
  },
  price: {
    color: '#E36B35',
    fontWeight: 'bold',
    fontSize: 17,
    marginVertical: 8,
  },
  detailLink: {
    color: '#176B60',
    fontWeight: 'bold',
  },
  detailImage: {
    width: '100%',
    height: 250,
  },
  padding: {
    padding: 18,
  },
  detailTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#176B60',
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    color: '#555555',
    marginBottom: 15,
  },
  infoText: {
    fontSize: 16,
    marginVertical: 7,
    color: '#444444',
  },
  button: {
    backgroundColor: '#176B60',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  dateItem: {
    backgroundColor: '#FFFFFF',
    padding: 13,
    marginLeft: 10,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#DDDDDD',
  },
  dateText: {
    color: '#333333',
  },
  selectedItem: {
    backgroundColor: '#176B60',
    borderColor: '#176B60',
  },
  selectedText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  timeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginHorizontal: 10,
  },
  timeItem: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 8,
    padding: 13,
    minWidth: 75,
    alignItems: 'center',
  },
  timeText: {
    color: '#333333',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 9,
    padding: 14,
    fontSize: 16,
    marginHorizontal: 10,
    marginTop: 5,
  },
  summary: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#DDE8E5',
    gap: 10,
  },
  summaryTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#176B60',
    marginBottom: 5,
  },
  backButton: {
    padding: 15,
    alignItems: 'center',
  },
  backText: {
    color: '#176B60',
    fontSize: 16,
    fontWeight: 'bold',
  },
  confirmContainer: {
    padding: 20,
    alignItems: 'center',
  },
  successIcon: {
    color: '#FFFFFF',
    backgroundColor: '#24A36A',
    fontSize: 45,
    fontWeight: 'bold',
    width: 75,
    height: 75,
    textAlign: 'center',
    textAlignVertical: 'center',
    borderRadius: 40,
    overflow: 'hidden',
    marginTop: 30,
  },
  successTitle: {
    color: '#176B60',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
  },
});
