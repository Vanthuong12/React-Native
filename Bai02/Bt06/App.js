
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const days = [
  'Thứ 2',
  'Thứ 3',
  'Thứ 4',
  'Thứ 5',
  'Thứ 6',
  'Thứ 7',
  'Chủ nhật',
];

const schedules = {
  'Thứ 2': [
    {
      subject: 'Lập trình React Native',
      room: 'Phòng A101',
      time: '07:00 - 09:30',
      teacher: 'Nguyễn Văn An',
      color: '#DCEBFF',
    },
    {
      subject: 'Cơ sở dữ liệu',
      room: 'Phòng B202',
      time: '13:00 - 15:30',
      teacher: 'Trần Thị Hoa',
      color: '#FCE4EC',
    },
  ],
  'Thứ 3': [
    {
      subject: 'Lập trình JavaScript',
      room: 'Phòng A102',
      time: '07:00 - 09:30',
      teacher: 'Lê Văn Bình',
      color: '#E8F5E9',
    },
  ],
  'Thứ 4': [
    {
      subject: 'Thiết kế giao diện',
      room: 'Phòng C301',
      time: '09:00 - 11:30',
      teacher: 'Phạm Thị Lan',
      color: '#FFF3E0',
    },
  ],
  'Thứ 5': [
    {
      subject: 'Phát triển ứng dụng di động',
      room: 'Phòng A201',
      time: '07:00 - 09:30',
      teacher: 'Nguyễn Văn An',
      color: '#EDE7F6',
    },
  ],
  'Thứ 6': [
    {
      subject: 'Tiếng Anh chuyên ngành',
      room: 'Phòng B105',
      time: '13:00 - 15:30',
      teacher: 'Trần Thị Hoa',
      color: '#E0F7FA',
    },
  ],
  'Thứ 7': [
    {
      subject: 'Thực hành lập trình',
      room: 'Phòng máy 02',
      time: '07:00 - 09:30',
      teacher: 'Lê Văn Bình',
      color: '#F3E5F5',
    },
  ],
  'Chủ nhật': [],
};

export default function App() {
  const [selectedDay, setSelectedDay] = useState('Thứ 2');

  const selectedSchedules = schedules[selectedDay];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>THỜI KHÓA BIỂU</Text>
        <Text style={styles.headerSubtitle}>
          Ứng dụng quản lý thời khóa biểu cá nhân
        </Text>
        <Text style={styles.studentName}>Sinh viên: Cao Văn Thượng</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Chọn ngày trong tuần</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.dayScroll}
        >
          {days.map((day) => (
            <TouchableOpacity
              key={day}
              style={[
                styles.dayButton,
                selectedDay === day && styles.selectedDay,
              ]}
              onPress={() => setSelectedDay(day)}
            >
              <Text
                style={[
                  styles.dayText,
                  selectedDay === day && styles.selectedDayText,
                ]}
              >
                {day}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.scheduleTitle}>
          Lịch học - {selectedDay}
        </Text>

        {selectedSchedules.length > 0 ? (
          <ScrollView showsVerticalScrollIndicator={false}>
            {selectedSchedules.map((item, index) => (
              <View
                key={index}
                style={[styles.scheduleCard, { backgroundColor: item.color }]}
              >
                <Text style={styles.subject}>{item.subject}</Text>

                <Text style={styles.info}>🕒 Thời gian: {item.time}</Text>
                <Text style={styles.info}>📍 Phòng học: {item.room}</Text>
                <Text style={styles.info}>👨‍🏫 Giáo viên: {item.teacher}</Text>
              </View>
            ))}
          </ScrollView>
        ) : (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyIcon}>📅</Text>
            <Text style={styles.emptyTitle}>Không có lịch học!</Text>
            <Text style={styles.emptyText}>
              Bạn không có lịch học vào ngày {selectedDay}.
            </Text>
            <Text style={styles.emptyText}>
              Chúc bạn có một ngày nghỉ vui vẻ!
            </Text>
          </View>
        )}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          © 2026 - Quản lý thời khóa biểu cá nhân
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FC',
  },
  header: {
    backgroundColor: '#2563EB',
    paddingTop: 35,
    paddingBottom: 25,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  headerSubtitle: {
    color: '#DBEAFE',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },
  studentName: {
    color: '#FFFFFF',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 12,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 12,
  },
  dayScroll: {
    flexGrow: 0,
    marginBottom: 25,
  },
  dayButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  selectedDay: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  dayText: {
    color: '#334155',
    fontWeight: '600',
    fontSize: 13,
  },
  selectedDayText: {
    color: '#FFFFFF',
  },
  scheduleTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 15,
  },
  scheduleCard: {
    padding: 18,
    borderRadius: 15,
    marginBottom: 14,
    borderLeftWidth: 5,
    borderLeftColor: '#2563EB',
  },
  subject: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 12,
  },
  info: {
    fontSize: 14,
    color: '#334155',
    marginTop: 7,
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
    marginTop: 10,
  },
  emptyIcon: {
    fontSize: 45,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#DC2626',
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 5,
  },
  footer: {
    padding: 12,
    alignItems: 'center',
  },
  footerText: {
    color: '#64748B',
    fontSize: 12,
  },
});
