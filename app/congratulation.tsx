import React, { useRef, useEffect } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Animated,
  Dimensions,
  Image,
} from 'react-native'
import { router } from 'expo-router'

const { width, height } = Dimensions.get('window')

export default function Congratulation() {
  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(30)).current
  const scaleAnim = useRef(new Animated.Value(0.8)).current
  const xpScaleAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    Animated.sequence([
      Animated.delay(100),
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
        Animated.spring(scaleAnim, { toValue: 1, friction: 5, tension: 60, useNativeDriver: true }),
      ]),
      Animated.timing(slideAnim, { toValue: 0, duration: 400, useNativeDriver: true }),
      Animated.spring(xpScaleAnim, { toValue: 1, friction: 4, tension: 80, useNativeDriver: true }),
    ]).start()
  }, [])

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F1B35" />

      {/* Background atas gelap */}
      <View style={styles.darkBg} />
      <View style={styles.darkCurve} />

      {/* Ilustrasi */}
      <Animated.View
        style={[
          styles.illustrationWrapper,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
        ]}
      >
        {/* Dekorasi lingkaran checklist */}
        <View style={[styles.checkCircle, { top: 20, left: width * 0.15 }]}>
          <Text style={styles.checkIcon}>✓</Text>
        </View>
        <View style={[styles.checkCircle, { top: 10, right: width * 0.18 }]}>
          <Text style={styles.checkIcon}>✓</Text>
        </View>
        <View style={[styles.checkCircle, { top: height * 0.1, left: width * 0.42 }]}>
          <Text style={styles.checkIcon}>✓</Text>
        </View>
        <View style={[styles.dot, { top: 18, left: width * 0.44 }]} />
        <View style={[styles.dotPink, { top: 28, right: width * 0.26 }]} />

        <Image
          source={require('@/assets/images/fotolast.png')}
          style={styles.illustration}
          resizeMode="contain"
        />
      </Animated.View>

      {/* Konten bawah */}
      <Animated.View
        style={[
          styles.contentSection,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <Text style={styles.selamatTitle}>Selamat!</Text>
        <Text style={styles.selamatDesc}>Kamu berhasil mendapatkan</Text>

        {/* XP reward */}
        <Animated.View
          style={[
            styles.xpRow,
            { transform: [{ scale: xpScaleAnim }] },
          ]}
        >
          <Image
            source={require('@/assets/images/xp.png')}
            style={styles.xpIcon}
            resizeMode="contain"
          />
          <Text style={styles.xpValue}>30</Text>
        </Animated.View>

        {/* Tombol Next Lesson */}
        <TouchableOpacity
          style={styles.nextBtn}
          activeOpacity={0.85}
          onPress={() => router.push('/lesson')}
        >
          <Text style={styles.nextBtnText}>Next Lesson</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8EDF5',
    alignItems: 'center',
  },

  // Background
  darkBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: height * 0.32,
    backgroundColor: '#0F1B35',
  },
  darkCurve: {
    position: 'absolute',
    top: height * 0.26,
    left: -width * 0.1,
    width: width * 1.2,
    height: height * 0.1,
    backgroundColor: '#0F1B35',
    borderBottomLeftRadius: width,
    borderBottomRightRadius: width,
  },

  // Illustration
  illustrationWrapper: {
    marginTop: height * 0.04,
    width: width,
    height: height * 0.38,
    alignItems: 'center',
    justifyContent: 'flex-end',
    position: 'relative',
  },
  illustration: {
    width: width * 0.85,
    height: '90%',
  },

  // Decorations
  checkCircle: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkIcon: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 13,
    fontWeight: '700',
  },
  dot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  dotPink: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#F48FB1',
  },

  // Content
  contentSection: {
    alignItems: 'center',
    paddingHorizontal: 32,
    marginTop: height * 0.02,
    width: '100%',
  },
  selamatTitle: {
    fontSize: 30,
    fontWeight: '700',
    color: '#B22222',
    marginBottom: 8,
  },
  selamatDesc: {
    fontSize: 16,
    color: '#555555',
    marginBottom: 24,
  },

  // XP
  xpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 40,
  },
  xpIcon: {
    width: 56,
    height: 56,
  },
  xpValue: {
    fontSize: 52,
    fontWeight: '800',
    color: '#F5A623',
  },

  // Button
  nextBtn: {
    width: '100%',
    height: 52,
    backgroundColor: '#B22222',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#B22222',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  nextBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
})