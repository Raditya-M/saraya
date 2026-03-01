import React, { useRef, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Animated,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'

const { width, height } = Dimensions.get('window')

export default function LessonScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(20)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start()
  }, [])

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F2F2F2" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Explore Lesson</Text>
          <View style={{ width: 22 }} />
        </View>

        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          
          <LessonCard
            title="Dasar Keuangan Bisnis"
            subtitle="Sukses butuh perjuangan, jangan sendirian. Nina siap menemani, ayo lanjutkan belajar!"
            button="Lanjut Belajar"
            background="#C1121F"
          />

          <LessonCard
            title="Cashflow"
            subtitle="Sukses butuh perjuangan, jangan sendirian. Dina siap menemani, ayo lanjutkan belajar!"
            button="Mulai Belajar"
            background="#E6A8B3"
          />

          <LessonCard
            title="Pajak Usaha"
            subtitle="Sukses butuh perjuangan, jangan sendirian. Mina siap menemani, ayo lanjutkan belajar!"
            button="Mulai Belajar"
            background="#C9B1B1"
          />

          <LessonCard
            title="Investasi"
            subtitle="Sukses butuh perjuangan, jangan sendirian. Nina siap menemani, ayo lanjutkan belajar!"
            button="Mulai Belajar"
            background="#B56576"
          />

        </Animated.View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  )
}

/* ================= COMPONENT ================= */

function LessonCard({ title, subtitle, button, background }: any) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => router.push('/materi')}
      style={[styles.card, { backgroundColor: background }]}
    >
      <Image
        source={require('@/assets/images/ceweai.png')}
        style={styles.cardImage}
        resizeMode="contain"
      />

      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSubtitle}>{subtitle}</Text>

        <View style={styles.cardBottom}>
          <Text style={styles.cardButtonText}>{button}</Text>
          <View style={styles.playButton}>
            <Ionicons name="play" size={16} color="#C1121F" />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  )
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: height * 0.06,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#222',
  },

  card: {
    borderRadius: 22,
    padding: 18,
    marginBottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
  },

  cardImage: {
    width: 110,
    height: 150,
    marginRight: 14,
  },

  cardContent: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 6,
  },

  cardSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
    lineHeight: 18,
    marginBottom: 14,
  },

  cardBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  cardButtonText: {
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: '500',
  },

  playButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
})