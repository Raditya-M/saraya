import React, { useState, useRef, useEffect } from 'react'
import SarayaLogo from '@/components/SarayaLogo'
import { Ionicons } from '@expo/vector-icons'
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
import { router } from 'expo-router'

const { width, height } = Dimensions.get('window')

export default function SignIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)

  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(30)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start()
  }, [])

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }], alignItems: 'center', width: '100%' }}>

        {/* Logo */}
        <SarayaLogo size={80} />

        {/* Title */}
        <Text style={styles.title}>Sign In</Text>

        {/* Subtitle */}
        <Text style={styles.subtitle}>Masuk ke akun Anda</Text>

        {/* Email Input */}
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#AAAAAA"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Password Input */}
        <View style={styles.inputWrapper}>
          <TextInput
            style={[styles.input, { paddingRight: 48 }]}
            placeholder="Password"
            placeholderTextColor="#AAAAAA"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
          />
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Ionicons
                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                size={20}
                color="#AAAAAA"
                />
          </TouchableOpacity>
        </View>

        {/* Remember me & Forgot password */}
        <View style={styles.rowBetween}>
          <TouchableOpacity
            style={styles.rememberRow}
            onPress={() => setRememberMe(!rememberMe)}
            activeOpacity={0.7}
          >
            <View style={[styles.checkbox, rememberMe && styles.checkboxActive]}>
              {rememberMe && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.rememberText}>Ingat saya</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => {}}>
            <Text style={styles.forgotText}>Lupa password?</Text>
          </TouchableOpacity>
        </View>

        {/* Tombol Masuk */}
        <TouchableOpacity style={styles.loginButton} activeOpacity={0.85} onPress={() => router.push('/(tabs)')}>
          <Text style={styles.loginText}>Masuk</Text>
        </TouchableOpacity>

        {/* Atau */}
        <Text style={styles.orText}>atau</Text>

        {/* Google Button */}
        <TouchableOpacity style={styles.socialButton} activeOpacity={0.8} onPress={() => {}}>
          <View style={styles.googleIcon}>
            <Text style={styles.googleG}>G</Text>
          </View>
          <Text style={styles.socialText}>Masuk dengan Google</Text>
        </TouchableOpacity>

        {/* Facebook Button */}
        <TouchableOpacity style={styles.socialButton} activeOpacity={0.8} onPress={() => {}}>
          <View style={styles.facebookIcon}>
            <Text style={styles.facebookF}>f</Text>
          </View>
          <Text style={styles.socialText}>Masuk dengan Facebook</Text>
        </TouchableOpacity>

        {/* Daftar */}
        <View style={styles.registerRow}>
          <Text style={styles.registerText}>Belum punya akun? </Text>
          <TouchableOpacity onPress={() => router.push('/signUp')}>
            <Text style={styles.registerLink}>Daftar</Text>
          </TouchableOpacity>
        </View>

      </Animated.View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingTop: height * 0.08,
    paddingHorizontal: 28,
  },

  // Logo
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#A00000',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
    marginBottom: 20,
  },
  logoFace: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.9)',
    marginBottom: 3,
  },
  logoLine: {
    width: 1.5,
    height: 13,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 1,
  },
  logoCurve: {
    width: 20,
    height: 10,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.9)',
    borderTopWidth: 0,
    marginTop: 2,
  },

  // Title
  title: {
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    fontSize: 28,
    fontWeight: '400',
    color: '#222222',
    marginBottom: 20,
  },

  // Subtitle
  subtitle: {
    fontSize: 15,
    color: '#333333',
    alignSelf: 'flex-start',
    marginBottom: 14,
    fontWeight: '400',
  },

  // Input
  inputWrapper: {
    width: '100%',
    marginBottom: 14,
    position: 'relative',
    justifyContent: 'center',
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 10,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#222222',
    backgroundColor: '#FFFFFF',
  },
  eyeButton: {
    position: 'absolute',
    right: 14,
    height: 50,
    justifyContent: 'center',
  },
  eyeIcon: {
    fontSize: 16,
  },

  // Remember & Forgot
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 22,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#AAAAAA',
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: {
    backgroundColor: '#B22222',
    borderColor: '#B22222',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  rememberText: {
    fontSize: 13,
    color: '#444444',
  },
  forgotText: {
    fontSize: 13,
    color: '#B22222',
    fontWeight: '600',
  },

  // Login Button
  loginButton: {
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
    marginBottom: 18,
  },
  loginText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },

  // Atau
  orText: {
    fontSize: 14,
    color: '#888888',
    marginBottom: 16,
  },

  // Social Buttons
  socialButton: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
  },
  googleIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#DDDDDD',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  googleG: {
    fontSize: 13,
    fontWeight: '700',
    color: '#4285F4',
  },
  facebookIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#1877F2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  facebookF: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  socialText: {
    fontSize: 14,
    color: '#333333',
    fontWeight: '500',
  },

  // Register
  registerRow: {
    flexDirection: 'row',
    marginTop: 8,
    alignItems: 'center',
  },
  registerText: {
    fontSize: 14,
    color: '#555555',
  },
  registerLink: {
    fontSize: 14,
    color: '#B22222',
    fontWeight: '700',
  },
})