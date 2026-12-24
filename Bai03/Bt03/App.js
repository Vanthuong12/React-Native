import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

const PRODUCTS = [
  {
    id: 'p1',
    name: 'Tai nghe Bluetooth ANC',
    price: '1.290.000đ',
    color: '#2563EB',
    description: 'Chống ồn chủ động, pin 30 giờ, sạc nhanh USB-C.',
  },
  {
    id: 'p2',
    name: 'Bàn phím cơ Wireless',
    price: '1.650.000đ',
    color: '#0D9488',
    description: 'Hot-swap 5 pin, keycap PBT, kết nối đa thiết bị.',
  },
  {
    id: 'p3',
    name: 'Chuột công thái học',
    price: '790.000đ',
    color: '#D97706',
    description: 'Giảm mỏi cổ tay khi code lâu, click yên tĩnh.',
  },
  {
    id: 'p4',
    name: 'Balo laptop 16 inch',
    price: '680.000đ',
    color: '#4F46E5',
    description: 'Chống trượt nước, ngăn chống sốc dày.',
  },
  {
    id: 'p5',
    name: 'Đèn kẹp màn hình LED',
    price: '540.000đ',
    color: '#059669',
    description: 'Không chói mắt, 3 mức nhiệt màu.',
  },
  {
    id: 'p6',
    name: 'Ổ cứng SSD di động 1TB',
    price: '2.190.000đ',
    color: '#DC2626',
    description: 'Tốc độ đọc lên tới 1050MB/s, gọn nhẹ.',
  },
];

// Component riêng cho từng thẻ sản phẩm
function ProductCard({ item, numColumns, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        numColumns === 1 && styles.cardFull,
        pressed && styles.cardPressed,
      ]}
      onPress={() => onPress(item)}
    >
      <View style={[styles.thumb, { backgroundColor: item.color }]}>
        <Text style={styles.thumbText}>{item.id.toUpperCase()}</Text>
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.cardPrice}>{item.price}</Text>
      </View>
    </Pressable>
  );
}

export default function App() {
  const { width, height } = useWindowDimensions();
  const [selectedProduct, setSelectedProduct] = useState(null);

  const roundedWidth = Math.round(width);
  const roundedHeight = Math.round(height);
  const orientation = width >= height ? 'Ngang (Landscape)' : 'Dọc (Portrait)';

  const numColumns = useMemo(() => {
    if (width < 520) return 1;
    if (width < 900) return 2;
    return 3;
  }, [width]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.badge}>Bài 3 • useWindowDimensions</Text>
        <Text style={styles.title}>Nhận diện kích thước màn hình</Text>

        <View style={styles.infoGrid}>
          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>Chiều rộng</Text>
            <Text style={styles.infoValue}>{roundedWidth} px</Text>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>Chiều cao</Text>
            <Text style={styles.infoValue}>{roundedHeight} px</Text>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>Chế độ</Text>
            <Text style={styles.infoValue}>{orientation}</Text>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>Số cột lưới</Text>
            <Text style={styles.infoValue}>{numColumns} cột</Text>
          </View>
        </View>
      </View>

      <FlatList
        key={`grid-${numColumns}`}
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        columnWrapperStyle={numColumns > 1 ? styles.rowGap : undefined}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            numColumns={numColumns}
            onPress={(product) => setSelectedProduct(product)}
          />
        )}
      />

      <Modal
        transparent
        visible={!!selectedProduct}
        animationType="fade"
        onRequestClose={() => setSelectedProduct(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalBox}>
            {selectedProduct && (
              <>
                <View
                  style={[
                    styles.modalBanner,
                    { backgroundColor: selectedProduct.color },
                  ]}
                >
                  <Text style={styles.modalCode}>
                    {selectedProduct.id.toUpperCase()}
                  </Text>
                  <Text style={styles.modalTitle}>{selectedProduct.name}</Text>
                </View>
                <Text style={styles.modalPrice}>{selectedProduct.price}</Text>
                <Text style={styles.modalDesc}>
                  {selectedProduct.description}
                </Text>
                <Text style={styles.modalMeta}>
                  Khung hiện tại: {roundedWidth}x{roundedHeight} px ({numColumns} cột)
                </Text>
                <Pressable
                  style={styles.closeBtn}
                  onPress={() => setSelectedProduct(null)}
                >
                  <Text style={styles.closeBtnText}>Đóng</Text>
                </Pressable>
              </>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  header: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#DBEAFE',
    color: '#1D4ED8',
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 8,
  },
  title: { fontSize: 22, fontWeight: '800', color: '#0F172A' },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 14,
  },
  infoBox: {
    flex: 1,
    minWidth: 140,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 10,
  },
  infoLabel: { fontSize: 12, color: '#64748B', fontWeight: '600' },
  infoValue: { fontSize: 15, color: '#0F172A', fontWeight: '800', marginTop: 2 },
  listContent: { padding: 14, gap: 12 },
  rowGap: { gap: 12 },
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 2,
  },
  cardFull: { width: '100%' },
  cardPressed: { opacity: 0.85, transform: [{ scale: 0.99 }] },
  thumb: { height: 92, justifyContent: 'flex-end', padding: 10 },
  thumbText: { color: '#FFFFFF', fontWeight: '800', fontSize: 12 },
  cardBody: { padding: 14, gap: 4 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: '#0F172A' },
  cardPrice: { fontSize: 14, fontWeight: '800', color: '#2563EB' },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalBox: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    paddingBottom: 20,
  },
  modalBanner: { padding: 20 },
  modalCode: { color: '#E2E8F0', fontSize: 12, fontWeight: '700' },
  modalTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: '800', marginTop: 4 },
  modalPrice: {
    fontSize: 18,
    fontWeight: '800',
    color: '#2563EB',
    paddingHorizontal: 20,
    marginTop: 16,
  },
  modalDesc: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 21,
    paddingHorizontal: 20,
    marginTop: 8,
  },
  modalMeta: {
    fontSize: 12,
    color: '#64748B',
    paddingHorizontal: 20,
    marginTop: 10,
  },
  closeBtn: {
    marginHorizontal: 20,
    marginTop: 18,
    backgroundColor: '#0F172A',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  closeBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
});