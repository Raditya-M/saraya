import React, { useRef, useEffect, useState } from 'react'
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
  Modal,
  TouchableWithoutFeedback,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'

const { width, height } = Dimensions.get('window')

const DAYS = ['S', 'S', 'R', 'K', 'J', 'S', 'M']

export default function HomeScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(20)).current
  const [showStreak, setShowStreak] = useState(false)
  const modalScale = useRef(new Animated.Value(0.8)).current
  const modalOpacity = useRef(new Animated.Value(0)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start()
  }, [])

  const openStreak = () => {
    setShowStreak(true)
    Animated.parallel([
      Animated.spring(modalScale, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
      Animated.timing(modalOpacity, { toValue: 1, duration: 250, useNativeDriver: true }),
    ]).start()
  }

  const closeStreak = () => {
    Animated.parallel([
      Animated.timing(modalScale, { toValue: 0.8, duration: 200, useNativeDriver: true }),
      Animated.timing(modalOpacity, { toValue: 0, duration: 200, useNativeDriver: true }),
    ]).start(() => setShowStreak(false))
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F1B35" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <Animated.View style={[styles.header, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <View>
            <Text style={styles.headerGreeting}>Selamat datang,</Text>
            <Text style={styles.headerName}>Adit!</Text>
          </View>
          <View style={styles.headerIcons}>
            {/* Tombol petir — buka streak modal */}
            <TouchableOpacity style={styles.iconBtn} onPress={openStreak}>
              <Ionicons name="flash" size={22} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn} onPress={() => router.push('/notifikasi')}>
              <Ionicons name="notifications" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Banner Elve */}
        <Animated.View style={[styles.bannerCard, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <Image source={require('@/assets/images/ceweai.png')} style={styles.bannerImage} resizeMode="contain" />
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>Apa kamu sudah siap?</Text>
            <Text style={styles.bannerDesc}>
              Bawa bisnismu ke level baru bersama Elve, teman perjalanan suksesmu!
            </Text>
            <View style={styles.bannerAction}>
            <Text style={styles.bannerActionText}>Mulai Sekarang</Text>
            <TouchableOpacity style={styles.playBtn} onPress={() => router.push('/roadmap')}>
              <Ionicons name="play" size={18} color="#7B5EA7" />
            </TouchableOpacity>
          </View>
          </View>
        </Animated.View>

        {/* XP & Koin */}
        <Animated.View style={[styles.statsRow, { opacity: fadeAnim }]}>
          <View style={[styles.statCard, styles.statCardBlue]}>
            <Image source={require('@/assets/images/xp.png')} style={styles.statIcon} resizeMode="contain" />
            <View>
              <Text style={styles.statValue}>1000</Text>
              <Text style={styles.statLabel}>Total Poin</Text>
            </View>
          </View>
          <View style={[styles.statCard, styles.statCardRed]}>
            <Image source={require('@/assets/images/coin.png')} style={styles.statIcon} resizeMode="contain" />
            <View>
              <Text style={styles.statValue}>200</Text>
              <Text style={styles.statLabel}>Koin</Text>
            </View>
          </View>
        </Animated.View>

        {/* Layanan Bisnis */}
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          <Text style={styles.sectionTitle}>Layanan Bisnis</Text>
          <View style={styles.servicesRow}>
            <TouchableOpacity style={styles.serviceCard} onPress={() => router.push('/chat')}>
              <View style={styles.proBadge}><Text style={styles.proBadgeText}>Pro</Text></View>
              <Image source={require('@/assets/images/elve.png')} style={styles.serviceIcon} resizeMode="contain" />
              <Text style={styles.serviceLabel}>Chat Elve</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.serviceCard} onPress={() => router.push('/track')}>
              <View style={styles.proBadge}><Text style={styles.proBadgeText}>Pro</Text></View>
              <Image source={require('@/assets/images/bookeping.png')} style={styles.serviceIcon} resizeMode="contain" />
              <Text style={styles.serviceLabel}>Track Keuangan</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Special Untuk Kamu */}
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          <Text style={styles.sectionTitle}>Special Untuk Kamu</Text>
          <View style={styles.specialCard}>
            <Image source={require('@/assets/images/puzzle.png')} style={styles.specialImage} resizeMode="contain" />
            <View style={styles.specialContent}>
              <Text style={styles.specialSubtitle}>Kumpulkan XP dan dapatkan hadiah!</Text>
              <Text style={styles.specialTitle}>Ikuti Tantangan{'\n'}Mingguan</Text>
              <TouchableOpacity style={styles.specialBtn}>
                <Text style={styles.specialBtnText}>Klik Di sini</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.dotsWrapper}>
              <View style={styles.dot} />
              <View style={styles.dot} />
              <View style={[styles.dot, styles.dotActive]} />
              <View style={styles.dot} />
            </View>
          </View>
        </Animated.View>

        {/* Disclaimer */}
        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            <Text style={{ fontWeight: '700' }}>Disclaimer: </Text>
            Konten ini bersifat edukatif dan tidak merupakan saran keuangan. Untuk keputusan finansial, harap konsultasikan dengan profesional yang berkompeten.
          </Text>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>

      {/* Streak Modal */}
      <Modal visible={showStreak} transparent animationType="none" onRequestClose={closeStreak}>
        <TouchableWithoutFeedback onPress={closeStreak}>
          <Animated.View style={[styles.modalOverlay, { opacity: modalOpacity }]}>
            <TouchableWithoutFeedback>
              <Animated.View style={[styles.modalCard, { transform: [{ scale: modalScale }], opacity: modalOpacity }]}>

                {/* Tombol X */}
                <TouchableOpacity style={styles.closeBtn} onPress={closeStreak}>
                  <Text style={styles.closeBtnText}>✕</Text>
                </TouchableOpacity>

                {/* Judul & streak */}
                <View style={styles.streakHeader}>
                  <View>
                    <Text style={styles.streakTitle}>Streak Belajar Kamu</Text>
                    <View style={styles.streakDayRow}>
                      <Text style={styles.streakNumber}>20</Text>
                      <Text style={styles.streakDayLabel}>Hari</Text>
                    </View>
                  </View>
                  <Ionicons name="flash" size={56} color="#B22222" />
                </View>

                {/* Hari-hari */}
                <View style={styles.daysContainer}>
                  {DAYS.map((day, index) => (
                    <View key={index} style={styles.dayItem}>
                      <Text style={styles.dayLabel}>{day}</Text>
                      <View style={[styles.dayCircle, index === 0 && styles.dayCircleActive]} />
                    </View>
                  ))}
                </View>

                {/* Reward */}
                <Text style={styles.rewardTitle}>Reward untuk kamu!</Text>
                <View style={styles.xpBadge}>
                  <Image source={require('@/assets/images/xp.png')} style={styles.xpBadgeIcon} resizeMode="contain" />
                  <Text style={styles.xpBadgeText}>30</Text>
                </View>
                <Text style={styles.rewardDesc}>Kumpulkan poin dan dapatkan hadiahnya</Text>

                {/* Klaim */}
                <TouchableOpacity style={styles.claimBtn} onPress={closeStreak}>
                  <Text style={styles.claimBtnText}>Klaim Sekarang!</Text>
                </TouchableOpacity>

              </Animated.View>
            </TouchableWithoutFeedback>
          </Animated.View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F1B35' },
  scrollContent: { paddingHorizontal: 20, paddingTop: height * 0.06 },

  // Header
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 },
  headerGreeting: { fontSize: 22, fontWeight: '700', color: '#FFFFFF' },
  headerName: { fontSize: 22, fontWeight: '400', color: '#FFFFFF', marginTop: 2 },
  headerIcons: { flexDirection: 'row', gap: 10, marginTop: 4 },
  iconBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },

  // Banner
  bannerCard: { backgroundColor: '#2A1F4E', borderRadius: 20, flexDirection: 'row', alignItems: 'flex-end', overflow: 'hidden', marginBottom: 16, minHeight: 160, paddingRight: 16, paddingBottom: 16 },
  bannerImage: { width: 130, height: 170, marginBottom: -16 },
  bannerContent: { flex: 1, paddingTop: 16 },
  bannerTitle: { fontSize: 17, fontWeight: '700', color: '#FFFFFF', marginBottom: 8 },
  bannerDesc: { fontSize: 12, color: 'rgba(255,255,255,0.75)', lineHeight: 18, marginBottom: 12 },
  bannerAction: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  bannerActionText: { fontSize: 13, color: '#FFFFFF', fontWeight: '500' },
  playBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },

  // Stats
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  statCard: { flex: 1, flexDirection: 'row', alignItems: 'center', borderRadius: 16, padding: 14, gap: 10 },
  statCardBlue: { backgroundColor: '#3B5BDB' },
  statCardRed: { backgroundColor: '#C0392B' },
  statIcon: { width: 40, height: 40 },
  statValue: { fontSize: 20, fontWeight: '700', color: '#FFFFFF' },
  statLabel: { fontSize: 12, color: 'rgba(255,255,255,0.8)', marginTop: 1 },

  // Section
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#FFFFFF', marginBottom: 14 },

  // Services
  servicesRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  serviceCard: { flex: 1, backgroundColor: '#1E2D4E', borderRadius: 16, alignItems: 'center', justifyContent: 'center', paddingVertical: 24, paddingHorizontal: 12, position: 'relative' },
  proBadge: { position: 'absolute', top: 10, right: 10, backgroundColor: '#F5A623', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 2 },
  proBadgeText: { fontSize: 11, fontWeight: '700', color: '#FFFFFF' },
  serviceIcon: { width: 64, height: 64, marginBottom: 10 },
  serviceLabel: { fontSize: 14, fontWeight: '600', color: '#FFFFFF', textAlign: 'center' },

  // Special
  specialCard: { backgroundColor: '#F9C5C5', borderRadius: 20, flexDirection: 'row', alignItems: 'center', overflow: 'hidden', minHeight: 160, marginBottom: 16, position: 'relative' },
  specialImage: { width: 140, height: 130, marginLeft: 10 },
  specialContent: { flex: 1, paddingRight: 14, paddingTop: 16, paddingBottom: 30 },
  specialSubtitle: { fontSize: 11, color: '#B22222', fontWeight: '500', marginBottom: 6 },
  specialTitle: { fontSize: 18, fontWeight: '700', color: '#5A0020', fontStyle: 'italic', lineHeight: 24, marginBottom: 12 },
  specialBtn: { backgroundColor: '#B22222', borderRadius: 20, paddingVertical: 8, paddingHorizontal: 16, alignSelf: 'flex-start' },
  specialBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
  dotsWrapper: { position: 'absolute', bottom: 10, right: 14, flexDirection: 'row', gap: 5 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: 'rgba(100,50,50,0.3)' },
  dotActive: { backgroundColor: '#B22222', width: 18 },

  // Disclaimer
  disclaimer: { backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 12, padding: 12, marginBottom: 8 },
  disclaimerText: { fontSize: 11, color: 'rgba(255,255,255,0.6)', lineHeight: 17 },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalCard: {
    backgroundColor: '#FDF0F0',
    borderRadius: 28,
    padding: 24,
    width: '100%',
    position: 'relative',
  },
  closeBtn: {
    position: 'absolute',
    top: 16,
    right: 20,
    zIndex: 10,
  },
  closeBtnText: {
    fontSize: 18,
    color: '#333333',
    fontWeight: '600',
  },

  // Streak
  streakHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 8,
  },
  streakTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  streakDayRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  streakNumber: {
    fontSize: 48,
    fontWeight: '800',
    color: '#1a1a1a',
    lineHeight: 52,
  },
  streakDayLabel: {
    fontSize: 20,
    color: '#1a1a1a',
    fontWeight: '400',
    marginBottom: 6,
  },

  // Days bar
  daysContainer: {
    backgroundColor: '#B22222',
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 20,
  },
  dayItem: {
    alignItems: 'center',
    gap: 8,
  },
  dayLabel: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  dayCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  dayCircleActive: {
    backgroundColor: '#F48FB1',
  },

  // Reward
  rewardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555555',
    textAlign: 'center',
    marginBottom: 12,
  },
  xpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5A623',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 20,
    alignSelf: 'center',
    gap: 8,
    marginBottom: 10,
  },
  xpBadgeIcon: {
    width: 28,
    height: 28,
  },
  xpBadgeText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  rewardDesc: {
    fontSize: 13,
    color: '#888888',
    textAlign: 'center',
    marginBottom: 20,
  },

  // Claim button
  claimBtn: {
    backgroundColor: '#B22222',
    borderRadius: 30,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#B22222',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  claimBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
})