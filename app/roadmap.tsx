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
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'
import { router } from 'expo-router'

const { width, height } = Dimensions.get('window')

const LESSONS_COMPLETED = [
  { id: '1', label: 'Definisi Keuangan', done: true },
  { id: '2', label: 'Prinsip Pengelolaan', done: false, active: true },
]

const LEVEL_LESSONS = [
  { id: '1', label: 'Dasar Keuangan', locked: true },
  { id: '2', label: 'Istilah Keuangan', locked: true },
  { id: '3', label: 'Laporan Keuangan', locked: true },
]

export default function Roadmap() {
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
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={styles.statsRow}>
            <Image source={require('@/assets/images/xp.png')} style={styles.statIcon} resizeMode="contain" />
            <Text style={styles.statText}>1000</Text>
            <Image source={require('@/assets/images/coin.png')} style={styles.statIcon} resizeMode="contain" />
            <Text style={styles.statText}>200</Text>
          </View>
          <View style={{ width: 38 }} />
        </View>
        <View style={styles.lessonTitleWrapper}>
          <Text style={styles.lessonTitle}>Dasar Keuangan Bisnis</Text>
          <TouchableOpacity>
            <Text style={styles.ubahLesson}>Ubah Lesson</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>

          {/* Roadmap nodes */}
          <View style={styles.roadmapWrapper}>
            {LESSONS_COMPLETED.map((item, index) => (
              <View key={item.id} style={styles.nodeWrapper}>
                {/* Connector line */}
                {index < LESSONS_COMPLETED.length - 1 && (
                  <View style={styles.connector} />
                )}

                {/* Node */}
                <View style={[styles.nodeOuter, item.done && styles.nodeOuterDone, item.active && styles.nodeOuterActive]}>
                  <View style={[styles.nodeInner, item.done && styles.nodeInnerDone, item.active && styles.nodeInnerActive]}>
                    {item.done ? (
                      <Ionicons name="checkmark" size={28} color="#FFFFFF" />
                    ) : (
                      <MaterialCommunityIcons name="book-open-variant" size={28} color="#FFFFFF" />
                    )}
                  </View>
                </View>
                <Text style={styles.nodeLabel}>{item.label}</Text>
              </View>
            ))}
          </View>

          {/* Level Card */}
          <View style={styles.levelCard}>
            <Text style={styles.levelSubtitle}>Level 1</Text>
            <Text style={styles.levelTitle}>Dasar Keuangan</Text>

            <View style={styles.levelGrid}>
              {LEVEL_LESSONS.map((item, index) => (
                <View
                  key={item.id}
                  style={[
                    styles.levelItem,
                    index === 2 && styles.levelItemCenter,
                  ]}
                >
                  <View style={styles.levelCircle}>
                    <Ionicons name="lock-closed" size={24} color="#AAAAAA" />
                  </View>
                  <Text style={styles.levelItemLabel}>{item.label}</Text>
                </View>
              ))}
            </View>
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
    paddingBottom: 20,
    alignItems: 'center',
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  statIcon: {
    width: 28,
    height: 28,
  },
  statText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginRight: 8,
  },
  lessonTitleWrapper: {
    alignItems: 'center',
    gap: 4,
  },
  lessonTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  ubahLesson: {
    fontSize: 13,
    color: '#AABBDD',
    textDecorationLine: 'underline',
  },

  // Scroll
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 30,
    alignItems: 'center',
  },

  // Roadmap
  roadmapWrapper: {
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%',
    marginBottom: 30,
    gap: 8,
  },
  nodeWrapper: {
    alignItems: 'center',
    width: '100%',
  },
  connector: {
    width: 3,
    height: 40,
    backgroundColor: '#CCCCCC',
    alignSelf: 'center',
  },
  nodeOuter: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(200,200,200,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  nodeOuterDone: {
    backgroundColor: 'rgba(230,180,0,0.25)',
  },
  nodeOuterActive: {
    backgroundColor: 'rgba(178,34,34,0.15)',
  },
  nodeInner: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#AAAAAA',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },
  nodeInnerDone: {
    backgroundColor: '#E6A800',
  },
  nodeInnerActive: {
    backgroundColor: '#8B0000',
  },
  nodeLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333333',
    textAlign: 'center',
  },

  // Level Card
  levelCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  levelSubtitle: {
    fontSize: 13,
    color: '#B22222',
    fontWeight: '500',
    marginBottom: 4,
    textAlign: 'center',
  },
  levelTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 24,
    textAlign: 'center',
  },
  levelGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    gap: 16,
  },
  levelItem: {
    alignItems: 'center',
    width: (width - 40 - 40 - 32) / 2,
    gap: 10,
  },
  levelItemCenter: {
    width: '100%',
    alignItems: 'center',
  },
  levelCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#EEEEEE',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 5,
    elevation: 4,
  },
  levelItemLabel: {
    fontSize: 13,
    color: '#555555',
    fontWeight: '500',
    textAlign: 'center',
  },
})