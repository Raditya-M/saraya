import { router } from 'expo-router'
import SarayaLogo from '@/components/SarayaLogo'
import React, { useState, useRef, useEffect } from 'react'
import { ImageSourcePropType } from 'react-native'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Animated,
  Dimensions,
  ScrollView,
  Platform,
  Image,
} from 'react-native'

const { width, height } = Dimensions.get('window')

const TOPIK_OPTIONS = [
  { id: '1', label: 'Kelola Keuangan' },
  { id: '2', label: 'Akses Modal' },
  { id: '3', label: 'Investasi' },
  { id: '4', label: 'Tabungan' },
  { id: '5', label: 'Kelola Arus Kas' },
  { id: '6', label: 'Perencanaan Pajak' },
  { id: '7', label: 'Asuransi Bisnis' },
  { id: '8', label: 'Menyusun anggaran Bisnis' },
  { id: '9', label: 'Perencanaan Ekspansi' },
  { id: '10', label: 'Pemasaran Konten' },
  { id: '11', label: 'Strategi KOL' },
  { id: '12', label: 'Pemasaran Digital' },
]

const MAX_SELECT = 3

const TOPIK_ICON: Record<string, ImageSourcePropType> = {
  '1': require('@/assets/images/fotosatu.png'),
  '2': require('@/assets/images/fotodua.png'),
  '3': require('@/assets/images/fototiga.png'),
  '4': require('@/assets/images/fotoempat.png'),
  '5': require('@/assets/images/fotolima.png'),
  '6': require('@/assets/images/fotoenam.png'),
  '7': require('@/assets/images/fototujuh.png'),
  '8': require('@/assets/images/fotodelapan.png'),
  '9': require('@/assets/images/fotosembilan.png'),
  '10': require('@/assets/images/fotosepuluh.png'),
  '11': require('@/assets/images/fotosebelas.png'),
  '12': require('@/assets/images/fotoduabelas.png'),
}

export default function SurveyFour() {
  const [selected, setSelected] = useState<string[]>([])

  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(20)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start()
  }, [])

  const toggleSelect = (id: string) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((s) => s !== id))
    } else {
      if (selected.length < MAX_SELECT) {
        setSelected([...selected, id])
      }
    }
  }

  const CARD_SIZE = (width - 28 * 2 - 12) / 2

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Logo */}
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }], marginTop: height * 0.07 }}>
          <SarayaLogo size={90} />
        </Animated.View>

        {/* Question */}
        <Animated.View
          style={[
            styles.questionWrapper,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          <Text style={styles.question}>
            Apa jenis topik edukasi yang paling Anda butuhkan?
          </Text>
          <Text style={styles.subQuestion}>Pilih {MAX_SELECT}</Text>
        </Animated.View>

        {/* Grid */}
        <Animated.View
          style={[
            styles.grid,
            { opacity: fadeAnim },
          ]}
        >
          {TOPIK_OPTIONS.map((item) => {
            const isActive = selected.includes(item.id)
            return (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.card,
                  { width: CARD_SIZE, height: CARD_SIZE },
                  isActive && styles.cardActive,
                  !isActive && selected.length === MAX_SELECT && styles.cardDisabled,
                ]}
                activeOpacity={0.8}
                onPress={() => toggleSelect(item.id)}
              >
                <Image
                    source={TOPIK_ICON[item.id]}
                    style={styles.cardImage}
                    resizeMode="contain"
                  />
                <Text style={[styles.cardLabel, isActive && styles.cardLabelActive]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            )
          })}
        </Animated.View>

        {/* Space for button */}
        <View style={{ height: 90 }} />
      </ScrollView>

      {/* Tombol Lanjut */}
      <Animated.View style={[styles.buttonWrapper, { opacity: fadeAnim }]}>
        <TouchableOpacity
          style={[styles.ctaButton, selected.length < MAX_SELECT && styles.ctaDisabled]}
          activeOpacity={0.85}
          onPress={() => router.push('/surveylima')}
        >
          <Text style={styles.ctaText}>
            Lanjut {selected.length > 0 ? `(${selected.length}/${MAX_SELECT})` : ''}
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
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
    marginBottom: height * 0.04,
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

  // Question
  questionWrapper: {
    width: '100%',
    marginBottom: height * 0.04,
  },
  question: {
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    fontSize: 19,
    fontWeight: '500',
    color: '#222222',
    lineHeight: 28,
    marginBottom: 6,
  },
  subQuestion: {
    fontSize: 14,
    color: '#888888',
    fontWeight: '400',
  },

  // Grid
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    width: '100%',
    justifyContent: 'space-between',
  },
  card: {
    borderRadius: 16,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  cardImage: {
    width: '75%',
    height: '60%',
    marginBottom: 12,
  },
  cardActive: {
    backgroundColor: '#B22222',
    borderColor: '#8B0000',
  },
  cardDisabled: {
    opacity: 0.4,
  },
  cardIcon: {
    fontSize: 36,
    marginBottom: 8,
  },
  cardLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#333333',
    textAlign: 'center',
    lineHeight: 18,
  },
  cardLabelActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },

  // Button
  buttonWrapper: {
    position: 'absolute',
    bottom: height * 0.04,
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
  ctaDisabled: {
    backgroundColor: '#CCCCCC',
    shadowColor: '#CCCCCC',
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
})