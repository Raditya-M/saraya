import React, { useState, useRef, useEffect } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Animated,
  Dimensions,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  FlatList,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'

const { width, height } = Dimensions.get('window')

type Message = {
  id: string
  role: 'user' | 'assistant'
  text: string
}

export default function AskElve() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const fadeAnim = useRef(new Animated.Value(0)).current
  const greetingAnim = useRef(new Animated.Value(0)).current
  const flatListRef = useRef<FlatList>(null)

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(greetingAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
    ]).start()
  }, [])

  const sendMessage = async (text: string) => {
    if (!text.trim()) return

    const userMsg: Message = { id: Date.now().toString(), role: 'user', text: text.trim() }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true })
    }, 100)

    // Simulate AI response
    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: 'Terima kasih atas pertanyaanmu! Saya Elve, asisten keuangan bisnis kamu. Saya siap membantu kamu memahami keuangan bisnis dengan lebih baik. Ada yang ingin kamu tanyakan lebih lanjut?',
      }
      setMessages((prev) => [...prev, aiMsg])
      setIsTyping(false)
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true })
      }, 100)
    }, 1500)
  }

  const showGreeting = messages.length === 0

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >
      <StatusBar barStyle="light-content" backgroundColor="#0D1B3E" />

      {/* Background blobs */}
      <View style={styles.blobTopLeft} />
      <View style={styles.blobCenter} />
      <View style={styles.blobBottomRight} />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="rgba(255,255,255,0.8)" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Ask Elve</Text>
        <View style={{ width: 38 }} />
      </Animated.View>

      {/* Greeting or Chat */}
      {showGreeting ? (
        <Animated.View
          style={[
            styles.greetingWrapper,
            {
              opacity: greetingAnim,
              transform: [{
                translateY: greetingAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0],
                }),
              }],
            },
          ]}
        >
          <Text style={styles.greetingText}>Hi, Adit{'\n'}do you need any help?</Text>
        </Animated.View>
      ) : (
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.chatContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={[
              styles.bubble,
              item.role === 'user' ? styles.bubbleUser : styles.bubbleAI,
            ]}>
              <Text style={[
                styles.bubbleText,
                item.role === 'user' ? styles.bubbleTextUser : styles.bubbleTextAI,
              ]}>
                {item.text}
              </Text>
            </View>
          )}
          ListFooterComponent={
            isTyping ? (
              <View style={styles.typingWrapper}>
                <View style={styles.bubbleAI}>
                  <Text style={styles.typingDots}>• • •</Text>
                </View>
              </View>
            ) : null
          }
        />
      )}

      {/* Input area */}
      <Animated.View style={[styles.inputArea, { opacity: fadeAnim }]}>
        <TextInput
          style={styles.textInput}
          placeholder=""
          placeholderTextColor="rgba(255,255,255,0.3)"
          value={input}
          onChangeText={setInput}
          multiline
        />
        <View style={styles.inputBottom}>
          {/* Quick action chips */}
          <View style={styles.chipsRow}>
            <TouchableOpacity
              style={styles.chip}
              onPress={() => sendMessage('Insight tentang keuangan bisnis saya')}
            >
              <Text style={styles.chipText}>Insight</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.chip}
              onPress={() => sendMessage('Bantu saya dengan pertanyaan bisnis')}
            >
              <Text style={styles.chipText}>Assist</Text>
            </TouchableOpacity>
          </View>

          {/* Send button */}
          <TouchableOpacity
            style={[styles.sendBtn, !input.trim() && styles.sendBtnDisabled]}
            onPress={() => sendMessage(input)}
            disabled={!input.trim()}
          >
            <Ionicons name="arrow-up" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </Animated.View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D1B3E',
  },

  // Background blobs
  blobTopLeft: {
    position: 'absolute',
    top: -height * 0.05,
    left: -width * 0.2,
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: width * 0.35,
    backgroundColor: 'rgba(60,50,120,0.5)',
  },
  blobCenter: {
    position: 'absolute',
    top: height * 0.25,
    left: width * 0.1,
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: width * 0.4,
    backgroundColor: 'rgba(80,60,140,0.3)',
  },
  blobBottomRight: {
    position: 'absolute',
    bottom: height * 0.1,
    right: -width * 0.2,
    width: width * 0.6,
    height: width * 0.6,
    borderRadius: width * 0.3,
    backgroundColor: 'rgba(100,80,160,0.25)',
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: height * 0.06,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  backBtn: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '400',
    color: 'rgba(255,255,255,0.75)',
    letterSpacing: 0.5,
  },

  // Greeting
  greetingWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingBottom: height * 0.15,
  },
  greetingText: {
    fontSize: 28,
    fontWeight: '300',
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    lineHeight: 42,
    letterSpacing: 0.5,
  },

  // Chat
  chatContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 20,
    gap: 12,
  },
  bubble: {
    maxWidth: width * 0.78,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 18,
    marginBottom: 4,
  },
  bubbleUser: {
    alignSelf: 'flex-end',
    backgroundColor: '#3B5BDB',
    borderBottomRightRadius: 4,
  },
  bubbleAI: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderBottomLeftRadius: 4,
  },
  bubbleText: {
    fontSize: 14,
    lineHeight: 21,
  },
  bubbleTextUser: {
    color: '#FFFFFF',
  },
  bubbleTextAI: {
    color: 'rgba(255,255,255,0.88)',
  },
  typingWrapper: {
    paddingHorizontal: 0,
  },
  typingDots: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 18,
    letterSpacing: 4,
  },

  // Input area
  inputArea: {
    margin: 16,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 24,
    paddingTop: 14,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  textInput: {
    fontSize: 15,
    minHeight: 36,
    maxHeight: 100,
    color: '#FFFFFF',
    paddingTop: 0,
    marginBottom: 10,
  },
  inputBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chipsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  chipText: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 13,
    fontWeight: '500',
  },
  sendBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#3B5BDB',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#3B5BDB',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 5,
  },
  sendBtnDisabled: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    shadowColor: 'transparent',
    elevation: 0,
  },
})