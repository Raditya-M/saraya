import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';

export default function Materi() {
  return (
    <LinearGradient
      colors={['#f5f5f5', '#e9edf3']}
      style={styles.container}
    >
      {/* Progress */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar} />
        <View style={styles.progressBar} />
        <View style={styles.progressBar} />
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Title */}
        <Text style={styles.title}>Dasar Laporan Keuangan</Text>

        {/* Card */}
        <View style={styles.card}>
          <Text style={styles.paragraph}>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Text>

          {/* Bullet List */}
          {[
            'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
            'Sed do eiusmod tempor incididunt ut labore et dolore.',
            'Ut enim ad minim veniam, quis nostrud exercitation.',
          ].map((item, index) => (
            <View key={index} style={styles.bulletRow}>
              <View style={styles.bullet} />
              <Text style={styles.bulletText}>{item}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Button */}
      <Pressable style={styles.button} onPress={() => router.push('/quiz')}>
        <Text style={styles.buttonText}>Next</Text>
      </Pressable>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  progressBar: {
    height: 6,
    flex: 1,
    backgroundColor: '#c62828',
    borderRadius: 10,
    marginHorizontal: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#c62828',
    marginBottom: 20,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.6)',
    padding: 20,
    borderRadius: 24,
  },
  paragraph: {
    fontSize: 14,
    color: '#444',
    marginBottom: 16,
    lineHeight: 20,
  },
  bulletRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  bullet: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#ccc',
    marginTop: 6,
    marginRight: 10,
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#c62828',
    paddingVertical: 18,
    borderRadius: 40,
    alignItems: 'center',
    marginBottom: 30,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});