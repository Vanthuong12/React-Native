

import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function App() {
  const [name, setName] = useState('');
  const [result, setResult] = useState('');

  const handleSubmit = () => {
    if (name.trim() === '') {
      setResult('Vui lòng nhập họ tên!');
    } else {
      setResult(`Xin chào, ${name.trim()}! 👋`);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#4F46E5"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.circleOne} />
          <View style={styles.circleTwo} />

          <View style={styles.headerTop}>
            <View style={styles.logoBox}>
              <Ionicons
                name="layers-outline"
                size={23}
                color="#FFFFFF"
              />
            </View>

            <Text style={styles.appName}>
              MyApp_V2
            </Text>

            <Text style={styles.version}>V.02</Text>
          </View>

          <Text style={styles.headerLabel}>
            REACT NATIVE
          </Text>

          <Text style={styles.welcome}>
            Xin chào, Thượng!
          </Text>

          <Text style={styles.welcomeText}>
            Chúc bạn một ngày học tập hiệu quả.
          </Text>
        </View>

        <View style={styles.content}>

          {/* THÔNG TIN SINH VIÊN */}
          <View style={styles.card}>
            <View style={styles.profileRow}>
              <Image
                source={{
                  uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
                }}
                style={styles.avatar}
              />

              <View style={styles.profileInfo}>
                <Text style={styles.studentName}>
                  Cao Văn Thượng
                </Text>

                <Text style={styles.role}>
                  Sinh viên
                </Text>

                <View style={styles.badge}>
                  <View style={styles.dot} />

                  <Text style={styles.badgeText}>
                    Đang học tập
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.divider} />

            {/* Môn học */}
            <View style={styles.infoRow}>
              <View style={styles.iconBox}>
                <Ionicons
                  name="book-outline"
                  size={22}
                  color="#4F46E5"
                />
              </View>

              <View style={styles.infoText}>
                <Text style={styles.label}>
                  Môn học
                </Text>

                <Text style={styles.value}>
                  Lập trình React Native
                </Text>
              </View>
            </View>

            {/* Bài thực hành */}
            <View style={styles.infoRow}>
              <View style={[
                styles.iconBox,
                { backgroundColor: '#F3E8FF' }
              ]}>
                <Ionicons
                  name="grid-outline"
                  size={22}
                  color="#9333EA"
                />
              </View>

              <View style={styles.infoText}>
                <Text style={styles.label}>
                  Bài 02 · BT01
                </Text>

                <Text style={styles.value}>
                  Thiết kế giao diện
                </Text>
              </View>
            </View>
          </View>

          {/* FORM NHẬP LIỆU */}
          <View style={styles.card}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                Gửi lời chào
              </Text>

              <Ionicons
                name="chatbubble-ellipses-outline"
                size={23}
                color="#6366F1"
              />
            </View>

            <Text style={styles.description}>
              Nhập tên để nhận lời chào từ ứng dụng.
            </Text>

            <View style={styles.inputBox}>
              <Ionicons
                name="person-outline"
                size={20}
                color="#94A3B8"
              />

              <TextInput
                style={styles.input}
                placeholder="Nhập họ và tên..."
                placeholderTextColor="#94A3B8"
                value={name}
                onChangeText={setName}
                onSubmitEditing={handleSubmit}
              />

              {name !== '' && (
                <TouchableOpacity
                  onPress={() => {
                    setName('');
                    setResult('');
                  }}
                >
                  <Ionicons
                    name="close-circle"
                    size={20}
                    color="#94A3B8"
                  />
                </TouchableOpacity>
              )}
            </View>

            <TouchableOpacity
              style={styles.button}
              activeOpacity={0.8}
              onPress={handleSubmit}
            >
              <Text style={styles.buttonText}>
                Xác nhận
              </Text>

              <Ionicons
                name="arrow-forward"
                size={20}
                color="#FFFFFF"
              />
            </TouchableOpacity>

            {result !== '' && (
              <View style={styles.resultBox}>
                <Text style={styles.resultText}>
                  {result}
                </Text>
              </View>
            )}
          </View>

          {/* FOOTER */}
          <Text style={styles.footer}>
            MyApp_V2 · React Native
          </Text>

          <Text style={styles.author}>
            Cao Văn Thượng
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

// ĐỊNH DẠNG GIAO DIỆN
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FC',
  },

  header: {
    backgroundColor: '#4F46E5',
    paddingTop: 55,
    paddingHorizontal: 24,
    paddingBottom: 55,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: 'hidden',
  },

  circleOne: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.07)',
    top: -70,
    right: -65,
  },

  circleTwo: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.06)',
    bottom: -50,
    left: -50,
  },

  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
  },

  logoBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  appName: {
    flex: 1,
    fontSize: 21,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  version: {
    fontSize: 12,
    color: '#C7D2FE',
  },

  headerLabel: {
    fontSize: 11,
    letterSpacing: 2,
    color: '#C7D2FE',
    fontWeight: '600',
    marginBottom: 8,
  },

  welcome: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },

  welcomeText: {
    fontSize: 14,
    color: '#E0E7FF',
    lineHeight: 21,
  },

  content: {
    width: '100%',
    maxWidth: 500,
    alignSelf: 'center',
    paddingHorizontal: 20,
    marginTop: -25,
    paddingBottom: 30,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 20,
    marginBottom: 18,
    elevation: 4,
    shadowColor: '#1E293B',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.07,
    shadowRadius: 12,
  },

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#C7D2FE',
    backgroundColor: '#EEF2FF',
  },

  profileInfo: {
    flex: 1,
    marginLeft: 15,
  },

  studentName: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  role: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 5,
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#ECFDF5',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginTop: 8,
  },

  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#10B981',
    marginRight: 6,
  },

  badgeText: {
    fontSize: 11,
    color: '#059669',
    fontWeight: '500',
  },

  divider: {
    height: 1,
    backgroundColor: '#EDF0F5',
    marginVertical: 20,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },

  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  infoText: {
    flex: 1,
    marginLeft: 13,
  },

  label: {
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 4,
  },

  value: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  description: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 8,
    marginBottom: 18,
    lineHeight: 20,
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 14,
    marginBottom: 14,
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: '#1E293B',
    paddingVertical: 15,
    marginLeft: 10,
  },

  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4F46E5',
    paddingVertical: 15,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#4F46E5',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  buttonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
    marginRight: 10,
  },

  resultBox: {
    backgroundColor: '#EEF2FF',
    borderRadius: 10,
    padding: 13,
    marginTop: 14,
  },

  resultText: {
    fontSize: 14,
    color: '#4F46E5',
    textAlign: 'center',
  },

  footer: {
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 8,
  },

  author: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 5,
  },
});
