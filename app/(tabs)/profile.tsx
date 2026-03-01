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
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons'
import { router } from 'expo-router'

const { width, height } = Dimensions.get('window')

export default function ProfileScreen() {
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
      <StatusBar barStyle="light-content" backgroundColor="#0B1E3D" />

      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.profileRow}>
          <View style={styles.avatar} />
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>Adit</Text>
            <Text style={styles.business}>Kopi Kenangan</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.edit}>Ubah</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* STATISTIK */}
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          <Text style={styles.sectionTitleRed}>Statistik</Text>

          <View style={styles.statsGrid}>
            <StatItem icon={<MaterialIcons name="menu-book" size={24} color="#fff" />} value="10" label="Lesson" />
            <StatItem icon={<Ionicons name="flash" size={24} color="#fff" />} value="20" label="Streak" />
            <StatItem 
              icon={<Image source={require('@/assets/images/xp.png')} style={{ width: 24, height: 24 }} />} 
              value="120" 
              label="XP" 
            />
            <StatItem icon={<FontAwesome5 name="bullseye" size={22} color="#fff" />} value="70%" label="Akurasi" />
          </View>
        </Animated.View>

        {/* AKUN */}
        <Text style={styles.sectionTitleRed}>Akun</Text>
        <MenuItem title="Detail Bisnis" />
        <MenuItem title="Ubah Kata Sandi" />

        {/* TENTANG */}
        <Text style={styles.sectionTitleRed}>Tentang</Text>
        <MenuItem title="Keuntungan Belajar di Saraya" />
        <MenuItem title="Syarat dan Ketentuan" />
        <MenuItem title="Kebijakan Privasi" />

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* BUTTON */}
      <View style={styles.buttonWrapper}>
        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Keluar</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

/* ================= COMPONENTS ================= */

function StatItem({ icon, value, label }: any) {
  return (
    <View style={styles.statItem}>
      <View style={styles.statIcon}>{icon}</View>
      <View>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </View>
    </View>
  )
}

function MenuItem({ title }: any) {
  return (
    <TouchableOpacity style={styles.menuItem}>
      <Text style={styles.menuText}>{title}</Text>
      <Ionicons name="chevron-forward" size={18} color="#555" />
    </TouchableOpacity>
  )
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },

  header: {
    backgroundColor: '#0B1E3D',
    paddingTop: height * 0.07,
    paddingBottom: 40,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#DDD',
    marginRight: 14,
  },

  name: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  business: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    marginTop: 2,
  },

  edit: {
    color: '#fff',
    fontSize: 14,
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },

  sectionTitleRed: {
    fontSize: 16,
    fontWeight: '700',
    color: '#B22222',
    marginBottom: 16,
    marginTop: 20,
  },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 30,
    marginBottom: 20,
  },

  statItem: {
    width: width * 0.4,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
    gap: 12,
  },

  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#B22222',
    alignItems: 'center',
    justifyContent: 'center',
  },

  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
  },

  statLabel: {
    fontSize: 13,
    color: '#777',
  },

  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 0.5,
    borderColor: '#DDD',
  },

  menuText: {
    fontSize: 15,
    color: '#111',
  },

  buttonWrapper: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
  },

  logoutBtn: {
    backgroundColor: '#6D8BC3',
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6D8BC3',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
})