import { View, Text, TextInput, StyleSheet } from 'react-native'
import { useState } from 'react'

export default function SearchScreen() {
  const [query, setQuery] = useState('')

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="상품 검색..."
        placeholderTextColor="#aaa"
        value={query}
        onChangeText={setQuery}
      />
      <Text style={styles.placeholder}>검색 기능이 곧 추가됩니다.</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: 16,
  },
  placeholder: { color: '#aaa', fontSize: 14, textAlign: 'center', marginTop: 40 },
})
