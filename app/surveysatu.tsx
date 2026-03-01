import { router } from 'expo-router'
import SarayaLogo from '@/components/SarayaLogo'
import React, { useState, useRef, useEffect } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Animated,
  Dimensions,
  Platform,
} from 'react-native'

const { width, height } = Dimensions.get('window')

export default function SurveyOne() {
  const [namaBisnis, setNamaBisnis] = useState('')

  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(20)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start()
  }, [])

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Logo */}
      <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }], marginTop: height * 0.07 }}>
        <SarayaLogo size={90} />
      </Animated.View>

      {/* Question & Input */}
      <Animated.View
        style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <Text style={styles.question}>Nama bisnis kamu apa?</Text>

        <TextInput
          style={styles.input}
          placeholder="Nama Bisnis"
          placeholderTextColor="#AAAAAA"
          value={namaBisnis}
          onChangeText={setNamaBisnis}
          autoCapitalize="words"
        />
      </Animated.View>

      {/* Tombol Lanjut */}
      <Animated.View style={[styles.buttonWrapper, { opacity: fadeAnim }]}>
        <TouchableOpacity
          style={styles.ctaButton}
          activeOpacity={0.85}
          onPress={() => router.push('/surveydua')}
        >
          <Text style={styles.ctaText}>Lanjut</Text>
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
    paddingHorizontal: 28,
  },

  // Logo
  logoContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#A00000',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
    marginTop: height * 0.07,
    marginBottom: height * 0.06,
  },
  logoFace: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.9)',
    marginBottom: 3,
  },
  logoLine: {
    width: 1.5,
    height: 15,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 1,
  },
  logoCurve: {
    width: 22,
    height: 11,
    borderBottomLeftRadius: 11,
    borderBottomRightRadius: 11,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.9)',
    borderTopWidth: 0,
    marginTop: 2,
  },

  // Content
  content: {
    width: '100%',
  },
  question: {
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    fontSize: 20,
    fontWeight: '500',
    color: '#222222',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 52,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#222222',
    backgroundColor: '#FFFFFF',
  },

  // Button
  buttonWrapper: {
    position: 'absolute',
    bottom: height * 0.06,
    left: 28,
    right: 28,
  },
  ctaButton: {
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
  ctaText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
})