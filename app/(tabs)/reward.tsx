import React, { useRef, useEffect } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Animated,
  Dimensions,
  ScrollView,
  Image,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'

const { width, height } = Dimensions.get('window')

const TANTANGAN_HARIAN = [
  { id: '1', label: 'Dapatkan 30 XP', progress: 1.0 },
  { id: '2', label: 'Selesaikan 10 pertanyaan kuis', progress: 0.5 },
  { id: '3', label: 'Belajar selama 5 menit', progress: 0.45 },
]

export default function Reward() {
  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(20)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start()
  }, [])

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F1B35" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Reward</Text>
        <View style={{ width: 38 }} />
      </View>

      {/* Koin Banner */}
      <View style={styles.coinBanner}>
        <Text style={styles.coinLabel}>Koin Kamu</Text>
        <View style={styles.coinRow}>
          <Text style={styles.coinValue}>200</Text>
          <Image source={require('@/assets/images/coin.png')} style={styles.coinIcon} resizeMode="contain" />
        </View>
        <TouchableOpacity style={styles.klaimBtn}>
          <Text style={styles.klaimText}>Klaim Hadiah</Text>
        </TouchableOpacity>
        <Text style={styles.coinSubtext}>Ikuti tantangan dan dapatkan hadiahnya!</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>

          {/* Tantangan Harian */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Tantangan Harian</Text>
              <View style={styles.rewardBadgeRow}>
                <Image source={require('@/assets/images/xp.png')} style={styles.badgeIcon} resizeMode="contain" />
                <Text style={styles.badgeText}>50</Text>
                <Image source={require('@/assets/images/coin.png')} style={styles.badgeIcon} resizeMode="contain" />
                <Text style={styles.badgeText}>1</Text>
              </View>
            </View>

            {TANTANGAN_HARIAN.map((item) => (
              <View key={item.id} style={styles.taskItem}>
                <Text style={styles.taskLabel}>{item.label}</Text>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: `${item.progress * 100}%` }]} />
                </View>
              </View>
            ))}
          </View>

          {/* Kuis Mingguan */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Kuis Mingguan</Text>
              <View style={styles.rewardBadgeRow}>
                <Image source={require('@/assets/images/xp.png')} style={styles.badgeIcon} resizeMode="contain" />
                <Text style={styles.badgeText}>150</Text>
              </View>
            </View>

            <View style={styles.kuisRow}>
              <Text style={styles.kuisDesc}>Ikut kuis, dapatkan tambahan{'\n'}XP</Text>
              <TouchableOpacity style={styles.kuisBtn}>
                <Image source={require('@/assets/images/coin.png')} style={styles.koisBtnIcon} resizeMode="contain" />
                <Text style={styles.kuisBtnText}>10</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Disclaimer */}
          <View style={styles.disclaimer}>
            <Text style={styles.disclaimerText}>
              <Text style={{ fontWeight: '700' }}>Disclaimer: </Text>
              Konten ini bersifat edukatif dan tidak merupakan saran keuangan. Untuk keputusan finansial, harap konsultasikan dengan profesional yang berkompeten.
            </Text>
          </View>

        </Animated.View>
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8EDF5',
  },

  // Header
  header: {
    backgroundColor: '#0F1B35',
    paddingTop: height * 0.06,
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },

  // Coin Banner
  coinBanner: {
    backgroundColor: '#0F1B35',
    paddingBottom: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    gap: 6,
  },
  coinLabel: {
    fontSize: 13,
    color: '#F5A623',
    fontWeight: '500',
  },
  coinRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  coinValue: {
    fontSize: 48,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  coinIcon: {
    width: 36,
    height: 36,
  },
  klaimBtn: {
    backgroundColor: '#F5A623',
    borderRadius: 30,
    paddingVertical: 12,
    paddingHorizontal: 40,
    marginTop: 4,
    shadowColor: '#F5A623',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  klaimText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  coinSubtext: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },

  // Scroll
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
  },

  // Card
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  rewardBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  badgeIcon: {
    width: 22,
    height: 22,
  },
  badgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555555',
    marginRight: 4,
  },

  // Task
  taskItem: {
    marginBottom: 14,
  },
  taskLabel: {
    fontSize: 14,
    color: '#333333',
    marginBottom: 8,
  },
  progressBar: {
    width: '100%',
    height: 10,
    backgroundColor: '#EEEEEE',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#B22222',
    borderRadius: 5,
  },

  // Kuis Mingguan
  kuisRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  kuisDesc: {
    fontSize: 14,
    color: '#333333',
    lineHeight: 20,
    flex: 1,
  },
  kuisBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5A623',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 16,
    gap: 6,
    shadowColor: '#F5A623',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 4,
  },
  koisBtnIcon: {
    width: 22,
    height: 22,
  },
  kuisBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  // Disclaimer
  disclaimer: {
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderRadius: 12,
    padding: 12,
  },
  disclaimerText: {
    fontSize: 11,
    color: '#666666',
    lineHeight: 17,
  },
})