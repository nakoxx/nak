import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native'
import { useAuthStore } from '../../stores/authStore'

export default function MypageScreen() {
  const { user, logout } = useAuthStore()

  const handleLogout = () => {
    Alert.alert('로그아웃', '정말 로그아웃 하시겠습니까?', [
      { text: '취소', style: 'cancel' },
      { text: '로그아웃', style: 'destructive', onPress: logout },
    ])
  }

  return (
    <View style={styles.container}>
      <View style={styles.profile}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.name?.[0] ?? '?'}</Text>
        </View>
        <Text style={styles.name}>{user?.name ?? '사용자'}</Text>
        <Text style={styles.role}>{user?.role}</Text>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>로그아웃</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 24 },
  profile:   { alignItems: 'center', marginTop: 40, marginBottom: 40 },
  avatar: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: '#009688',
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: { color: '#fff', fontSize: 28, fontWeight: '700' },
  name:       { fontSize: 20, fontWeight: '700', color: '#222' },
  role:       { fontSize: 13, color: '#888', marginTop: 4 },
  logoutBtn: {
    borderWidth: 1, borderColor: '#dc2626', borderRadius: 10,
    paddingVertical: 14, alignItems: 'center',
  },
  logoutText: { color: '#dc2626', fontWeight: '600', fontSize: 15 },
})
