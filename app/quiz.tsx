import React, { useState, useRef, useEffect } from 'react'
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

const OPTIONS = [
  'To identify market gaps and opportunities',
  "To copy competitors' strategies",
  'To discourage potential investors',
  'To ignore potential threats',
]

const CORRECT_ANSWER = 'To identify market gaps and opportunities'

export default function Quiz() {
  const [selected, setSelected] = useState<string | null>(null)
  const [checked, setChecked] = useState(false)
  const [timeLeft, setTimeLeft] = useState(59)

  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(20)).current
  const progressAnim = useRef(new Animated.Value(1)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start()

    // Timer countdown
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    // Progress bar animation
    Animated.timing(progressAnim, {
      toValue: 0,
      duration: 59000,
      useNativeDriver: false,
    }).start()

    return () => clearInterval(interval)
  }, [])

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0')
    const s = (sec % 60).toString().padStart(2, '0')
    return `${m}:${s}`
  }

  const getOptionStyle = (option: string) => {
    if (!checked) {
      return [styles.optionBtn, selected === option && styles.optionSelected]
    }
    if (option === CORRECT_ANSWER) return [styles.optionBtn, styles.optionCorrect]
    if (option === selected && option !== CORRECT_ANSWER) return [styles.optionBtn, styles.optionWrong]
    return [styles.optionBtn]
  }

  const getOptionTextStyle = (option: string) => {
    if (!checked) return [styles.optionText, selected === option && styles.optionTextSelected]
    if (option === CORRECT_ANSWER) return [styles.optionText, styles.optionTextCorrect]
    if (option === selected && option !== CORRECT_ANSWER) return [styles.optionText, styles.optionTextWrong]
    return [styles.optionText]
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F1B35" />

      {/* Top bar */}
      <View style={styles.topBar}>
        {/* Timer */}
        <View style={styles.timerBox}>
          <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
        </View>

        {/* Progress bar */}
        <View style={styles.progressBarWrapper}>
          <Animated.View
            style={[
              styles.progressFill,
              {
                width: progressAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0%', '100%'],
                }),
              },
            ]}
          />
        </View>

        {/* XP badge */}
        <View style={styles.xpBadge}>
          <Image source={require('@/assets/images/xp.png')} style={styles.xpIcon} resizeMode="contain" />
          <Text style={styles.xpText}>30</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>

          {/* Quiz Card */}
          <View style={styles.quizCard}>
            {/* Illustration */}
            <View style={styles.illustration}>
              {/* Person left */}
              <View style={styles.personLeft}>
                <View style={styles.personHead} />
                <View style={styles.personBody} />
              </View>

              {/* Question mark */}
              <Text style={styles.questionMark}>?</Text>

              {/* Person right */}
              <View style={styles.personRight}>
                <View style={styles.personHead} />
                <View style={styles.personBody} />
              </View>
            </View>

            {/* Question */}
            <Text style={styles.questionText}>
              Why is understanding your competitive landscape essential for startup success?
            </Text>
          </View>

          {/* Options */}
          <View style={styles.optionsWrapper}>
            {OPTIONS.map((option) => (
              <TouchableOpacity
                key={option}
                style={getOptionStyle(option)}
                activeOpacity={0.8}
                onPress={() => {
                  if (!checked) setSelected(option)
                }}
              >
                {checked && option === CORRECT_ANSWER && (
                  <Ionicons name="checkmark-circle" size={20} color="#22C55E" style={styles.optionIcon} />
                )}
                {checked && option === selected && option !== CORRECT_ANSWER && (
                  <Ionicons name="close-circle" size={20} color="#EF4444" style={styles.optionIcon} />
                )}
                <Text style={getOptionTextStyle(option)}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Result message */}
          {checked && (
            <Animated.View style={[styles.resultBox, selected === CORRECT_ANSWER ? styles.resultCorrect : styles.resultWrong]}>
              <Text style={styles.resultText}>
                {selected === CORRECT_ANSWER ? '🎉 Jawaban kamu benar!' : '❌ Jawaban kurang tepat!'}
              </Text>
            </Animated.View>
          )}

        </Animated.View>
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Check Button */}
      <View style={styles.bottomWrapper}>
        <TouchableOpacity
          style={[
            styles.checkBtn,
            !selected && styles.checkBtnDisabled,
            checked && selected === CORRECT_ANSWER && styles.checkBtnCorrect,
            checked && selected !== CORRECT_ANSWER && styles.checkBtnWrong,
          ]}
          activeOpacity={0.85}
          onPress={() => {
            if (selected && !checked) setChecked(true)
            else if (checked) router.push('/congratulation')
          }}
          disabled={!selected}
        >
          <Text style={styles.checkBtnText}>
            {!checked ? 'Check' : 'Lanjut'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8EDF5',
  },

  // Top bar
  topBar: {
    backgroundColor: '#0F1B35',
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: height * 0.06,
    paddingBottom: 16,
    paddingHorizontal: 16,
    gap: 10,
  },
  timerBox: {
    backgroundColor: '#2A3A5A',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  timerText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  progressBarWrapper: {
    flex: 1,
    height: 8,
    backgroundColor: '#2A3A5A',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#AAAAAA',
    borderRadius: 4,
  },
  xpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5A623',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    gap: 4,
  },
  xpIcon: {
    width: 18,
    height: 18,
  },
  xpText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },

  // Scroll
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  // Quiz card
  quizCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },

  // Illustration
  illustration: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginBottom: 20,
    gap: 10,
    height: 120,
  },
  personLeft: {
    alignItems: 'center',
    marginBottom: 10,
  },
  personRight: {
    alignItems: 'center',
    marginBottom: 10,
  },
  personHead: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#D4A574',
    marginBottom: 4,
  },
  personBody: {
    width: 28,
    height: 40,
    borderRadius: 6,
    backgroundColor: '#888888',
  },
  questionMark: {
    fontSize: 90,
    fontWeight: '900',
    color: '#B22222',
    lineHeight: 110,
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },

  // Question
  questionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    textAlign: 'center',
    lineHeight: 24,
  },

  // Options
  optionsWrapper: {
    gap: 10,
    marginBottom: 16,
  },
  optionBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionSelected: {
    borderColor: '#3B5BDB',
    backgroundColor: '#EEF2FF',
  },
  optionCorrect: {
    borderColor: '#22C55E',
    backgroundColor: '#F0FDF4',
  },
  optionWrong: {
    borderColor: '#EF4444',
    backgroundColor: '#FEF2F2',
  },
  optionIcon: {
    marginRight: 10,
  },
  optionText: {
    fontSize: 14,
    color: '#444444',
    textAlign: 'center',
    flex: 1,
  },
  optionTextSelected: {
    color: '#3B5BDB',
    fontWeight: '600',
  },
  optionTextCorrect: {
    color: '#16A34A',
    fontWeight: '600',
  },
  optionTextWrong: {
    color: '#DC2626',
    fontWeight: '600',
  },

  // Result
  resultBox: {
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  resultCorrect: {
    backgroundColor: '#DCFCE7',
  },
  resultWrong: {
    backgroundColor: '#FEE2E2',
  },
  resultText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1a1a',
  },

  // Bottom
  bottomWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: 'transparent',
  },
  checkBtn: {
    width: '100%',
    height: 54,
    backgroundColor: '#22C55E',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#22C55E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  checkBtnDisabled: {
    backgroundColor: '#CCCCCC',
    shadowColor: '#CCCCCC',
  },
  checkBtnCorrect: {
    backgroundColor: '#22C55E',
  },
  checkBtnWrong: {
    backgroundColor: '#EF4444',
    shadowColor: '#EF4444',
  },
  checkBtnText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
})