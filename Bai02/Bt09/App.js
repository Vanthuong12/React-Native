import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  FlatList,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const DECKS = [
  {
    id: 'ielts-basic',
    title: 'Từ vựng cơ bản',
    subtitle: 'Giao tiếp & đọc hiểu hằng ngày',
    color: '#2563EB',
    cards: [
      { id: '1', en: 'Perseverance', vi: 'Sự kiên trì, bền bỉ', example: 'Perseverance leads to success.' },
      { id: '2', en: 'Ambiguous', vi: 'Mơ hồ, khó hiểu', example: 'His answer was ambiguous.' },
      { id: '3', en: 'Resilient', vi: 'Kiên cường, có khả năng phục hồi', example: 'She is a resilient learner.' },
      { id: '4', en: 'Concise', vi: 'Ngắn gọn, súc tích', example: 'Keep your summary concise.' },
      { id: '5', en: 'Collaborate', vi: 'Hợp tác, cộng tác', example: 'Teams collaborate via GitHub.' },
      { id: '6', en: 'Inevitable', vi: 'Không thể tránh khỏi', example: 'Change is inevitable in tech.' },
    ],
  },
  {
    id: 'tech-dev',
    title: 'Lập trình & Công nghệ',
    subtitle: 'Thuật ngữ React Native & hệ thống',
    color: '#0D9488',
    cards: [
      { id: 't1', en: 'Asynchronous', vi: 'Bất đồng bộ', example: 'Fetch API is asynchronous.' },
      { id: 't2', en: 'Deploy', vi: 'Triển khai (ứng dụng)', example: 'We deploy the build to production.' },
      { id: 't3', en: 'Refactor', vi: 'Tái cấu trúc mã nguồn', example: 'Refactor the component for clarity.' },
      { id: 't4', en: 'State', vi: 'Trạng thái dữ liệu', example: 'Update state with useState.' },
      { id: 't5', en: 'Latency', vi: 'Độ trễ mạng', example: 'Lower latency improves UX.' },
      { id: 't6', en: 'Repository', vi: 'Kho lưu trữ mã nguồn', example: 'Push Bt09 to your repository.' },
    ],
  },
  {
    id: 'travel-eng',
    title: 'Du lịch & Khám phá',
    subtitle: 'Mẫu từ khi đi du lịch quốc tế',
    color: '#D97706',
    cards: [
      { id: 'tr1', en: 'Itinerary', vi: 'Lịch trình chuyến đi', example: 'Our itinerary covers 3 cities.' },
      { id: 'tr2', en: 'Departure', vi: 'Sự khởi hành', example: 'Check the departure gate.' },
      { id: 'tr3', en: 'Landmark', vi: 'Địa danh nổi bật', example: 'Ha Long Bay is a landmark.' },
      { id: 'tr4', en: 'Accommodation', vi: 'Chỗ ở, lưu trú', example: 'Book accommodation early.' },
      { id: 'tr5', en: 'Souvenir', vi: 'Quà lưu niệm', example: 'Buy a local souvenir.' },
      { id: 'tr6', en: 'Customs', vi: 'Hải quan', example: 'Pass through customs smoothly.' },
    ],
  },
];

// Component 1: DeckCard - Thẻ chọn bộ từ vựng
function DeckCard({ deck, stats, onPress }) {
  const mastered = stats?.mastered || 0;
  const total = deck.cards.length;

  return (
    <Pressable style={styles.deckCard} onPress={() => onPress(deck)}>
      <View style={[styles.deckBadge, { backgroundColor: deck.color }]}>
        <Text style={styles.deckBadgeText}>{total} thẻ</Text>
      </View>
      <Text style={styles.deckTitle}>{deck.title}</Text>
      <Text style={styles.deckSubtitle}>{deck.subtitle}</Text>
      <View style={styles.deckFooter}>
        <Text style={styles.deckMeta}>Đã nhớ: {mastered}/{total}</Text>
        <Text style={[styles.deckAction, { color: deck.color }]}>Học ngay →</Text>
      </View>
    </Pressable>
  );
}

// Component 2: ProgressBar - Thanh & chỉ số tiến độ học
function ProgressBar({ currentIndex, total, knownCount, reviewCount }) {
  const progressAnim = useRef(new Animated.Value(0)).current;
  const targetRatio = total > 0 ? (currentIndex + 1) / total : 0;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: targetRatio,
      duration: 300,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [targetRatio, progressAnim]);

  const widthInterpolated = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.progressBox}>
      <View style={styles.progressHeader}>
        <Text style={styles.progressLabel}>
          Tiến độ: {Math.min(currentIndex + 1, total)}/{total} thẻ
        </Text>
        <Text style={styles.progressStats}>
          ✓ {knownCount}  •  ↻ {reviewCount}
        </Text>
      </View>
      <View style={styles.progressTrack}>
        <Animated.View style={[styles.progressFill, { width: widthInterpolated }]} />
      </View>
    </View>
  );
}

// Component 3: Flashcard - Thẻ từ vựng lật 3D bằng Animated API
function Flashcard({ card, status, isFlipped, onFlip }) {
  const flipAnim = useRef(new Animated.Value(isFlipped ? 180 : 0)).current;

  useEffect(() => {
    Animated.spring(flipAnim, {
      toValue: isFlipped ? 180 : 0,
      friction: 8,
      tension: 45,
      useNativeDriver: true,
    }).start();
  }, [isFlipped, flipAnim]);

  const frontRotateY = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backRotateY = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const statusText =
    status === 'known' ? 'Đã nhớ' : status === 'review' ? 'Cần ôn tập' : 'Chưa đánh giá';
  const statusStyle =
    status === 'known'
      ? styles.tagKnown
      : status === 'review'
      ? styles.tagReview
      : styles.tagNeutral;

  return (
    <Pressable onPress={onFlip} style={styles.cardWrapper}>
      <Animated.View
        style={[
          styles.cardFace,
          styles.cardFront,
          { transform: [{ perspective: 1000 }, { rotateY: frontRotateY }] },
        ]}
      >
        <View style={[styles.statusTag, statusStyle]}>
          <Text style={styles.statusTagText}>{statusText}</Text>
        </View>
        <Text style={styles.sideHint}>TIẾNG ANH • NHẤN ĐỂ LẬT</Text>
        <Text style={styles.wordEn}>{card.en}</Text>
        <Text style={styles.exampleText}>"{card.example}"</Text>
      </Animated.View>

      <Animated.View
        style={[
          styles.cardFace,
          styles.cardBack,
          { transform: [{ perspective: 1000 }, { rotateY: backRotateY }] },
        ]}
      >
        <View style={[styles.statusTag, statusStyle]}>
          <Text style={styles.statusTagText}>{statusText}</Text>
        </View>
        <Text style={styles.sideHintLight}>NGHĨA TIẾNG VIỆT • NHẤN ĐỂ LẬT</Text>
        <Text style={styles.wordVi}>{card.vi}</Text>
        <Text style={styles.exampleTextLight}>{card.en}</Text>
      </Animated.View>
    </Pressable>
  );
}

// Component 4: StudyControls - Cụm nút điều hướng & đánh giá mức độ nhớ
function StudyControls({
  onPrev,
  onNext,
  onMarkKnown,
  onMarkReview,
  canPrev,
  isLastCard,
}) {
  return (
    <View style={styles.controlsContainer}>
      <View style={styles.evalRow}>
        <Pressable style={[styles.evalBtn, styles.reviewBtn]} onPress={onMarkReview}>
          <Text style={styles.evalBtnText}>Cần ôn tập</Text>
        </Pressable>
        <Pressable style={[styles.evalBtn, styles.knownBtn]} onPress={onMarkKnown}>
          <Text style={styles.evalBtnText}>Đã nhớ</Text>
        </Pressable>
      </View>

      <View style={styles.navRow}>
        <Pressable
          style={[styles.navBtn, !canPrev && styles.navBtnDisabled]}
          onPress={onPrev}
          disabled={!canPrev}
        >
          <Text style={[styles.navBtnText, !canPrev && styles.navBtnTextDisabled]}>
            ← Quay lại
          </Text>
        </Pressable>
        <Pressable style={[styles.navBtn, styles.primaryNavBtn]} onPress={onNext}>
          <Text style={styles.primaryNavBtnText}>
            {isLastCard ? 'Hoàn thành →' : 'Tiếp theo →'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

// Component 5: ResultSummary - Màn hình tổng kết + hiệu ứng hoàn thành
function ResultSummary({ deck, results, onReviewMistakes, onRestart, onBackToDecks }) {
  const scaleAnim = useRef(new Animated.Value(0.6)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        tension: 60,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 450,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scaleAnim, opacityAnim]);

  const total = deck.cards.length;
  const knownCards = deck.cards.filter((c) => results[c.id] === 'known');
  const reviewCards = deck.cards.filter((c) => results[c.id] !== 'known');

  return (
    <Animated.View
      style={[
        styles.summaryCard,
        { opacity: opacityAnim, transform: [{ scale: scaleAnim }] },
      ]}
    >
      <Text style={styles.trophy}>🎉</Text>
      <Text style={styles.summaryTitle}>Hoàn thành bộ từ!</Text>
      <Text style={styles.summaryDeck}>{deck.title}</Text>

      <View style={styles.summaryMetrics}>
        <View style={styles.metricBox}>
          <Text style={[styles.metricValue, { color: '#16A34A' }]}>{knownCards.length}</Text>
          <Text style={styles.metricLabel}>Đã nhớ</Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={[styles.metricValue, { color: '#EA580C' }]}>{reviewCards.length}</Text>
          <Text style={styles.metricLabel}>Cần ôn tập</Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={[styles.metricValue, { color: '#2563EB' }]}>{total}</Text>
          <Text style={styles.metricLabel}>Tổng số thẻ</Text>
        </View>
      </View>

      {reviewCards.length > 0 && (
        <Pressable style={[styles.summaryBtn, styles.reviewBtn]} onPress={onReviewMistakes}>
          <Text style={styles.summaryBtnText}>
            Ôn lại {reviewCards.length} từ cần nhớ
          </Text>
        </Pressable>
      )}
      <Pressable style={[styles.summaryBtn, styles.primaryNavBtn]} onPress={onRestart}>
        <Text style={styles.primaryNavBtnText}>Học lại từ đầu</Text>
      </Pressable>
      <Pressable style={[styles.summaryBtn, styles.secondaryBtn]} onPress={onBackToDecks}>
        <Text style={styles.secondaryBtnText}>Chọn bộ từ khác</Text>
      </Pressable>
    </Animated.View>
  );
}

export default function App() {
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [studyCards, setStudyCards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [deckResults, setDeckResults] = useState({});

  const currentResults = selectedDeck ? deckResults[selectedDeck.id] || {} : {};
  const currentCard = studyCards[currentIndex];

  const statsByDeck = useMemo(() => {
    const map = {};
    DECKS.forEach((d) => {
      const res = deckResults[d.id] || {};
      const mastered = d.cards.filter((c) => res[c.id] === 'known').length;
      map[d.id] = { mastered };
    });
    return map;
  }, [deckResults]);

  const startDeck = (deck, customCards = null) => {
    setSelectedDeck(deck);
    setStudyCards(customCards || deck.cards);
    setCurrentIndex(0);
    setIsFlipped(false);
    setIsCompleted(false);
  };

  const setCardStatus = (status) => {
    if (!selectedDeck || !currentCard) return;
    setDeckResults((prev) => ({
      ...prev,
      [selectedDeck.id]: {
        ...(prev[selectedDeck.id] || {}),
        [currentCard.id]: status,
      },
    }));
  };

  const handleNext = () => {
    setIsFlipped(false);
    if (currentIndex + 1 < studyCards.length) {
      setCurrentIndex((i) => i + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex === 0) return;
    setIsFlipped(false);
    setCurrentIndex((i) => i - 1);
  };

  const handleMarkKnown = () => {
    setCardStatus('known');
    handleNext();
  };

  const handleMarkReview = () => {
    setCardStatus('review');
    handleNext();
  };

  const knownCount = studyCards.filter((c) => currentResults[c.id] === 'known').length;
  const reviewCount = studyCards.filter((c) => currentResults[c.id] === 'review').length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {!selectedDeck ? (
        <View style={styles.screen}>
          <Text style={styles.headerTitle}>FlashCardApp</Text>
          <Text style={styles.headerSubtitle}>Chọn bộ từ vựng để bắt đầu luyện tập</Text>

          <FlatList
            data={DECKS}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <DeckCard deck={item} stats={statsByDeck[item.id]} onPress={(d) => startDeck(d)} />
            )}
          />
        </View>
      ) : (
        <View style={styles.screen}>
          <View style={styles.topBar}>
            <Pressable onPress={() => setSelectedDeck(null)}>
              <Text style={styles.backLink}>← Bộ từ</Text>
            </Pressable>
            <Text style={styles.topBarTitle} numberOfLines={1}>
              {selectedDeck.title}
            </Text>
            <View style={{ width: 52 }} />
          </View>

          {isCompleted ? (
            <ResultSummary
              deck={selectedDeck}
              results={currentResults}
              onReviewMistakes={() => {
                const mistakes = selectedDeck.cards.filter(
                  (c) => currentResults[c.id] !== 'known'
                );
                startDeck(selectedDeck, mistakes.length ? mistakes : selectedDeck.cards);
              }}
              onRestart={() => startDeck(selectedDeck)}
              onBackToDecks={() => setSelectedDeck(null)}
            />
          ) : (
            <View style={styles.studyBody}>
              <ProgressBar
                currentIndex={currentIndex}
                total={studyCards.length}
                knownCount={knownCount}
                reviewCount={reviewCount}
              />

              {currentCard && (
                <Flashcard
                  card={currentCard}
                  status={currentResults[currentCard.id]}
                  isFlipped={isFlipped}
                  onFlip={() => setIsFlipped((f) => !f)}
                />
              )}

              <StudyControls
                onPrev={handlePrev}
                onNext={handleNext}
                onMarkKnown={handleMarkKnown}
                onMarkReview={handleMarkReview}
                canPrev={currentIndex > 0}
                isLastCard={currentIndex + 1 === studyCards.length}
              />
            </View>
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  screen: { flex: 1, padding: 16 },
  headerTitle: { fontSize: 28, fontWeight: '800', color: '#0F172A' },
  headerSubtitle: { fontSize: 14, color: '#475569', marginTop: 4, marginBottom: 16 },
  listContent: { gap: 12, paddingBottom: 24 },
  deckCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  deckBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 10,
  },
  deckBadgeText: { color: '#FFF', fontSize: 12, fontWeight: '700' },
  deckTitle: { fontSize: 19, fontWeight: '700', color: '#0F172A' },
  deckSubtitle: { fontSize: 14, color: '#64748B', marginTop: 4 },
  deckFooter: {
    marginTop: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deckMeta: { fontSize: 13, color: '#475569', fontWeight: '600' },
  deckAction: { fontSize: 14, fontWeight: '700' },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  backLink: { fontSize: 15, fontWeight: '700', color: '#2563EB', width: 52 },
  topBarTitle: { fontSize: 17, fontWeight: '700', color: '#0F172A' },
  studyBody: { flex: 1, justifyContent: 'space-between' },
  progressBox: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 14 },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  progressLabel: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
  progressStats: { fontSize: 13, fontWeight: '600', color: '#475569' },
  progressTrack: {
    height: 10,
    backgroundColor: '#E2E8F0',
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: '#2563EB', borderRadius: 999 },
  cardWrapper: { height: 310, marginVertical: 16 },
  cardFace: {
    position: 'absolute',
    inset: 0,
    backfaceVisibility: 'hidden',
    borderRadius: 24,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  cardFront: { backgroundColor: '#FFFFFF' },
  cardBack: { backgroundColor: '#1E293B' },
  statusTag: {
    position: 'absolute',
    top: 18,
    right: 18,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  tagKnown: { backgroundColor: '#DCFCE7' },
  tagReview: { backgroundColor: '#FFEDD5' },
  tagNeutral: { backgroundColor: '#E2E8F0' },
  statusTagText: { fontSize: 12, fontWeight: '700', color: '#0F172A' },
  sideHint: { fontSize: 12, fontWeight: '700', color: '#94A3B8', marginBottom: 12 },
  sideHintLight: { fontSize: 12, fontWeight: '700', color: '#94A3B8', marginBottom: 12 },
  wordEn: { fontSize: 34, fontWeight: '800', color: '#0F172A', textAlign: 'center' },
  wordVi: { fontSize: 28, fontWeight: '800', color: '#F8FAFC', textAlign: 'center' },
  exampleText: {
    marginTop: 18,
    fontSize: 15,
    fontStyle: 'italic',
    color: '#475569',
    textAlign: 'center',
  },
  exampleTextLight: {
    marginTop: 16,
    fontSize: 15,
    color: '#CBD5E1',
    textAlign: 'center',
  },
  controlsContainer: { gap: 10, paddingBottom: 8 },
  evalRow: { flexDirection: 'row', gap: 10 },
  evalBtn: { flex: 1, paddingVertical: 14, borderRadius: 14, alignItems: 'center' },
  reviewBtn: { backgroundColor: '#EA580C' },
  knownBtn: { backgroundColor: '#16A34A' },
  evalBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  navRow: { flexDirection: 'row', gap: 10 },
  navBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
  },
  navBtnDisabled: { opacity: 0.45 },
  navBtnText: { color: '#0F172A', fontWeight: '700', fontSize: 15 },
  navBtnTextDisabled: { color: '#64748B' },
  primaryNavBtn: { backgroundColor: '#2563EB' },
  primaryNavBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    marginTop: 16,
    gap: 12,
  },
  trophy: { fontSize: 48 },
  summaryTitle: { fontSize: 24, fontWeight: '800', color: '#0F172A' },
  summaryDeck: { fontSize: 15, color: '#64748B' },
  summaryMetrics: { flexDirection: 'row', gap: 12, marginVertical: 10, width: '100%' },
  metricBox: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
  },
  metricValue: { fontSize: 22, fontWeight: '800' },
  metricLabel: { fontSize: 12, color: '#475569', marginTop: 2 },
  summaryBtn: { width: '100%', paddingVertical: 14, borderRadius: 14, alignItems: 'center' },
  secondaryBtn: { backgroundColor: '#E2E8F0' },
  secondaryBtnText: { color: '#0F172A', fontWeight: '700', fontSize: 15 },
});