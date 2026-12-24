import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { configureStore, createSlice } from '@reduxjs/toolkit';

// ==================== DỮ LIỆU ÍT NHẤT 8 SẢN PHẨM ====================
const PRODUCTS = [
  {
    id: 'p1',
    name: 'Tai nghe Bluetooth ANC',
    category: 'Âm thanh',
    price: 1290000,
    color: '#2563EB',
    description: 'Chống ồn chủ động, pin 30 giờ, sạc nhanh USB-C, đeo êm cả ngày.',
  },
  {
    id: 'p2',
    name: 'Bàn phím cơ 75% Wireless',
    category: 'Phụ kiện',
    price: 1650000,
    color: '#0D9488',
    description: 'Hot-swap 5 pin, keycap PBT, kết nối 3 chế độ Bluetooth / 2.4GHz / USB.',
  },
  {
    id: 'p3',
    name: 'Chuột công thái học',
    category: 'Phụ kiện',
    price: 790000,
    color: '#D97706',
    description: 'Giảm mỏi cổ tay khi code lâu, cảm biến 4000 DPI, click yên tĩnh.',
  },
  {
    id: 'p4',
    name: 'Balo laptop 16 inch',
    category: 'Túi xách',
    price: 680000,
    color: '#4F46E5',
    description: 'Vải chống trượt nước, ngăn chống sốc dày, cổng sạc tiện lợi.',
  },
  {
    id: 'p5',
    name: 'Đèn kẹp màn hình LED',
    category: 'Bàn làm việc',
    price: 540000,
    color: '#059669',
    description: 'Không chói mắt, 3 mức nhiệt màu, điều chỉnh độ sáng mượt mà.',
  },
  {
    id: 'p6',
    name: 'Sạc dự phòng 20.000mAh',
    category: 'Năng lượng',
    price: 890000,
    color: '#DC2626',
    description: 'Công suất PD 45W, sạc đồng thời laptop và điện thoại.',
  },
  {
    id: 'p7',
    name: 'Giá đỡ laptop nhôm',
    category: 'Bàn làm việc',
    price: 420000,
    color: '#7C3AED',
    description: 'Tản nhiệt tốt, gập gọn mang theo, nâng tầm nhìn chuẩn công thái học.',
  },
  {
    id: 'p8',
    name: 'Ổ cứng SSD di động 1TB',
    category: 'Lưu trữ',
    price: 2190000,
    color: '#0F766E',
    description: 'Tốc độ đọc lên tới 1050MB/s, nhỏ gọn, tương thích đa nền tảng.',
  },
];

const formatVND = (amount) =>
  new Intl.NumberFormat('vi-VN').format(amount) + 'đ';

// ==================== REDUX SLICE & STORE ====================
const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // { product, quantity }
    lastOrder: null,
  },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existing = state.items.find((i) => i.product.id === product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ product, quantity: 1 });
      }
      state.lastOrder = null;
    },
    increaseQty: (state, action) => {
      const item = state.items.find((i) => i.product.id === action.payload);
      if (item) item.quantity += 1;
    },
    decreaseQty: (state, action) => {
      const idx = state.items.findIndex((i) => i.product.id === action.payload);
      if (idx !== -1) {
        if (state.items[idx].quantity > 1) {
          state.items[idx].quantity -= 1;
        } else {
          state.items.splice(idx, 1);
        }
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((i) => i.product.id !== action.payload);
    },
    checkoutCart: (state) => {
      const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
      const totalPrice = state.items.reduce(
        (sum, i) => sum + i.product.price * i.quantity,
        0
      );
      state.lastOrder = {
        code: 'DH' + Math.floor(100000 + Math.random() * 900000),
        totalItems,
        totalPrice,
        createdAt: new Date().toLocaleString('vi-VN'),
      };
      state.items = [];
    },
    clearLastOrder: (state) => {
      state.lastOrder = null;
    },
  },
});

const {
  addToCart,
  increaseQty,
  decreaseQty,
  removeFromCart,
  checkoutCart,
  clearLastOrder,
} = cartSlice.actions;

const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
  },
});

// ==================== 5 COMPONENT BẮT BUỘC ====================

// 1. CartBadge - Biểu tượng giỏ hàng kèm số lượng
function CartBadge({ onPress }) {
  const totalQty = useSelector((state) =>
    state.cart.items.reduce((sum, i) => sum + i.quantity, 0)
  );

  return (
    <Pressable style={styles.badgeBtn} onPress={onPress}>
      <Text style={styles.badgeIcon}>🛒</Text>
      <Text style={styles.badgeLabel}>Giỏ hàng</Text>
      <View style={styles.badgeCount}>
        <Text style={styles.badgeCountText}>{totalQty}</Text>
      </View>
    </Pressable>
  );
}

// 2. ProductCard - Thẻ sản phẩm trong danh sách
function ProductCard({ product, onSelect, onAdd }) {
  return (
    <Pressable style={styles.productCard} onPress={() => onSelect(product)}>
      <View style={[styles.thumb, { backgroundColor: product.color }]}>
        <Text style={styles.thumbText}>{product.category}</Text>
      </View>
      <View style={styles.productBody}>
        <Text style={styles.productName} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={styles.productPrice}>{formatVND(product.price)}</Text>
        <View style={styles.cardActions}>
          <Pressable style={styles.detailBtn} onPress={() => onSelect(product)}>
            <Text style={styles.detailBtnText}>Chi tiết</Text>
          </Pressable>
          <Pressable style={styles.addBtn} onPress={() => onAdd(product)}>
            <Text style={styles.addBtnText}>+ Thêm</Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

// 3. ProductDetail - Màn hình/khối chi tiết sản phẩm
function ProductDetail({ product, onBack, onAddToCart, onOpenCart }) {
  const qtyInCart = useSelector((state) => {
    const found = state.cart.items.find((i) => i.product.id === product.id);
    return found ? found.quantity : 0;
  });

  return (
    <ScrollView contentContainerStyle={styles.detailContainer}>
      <View style={[styles.detailBanner, { backgroundColor: product.color }]}>
        <Text style={styles.detailCategory}>{product.category}</Text>
        <Text style={styles.detailTitle}>{product.name}</Text>
      </View>

      <View style={styles.detailCard}>
        <Text style={styles.detailPrice}>{formatVND(product.price)}</Text>
        <Text style={styles.detailDesc}>{product.description}</Text>
        <Text style={styles.inCartText}>
          Đang có trong giỏ hàng: {qtyInCart} sản phẩm
        </Text>

        <Pressable style={styles.primaryBtn} onPress={() => onAddToCart(product)}>
          <Text style={styles.primaryBtnText}>Thêm vào giỏ hàng</Text>
        </Pressable>
        <Pressable style={styles.secondaryBtn} onPress={onOpenCart}>
          <Text style={styles.secondaryBtnText}>Xem giỏ hàng</Text>
        </Pressable>
        <Pressable style={styles.ghostBtn} onPress={onBack}>
          <Text style={styles.ghostBtnText}>← Quay lại danh sách</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

// 4. CartItem - Một dòng sản phẩm trong giỏ hàng
function CartItem({ item, onInc, onDec, onRemove }) {
  const { product, quantity } = item;
  return (
    <View style={styles.cartItem}>
      <View style={styles.cartItemTop}>
        <View style={{ flex: 1 }}>
          <Text style={styles.cartName}>{product.name}</Text>
          <Text style={styles.cartUnitPrice}>
            {formatVND(product.price)} / sp
          </Text>
        </View>
        <Pressable onPress={() => onRemove(product.id)}>
          <Text style={styles.removeText}>Xóa</Text>
        </Pressable>
      </View>

      <View style={styles.cartItemBottom}>
        <View style={styles.qtyBox}>
          <Pressable style={styles.qtyBtn} onPress={() => onDec(product.id)}>
            <Text style={styles.qtyBtnText}>-</Text>
          </Pressable>
          <Text style={styles.qtyValue}>{quantity}</Text>
          <Pressable style={styles.qtyBtn} onPress={() => onInc(product.id)}>
            <Text style={styles.qtyBtnText}>+</Text>
          </Pressable>
        </View>
        <Text style={styles.lineTotal}>
          {formatVND(product.price * quantity)}
        </Text>
      </View>
    </View>
  );
}

// 5. CartSummary - Tổng số lượng, tổng tiền & nút chuyển sang thanh toán
function CartSummary({ onCheckout }) {
  const { totalQty, totalPrice } = useSelector((state) => {
    const items = state.cart.items;
    return {
      totalQty: items.reduce((sum, i) => sum + i.quantity, 0),
      totalPrice: items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    };
  });

  return (
    <View style={styles.summaryBox}>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Tổng số lượng:</Text>
        <Text style={styles.summaryValue}>{totalQty} sản phẩm</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Tổng thanh toán:</Text>
        <Text style={styles.summaryTotal}>{formatVND(totalPrice)}</Text>
      </View>
      <Pressable
        style={[styles.primaryBtn, totalQty === 0 && styles.disabledBtn]}
        disabled={totalQty === 0}
        onPress={onCheckout}
      >
        <Text style={styles.primaryBtnText}>Tiến hành thanh toán</Text>
      </Pressable>
    </View>
  );
}

// ==================== ỨNG DỤNG CHÍNH ====================
function ShopApp() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const lastOrder = useSelector((state) => state.cart.lastOrder);

  const [screen, setScreen] = useState('products'); // 'products' | 'detail' | 'cart' | 'checkout'
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);
  const [addedToast, setAddedToast] = useState('');

  const handleAdd = (product) => {
    dispatch(addToCart(product));
    setAddedToast(`Đã thêm "${product.name}" vào giỏ`);
    setTimeout(() => setAddedToast(''), 1600);
  };

  const summaryOrder = useMemo(() => {
    const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);
    const totalPrice = items.reduce(
      (sum, i) => sum + i.product.price * i.quantity,
      0
    );
    return { totalQty, totalPrice };
  }, [items]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Thanh điều hướng chung */}
      <View style={styles.header}>
        <Pressable onPress={() => setScreen('products')}>
          <Text style={styles.headerTitle}>MiniCart Redux</Text>
        </Pressable>
        <CartBadge onPress={() => setScreen('cart')} />
      </View>

      {addedToast ? (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{addedToast}</Text>
        </View>
      ) : null}

      {/* Màn hình 1: Danh sách sản phẩm */}
      {screen === 'products' && (
        <FlatList
          data={PRODUCTS}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.gridRow}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onSelect={(p) => {
                setSelectedProduct(p);
                setScreen('detail');
              }}
              onAdd={handleAdd}
            />
          )}
        />
      )}

      {/* Màn hình 2: Chi tiết sản phẩm */}
      {screen === 'detail' && (
        <ProductDetail
          product={selectedProduct}
          onBack={() => setScreen('products')}
          onAddToCart={handleAdd}
          onOpenCart={() => setScreen('cart')}
        />
      )}

      {/* Màn hình 3: Giỏ hàng */}
      {screen === 'cart' && (
        <View style={styles.screenPad}>
          <Text style={styles.sectionTitle}>Giỏ hàng của bạn</Text>
          <FlatList
            data={items}
            keyExtractor={(item) => item.product.id}
            ListEmptyComponent={
              <Text style={styles.emptyText}>
                Giỏ hàng đang trống. Hãy thêm sản phẩm để mua sắm.
              </Text>
            }
            renderItem={({ item }) => (
              <CartItem
                item={item}
                onInc={(id) => dispatch(increaseQty(id))}
                onDec={(id) => dispatch(decreaseQty(id))}
                onRemove={(id) => dispatch(removeFromCart(id))}
              />
            )}
          />
          <CartSummary onCheckout={() => setScreen('checkout')} />
          <Pressable
            style={[styles.ghostBtn, { marginTop: 10 }]}
            onPress={() => setScreen('products')}
          >
            <Text style={styles.ghostBtnText}>← Tiếp tục mua sắm</Text>
          </Pressable>
        </View>
      )}

      {/* Màn hình 4: Thanh toán giả lập */}
      {screen === 'checkout' && (
        <View style={styles.screenPad}>
          <View style={styles.checkoutCard}>
            {lastOrder ? (
              <>
                <Text style={styles.successIcon}>✅</Text>
                <Text style={styles.checkoutTitle}>Đặt hàng thành công!</Text>
                <Text style={styles.checkoutMeta}>Mã đơn: {lastOrder.code}</Text>
                <Text style={styles.checkoutMeta}>
                  Số lượng: {lastOrder.totalItems} sản phẩm
                </Text>
                <Text style={styles.checkoutMeta}>
                  Tổng tiền: {formatVND(lastOrder.totalPrice)}
                </Text>
                <Text style={styles.checkoutTime}>{lastOrder.createdAt}</Text>
                <Pressable
                  style={[styles.primaryBtn, { marginTop: 18, width: '100%' }]}
                  onPress={() => {
                    dispatch(clearLastOrder());
                    setScreen('products');
                  }}
                >
                  <Text style={styles.primaryBtnText}>Về trang sản phẩm</Text>
                </Pressable>
              </>
            ) : (
              <>
                <Text style={styles.checkoutTitle}>Xác nhận thanh toán</Text>
                <Text style={styles.checkoutMeta}>
                  Người nhận: Cao Văn Thượng
                </Text>
                <Text style={styles.checkoutMeta}>
                  Tổng số lượng: {summaryOrder.totalQty} sản phẩm
                </Text>
                <Text style={styles.checkoutMeta}>
                  Tổng tiền: {formatVND(summaryOrder.totalPrice)}
                </Text>
                <Pressable
                  style={[styles.primaryBtn, { marginTop: 18, width: '100%' }]}
                  onPress={() => dispatch(checkoutCart())}
                >
                  <Text style={styles.primaryBtnText}>Xác nhận đặt hàng</Text>
                </Pressable>
                <Pressable
                  style={[styles.secondaryBtn, { marginTop: 10, width: '100%' }]}
                  onPress={() => setScreen('cart')}
                >
                  <Text style={styles.secondaryBtnText}>Quay lại giỏ hàng</Text>
                </Pressable>
              </>
            )}
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <ShopApp />
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  badgeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    gap: 6,
  },
  badgeIcon: { fontSize: 16 },
  badgeLabel: { fontSize: 13, fontWeight: '700', color: '#1D4ED8' },
  badgeCount: {
    backgroundColor: '#2563EB',
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  badgeCountText: { color: '#FFF', fontSize: 12, fontWeight: '800' },
  toast: {
    backgroundColor: '#0F172A',
    paddingVertical: 8,
    paddingHorizontal: 14,
    alignItems: 'center',
  },
  toastText: { color: '#F8FAFC', fontSize: 13, fontWeight: '600' },
  listContent: { padding: 12, gap: 12 },
  gridRow: { gap: 12 },
  productCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    overflow: 'hidden',
    elevation: 2,
  },
  thumb: { height: 84, justifyContent: 'flex-end', padding: 10 },
  thumbText: { color: '#FFF', fontSize: 12, fontWeight: '700' },
  productBody: { padding: 10, gap: 6 },
  productName: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
  productPrice: { fontSize: 14, fontWeight: '800', color: '#2563EB' },
  cardActions: { flexDirection: 'row', gap: 6, marginTop: 4 },
  detailBtn: {
    flex: 1,
    backgroundColor: '#E2E8F0',
    paddingVertical: 7,
    borderRadius: 8,
    alignItems: 'center',
  },
  detailBtnText: { fontSize: 12, fontWeight: '700', color: '#0F172A' },
  addBtn: {
    flex: 1,
    backgroundColor: '#2563EB',
    paddingVertical: 7,
    borderRadius: 8,
    alignItems: 'center',
  },
  addBtnText: { fontSize: 12, fontWeight: '700', color: '#FFF' },
  detailContainer: { padding: 16, gap: 14 },
  detailBanner: { borderRadius: 18, padding: 24 },
  detailCategory: { color: '#E2E8F0', fontSize: 13, fontWeight: '700' },
  detailTitle: { color: '#FFF', fontSize: 24, fontWeight: '800', marginTop: 6 },
  detailCard: { backgroundColor: '#FFF', borderRadius: 18, padding: 20, gap: 12 },
  detailPrice: { fontSize: 22, fontWeight: '800', color: '#2563EB' },
  detailDesc: { fontSize: 15, color: '#334155', lineHeight: 22 },
  inCartText: { fontSize: 13, fontWeight: '700', color: '#059669' },
  screenPad: { flex: 1, padding: 16 },
  sectionTitle: { fontSize: 20, fontWeight: '800', color: '#0F172A', marginBottom: 12 },
  emptyText: { textAlign: 'center', color: '#64748B', marginTop: 32, fontSize: 15 },
  cartItem: {
    backgroundColor: '#FFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    gap: 10,
  },
  cartItemTop: { flexDirection: 'row', justifyContent: 'space-between' },
  cartName: { fontSize: 15, fontWeight: '700', color: '#0F172A' },
  cartUnitPrice: { fontSize: 13, color: '#64748B', marginTop: 2 },
  removeText: { color: '#DC2626', fontWeight: '700', fontSize: 13 },
  cartItemBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  qtyBox: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: { fontSize: 16, fontWeight: '800', color: '#0F172A' },
  qtyValue: { fontSize: 15, fontWeight: '800', color: '#0F172A' },
  lineTotal: { fontSize: 15, fontWeight: '800', color: '#0F172A' },
  summaryBox: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    gap: 10,
    marginTop: 8,
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between' },
  summaryLabel: { fontSize: 15, color: '#475569', fontWeight: '600' },
  summaryValue: { fontSize: 15, color: '#0F172A', fontWeight: '700' },
  summaryTotal: { fontSize: 18, color: '#2563EB', fontWeight: '800' },
  primaryBtn: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryBtnText: { color: '#FFF', fontWeight: '700', fontSize: 15 },
  secondaryBtn: {
    backgroundColor: '#E2E8F0',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryBtnText: { color: '#0F172A', fontWeight: '700', fontSize: 15 },
  ghostBtn: { paddingVertical: 10, alignItems: 'center' },
  ghostBtnText: { color: '#2563EB', fontWeight: '700', fontSize: 14 },
  disabledBtn: { opacity: 0.45 },
  checkoutCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    gap: 8,
    marginTop: 24,
  },
  successIcon: { fontSize: 44 },
  checkoutTitle: { fontSize: 22, fontWeight: '800', color: '#0F172A', marginBottom: 6 },
  checkoutMeta: { fontSize: 15, color: '#334155', fontWeight: '600' },
  checkoutTime: { fontSize: 13, color: '#64748B', marginTop: 4 },
});