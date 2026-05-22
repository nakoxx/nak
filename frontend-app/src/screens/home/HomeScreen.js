import { View, Text, ScrollView, StyleSheet } from 'react-native'

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.banner}>
        <Text style={styles.bannerText}>🛍 NAK 쇼핑몰에 오신 것을 환영합니다</Text>
      </View>
      <Text style={styles.sectionTitle}>추천 상품</Text>
      <Text style={styles.placeholder}>상품이 곧 등록됩니다.</Text>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: '#f5f5f5' },
  content:     { padding: 16 },
  banner: {
    backgroundColor: '#009688',
    borderRadius: 12,
    padding: 24,
    marginBottom: 20,
    alignItems: 'center',
  },
  bannerText:   { color: '#fff', fontWeight: '700', fontSize: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#222', marginBottom: 12 },
  placeholder:  { color: '#aaa', fontSize: 14 },
})
