
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

// COMPONENT 1: HEADER
function Header() {
  return (
    <View>
      <View style={styles.topBar}>
        <View style={styles.logo}>
          <Ionicons
            name="school-outline"
            size={24}
            color="#FFFFFF"
          />
        </View>

        <Text style={styles.appName}>
          LearningApp
        </Text>

        <View style={styles.notification}>
          <Ionicons
            name="notifications-outline"
            size={23}
            color="#475569"
          />
        </View>
      </View>

      <View style={styles.header}>
        <View style={styles.circleOne} />
        <View style={styles.circleTwo} />

        <View style={styles.welcomeRow}>
          <View style={styles.welcomeInfo}>
            <Text style={styles.headerLabel}>
              CHÀO MỪNG TRỞ LẠI
            </Text>

            <Text style={styles.welcome}>
              Xin chào, Thượng! 👋
            </Text>

            <Text style={styles.subtitle}>
              Hôm nay bạn muốn học gì?
            </Text>
          </View>

          <View style={styles.avatar}>
            <Text style={styles.avatarText}>VT</Text>
          </View>
        </View>

        <View style={styles.headerDivider} />

        <View style={styles.studentRow}>
          <Ionicons
            name="person-circle-outline"
            size={30}
            color="#C7D2FE"
          />

          <View style={styles.studentInfo}>
            <Text style={styles.studentName}>
              Cao Văn Thượng
            </Text>

            <Text style={styles.studentRole}>
              Sinh viên · Công nghệ thông tin
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

// COMPONENT 2: STATCARD
function StatCard({ icon, value, label, color, background }) {
  return (
    <View style={styles.statCard}>
      <View style={[
        styles.statIcon,
        { backgroundColor: background }
      ]}>
        <Ionicons
          name={icon}
          size={20}
          color={color}
        />
      </View>

      <Text style={styles.statValue}>
        {value}
      </Text>

      <Text style={styles.statLabel}>
        {label}
      </Text>
    </View>
  );
}

// COMPONENT 3: COURSECARD
function CourseCard({
  title,
  lessons,
  progress,
  icon,
  color,
  background,
}) {
  return (
    <View style={styles.courseCard}>
      <View style={styles.courseRow}>
        <View style={[
          styles.courseIcon,
          { backgroundColor: background }
        ]}>
          <Ionicons
            name={icon}
            size={24}
            color={color}
          />
        </View>

        <View style={styles.courseInfo}>
          <Text style={styles.courseTitle}>
            {title}
          </Text>

          <Text style={styles.courseLessons}>
            {lessons}
          </Text>
        </View>

        <Text style={[
          styles.percent,
          { color: color }
        ]}>
          {progress}%
        </Text>
      </View>

      <View style={styles.progressBar}>
        <View style={[
          styles.progressFill,
          {
            width: `${progress}%`,
            backgroundColor: color,
          }
        ]} />
      </View>
    </View>
  );
}

// COMPONENT 4: BOTTOMMENU
function BottomMenu({ activeTab, setActiveTab }) {
  const menus = [
    {
      title: 'Trang chủ',
      icon: 'home-outline',
      activeIcon: 'home',
    },
    {
      title: 'Khóa học',
      icon: 'book-outline',
      activeIcon: 'book',
    },
    {
      title: 'Tiến độ',
      icon: 'stats-chart-outline',
      activeIcon: 'stats-chart',
    },
    {
      title: 'Cá nhân',
      icon: 'person-outline',
      activeIcon: 'person',
    },
  ];

  return (
    <View style={styles.bottomMenu}>
      {menus.map((item, index) => {
        const active = activeTab === index;

        return (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            activeOpacity={0.7}
            onPress={() => setActiveTab(index)}
          >
            <View style={[
              styles.menuIcon,
              active && styles.activeMenuIcon
            ]}>
              <Ionicons
                name={
                  active
                    ? item.activeIcon
                    : item.icon
                }
                size={23}
                color={
                  active ? '#4F46E5' : '#94A3B8'
                }
              />
            </View>

            <Text style={[
              styles.menuText,
              active && styles.activeMenuText
            ]}>
              {item.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// DỮ LIỆU MÔN HỌC
const courses = [
  {
    id: 1,
    title: 'Lập trình React Native',
    lessons: '8/10 bài học',
    progress: 80,
    icon: 'phone-portrait-outline',
    color: '#4F46E5',
    background: '#EEF2FF',
  },
  {
    id: 2,
    title: 'Lập trình Web',
    lessons: '6/10 bài học',
    progress: 60,
    icon: 'code-slash-outline',
    color: '#0284C7',
    background: '#E0F2FE',
  },
  {
    id: 3,
    title: 'Cơ sở dữ liệu',
    lessons: '10/10 bài học',
    progress: 100,
    icon: 'server-outline',
    color: '#059669',
    background: '#ECFDF5',
  },
  {
    id: 4,
    title: 'Thiết kế UI/UX',
    lessons: '6/10 bài học',
    progress: 60,
    icon: 'color-palette-outline',
    color: '#9333EA',
    background: '#F3E8FF',
  },
];

// COMPONENT CHÍNH
export default function App() {
  const [activeTab, setActiveTab] = useState(0);

  const completed = courses.filter(
    course => course.progress === 100
  ).length;

  const averageProgress = Math.round(
    courses.reduce(
      (total, course) => total + course.progress,
      0
    ) / courses.length
  );

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F5F6FC"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Header />

        {/* THỐNG KÊ KHÓA HỌC */}
        <Text style={styles.sectionTitle}>
          Tổng quan học tập
        </Text>

        <View style={styles.statsRow}>
          <StatCard
            icon="book-outline"
            value={'0' + courses.length}
            label="Khóa học"
            color="#4F46E5"
            background="#EEF2FF"
          />

          <StatCard
            icon="checkmark-circle-outline"
            value={'0' + completed}
            label="Hoàn thành"
            color="#059669"
            background="#ECFDF5"
          />

          <StatCard
            icon="stats-chart-outline"
            value={`${averageProgress}%`}
            label="Tiến độ"
            color="#D97706"
            background="#FFF7ED"
          />
        </View>

        {/* DANH SÁCH MÔN HỌC */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Môn học của bạn
          </Text>

          <Text style={styles.courseCount}>
            {courses.length} môn học
          </Text>
        </View>

        {courses.map(course => (
          <CourseCard
            key={course.id}
            {...course}
          />
        ))}

        <Text style={styles.footer}>
          LearningApp · Cao Văn Thượng
        </Text>
      </ScrollView>

      <BottomMenu
        activeTab={activeTab}
        setActiveTab={setActiveTab}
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

  content: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 22,
  },

  logo: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  appName: {
    flex: 1,
    fontSize: 23,
    fontWeight: 'bold',
    color: '#1E293B',
    marginLeft: 12,
  },

  notification: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  header: {
    backgroundColor: '#4F46E5',
    borderRadius: 24,
    padding: 20,
    overflow: 'hidden',
    marginBottom: 24,
  },

  circleOne: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -65,
    right: -55,
  },

  circleTwo: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.06)',
    bottom: -60,
    left: -30,
  },

  welcomeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  welcomeInfo: {
    flex: 1,
  },

  headerLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.3,
    color: '#C7D2FE',
    marginBottom: 8,
  },

  welcome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  subtitle: {
    fontSize: 13,
    color: '#E0E7FF',
    marginTop: 7,
  },

  avatar: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 2,
    borderColor: '#A5B4FC',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },

  avatarText: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  headerDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginVertical: 18,
  },

  studentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  studentInfo: {
    flex: 1,
    marginLeft: 10,
  },

  studentName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },

  studentRole: {
    fontSize: 12,
    color: '#C7D2FE',
    marginTop: 4,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
    marginBottom: 25,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 13,
    elevation: 2,
    shadowColor: '#1E293B',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  statValue: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  statLabel: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 5,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  courseCount: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4F46E5',
  },

  courseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 15,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#1E293B',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  courseRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  courseIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  courseInfo: {
    flex: 1,
    marginLeft: 12,
  },

  courseTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },

  courseLessons: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 5,
  },

  percent: {
    fontSize: 13,
    fontWeight: 'bold',
    marginLeft: 8,
  },

  progressBar: {
    height: 6,
    borderRadius: 10,
    backgroundColor: '#EDF0F5',
    marginTop: 14,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    borderRadius: 10,
  },

  bottomMenu: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingTop: 10,
    paddingBottom: 18,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    elevation: 10,
  },

  menuItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  menuIcon: {
    width: 48,
    height: 32,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  activeMenuIcon: {
    backgroundColor: '#EEF2FF',
  },

  menuText: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 5,
  },

  activeMenuText: {
    color: '#4F46E5',
    fontWeight: '600',
  },

  footer: {
    textAlign: 'center',
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 10,
  },
});
