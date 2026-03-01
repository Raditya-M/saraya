import { router } from 'expo-router'
import SarayaLogo from '@/components/SarayaLogo'
import React, { useEffect, useRef } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Animated,
  Dimensions,
  Platform,
} from 'react-native'

const { width, height } = Dimensions.get('window')

// titik paling bawah kurva merah
const CURVE_BOTTOM = height * 0.42

export default function GetStarted() {
  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(30)).current
  const logoScale = useRef(new Animated.Value(0.7)).current
  const buttonSlide = useRef(new Animated.Value(40)).current

  useEffect(() => {
    Animated.sequence([
      Animated.delay(200),
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.spring(logoScale, {
          toValue: 1,
          friction: 5,
          tension: 60,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(buttonSlide, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
    ]).start()
  }, [])

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#8B0000" />

      {/* BACKGROUND MERAH + CURVE */}
      <View style={styles.redBackground} />

      {/* LOGO */}
      <Animated.View style={[{ position: 'absolute', top: CURVE_BOTTOM - 55, zIndex: 10, opacity: fadeAnim, transform: [{ scale: logoScale }] }]}>
        <SarayaLogo size={110} />
      </Animated.View>

      {/* CONTENT */}
      <Animated.View
        style={[
          styles.contentContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
            marginTop: CURVE_BOTTOM + 75,
          },
        ]}
      >
        <Text style={styles.appName}>SARAYA</Text>
        <Text style={styles.tagline}>
          Master Finance, Earn Rewards,{'\n'}Grow Faster!
        </Text>
      </Animated.View>

      {/* BUTTON */}
      <Animated.View
        style={[
          styles.buttonWrapper,
          {
            opacity: fadeAnim,
            transform: [{ translateY: buttonSlide }],
          },
        ]}
      >
        <TouchableOpacity
          style={styles.ctaButton}
          activeOpacity={0.85}
          onPress={() => router.push('/signIn')}
        >
          <Text style={styles.ctaText}>Mulai Sekarang!</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },

  // 🔥 SATU SHAPE BESAR BIAR KIRI NAIK TINGGI
  redBackground: {
    position: 'absolute',
    top: -height * 0.26,
    left: -width * 0.7,
    width: width * 1.8,
    height: height * 0.7,
    backgroundColor: '#8B0000',
    borderBottomLeftRadius: width * 1.5,
  },

  logoContainer: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#A00000',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 14,
    borderWidth: 2.5,
    borderColor: '#C0392B',
    zIndex: 10,
  },

  logoFace: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.9)',
    marginBottom: 4,
  },

  logoLine: {
    width: 2,
    height: 18,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 1,
  },

  logoCurve: {
    width: 28,
    height: 14,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.9)',
    borderTopWidth: 0,
    marginTop: 2,
  },

  contentContainer: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },

  appName: {
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    fontSize: 30,
    fontWeight: '600',
    letterSpacing: 7,
    color: '#1a1a1a',
    marginBottom: 18,
  },

  tagline: {
    fontSize: 16,
    color: '#555555',
    textAlign: 'center',
    lineHeight: 26,
  },

  buttonWrapper: {
    position: 'absolute',
    bottom: height * 0.10,
    left: 32,
    right: 32,
  },

  ctaButton: {
    backgroundColor: '#B22222',
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#8B0000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
  },

  ctaText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
})