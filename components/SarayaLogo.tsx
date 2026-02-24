import React from 'react'
import { Image, StyleSheet, View } from 'react-native'

interface Props {
  size?: number
}

export default function SarayaLogo({ size = 90 }: Props) {
  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size / 2 }]}>
      <Image
        source={require('@/assets/images/saraya.png')}
        style={styles.image}
        resizeMode="contain"
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#A00000',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  image: {
    width: '75%',
    height: '75%',
  },
})