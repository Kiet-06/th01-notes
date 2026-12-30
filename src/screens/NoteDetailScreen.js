import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function NoteDetailScreen({ note, onBack, onEdit }) {
  return (
    <View style={styles.container}>
      <Pressable onPress={onBack} hitSlop={10}>
        <Text style={styles.back}>← Quay lại</Text>
      </Pressable>

      <Text style={styles.title}>{note.title}</Text>
      <Text style={styles.content}>{note.content}</Text>

      <Pressable style={styles.editBtn} onPress={onEdit}>
        <Text style={styles.editText}>Sửa ghi chú</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  back: { fontSize: 16, fontWeight: '700', color: '#2F6F5E', marginBottom: 20 },
  title: { fontSize: 28, fontWeight: '800', color: '#1F2A27' },
  content: { fontSize: 16, lineHeight: 24, color: '#3C4743', marginTop: 14 },
  editBtn: {
    marginTop: 30,
    borderWidth: 2,
    borderColor: '#2F6F5E',
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
  },
  editText: { color: '#2F6F5E', fontWeight: '800', fontSize: 16 },
});