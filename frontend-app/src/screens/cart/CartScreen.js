import { View, Text, StyleSheet } from 'react-native'

export default function CartScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.empty}>장바구니가 비어 있습니다.</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', justifyContent: 'center', alignItems: 'center' },
  empty:     { color: '#aaa', fontSize: 15 },
})
