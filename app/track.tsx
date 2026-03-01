import React, { useRef, useEffect, useState } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Animated,
  Dimensions,
  ScrollView,
} from 'react-native'
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons'
import { router } from 'expo-router'

const { width, height } = Dimensions.get('window')

const TABS = [
  { icon: 'bar-chart', lib: 'Ionicons' },
  { icon: 'document-text-outline', lib: 'Ionicons' },
  { icon: 'pie-chart-outline', lib: 'Ionicons' },
  { icon: 'document-outline', lib: 'Ionicons' },
  { icon: 'radio-button-on-outline', lib: 'Ionicons' },
  { icon: 'calendar-outline', lib: 'Ionicons' },
  { icon: 'cube-outline', lib: 'Ionicons' },
  { icon: 'card-outline', lib: 'Ionicons' },
  { icon: 'settings-outline', lib: 'Ionicons' },
]

const FINANCE_CARDS = [
  {
    id: '1',
    label: 'Net Worth',
    value: 'Rp 50,350,000',
    sub: 'Total financial position',
    subUp: true,
    iconName: 'cash-outline',
    iconBg: '#1A3A4A',
    iconColor: '#4DD9AC',
  },
  {
    id: '2',
    label: 'Total Revenue',
    value: 'Rp 20,620,000',
    sub: 'All-time revenue',
    subUp: true,
    iconName: 'trending-up-outline',
    iconBg: '#1A3A2A',
    iconColor: '#4DD97A',
  },
  {
    id: '3',
    label: 'Total Expenses',
    value: 'Rp 200,340,000',
    sub: 'All-time expenses',
    subUp: false,
    iconName: 'card-outline',
    iconBg: '#3A1A2A',
    iconColor: '#D94D6A',
  },
  {
    id: '4',
    label: 'Total Profit',
    value: 'Rp -179,720,000',
    sub: 'Total profit/loss',
    subUp: false,
    iconName: 'wallet-outline',
    iconBg: '#2A1A3A',
    iconColor: '#9B6DD9',
  },
]

export default function TrackKeuangan() {
  const [activeTab, setActiveTab] = useState(0)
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
      <StatusBar barStyle="light-content" backgroundColor="#1A1A2E" />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="menu" size={26} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={styles.headerTitleWrapper}>
            <Text style={styles.headerTitle}>Business Finance Dashboard</Text>
            <Text style={styles.headerSubtitle}>Tracking 25 financial records</Text>
          </View>
        </View>
      </Animated.View>

      {/* Currency selectors */}
      <Animated.View style={[styles.currencyRow, { opacity: fadeAnim }]}>
        <TouchableOpacity style={styles.currencyBtn}>
          <Text style={styles.currencyFlag}>🇺🇸</Text>
          <Ionicons name="chevron-down" size={14} color="#AAAAAA" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.currencyBtn}>
          <Text style={styles.currencyText}>Rp</Text>
          <Ionicons name="chevron-down" size={14} color="#AAAAAA" />
        </TouchableOpacity>
      </Animated.View>

      {/* Icon Tabs */}
      <Animated.View style={[styles.iconTabsWrapper, { opacity: fadeAnim }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.iconTabs}>
          {TABS.map((tab, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.iconTab, activeTab === index && styles.iconTabActive]}
              onPress={() => setActiveTab(index)}
            >
              <Ionicons
                name={tab.icon as any}
                size={20}
                color={activeTab === index ? '#4DD9AC' : '#888888'}
              />
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>

      {/* Finance Cards */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          {FINANCE_CARDS.map((card) => (
            <View key={card.id} style={styles.financeCard}>
              <View style={styles.cardTop}>
                <View style={styles.cardLeft}>
                  <Text style={styles.cardLabel}>{card.label}</Text>
                  <Text style={styles.cardValue}>{card.value}</Text>
                </View>
                <View style={[styles.cardIconBox, { backgroundColor: card.iconBg }]}>
                  <Ionicons name={card.iconName as any} size={22} color={card.iconColor} />
                </View>
              </View>
              <View style={styles.cardBottom}>
                <Ionicons
                  name={card.subUp ? 'arrow-up-outline' : 'arrow-down-outline'}
                  size={14}
                  color={card.subUp ? '#4DD97A' : '#D94D6A'}
                />
                <Text style={[styles.cardSub, { color: card.subUp ? '#4DD97A' : '#D94D6A' }]}>
                  {card.sub}
                </Text>
              </View>
            </View>
          ))}
        </Animated.View>
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#12121F',
  },

  // Header
  header: {
    paddingTop: height * 0.06,
    paddingHorizontal: 20,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  headerTitleWrapper: {
    gap: 2,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#4DD9AC',
    fontWeight: '400',
  },

  // Currency
  currencyRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 16,
  },
  currencyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E35',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    gap: 6,
    borderWidth: 1,
    borderColor: '#2A2A45',
  },
  currencyFlag: {
    fontSize: 16,
  },
  currencyText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },

  // Icon Tabs
  iconTabsWrapper: {
    marginHorizontal: 16,
    backgroundColor: '#1E1E35',
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#2A2A45',
  },
  iconTabs: {
    paddingHorizontal: 8,
    paddingVertical: 10,
    gap: 4,
  },
  iconTab: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconTabActive: {
    backgroundColor: '#2A2A45',
  },

  // Scroll
  scrollContent: {
    paddingHorizontal: 16,
    gap: 12,
  },

  // Finance Card
  financeCard: {
    backgroundColor: '#1E1E35',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#2A2A45',
    marginBottom: 12,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  cardLeft: {
    gap: 6,
  },
  cardLabel: {
    fontSize: 13,
    color: '#888888',
    fontWeight: '400',
  },
  cardValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  cardIconBox: {
    width: 46,
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  cardSub: {
    fontSize: 13,
    fontWeight: '500',
  },
})