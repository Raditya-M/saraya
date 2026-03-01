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

const { width, height } = Dimensions.get('window')

const LEADERBOARD_DATA = [
  { rank: 1, name: 'Adit', xp: 1875 },
  { rank: 2, name: 'Adit', xp: 1875 },
  { rank: 3, name: 'Adit', xp: 1875 },
  { rank: 4, name: 'Adit', xp: 1875 },
  { rank: 5, name: 'Adit', xp: 1875 },
  { rank: 6, name: 'Adit', xp: 1875 },
  { rank: 7, name: 'Adit', xp: 1875 },
]

const MEDAL_COLORS: Record<number, { bg: string; border: string; text: string }> = {
  1: { bg: '#FFF8E7', border: '#F5A623', text: '#F5A623' },
  2: { bg: '#F5F5F5', border: '#AAAAAA', text: '#888888' },
  3: { bg: '#FFF3E0', border: '#CD7F32', text: '#CD7F32' },
}

const MEDAL_ICONS: Record<number, string> = {
  1: '🥇',
  2: '🥈',
  3: '🥉',
}

export default function Leaderboard() {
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
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>Leaderboard</Text>
          <TouchableOpacity>
            <Ionicons name="information-circle-outline" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Crown icon */}
        <Animated.View style={[styles.crownWrapper, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <View style={styles.crownBox}>
            <Text style={styles.crownIcon}>👑</Text>
          </View>
          <Text style={styles.monthText}>Desember</Text>
          <Text style={styles.subText}>Masuk 3 besar dan dapatkan hadiah!</Text>
          <View style={styles.timerWrapper}>
            <Text style={styles.timerText}>30:00:00</Text>
          </View>
        </Animated.View>
      </View>

      {/* List */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          {LEADERBOARD_DATA.map((item) => {
            const medal = MEDAL_COLORS[item.rank]
            return (
              <View
                key={item.rank}
                style={[
                  styles.rankCard,
                  medal && { backgroundColor: medal.bg, borderColor: medal.border, borderWidth: 1.5 },
                ]}
              >
                {/* Rank */}
                <View style={styles.rankLeft}>
                  {item.rank <= 3 ? (
                    <Text style={styles.medalEmoji}>{MEDAL_ICONS[item.rank]}</Text>
                  ) : (
                    <Text style={styles.rankNumber}>{item.rank}</Text>
                  )}
                </View>

                {/* Avatar */}
                <View style={styles.avatar} />

                {/* Name */}
                <Text style={styles.rankName}>{item.name}</Text>

                {/* XP */}
                <Text style={[styles.rankXP, medal && { color: medal.text }]}>
                  {item.xp} XP
                </Text>
              </View>
            )
          })}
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
    paddingBottom: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    flex: 1,
    textAlign: 'center',
    marginLeft: 24,
  },

  // Crown
  crownWrapper: {
    alignItems: 'center',
    gap: 8,
  },
  crownBox: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: '#F5A623',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#F5A623',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 8,
  },
  crownIcon: {
    fontSize: 42,
  },
  monthText: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  subText: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.75)',
    textAlign: 'center',
  },
  timerWrapper: {
    marginTop: 4,
  },
  timerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 2,
  },

  // List
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  rankCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  rankLeft: {
    width: 36,
    alignItems: 'center',
  },
  medalEmoji: {
    fontSize: 26,
  },
  rankNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555555',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#CCCCCC',
    marginHorizontal: 12,
  },
  rankName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: '#222222',
  },
  rankXP: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555555',
  },
})